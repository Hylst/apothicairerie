import { useEffect, useMemo, useState, type CSSProperties, type MouseEvent, type ReactNode } from "react";

import { playSfx, setMusicEnabled, setSfxEnabled, type SfxName } from "./audio";
import { ClickFXLayer, type FxEvent, type FxKind } from "./ClickFX";
import { GrimoireChat } from "./GrimoireChat";
import {
  Astrolabe,
  Candelabra,
  CounterBell,
  CrystalBall,
  CrystalPrism,
  EverRose,
  HeartPhiltre,
  Hourglass,
  FireflyJar,
  LanternMarsh,
  MoonMirror,
  MushroomCluster,
  OwlInkwell,
  Pendulum,
  SealingWaxSet,
  TeaTin,
  TokenStack,
} from "./NewObjects";
import { GrandRecipeBook } from "./GrandRecipeBook";
import { Onboarding } from "./Onboarding";
import { cn } from "./utils/cn";

/* ------------------------------ Types ------------------------------ */

type Story = {
  id: string;
  title: string;
  text: string;
  category: string;
};

type InspectPayload = {
  story: Story;
  sfx: SfxName;
  fx: FxKind;
};

type InspectHandler = (payload: InspectPayload, event: MouseEvent<HTMLButtonElement>) => void;

type Potion = {
  id: string;
  name: string;
  label: string;
  story: Story;
  shape: "tall" | "round" | "flask" | "square";
  width: string;
  height: string;
  fill: string;
  liquid: string;
  glow: string;
  delay: string;
  fx: FxKind;
};

type Jar = {
  id: string;
  name: string;
  label: string;
  story: Story;
  width: string;
  height: string;
  fill: string;
  color: string;
  kind: "powder" | "roots" | "petals";
  fx: FxKind;
};

type Herb = {
  id: string;
  name: string;
  story: Story;
  accent: string;
  tilt: number;
  fx: FxKind;
};

/* ------------------------------ Données ------------------------------ */

const potions: Potion[] = [
  {
    id: "belladone",
    name: "Belladone Violette",
    label: "Belladone",
    story: {
      id: "belladone",
      category: "Potions & Élixirs",
      title: "Belladone Violette : fiole n° 3",
      text: "Une goutte suffit à approfondir l'encre du crépuscule et à faire taire les ombres bavardes. Maître Hylst la réserve aux poètes insomniaques et aux miroirs trop curieux. On jure l'avoir entendue fredonner, certaines nuits sans lune.",
    },
    shape: "tall",
    width: "4.2rem",
    height: "11.4rem",
    fill: "62%",
    liquid: "#9f6cff",
    glow: "rgba(159, 108, 255, 0.68)",
    delay: "0s",
    fx: "potion-violet",
  },
  {
    id: "feu-follet",
    name: "Tonique Feu-Follet",
    label: "Feu-Follet",
    story: {
      id: "feu-follet",
      category: "Potions & Élixirs",
      title: "Tonique Feu-Follet : ambre vive",
      text: "Des lucioles d'ambre suspendues dans un philtre épais comme du miel d'octobre. Deux gorgées et vos idées noires prennent feu, gentiment. Ne pas servir aux dragons : ils trouvent ça fade et le font savoir.",
    },
    shape: "round",
    width: "5.2rem",
    height: "8.7rem",
    fill: "58%",
    liquid: "#ffb347",
    glow: "rgba(255, 179, 71, 0.72)",
    delay: "-1.6s",
    fx: "potion-amber",
  },
  {
    id: "emeraude",
    name: "Élixir d'Émeraude",
    label: "Guérison",
    story: {
      id: "emeraude",
      category: "Potions & Élixirs",
      title: "Élixir d'Émeraude : soin des cœurs froissés",
      text: "Mousse pilée, rosée d'argent et une patience verte qui recoud aussi bien les genoux écorchés que les serments rompus. Recette transmise par la grand-tante de Geoffroy, qui soignait les loups en hiver et les chagrins en toute saison.",
    },
    shape: "flask",
    width: "5.8rem",
    height: "10.3rem",
    fill: "52%",
    liquid: "#52e08c",
    glow: "rgba(82, 224, 140, 0.64)",
    delay: "-3s",
    fx: "potion-emerald",
  },
  {
    id: "sommeil",
    name: "Sommeil de Verre Bleu",
    label: "Sommeil",
    story: {
      id: "sommeil",
      category: "Potions & Élixirs",
      title: "Sommeil de Verre Bleu : eau de lune distillée",
      text: "Pour des rêves aux bords nets et aux fins heureuses. Distillée sous la pleine lune dans un alambic qui ronronne. Avertissement de l'étiquette : « Peut provoquer des réveils souriants et une tendresse inexpliquée pour les nuages. »",
    },
    shape: "square",
    width: "4.9rem",
    height: "9.6rem",
    fill: "72%",
    liquid: "#63d6ff",
    glow: "rgba(99, 214, 255, 0.66)",
    delay: "-2.2s",
    fx: "potion-blue",
  },
];

