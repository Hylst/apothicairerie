/*
 * Grimoire, le chat gardien - en bas de page, fixe, regarde le curseur.
 * Ronronne au survol. Parle au clic.
 * Créé par Hylst - Geoffroy.
 */

import { useEffect, useMemo, useRef, useState } from "react";

import { playSfx } from "./audio";
import { cn } from "./utils/cn";

const CAT_PURRS = [
  "Prrrrrrrr…",
  "…vous m'avez caressé là où ça gratte.",
  "Un·e client·e. Enfin.",
  "Le grimoire dort. Moi aussi, en principe.",
  "J'ai vu des choses. Dans les bocaux.",
  "Maître Hylst me dit : « Grimoire, parle moins fort. » Je ne parle pas. Je ronronne.",
  "Il paraît que la Belladone fredonne. Je ne l'ai jamais entendue. Je boude.",
  "Le sablier compte le temps. Moi, je le griffe.",
  "Touchez la cloche, s'il vous plaît. J'aime bien ce bruit.",
  "Ne touchez pas au pendule. Il est susceptible.",
];

type EyeOffset = { x: number; y: number };

export function GrimoireChat() {
  const catRef = useRef<HTMLDivElement | null>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);
  const [sleeping, setSleeping] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [hidden, setHidden] = useState(false);
  const messageIndexRef = useRef(0);
  const purrTimerRef = useRef<number | null>(null);
  const idleTimerRef = useRef<number | null>(null);

  // Suivi du curseur
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      setMouse({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, []);

  // Mise en sommeil après inactivité de curseur
  useEffect(() => {
    if (idleTimerRef.current !== null) window.clearTimeout(idleTimerRef.current);
    setSleeping(false);
    idleTimerRef.current = window.setTimeout(() => {
      setSleeping(true);
    }, 14000);
    return () => {
      if (idleTimerRef.current !== null) window.clearTimeout(idleTimerRef.current);
    };
  }, [mouse.x, mouse.y]);

  // Calcul de l'angle des yeux vers le curseur
  const eyeOffset = useMemo<EyeOffset>(() => {
    if (!catRef.current) return { x: 0, y: 0 };
    if (sleeping) return { x: 0, y: 1 };
    const rect = catRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height * 0.38; // centre des yeux
    const dx = mouse.x - cx;
    const dy = mouse.y - cy;
    const dist = Math.hypot(dx, dy);
    if (dist < 1) return { x: 0, y: 0 };
    const max = 3; // déplacement maximum des pupilles
    const nx = (dx / dist) * Math.min(max, dist / 80);
    const ny = (dy / dist) * Math.min(max, dist / 80);
    return { x: nx, y: ny };
  }, [mouse.x, mouse.y, sleeping]);

  // Ronronnement au survol
  useEffect(() => {
    if (hovered && !sleeping) {
      playSfx("purr");
      if (purrTimerRef.current !== null) window.clearInterval(purrTimerRef.current);
      purrTimerRef.current = window.setInterval(() => {
        playSfx("purr");
      }, 1600);
    } else if (purrTimerRef.current !== null) {
      window.clearInterval(purrTimerRef.current);
      purrTimerRef.current = null;
    }
    return () => {
      if (purrTimerRef.current !== null) window.clearInterval(purrTimerRef.current);
    };
  }, [hovered, sleeping]);

  const handleClick = () => {
    if (sleeping) {
      setSleeping(false);
      setMessage("Miaou ! …pardon. Je rêvais d'un poisson-lune.");
    } else {
      const msg = CAT_PURRS[messageIndexRef.current % CAT_PURRS.length];
      messageIndexRef.current += 1;
      setMessage(msg);
      playSfx("purr");
    }
    window.setTimeout(() => setMessage(null), 5000);
  };

  return (
    <div className={cn("grimoire-cat-anchor", hidden && "grimoire-cat-hidden")} ref={catRef}>
      <button
        type="button"
        className="grimoire-hide-btn"
        onClick={() => {
          playSfx("herb");
          setHidden((h) => !h);
        }}
        aria-label={hidden ? "Appeler Grimoire le chat" : "Cacher Grimoire le chat"}
      >
        {hidden ? "👁️ Montrer Grimoire" : "✕ Cacher"}
      </button>

      {!hidden && message && (
        <div className="grimoire-speech">
          <span className="grimoire-speech-text">{message}</span>
          <span className="grimoire-speech-tail" aria-hidden="true" />
        </div>
      )}

      <button
        type="button"
        className={cn("grimoire-cat", hovered && "grimoire-cat-hover", sleeping && "grimoire-cat-sleep")}
        onClick={handleClick}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        aria-label="Grimoire, le chat gardien"
        tabIndex={hidden ? -1 : 0}
      >
        <div className="grimoire-cat-scene" aria-hidden="true">
          {/* Aura */}
          <span className="grimoire-aura" />

          {/* Queue (derrière) */}
          <span className="grimoire-tail" />

          {/* Corps */}
          <div className="grimoire-body">
            <span className="grimoire-paw paw-fl" />
            <span className="grimoire-paw paw-fr" />
            <span className="grimoire-chest" />
          </div>

          {/* Tête */}
          <div className="grimoire-head">
            <span className="grimoire-ear ear-l" />
            <span className="grimoire-ear ear-r" />
            <span className="grimoire-ear-inner ear-inner-l" />
            <span className="grimoire-ear-inner ear-inner-r" />

            {/* Yeux */}
            <span className="grimoire-eye eye-l">
              <span
                className="grimoire-pupil"
                style={{ transform: `translate(${eyeOffset.x}px, ${eyeOffset.y}px)` }}
              />
            </span>
            <span className="grimoire-eye eye-r">
              <span
                className="grimoire-pupil"
                style={{ transform: `translate(${eyeOffset.x}px, ${eyeOffset.y}px)` }}
              />
            </span>

            {/* Nez et bouche */}
            <span className="grimoire-nose" />
            <span className="grimoire-mouth" />

            {/* Moustaches */}
            <span className="grimoire-whisker whisker-l1" />
            <span className="grimoire-whisker whisker-l2" />
            <span className="grimoire-whisker whisker-l3" />
            <span className="grimoire-whisker whisker-r1" />
            <span className="grimoire-whisker whisker-r2" />
            <span className="grimoire-whisker whisker-r3" />
          </div>

          {/* Cœur de ronronnement */}
          {hovered && !sleeping && (
            <>
              <span className="grimoire-purr-heart grimoire-purr-heart-1">♥</span>
              <span className="grimoire-purr-heart grimoire-purr-heart-2">♥</span>
              <span className="grimoire-purr-heart grimoire-purr-heart-3">♥</span>
            </>
          )}

          {/* Z's de sommeil */}
          {sleeping && (
            <>
              <span className="grimoire-z z-1">z</span>
              <span className="grimoire-z z-2">z</span>
              <span className="grimoire-z z-3">z</span>
            </>
          )}
        </div>

        <span className="grimoire-label">Grimoire · chat gardien</span>
      </button>
    </div>
  );
}
