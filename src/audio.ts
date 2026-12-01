/*
 * Moteur audio de l'Apothicairerie - généré par synthèse Web Audio.
 * Musique d'ambiance mystique (nappe, carillon pentatonique, bourdon grave)
 * et bruitages : verre, bulles, parchemin, mortier, clochette, ronron, bois.
 * Créé par Hylst - Geoffroy.
 */

export type SfxName =
  | "clink"
  | "bubble"
  | "page"
  | "grind"
  | "chime"
  | "purr"
  | "wood"
  | "herb"
  | "spark";

let ctx: AudioContext | null = null;
let masterGain: GainNode | null = null;
let musicGain: GainNode | null = null;
let sfxGain: GainNode | null = null;
let reverb: ConvolverNode | null = null;
let reverbReturn: GainNode | null = null;

let sfxEnabled = true;
let musicEnabled = false;
let padTimer: number | null = null;
let pluckTimer: number | null = null;
let droneNodes: Array<{ osc: OscillatorNode; gain: GainNode; lfo?: OscillatorNode }> = [];

function ensureContext(): AudioContext | null {
  if (ctx) {
    if (ctx.state === "suspended") void ctx.resume();
    return ctx;
  }
  const AC: typeof AudioContext | undefined =
    window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return null;

  ctx = new AC();
  masterGain = ctx.createGain();
  masterGain.gain.value = 0.85;
  masterGain.connect(ctx.destination);

  musicGain = ctx.createGain();
  musicGain.gain.value = 0;
  musicGain.connect(masterGain);

  sfxGain = ctx.createGain();
  sfxGain.gain.value = 0.8;
  sfxGain.connect(masterGain);

  // Réverbération de cave voûtée : réponse impulsionnelle générée.
  reverb = ctx.createConvolver();
  const seconds = 2.8;
  const rate = ctx.sampleRate;
  const length = Math.floor(rate * seconds);
  const impulse = ctx.createBuffer(2, length, rate);
  for (let channel = 0; channel < 2; channel += 1) {
    const data = impulse.getChannelData(channel);
    for (let i = 0; i < length; i += 1) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 2.6);
    }
  }
  reverb.buffer = impulse;
  reverbReturn = ctx.createGain();
  reverbReturn.gain.value = 0.5;
  reverb.connect(reverbReturn);
  reverbReturn.connect(masterGain);

  return ctx;
}

function sendToReverb(node: AudioNode, amount: number) {
  if (!ctx || !reverb) return;
  const send = ctx.createGain();
  send.gain.value = amount;
  node.connect(send);
  send.connect(reverb);
}

/* ------------------------------ Musique ------------------------------ */

const CHORDS: number[][] = [
  [110.0, 164.81, 220.0, 261.63], // La mineur
  [87.31, 130.81, 174.61, 261.63], // Fa majeur 7
  [130.81, 196.0, 261.63, 329.63], // Do majeur
  [82.41, 123.47, 164.81, 246.94], // Mi mineur
];

const PLUCK_SCALE = [440.0, 523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66];

let chordIndex = 0;

function playPadChord() {
  if (!ctx || !musicGain || !musicEnabled) return;
  const now = ctx.currentTime;
  const chord = CHORDS[chordIndex % CHORDS.length];
  chordIndex += 1;

  chord.forEach((freq, voice) => {
    if (!ctx || !musicGain) return;
    const osc = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = voice % 2 === 0 ? "sine" : "triangle";
    osc2.type = "sine";
    osc.frequency.value = freq;
    osc2.frequency.value = freq * 1.003;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.055, now + 3.2);
    gain.gain.setValueAtTime(0.055, now + 7.4);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 11.4);
    osc.connect(gain);
    osc2.connect(gain);
    gain.connect(musicGain);
    sendToReverb(gain, 0.55);
    osc.start(now);
    osc2.start(now);
    osc.stop(now + 11.6);
    osc2.stop(now + 11.6);
  });
}