const jars: Jar[] = [
  {
    id: "sel-etoiles",
    name: "Sel d'Étoiles",
    label: "Sel d'Étoiles",
    story: {
      id: "sel-etoiles",
      category: "Herbes & Simples",
      title: "Sel d'Étoiles : récolte de la comète de 1817",
      text: "Des flocons minéraux qui scintillent encore du ciel dont ils sont tombés. Indispensable aux cercles de protection, excellent dans la soupe d'hiver. Maître Hylst affirme qu'une pincée rend les adieux moins lourds. Personne n'a osé vérifier.",
    },
    width: "4.8rem",
    height: "7.9rem",
    fill: "54%",
    color: "#d8edf2",
    kind: "powder",
    fx: "jar-powder",
  },
  {
    id: "mandragore",
    name: "Fil de Mandragore",
    label: "Mandragore",
    story: {
      id: "mandragore",
      category: "Herbes & Simples",
      title: "Fil de Mandragore : racines tressées",
      text: "Tressées à trois brins pour empêcher les sortilèges de prendre la poudre d'escampette. Les racines ont été cueillies à l'aube, avec des excuses polies et du miel en dédommagement. Elles boudent encore un peu, mais tiennent parole.",
    },
    width: "5.2rem",
    height: "8.8rem",
    fill: "62%",
    color: "#b7794a",
    kind: "roots",
    fx: "jar-roots",
  },
  {
    id: "petales",
    name: "Pétales Écarlates",
    label: "Pétales",
    story: {
      id: "petales",
      category: "Herbes & Simples",
      title: "Pétales Écarlates : fleurs de mémoire",
      text: "Des fleurs pressées qu'on ajoute quand une potion doit se souvenir d'un nom, d'un visage ou d'une promesse. Cueillies dans le jardin d'une sorcière amoureuse, d'où leur entêtement légendaire et leur parfum de lettre jamais envoyée.",
    },
    width: "4.6rem",
    height: "7.4rem",
    fill: "50%",
    color: "#d85b6b",
    kind: "petals",
    fx: "jar-petals",
  },
];

const herbs: Herb[] = [
  {
    id: "menthe-lune",
    name: "Menthe-Lune",
    story: {
      id: "menthe-lune",
      category: "Herbes & Simples",
      title: "Menthe-Lune : feuilles pâles du verger nocturne",
      text: "Elle adoucit les fumées et aiguise la seconde vue. Récoltée uniquement quand la lune se regarde dans la rivière. En tisane, elle donne envie de pardonner ; l'apothicaire en glisse parfois dans le thé des clients fâchés.",
    },
    accent: "#b9f6d0",
    tilt: -8,
    fx: "herb-mint",
  },
  {
    id: "rue-argent",
    name: "Rue d'Argent",
    story: {
      id: "rue-argent",
      category: "Herbes & Simples",
      title: "Rue d'Argent : gardienne des seuils",
      text: "Des brins amers qui tiennent les malédictions à la porte, comme un videur poli mais ferme. Suspendue au linteau, elle éternue quand un menteur entre. Le facteur du village la trouve très vexante.",
    },
    accent: "#cad7ff",
    tilt: 6,
    fx: "herb-rue",
  },
  {
    id: "thym-reves",
    name: "Thym des Rêves",
    story: {
      id: "thym-reves",
      category: "L'Atelier",
      title: "Thym des Rêves : petites fleurs bleues",
      text: "Infusé au coucher, il rend les rêves lucides et navigables. Les somnambules du canton lui doivent leurs plus beaux voyages, et la boulangère, sa recette de brioche aperçue en songe chez un roi des nuages.",
    },
    accent: "#98c7ff",
    tilt: -3,
    fx: "herb-thyme",
  },
];

const whispers = [
  "On raconte que la troisième fiole chante à minuit, mais seulement si on ne l'écoute pas.",
  "Le grimoire tourne ses pages tout seul quand il s'ennuie. Il s'ennuie souvent.",
  "Ne fixez pas trop longtemps le Sel d'Étoiles : il a le mal du ciel.",
  "Grimoire le chat connaît toutes les recettes. Il refuse de les vendre, par principe.",
  "La bougie noire penche toujours vers la fiole qui a quelque chose à dire.",
  "Maître Hylst répète : « Une boutique bien rangée est une boutique qui cache mieux ses secrets. »",
  "Le mortier broie aussi les mauvais souvenirs, sur ordonnance uniquement.",
  "Au tiroir du bas dort une étiquette vierge qui attend l'herbe qu'on n'a pas encore découverte.",
  "L'alambic siffle une berceuse différente selon l'humeur de la lune.",
  "La balance pèse aussi les promesses, mais elle préfère ne pas en parler.",
];

const TOTAL_DISCOVERIES = 33;

const SAVE_KEY = "apothicairerie:v1";

type SaveData = { discovered: string[]; onboarding: boolean };

function readSave(): SaveData {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return { discovered: [], onboarding: false };
    const data = JSON.parse(raw) as Partial<SaveData>;
    return {
      discovered: Array.isArray(data.discovered)
        ? data.discovered.filter((id): id is string => typeof id === "string")
        : [],
      onboarding: data.onboarding === true,
    };
  } catch {
    return { discovered: [], onboarding: false };
  }
}

const SAVED = readSave();

const initialStory: Story = {
  id: "welcome",
  category: "Le Grimoire du Comptoir",
  title: "Bienvenue à l'Apothicairerie de Racine-de-Lune",
  text: "Poussez la porte sans bruit : les fioles dorment d'un œil. Touchez une potion, un bocal, une herbe, le grimoire ou le chat : chaque chose ici a une histoire, et certaines acceptent de la raconter.",
};

