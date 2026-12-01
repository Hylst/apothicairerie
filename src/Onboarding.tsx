/*
 * Onboarding narratif : quatre scènes pour entrer dans la boutique.
 * Créé par Hylst : Geoffroy.
 */

import { useEffect, useState } from "react";

import { playSfx } from "./audio";
import { cn } from "./utils/cn";

type Scene = {
  id: string;
  emoji: string;
  title: string;
  text: string;
  hint: string;
  visual: "door" | "key" | "shelf" | "cat";
};

const SCENES: Scene[] = [
  {
    id: "door",
    emoji: "🌙",
    title: "Une porte sous la lune",
    text: "Il est minuit moins le quart, et vous voilà devant une porte que personne d'autre ne semble voir. Au-dessus, une enseigne grince doucement : « Apothicairerie de Racine-de-Lune, entrez sans bruit, les fioles dorment d'un œil ».",
    hint: "Frappez trois fois",
    visual: "door",
  },
  {
    id: "key",
    emoji: "🗝️",
    title: "Une clé qui ne vous appartient pas",
    text: "Sous le paillasson tressé de menthe-lune, une vieille clé en cuivre attend. Elle est tiède, comme si quelqu'un venait de la poser. Vous la glissez dans la serrure : un déclic, puis un parfum de cire d'abeilles et de mystère.",
    hint: "Tournez doucement",
    visual: "key",
  },
  {
    id: "shelf",
    emoji: "🕯️",
    title: "Les étagères respirent",
    text: "À l'intérieur, tout est rangé par rayons : Herbes & Simples en haut, Potions & Élixirs au milieu, L'Atelier de Maître Hylst tout en bas. Les fioles murmurent en cadence. Une bougie noire s'incline poliment vers vous.",
    hint: "Touchez ce qui vous appelle",
    visual: "shelf",
  },
  {
    id: "cat",
    emoji: "🐈‍⬛",
    title: "Grimoire vous a vu",
    text: "Un chat noir sort de derrière les bocaux. Il s'appelle Grimoire, il connaît toutes les recettes par cœur, et il refuse de les vendre par principe. Il vous fait un clin d'œil : bienvenue, vous êtes un·e client·e officiel·le. Le registre attend 33 découvertes, une par objet touché.",
    hint: "Entrez dans la boutique",
    visual: "cat",
  },
];

export function Onboarding({ onComplete }: { onComplete: () => void }) {
  const [index, setIndex] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    playSfx("chime");
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLeaving(true);
        window.setTimeout(onComplete, 400);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onComplete]);

  const scene = SCENES[index];
  const isLast = index === SCENES.length - 1;

  const next = () => {
    if (isLast) {
      playSfx("page");
      setLeaving(true);
      window.setTimeout(onComplete, 700);
    } else {
      playSfx(index === 0 ? "wood" : index === 1 ? "clink" : "page");
      setIndex((i) => i + 1);
    }
  };

  const skip = () => {
    playSfx("herb");
    setLeaving(true);
    window.setTimeout(onComplete, 500);
  };

  return (
    <div className={cn("onboarding-root", leaving && "onboarding-leaving")} role="dialog" aria-modal="true" aria-label="Bienvenue à l'Apothicairerie">
      <div className="onboarding-backdrop" aria-hidden="true" />
      <OnboardingStars />
      <div className="onboarding-card" key={scene.id}>
        <div className="onboarding-progress" aria-hidden="true">
          {SCENES.map((s, i) => (
            <span key={s.id} className={cn("onboarding-dot", i <= index && "onboarding-dot-active")} />
          ))}
        </div>

        <div className="onboarding-crest" aria-hidden="true">
          <span className="onboarding-crest-line" />
          <span className="onboarding-crest-symbol">❦</span>
          <span className="onboarding-crest-line" />
        </div>

        <OnboardingVisual kind={scene.visual} />

        <p className="onboarding-eyebrow">
          Scène {index + 1} sur {SCENES.length} · {scene.emoji}
        </p>
        <h2 className="onboarding-title">{scene.title}</h2>
        <p className="onboarding-text">{scene.text}</p>

        <div className="onboarding-actions">
          <button type="button" className="onboarding-skip" onClick={skip}>
            Passer
          </button>
          <button type="button" className="onboarding-next" onClick={next}>
            <span>{scene.hint}</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </div>
  );
}

function OnboardingVisual({ kind }: { kind: Scene["visual"] }) {
  if (kind === "door") {
    return (
      <div className="ob-visual ob-door" aria-hidden="true">
        <div className="ob-door-frame">
          <div className="ob-door-panel">
            <span className="ob-door-knob" />
            <span className="ob-door-window">
              <span className="ob-door-cross-h" />
              <span className="ob-door-cross-v" />
            </span>
          </div>
        </div>
        <span className="ob-door-glow" />
      </div>
    );
  }
  if (kind === "key") {
    return (
      <div className="ob-visual ob-key" aria-hidden="true">
        <div className="ob-key-shape">
          <span className="ob-key-bow" />
          <span className="ob-key-shaft" />
          <span className="ob-key-tooth ob-key-tooth-1" />
          <span className="ob-key-tooth ob-key-tooth-2" />
        </div>
        <span className="ob-key-shine" />
      </div>
    );
  }
  if (kind === "shelf") {
    return (
      <div className="ob-visual ob-shelf" aria-hidden="true">
        <div className="ob-shelf-bg" />
        <div className="ob-shelf-row">
          <span className="ob-mini-jar" style={{ background: "#d8edf2" }} />
          <span className="ob-mini-herb" style={{ background: "#b9f6d0" }} />
          <span className="ob-mini-jar" style={{ background: "#b7794a" }} />
        </div>
        <div className="ob-shelf-plank" />
        <div className="ob-shelf-row">
          <span className="ob-mini-bottle" style={{ background: "#9f6cff" }} />
          <span className="ob-mini-candle" />
          <span className="ob-mini-bottle" style={{ background: "#52e08c" }} />
          <span className="ob-mini-bottle" style={{ background: "#63d6ff" }} />
        </div>
        <div className="ob-shelf-plank" />
      </div>
    );
  }
  return (
    <div className="ob-visual ob-cat" aria-hidden="true">
      <div className="ob-cat-body">
        <span className="ob-cat-ear ob-cat-ear-l" />
        <span className="ob-cat-ear ob-cat-ear-r" />
        <span className="ob-cat-head">
          <span className="ob-cat-eye ob-cat-eye-l" />
          <span className="ob-cat-eye ob-cat-eye-r" />
          <span className="ob-cat-nose" />
          <span className="ob-cat-whisker ob-cat-whisker-l1" />
          <span className="ob-cat-whisker ob-cat-whisker-l2" />
          <span className="ob-cat-whisker ob-cat-whisker-r1" />
          <span className="ob-cat-whisker ob-cat-whisker-r2" />
        </span>
        <span className="ob-cat-tail" />
      </div>
      <span className="ob-cat-glow" />
    </div>
  );
}

function OnboardingStars() {
  const stars = Array.from({ length: 24 }, (_, i) => ({
    id: i,
    left: `${(i * 37) % 100}%`,
    top: `${(i * 53) % 100}%`,
    delay: `${(i % 6) * 0.4}s`,
  }));
  return (
    <div className="onboarding-stars" aria-hidden="true">
      {stars.map((s) => (
        <span
          key={s.id}
          className="onboarding-star"
          style={{ left: s.left, top: s.top, animationDelay: s.delay }}
        />
      ))}
    </div>
  );
}