function playPluck() {
  if (!ctx || !musicGain || !musicEnabled) return;
  if (Math.random() < 0.22) return; // silences : la musique respire
  const now = ctx.currentTime;
  const freq = PLUCK_SCALE[Math.floor(Math.random() * PLUCK_SCALE.length)];
  const osc = ctx.createOscillator();
  const partial = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sine";
  partial.type = "sine";
  osc.frequency.value = freq;
  partial.frequency.value = freq * 2.76;
  const partialGain = ctx.createGain();
  partialGain.gain.value = 0.16;
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(0.085, now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);
  osc.connect(gain);
  partial.connect(partialGain);
  partialGain.connect(gain);
  gain.connect(musicGain);
  sendToReverb(gain, 0.85);
  osc.start(now);
  partial.start(now);
  osc.stop(now + 2.5);
  partial.stop(now + 2.5);
}

function startDrone() {
  if (!ctx || !musicGain) return;
  const now = ctx.currentTime;
  [55.0, 55.35, 110.2].forEach((freq, i) => {
    if (!ctx || !musicGain) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    osc.type = i === 2 ? "sine" : "triangle";
    osc.frequency.value = freq;
    const base = i === 2 ? 0.018 : 0.03;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(base, now + 4);
    lfo.frequency.value = 0.05 + i * 0.03;
    lfoGain.gain.value = base * 0.45;
    lfo.connect(lfoGain);
    lfoGain.connect(gain.gain);
    osc.connect(gain);
    gain.connect(musicGain);
    osc.start(now);
    lfo.start(now);
    droneNodes.push({ osc, gain, lfo });
  });
}

function stopDrone() {
  if (!ctx) return;
  const now = ctx.currentTime;
  droneNodes.forEach(({ osc, gain, lfo }) => {
    gain.gain.cancelScheduledValues(now);
    gain.gain.setValueAtTime(gain.gain.value, now);
    gain.gain.linearRampToValueAtTime(0.0001, now + 1.5);
    osc.stop(now + 1.7);
    lfo?.stop(now + 1.7);
  });
  droneNodes = [];
}

export function setMusicEnabled(on: boolean) {
  musicEnabled = on;
  const context = ensureContext();
  if (!context || !musicGain) return;
  const now = context.currentTime;
  if (on) {
    musicGain.gain.cancelScheduledValues(now);
    musicGain.gain.setValueAtTime(Math.max(musicGain.gain.value, 0.0001), now);
    musicGain.gain.linearRampToValueAtTime(0.9, now + 2.5);
    startDrone();
    playPadChord();
    playPluck();
    if (padTimer === null) padTimer = window.setInterval(playPadChord, 9000);
    if (pluckTimer === null) pluckTimer = window.setInterval(playPluck, 2300);
  } else {
    musicGain.gain.cancelScheduledValues(now);
    musicGain.gain.setValueAtTime(musicGain.gain.value, now);
    musicGain.gain.linearRampToValueAtTime(0.0001, now + 1.2);
    stopDrone();
    if (padTimer !== null) {
      window.clearInterval(padTimer);
      padTimer = null;
    }
    if (pluckTimer !== null) {
      window.clearInterval(pluckTimer);
      pluckTimer = null;
    }
  }
}

export function setSfxEnabled(on: boolean) {
  sfxEnabled = on;
}

/* ------------------------------ Bruitages ------------------------------ */

function tone(
  freq: number,
  duration: number,
  options: {
    type?: OscillatorType;
    volume?: number;
    attack?: number;
    sweepTo?: number;
    reverbAmount?: number;
  } = {},
) {
  if (!ctx || !sfxGain) return;
  const { type = "sine", volume = 0.18, attack = 0.005, sweepTo, reverbAmount = 0.35 } = options;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (sweepTo !== undefined) osc.frequency.exponentialRampToValueAtTime(sweepTo, now + duration);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(volume, now + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(sfxGain);
  sendToReverb(gain, reverbAmount);
  osc.start(now);
  osc.stop(now + duration + 0.1);
}

function noiseBurst(
  duration: number,
  options: { filterType?: BiquadFilterType; freq?: number; q?: number; volume?: number; sweepTo?: number } = {},
) {
  if (!ctx || !sfxGain) return;
  const { filterType = "bandpass", freq = 1200, q = 1.2, volume = 0.2, sweepTo } = options;
  const now = ctx.currentTime;
  const length = Math.floor(ctx.sampleRate * duration);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i += 1) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / length);
  }
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = filterType;
  filter.frequency.setValueAtTime(freq, now);
  if (sweepTo !== undefined) filter.frequency.exponentialRampToValueAtTime(sweepTo, now + duration);
  filter.Q.value = q;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(volume, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  source.connect(filter);
  filter.connect(gain);
  gain.connect(sfxGain);
  sendToReverb(gain, 0.3);
  source.start(now);
}