const resetStory: Story = {
  id: "reset",
  category: "Le Grimoire du Comptoir",
  title: "Le registre repart à neuf",
  text: "Les 33 fiches ont été rendues au silence. Reprenez l'inventaire à votre rythme : chaque objet touché s'inscrit de nouveau au registre, et la progression reste gardée sur cet appareil.",
};

const dustMotes = Array.from({ length: 34 }, (_, index) => ({
  left: `${(index * 17 + 9) % 100}%`,
  top: `${(index * 23 + 13) % 100}%`,
  size: `${2 + (index % 4)}px`,
  delay: `${-(index % 9) * 0.8}s`,
  duration: `${8 + (index % 6)}s`,
  hue: index % 3,
}));

const runes = ["ᚠ", "ᚢ", "ᚦ", "ᚱ", "ᚲ", "ᛟ", "ᛉ", "ᛗ"];

/* ------------------------------ Application ------------------------------ */

export default function App() {
  const [onboardingDone, setOnboardingDone] = useState(SAVED.onboarding);
  const [story, setStory] = useState<Story>(initialStory);
  const [storyKey, setStoryKey] = useState(0);
  const [whisperIndex, setWhisperIndex] = useState(0);
  const [musicOn, setMusicOn] = useState(false);
  const [sfxOn, setSfxOn] = useState(true);
  const [discovered, setDiscovered] = useState<Set<string>>(() => new Set(SAVED.discovered));
  const [fxEvents, setFxEvents] = useState<FxEvent[]>([]);
  const [panelOpen, setPanelOpen] = useState(false);
  const [resetKey, setResetKey] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setWhisperIndex((i) => (i + 1) % whispers.length);
    }, 11000);
    return () => window.clearInterval(id);
  }, []);

  // Progression gardée sur l'appareil
  useEffect(() => {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify({
        discovered: [...discovered],
        onboarding: onboardingDone,
      } satisfies SaveData));
    } catch {
      /* stockage indisponible : la visite reste jouable */
    }
  }, [discovered, onboardingDone]);

  const inspect: InspectHandler = ({ story: nextStory, sfx, fx }, event) => {
    playSfx(sfx);
    setStory(nextStory);
    setStoryKey((k) => k + 1);
    setPanelOpen(true);
    setDiscovered((prev) => {
      if (prev.has(nextStory.id)) return prev;
      const next = new Set(prev);
      next.add(nextStory.id);
      return next;
    });
    const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
    const fxEvent: FxEvent = {
      id: Date.now() + Math.random(),
      kind: fx,
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    };
    setFxEvents((prev) => [...prev, fxEvent]);
  };

  const completeFx = (id: number) => {
    setFxEvents((prev) => prev.filter((e) => e.id !== id));
  };

  const toggleMusic = () => {
    const next = !musicOn;
    setMusicOn(next);
    setMusicEnabled(next);
  };

  const toggleSfx = () => {
    const next = !sfxOn;
    setSfxOn(next);
    setSfxEnabled(next);
    if (next) playSfx("chime");
  };

  const finishOnboarding = () => {
    setOnboardingDone(true);
    // Démarrer la musique automatiquement après le geste utilisateur
    setMusicOn(true);
    setMusicEnabled(true);
  };

  const resetProgress = () => {
    if (discovered.size > 0 && !window.confirm("Effacer les découvertes et repartir à zéro ?")) return;
    setDiscovered(new Set());
    setResetKey((k) => k + 1);
    setStory(resetStory);
    setStoryKey((k) => k + 1);
    setPanelOpen(true);
    playSfx("page");
    try {
      localStorage.removeItem(SAVE_KEY);
      localStorage.removeItem("apothicairerie:favorites:v1");
    } catch {
      /* stockage indisponible */
    }
  };

  return (
    <>
      {!onboardingDone && <Onboarding onComplete={finishOnboarding} />}

      <main className="relative min-h-screen overflow-hidden bg-[#120a10] text-[#f8edcf]">
        <div className="apothecary-aurora" aria-hidden="true" />
        <div className="moon-halo" aria-hidden="true" />
        <div className="vignette" aria-hidden="true" />
        <DustMotes />
        <FloatingBubbles />

        <TopBar
          musicOn={musicOn}
          sfxOn={sfxOn}
          onToggleMusic={toggleMusic}
          onToggleSfx={toggleSfx}
          onReset={resetProgress}
          discovered={discovered.size}
        />

        <section className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-5 sm:px-8 lg:px-10">
          <header className="mx-auto max-w-3xl pt-16 text-center sm:pt-20">
            <p className="font-serif text-sm uppercase tracking-[0.54em] text-[#e5c06a] sm:text-base">
              Apothicairerie de Racine-de-Lune
            </p>
            <h1 className="mt-3 font-serif text-4xl leading-none text-[#fff6d8] drop-shadow-[0_0_18px_rgba(255,221,143,0.24)] sm:text-6xl lg:text-7xl">
              Une étagère de petits prodiges en bouteille
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-[#d8c69d] sm:text-base">
              Depuis trois générations, la famille de Maître Hylst embouteille l'impossible. Les potions y fredonnent,
              les herbes y rêvent, et le chat tient les comptes, à sa manière.
            </p>
            <p key={whisperIndex} className="whisper mx-auto mt-4 max-w-xl font-serif text-xs italic text-[#b9a06a] sm:text-sm">
              ✦ {whispers[whisperIndex]}
            </p>
            <p className="mx-auto mt-3 max-w-xl font-serif text-xs leading-5 text-[#cdaa64] sm:text-sm">
              {discovered.size >= TOTAL_DISCOVERIES
                ? "Registre complet : les 33 découvertes sont consignées. Utilisez le bouton ↺ pour repartir à zéro."
                : "Objectif : toucher les 33 objets de la boutique pour remplir le registre. La progression est gardée sur cet appareil."}
            </p>
          </header>

          <ApothecaryShelf onInspect={inspect} discovered={discovered} />

          <GrandRecipeBook resetKey={resetKey} />

        <footer className="relative z-10 pb-44 pt-6 text-center font-serif text-xs tracking-[0.22em] text-[#9b8254] sm:pb-24">
          ❦ Conçu &amp; enchanté par <span className="text-[#e5c06a]">Geoffroy Streit (Hylst)</span> ❦
          <span className="mt-2 block text-[0.68rem] normal-case tracking-normal text-[#8f774d]">
            avec l'aide d'une intelligence artificielle. Graphismes générés par IA.
          </span>
        </footer>
      </section>

      <GrimoireChat />

      <StoryPanel story={story} storyKey={storyKey} open={panelOpen} onClose={() => setPanelOpen(false)} />

        <ClickFXLayer events={fxEvents} onComplete={completeFx} />
      </main>
    </>
  );
}

/* ------------------------------ Barre supérieure ------------------------------ */

function TopBar({
  musicOn,
  sfxOn,
  onToggleMusic,
  onToggleSfx,
  onReset,
  discovered,
}: {
  musicOn: boolean;
  sfxOn: boolean;
  onToggleMusic: () => void;
  onToggleSfx: () => void;
  onReset: () => void;
  discovered: number;
}) {
  const percent = Math.round((discovered / TOTAL_DISCOVERIES) * 100);
  return (
    <div className="fixed left-0 right-0 top-0 z-30 flex items-center justify-between gap-2 bg-gradient-to-b from-[#120a10] via-[#120a10]/95 to-transparent px-2 pb-6 pt-2 sm:gap-3 sm:px-6 sm:pb-8 sm:pt-4">
      <div className="discovery-pill">
        <span className="discovery-icon" aria-hidden="true">📜</span>
        <div className="flex flex-col">
          <span className="discovery-label">Découvertes</span>
          <span className="discovery-count" aria-live="polite">
            {discovered} <span className="opacity-60">/ {TOTAL_DISCOVERIES}</span>
          </span>
        </div>
        <div className="discovery-bar" aria-hidden="true">
          <div className="discovery-bar-fill" style={{ width: `${percent}%` }} />
        </div>
      </div>

      <div className="flex gap-1.5 sm:gap-2">
        <button
          type="button"
          onClick={onReset}
          className="audio-toggle"
          aria-label="Recommencer les découvertes et effacer la progression"
          title="Recommencer les découvertes"
        >
          <span aria-hidden="true">↺</span>
          <span className="hidden sm:inline">Recommencer</span>
        </button>
        <button
          type="button"
          onClick={onToggleMusic}
          className={cn("audio-toggle", musicOn && "audio-toggle-on")}
          aria-pressed={musicOn}
          aria-label={musicOn ? "Couper la musique" : "Lancer la musique d'ambiance"}
        >
          <span aria-hidden="true">{musicOn ? "♫" : "♪"}</span>
          <span className="hidden sm:inline">Musique</span>
          {musicOn && <span className="audio-pulse" aria-hidden="true" />}
        </button>
        <button
          type="button"
          onClick={onToggleSfx}
          className={cn("audio-toggle", sfxOn && "audio-toggle-on")}
          aria-pressed={sfxOn}
          aria-label={sfxOn ? "Couper les bruitages" : "Activer les bruitages"}
        >
          <span aria-hidden="true">{sfxOn ? "🔔" : "🔕"}</span>
          <span className="hidden sm:inline">Bruitages</span>
        </button>
      </div>
    </div>
  );
}

/* ------------------------------ Panneau d'histoire ------------------------------ */

function StoryPanel({
  story,
  storyKey,
  open,
  onClose,
}: {
  story: Story;
  storyKey: number;
  open: boolean;
  onClose: () => void;
}) {
  return (
    <aside className={cn("story-panel", open && "story-panel-open")} aria-live="polite">
      <div className="story-panel-frame">
        <button type="button" className="story-close" onClick={onClose} aria-label="Fermer le grimoire">
          ✕
        </button>
        <div key={storyKey} className="story-content">
          <span className="story-category">{story.category}</span>
          <h3 className="story-title">{story.title}</h3>
          <div className="story-divider" aria-hidden="true">❦</div>
          <p className="story-text">{story.text}</p>
          <div className="story-corner story-corner-tl" aria-hidden="true" />
          <div className="story-corner story-corner-tr" aria-hidden="true" />
          <div className="story-corner story-corner-bl" aria-hidden="true" />
          <div className="story-corner story-corner-br" aria-hidden="true" />
        </div>
      </div>
    </aside>
  );
}

/* ------------------------------ Étagère ------------------------------ */