const SFX: Record<SfxName, () => void> = {
  clink() {
    tone(1860, 0.4, { volume: 0.12, reverbAmount: 0.5 });
    tone(2794, 0.28, { volume: 0.06, reverbAmount: 0.5 });
    tone(932, 0.18, { volume: 0.05 });
  },
  bubble() {
    tone(280, 0.16, { sweepTo: 880, volume: 0.14 });
    window.setTimeout(() => tone(360, 0.13, { sweepTo: 1040, volume: 0.1 }), 110);
    window.setTimeout(() => tone(420, 0.1, { sweepTo: 1240, volume: 0.07 }), 230);
  },
  page() {
    noiseBurst(0.32, { filterType: "bandpass", freq: 2400, q: 0.7, volume: 0.16, sweepTo: 900 });
    window.setTimeout(() => noiseBurst(0.2, { freq: 1800, q: 0.8, volume: 0.1, sweepTo: 700 }), 140);
  },
  grind() {
    noiseBurst(0.5, { filterType: "lowpass", freq: 520, q: 2, volume: 0.22, sweepTo: 180 });
    tone(96, 0.45, { type: "triangle", volume: 0.1, sweepTo: 64 });
    window.setTimeout(
      () => noiseBurst(0.4, { filterType: "lowpass", freq: 430, q: 2, volume: 0.16, sweepTo: 150 }),
      260,
    );
  },
  chime() {
    tone(880, 1.6, { volume: 0.1, reverbAmount: 0.9 });
    tone(1318.5, 1.3, { volume: 0.06, reverbAmount: 0.9 });
    window.setTimeout(() => tone(1108, 1.4, { volume: 0.07, reverbAmount: 0.9 }), 180);
  },
  purr() {
    if (!ctx || !sfxGain) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const am = ctx.createOscillator();
    const amGain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    osc.type = "sawtooth";
    osc.frequency.value = 36;
    filter.type = "lowpass";
    filter.frequency.value = 220;
    am.frequency.value = 24;
    amGain.gain.value = 0.07;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.12, now + 0.25);
    gain.gain.setValueAtTime(0.12, now + 0.9);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.5);
    am.connect(amGain);
    amGain.connect(gain.gain);
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(sfxGain);
    osc.start(now);
    am.start(now);
    osc.stop(now + 1.6);
    am.stop(now + 1.6);
  },
  wood() {
    tone(140, 0.16, { type: "triangle", volume: 0.22, sweepTo: 90 });
    noiseBurst(0.08, { filterType: "lowpass", freq: 900, volume: 0.12 });
  },
  herb() {
    noiseBurst(0.26, { filterType: "highpass", freq: 3200, q: 0.6, volume: 0.1 });
    window.setTimeout(() => noiseBurst(0.18, { filterType: "highpass", freq: 4200, q: 0.6, volume: 0.06 }), 120);
  },
  spark() {
    tone(1560, 0.3, { volume: 0.07, sweepTo: 2400, reverbAmount: 0.7 });
    window.setTimeout(() => tone(2080, 0.25, { volume: 0.05, sweepTo: 3100, reverbAmount: 0.7 }), 90);
  },
};

export function playSfx(name: SfxName) {
  if (!sfxEnabled) return;
  const context = ensureContext();
  if (!context) return;
  SFX[name]();
}