function ApothecaryShelf({
  onInspect,
  discovered,
}: {
  onInspect: InspectHandler;
  discovered: Set<string>;
}) {
  return (
    <div className="relative mt-4 flex flex-1 items-end justify-center pb-6 sm:mt-5">
      <div className="shelf-shell relative w-full max-w-6xl px-3 pb-12 pt-9 sm:px-7 lg:px-10">
        <div className="shelf-back" aria-hidden="true">
          {runes.map((rune, i) => (
            <span
              key={rune}
              className="rune"
              style={{ left: `${6 + i * 12.5}%`, top: `${10 + (i % 3) * 28}%`, animationDelay: `${-i * 1.3}s` }}
            >
              {rune}
            </span>
          ))}
        </div>
        <div className="shelf-side left-0" aria-hidden="true" />
        <div className="shelf-side right-0" aria-hidden="true" />

        <RowSign label="Herbes & Simples" />
        <ShelfRow className="min-h-[11rem] items-end gap-5 px-3 sm:gap-8 lg:gap-10">
          <IngredientJar jar={jars[0]} onInspect={onInspect} discovered={discovered} />
          <HerbBundle herb={herbs[0]} onInspect={onInspect} discovered={discovered} />
          <TeaTin onInspect={onInspect} discovered={discovered} />
          <OwlInkwell onInspect={onInspect} discovered={discovered} />
          <IngredientJar jar={jars[1]} onInspect={onInspect} discovered={discovered} />
          <CounterBell onInspect={onInspect} discovered={discovered} />
          <IngredientJar jar={jars[2]} onInspect={onInspect} discovered={discovered} />
          <HerbBundle herb={herbs[1]} onInspect={onInspect} discovered={discovered} />
        </ShelfRow>
        <WoodPlank />

        <RowSign label="Curiosités" />
        <ShelfRow className="min-h-[10rem] items-end gap-4 px-2 sm:gap-6 lg:gap-8">
          <Astrolabe onInspect={onInspect} discovered={discovered} />
          <LanternMarsh onInspect={onInspect} discovered={discovered} />
          <MoonMirror onInspect={onInspect} discovered={discovered} />
          <CrystalPrism onInspect={onInspect} discovered={discovered} />
          <FireflyJar onInspect={onInspect} discovered={discovered} />
          <MushroomCluster onInspect={onInspect} discovered={discovered} />
        </ShelfRow>
        <WoodPlank />

        <RowSign label="Potions & Élixirs" />
        <ShelfRow className="min-h-[13rem] items-end gap-4 px-2 sm:gap-6 lg:gap-8">
          <PotionBottle potion={potions[0]} onInspect={onInspect} discovered={discovered} />
          <PotionBottle potion={potions[1]} onInspect={onInspect} discovered={discovered} />
          <HeartPhiltre onInspect={onInspect} discovered={discovered} />
          <EverRose onInspect={onInspect} discovered={discovered} />
          <Candle onInspect={onInspect} discovered={discovered} />
          <Hourglass onInspect={onInspect} discovered={discovered} />
          <PotionBottle potion={potions[2]} onInspect={onInspect} discovered={discovered} />
          <PotionBottle potion={potions[3]} onInspect={onInspect} discovered={discovered} />
        </ShelfRow>
        <WoodPlank />

        <RowSign label="L'Atelier de l'Apothicaire" />
        <Workshop onInspect={onInspect} discovered={discovered} thymeHerb={herbs[2]} />
        <WoodPlank heavy />
      </div>
    </div>
  );
}

function RowSign({ label }: { label: string }) {
  return (
    <div className="relative z-10 mb-1 flex justify-center">
      <span className="row-sign font-serif text-[0.66rem] uppercase tracking-[0.3em] text-[#3d2310] sm:text-xs">
        {label}
      </span>
    </div>
  );
}

function ShelfRow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("shelf-row relative z-10 flex flex-wrap justify-center", className)}>{children}</div>
  );
}

function WoodPlank({ heavy = false }: { heavy?: boolean }) {
  return <div className={cn("wood-plank relative z-20", heavy && "wood-plank-heavy")} aria-hidden="true" />;
}

/* ------------------------------ Atelier (refondu) ------------------------------ */

function Workshop({
  onInspect,
  discovered,
  thymeHerb,
}: {
  onInspect: InspectHandler;
  discovered: Set<string>;
  thymeHerb: Herb;
}) {
  return (
    <div className="workshop-bench relative z-10">
      <div className="workshop-bench-surface" aria-hidden="true">
        <span className="workshop-grain" />
        <span className="workshop-grain workshop-grain-2" />
      </div>
      <div className="workshop-items">
        <RecipeBook onInspect={onInspect} discovered={discovered} />
        <Alambic onInspect={onInspect} discovered={discovered} />
        <CrystalBall onInspect={onInspect} discovered={discovered} />
        <MortarPestle onInspect={onInspect} discovered={discovered} />
        <SealingWaxSet onInspect={onInspect} discovered={discovered} />
        <Pendulum onInspect={onInspect} discovered={discovered} />
        <Balance onInspect={onInspect} discovered={discovered} />
        <TokenStack onInspect={onInspect} discovered={discovered} />
        <Candelabra onInspect={onInspect} discovered={discovered} />
        <HerbBundle herb={thymeHerb} onInspect={onInspect} discovered={discovered} large />
        <SmallDrawer onInspect={onInspect} discovered={discovered} />
      </div>
    </div>
  );
}

/* ------------------------------ Objets ------------------------------ */

function DiscoveryMark({ found }: { found: boolean }) {
  return (
    <span className={cn("discovery-mark", found && "discovery-mark-found")} aria-hidden="true">
      {found ? "✓" : ""}
    </span>
  );
}

function ObjectCaption({ children, found }: { children: ReactNode; found: boolean }) {
  return (
    <span className="mt-2 flex items-center gap-1.5 font-serif text-xs text-[#dbc184] transition group-hover:text-[#fff4bd] group-focus-visible:text-[#fff4bd]">
      <DiscoveryMark found={found} />
      {children}
    </span>
  );
}

function PotionBottle({
  potion,
  onInspect,
  discovered,
}: {
  potion: Potion;
  onInspect: InspectHandler;
  discovered: Set<string>;
}) {
  const style = {
    "--bottle-w": potion.width,
    "--bottle-h": potion.height,
    "--fill": potion.fill,
    "--liquid": potion.liquid,
    "--glow": potion.glow,
    "--delay": potion.delay,
  } as CSSProperties;
  const found = discovered.has(potion.story.id);

  return (
    <button
      type="button"
      className={cn("object-button group flex min-w-[5.2rem] flex-col items-center justify-end outline-none", found && "is-discovered")}
      onClick={(e) => onInspect({ story: potion.story, sfx: "bubble", fx: potion.fx }, e)}
      aria-label={`Examiner la potion ${potion.name}`}
    >
      <div className="float-item relative flex flex-col items-center" style={style}>
        <div className="bottle-stopper" aria-hidden="true" />
        <div className="bottle-neck" aria-hidden="true" />
        <div className={cn("bottle-body", `bottle-${potion.shape}`)}>
          <div className="potion-liquid" aria-hidden="true" />
          <div className="glass-shimmer" aria-hidden="true" />
          <div className="bottle-label font-serif text-[0.62rem] uppercase tracking-[0.14em] text-[#4b2b14]">
            {potion.label}
          </div>
          <span className="bubble bubble-one" aria-hidden="true" />
          <span className="bubble bubble-two" aria-hidden="true" />
          <span className="bubble bubble-three" aria-hidden="true" />
        </div>
      </div>
      <ObjectCaption found={found}>{potion.name}</ObjectCaption>
    </button>
  );
}

function IngredientJar({
  jar,
  onInspect,
  discovered,
}: {
  jar: Jar;
  onInspect: InspectHandler;
  discovered: Set<string>;
}) {
  const style = {
    "--jar-w": jar.width,
    "--jar-h": jar.height,
    "--jar-fill": jar.fill,
    "--contents": jar.color,
  } as CSSProperties;
  const found = discovered.has(jar.story.id);

  return (
    <button
      type="button"
      className={cn("object-button group flex min-w-[5.4rem] flex-col items-center justify-end outline-none", found && "is-discovered")}
      onClick={(e) => onInspect({ story: jar.story, sfx: "clink", fx: jar.fx }, e)}
      aria-label={`Examiner le bocal ${jar.name}`}
    >
      <div className="jar-wrap relative" style={style}>
        <div className="jar-lid" aria-hidden="true" />
        <div className="jar-glass">
          <JarContents kind={jar.kind} />
          <div className="glass-shimmer" aria-hidden="true" />
          <div className="jar-label font-serif text-[0.6rem] uppercase tracking-[0.1em] text-[#4b2b14]">
            {jar.label}
          </div>
        </div>
      </div>
      <ObjectCaption found={found}>{jar.name}</ObjectCaption>
    </button>
  );
}

function JarContents({ kind }: { kind: Jar["kind"] }) {
  const count = kind === "roots" ? 4 : kind === "petals" ? 5 : 6;
  return (
    <div className={cn("jar-contents", kind)} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <span key={i} />
      ))}
    </div>
  );
}

function HerbBundle({
  herb,
  onInspect,
  discovered,
  large = false,
}: {
  herb: Herb;
  onInspect: InspectHandler;
  discovered: Set<string>;
  large?: boolean;
}) {
  const style = {
    "--herb": herb.accent,
    transform: `rotate(${herb.tilt}deg)`,
  } as CSSProperties;
  const found = discovered.has(herb.story.id);

  return (
    <button
      type="button"
      className={cn(
        "object-button group relative flex flex-col items-center justify-end outline-none",
        large ? "min-w-[8rem]" : "min-w-[6rem]",
        found && "is-discovered",
      )}
      onClick={(e) => onInspect({ story: herb.story, sfx: "herb", fx: herb.fx }, e)}
      aria-label={`Examiner l'herbe ${herb.name}`}
    >
      <div className={cn("herb-bundle", large && "herb-bundle-large")} style={style}>
        <div className="herb-cord" aria-hidden="true" />
        <div className="herb-stems" aria-hidden="true">
          <span className="stem stem-one" />
          <span className="stem stem-two" />
          <span className="stem stem-three" />
        </div>
        <div className="herb-tag font-serif text-[0.64rem] uppercase tracking-[0.12em] text-[#4b2b14]">
          {herb.name}
        </div>
      </div>
      <ObjectCaption found={found}>{herb.name}</ObjectCaption>
    </button>
  );
}

const CANDLE_STORY: Story = {
  id: "candle",
  category: "Potions & Élixirs",
  title: "Bougie noire : cire d'abeilles de minuit",
  text: "Sa flamme penche toujours vers la fiole qui réclame de l'attention, tel un index discret. Elle brûle depuis onze ans sans raccourcir d'un pouce ; Maître Hylst la soupçonne d'avoir conclu un arrangement avec le temps lui-même.",
};

function Candle({ onInspect, discovered }: { onInspect: InspectHandler; discovered: Set<string> }) {
  const found = discovered.has(CANDLE_STORY.id);
  return (
    <button
      type="button"
      className={cn("object-button group flex min-w-[5rem] flex-col items-center justify-end outline-none", found && "is-discovered")}
      onClick={(e) => onInspect({ story: CANDLE_STORY, sfx: "spark", fx: "candle" }, e)}
      aria-label="Examiner la bougie noire"
    >
      <div className="candle-wrap relative h-32 w-16" aria-hidden="true">
        <span className="flame" />
        <span className="flame-glow" />
        <span className="wick" />
        <span className="candle-body" />
        <span className="wax-drip drip-one" />
        <span className="wax-drip drip-two" />
      </div>
      <ObjectCaption found={found}>Bougie noire</ObjectCaption>
    </button>
  );
}

const BOOK_STORY: Story = {
  id: "book",
  category: "L'Atelier",
  title: "Le Grimoire des Recettes : page 214",
  text: "On y lit un Cordial de Menthe-Lune : trois tours de cuillère exactement, jamais de cuillère en fer, et chanter faux est autorisé mais déconseillé. Le grimoire tourne ses pages tout seul quand il s'ennuie, et corne celles qu'il trouve médiocres. Il est très fier de la page 214.",
};

function RecipeBook({ onInspect, discovered }: { onInspect: InspectHandler; discovered: Set<string> }) {
  const found = discovered.has(BOOK_STORY.id);
  return (
    <button
      type="button"
      className={cn("object-button group flex min-w-[14rem] flex-col items-center justify-end outline-none", found && "is-discovered")}
      onClick={(e) => onInspect({ story: BOOK_STORY, sfx: "page", fx: "book" }, e)}
      aria-label="Examiner le grimoire de recettes ouvert"
    >
      <div className="book-scene relative h-40 w-56" aria-hidden="true">
        <div className="book-shadow" />
        <div className="book-cover-deep" />
        <div className="book-cover" />
        <div className="book-page page-left">
          <span className="page-title font-serif">Cordial de Menthe-Lune</span>
          <span className="page-line w-[74%]" />
          <span className="page-line w-[62%]" />
          <span className="page-line w-[70%]" />
          <span className="page-rune">sel + rosée</span>
        </div>
        <div className="book-page page-right">
          <span className="page-title font-serif">Encre de Belladone</span>
          <span className="page-line w-[68%]" />
          <span className="page-line w-[78%]" />
          <span className="page-line w-[55%]" />
          <span className="bookmark" />
        </div>
        <span className="page-sparkle sparkle-a" />
        <span className="page-sparkle sparkle-b" />
        <span className="page-sparkle sparkle-c" />
      </div>
      <ObjectCaption found={found}>Grimoire des recettes</ObjectCaption>
    </button>
  );
}

const MORTAR_STORY: Story = {
  id: "mortar",
  category: "L'Atelier",
  title: "Mortier & pilon : granit des collines chantantes",
  text: "Une vapeur verte s'élève de la menthe-lune, de la rue et du sel d'étoiles fraîchement broyés. Le mortier ronronne presque sous le pilon ; il a appris ça du chat. Sur ordonnance uniquement, il broie aussi les mauvais souvenirs.",
};

function MortarPestle({ onInspect, discovered }: { onInspect: InspectHandler; discovered: Set<string> }) {
  const found = discovered.has(MORTAR_STORY.id);
  return (
    <button
      type="button"
      className={cn("object-button group flex min-w-[10rem] flex-col items-center justify-end outline-none", found && "is-discovered")}
      onClick={(e) => onInspect({ story: MORTAR_STORY, sfx: "grind", fx: "mortar" }, e)}
      aria-label="Examiner le mortier et le pilon"
    >
      <div className="mortar-scene relative h-40 w-44" aria-hidden="true">
        <span className="steam steam-one" />
        <span className="steam steam-two" />
        <span className="steam steam-three" />
        <span className="pestle" />
        <div className="mortar-bowl mortar-bowl-v2">
          <span className="mortar-glow" />
          <span className="mortar-rim" />
        </div>
      </div>
      <ObjectCaption found={found}>Mortier &amp; pilon</ObjectCaption>
    </button>
  );
}

const DRAWER_STORY: Story = {
  id: "drawer",
  category: "L'Atelier",
  title: "Tiroir de chêne : bric-à-brac essentiel",
  text: "Bouchons de rechange, ficelle de lin, cuillères ébréchées et des étiquettes vierges qui attendent les herbes qu'on n'a pas encore découvertes. Tout au fond dort une clé qui n'ouvre rien, pour l'instant. Maître Hylst dit qu'elle attend sa serrure comme d'autres attendent l'amour.",
};

function SmallDrawer({ onInspect, discovered }: { onInspect: InspectHandler; discovered: Set<string> }) {
  const found = discovered.has(DRAWER_STORY.id);
  return (
    <button
      type="button"
      className={cn("object-button group flex min-w-[9rem] flex-col items-center justify-end outline-none", found && "is-discovered")}
      onClick={(e) => onInspect({ story: DRAWER_STORY, sfx: "wood", fx: "drawer" }, e)}
      aria-label="Examiner le tiroir de chêne"
    >
      <div className="drawer-stack relative h-32 w-40" aria-hidden="true">
        <div className="drawer drawer-top">
          <span className="drawer-handle" />
          <span className="drawer-keyhole" />
        </div>
        <div className="drawer drawer-bottom">
          <span className="drawer-handle" />
        </div>
        <div className="drawer-label font-serif">Bouchons &amp; ficelle</div>
      </div>
      <ObjectCaption found={found}>Tiroir de chêne</ObjectCaption>
    </button>
  );
}

const ALAMBIC_STORY: Story = {
  id: "alambic",
  category: "L'Atelier",
  title: "Alambic de cuivre : siffleur officiel",
  text: "Il distille l'eau de lune, les promesses tenues et parfois les confessions. Son sifflet change d'air selon ce qu'on y verse : une polka pour le bonheur, un nocturne pour les chagrins. Maître Hylst lui a appris trois berceuses ; il les fredonne en cachette quand la boutique dort.",
};

function Alambic({ onInspect, discovered }: { onInspect: InspectHandler; discovered: Set<string> }) {
  const found = discovered.has(ALAMBIC_STORY.id);
  return (
    <button
      type="button"
      className={cn("object-button group flex min-w-[9rem] flex-col items-center justify-end outline-none", found && "is-discovered")}
      onClick={(e) => onInspect({ story: ALAMBIC_STORY, sfx: "bubble", fx: "alambic" }, e)}
      aria-label="Examiner l'alambic de cuivre"
    >
      <div className="alambic-scene relative h-40 w-36" aria-hidden="true">
        <span className="alambic-vapor alambic-vapor-1" />
        <span className="alambic-vapor alambic-vapor-2" />
        <span className="alambic-vapor alambic-vapor-3" />
        <span className="alambic-coil" />
        <span className="alambic-spout" />
        <div className="alambic-belly">
          <span className="alambic-rivet alambic-rivet-1" />
          <span className="alambic-rivet alambic-rivet-2" />
          <span className="alambic-rivet alambic-rivet-3" />
          <span className="alambic-window">
            <span className="alambic-bubble alambic-bubble-1" />
            <span className="alambic-bubble alambic-bubble-2" />
            <span className="alambic-bubble alambic-bubble-3" />
          </span>
        </div>
        <span className="alambic-base" />
        <span className="alambic-flame" />
      </div>
      <ObjectCaption found={found}>Alambic de cuivre</ObjectCaption>
    </button>
  );
}

const BALANCE_STORY: Story = {
  id: "balance",
  category: "L'Atelier",
  title: "Balance d'apothicaire : la juste mesure",
  text: "Ses plateaux pèsent aussi les promesses, les regrets et les sels rares. Le pointeur penche toujours légèrement vers la vérité, d'où sa réputation auprès des marchands honnêtes et son inimitié farouche avec les politiciens.",
};

function Balance({ onInspect, discovered }: { onInspect: InspectHandler; discovered: Set<string> }) {
  const found = discovered.has(BALANCE_STORY.id);
  return (
    <button
      type="button"
      className={cn("object-button group flex min-w-[9rem] flex-col items-center justify-end outline-none", found && "is-discovered")}
      onClick={(e) => onInspect({ story: BALANCE_STORY, sfx: "clink", fx: "balance" }, e)}
      aria-label="Examiner la balance d'apothicaire"
    >
      <div className="balance-scene relative h-40 w-40" aria-hidden="true">
        <span className="balance-base" />
        <span className="balance-pillar" />
        <div className="balance-arm">
          <span className="balance-chain balance-chain-l" />
          <span className="balance-chain balance-chain-r" />
          <span className="balance-plate balance-plate-l">
            <span className="balance-coin balance-coin-1" />
            <span className="balance-coin balance-coin-2" />
          </span>
          <span className="balance-plate balance-plate-r">
            <span className="balance-weight" />
          </span>
        </div>
        <span className="balance-pivot" />
      </div>
      <ObjectCaption found={found}>Balance d'apothicaire</ObjectCaption>
    </button>
  );
}

/* ------------------------------ Bulles flottantes d'ambiance ------------------------------ */

function FloatingBubbles() {
  const bubbles = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        id: i,
        left: `${(i * 11 + 3) % 100}%`,
        size: `${10 + (i % 5) * 6}px`,
        delay: `${-(i % 7) * 1.2}s`,
        duration: `${14 + (i % 5) * 4}s`,
        hue: i % 4,
      })),
    [],
  );
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {bubbles.map((b) => (
        <span
          key={b.id}
          className={cn(
            "ambient-bubble",
            b.hue === 1 && "ambient-bubble-violet",
            b.hue === 2 && "ambient-bubble-gold",
            b.hue === 3 && "ambient-bubble-green",
          )}
          style={{
            left: b.left,
            width: b.size,
            height: b.size,
            animationDelay: b.delay,
            animationDuration: b.duration,
          }}
        />
      ))}
    </div>
  );
}

/* ------------------------------ Poussières ------------------------------ */

function DustMotes() {
  const motes = useMemo(() => dustMotes, []);
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {motes.map((mote, index) => (
        <span
          key={index}
          className={cn("dust-mote", mote.hue === 1 && "dust-violet", mote.hue === 2 && "dust-vert")}
          style={{
            left: mote.left,
            top: mote.top,
            width: mote.size,
            height: mote.size,
            animationDelay: mote.delay,
            animationDuration: mote.duration,
          }}
        />
      ))}
    </div>
  );
}
