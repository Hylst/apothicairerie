/*
 * Effets visuels au clic - un effet sur-mesure par type d'objet.
 * Particules, ondes, runes, feuilles, cœurs, étincelles…
 * Créé par Hylst - Geoffroy.
 */

import { useEffect, useMemo, useState } from "react";

export type FxKind =
  | "potion-violet"
  | "potion-amber"
  | "potion-emerald"
  | "potion-blue"
  | "jar-powder"
  | "jar-roots"
  | "jar-petals"
  | "herb-mint"
  | "herb-rue"
  | "herb-thyme"
  | "candle"
  | "book"
  | "mortar"
  | "drawer"
  | "cat"
  | "labels"
  | "alambic"
  | "balance"
  | "spark"
  | "ink"
  | "sand"
  | "crystal"
  | "bell";

export type FxEvent = {
  id: number;
  kind: FxKind;
  x: number;
  y: number;
};

type Particle = {
  id: number;
  type: string;
  style: React.CSSProperties;
  content?: string;
};

const RUNES = ["✦", "✧", "⚝", "❋", "✺", "☽", "♆"];
const LEAVES = ["🌿", "🍃", "☘"];
const HEARTS = ["♡", "♥", "❦"];

let particleId = 0;

function buildParticles(kind: FxKind): Particle[] {
  const next = (): number => {
    particleId += 1;
    return particleId;
  };

  switch (kind) {
    case "potion-violet":
    case "potion-amber":
    case "potion-emerald":
    case "potion-blue": {
      const color =
        kind === "potion-violet"
          ? "#c79bff"
          : kind === "potion-amber"
            ? "#ffc46b"
            : kind === "potion-emerald"
              ? "#7cf2a5"
              : "#7adcff";
      const glow =
        kind === "potion-violet"
          ? "rgba(199, 155, 255, 0.85)"
          : kind === "potion-amber"
            ? "rgba(255, 196, 107, 0.85)"
            : kind === "potion-emerald"
              ? "rgba(124, 242, 165, 0.85)"
              : "rgba(122, 220, 255, 0.85)";
      const particles: Particle[] = [];
      // Onde de choc
      particles.push({
        id: next(),
        type: "fx-shock",
        style: {
          background: `radial-gradient(circle, ${glow}, transparent 70%)`,
          borderColor: color,
        } as React.CSSProperties,
      });
      // Éclat central
      particles.push({
        id: next(),
        type: "fx-burst",
        style: {
          background: `radial-gradient(circle, white 0%, ${color} 35%, transparent 70%)`,
        } as React.CSSProperties,
      });
      // Gouttelettes pulvérisées
      for (let i = 0; i < 14; i += 1) {
        const angle = (i / 14) * Math.PI * 2;
        const dist = 60 + Math.random() * 50;
        particles.push({
          id: next(),
          type: "fx-droplet",
          style: {
            ["--dx" as string]: `${Math.cos(angle) * dist}px`,
            ["--dy" as string]: `${Math.sin(angle) * dist}px`,
            background: color,
            boxShadow: `0 0 10px ${glow}`,
            animationDelay: `${i * 8}ms`,
          } as React.CSSProperties,
        });
      }
      // Étincelles scintillantes
      for (let i = 0; i < 8; i += 1) {
        const angle = Math.random() * Math.PI * 2;
        const dist = 30 + Math.random() * 80;
        particles.push({
          id: next(),
          type: "fx-spark",
          style: {
            ["--dx" as string]: `${Math.cos(angle) * dist}px`,
            ["--dy" as string]: `${Math.sin(angle) * dist}px`,
            color,
            animationDelay: `${i * 40}ms`,
          } as React.CSSProperties,
          content: RUNES[i % RUNES.length],
        });
      }
      return particles;
    }

    case "jar-powder": {
      const particles: Particle[] = [];
      particles.push({
        id: next(),
        type: "fx-shock",
        style: {
          background: "radial-gradient(circle, rgba(216, 237, 242, 0.7), transparent 70%)",
          borderColor: "#d8edf2",
        } as React.CSSProperties,
      });
      for (let i = 0; i < 22; i += 1) {
        const angle = Math.random() * Math.PI * 2;
        const dist = 30 + Math.random() * 70;
        particles.push({
          id: next(),
          type: "fx-stardust",
          style: {
            ["--dx" as string]: `${Math.cos(angle) * dist}px`,
            ["--dy" as string]: `${Math.sin(angle) * dist - 20}px`,
            animationDelay: `${i * 18}ms`,
          } as React.CSSProperties,
        });
      }
      return particles;
    }

    case "jar-roots": {
      const particles: Particle[] = [];
      particles.push({
        id: next(),
        type: "fx-shock",
        style: {
          background: "radial-gradient(circle, rgba(183, 121, 74, 0.5), transparent 70%)",
          borderColor: "#b7794a",
        } as React.CSSProperties,
      });
      // Brindilles qui s'éparpillent
      for (let i = 0; i < 8; i += 1) {
        const angle = (i / 8) * Math.PI * 2 + Math.random() * 0.4;
        const dist = 40 + Math.random() * 60;
        particles.push({
          id: next(),
          type: "fx-twig",
          style: {
            ["--dx" as string]: `${Math.cos(angle) * dist}px`,
            ["--dy" as string]: `${Math.sin(angle) * dist}px`,
            ["--rot" as string]: `${Math.random() * 720 - 360}deg`,
            animationDelay: `${i * 30}ms`,
          } as React.CSSProperties,
        });
      }
      return particles;
    }

    case "jar-petals": {
      const particles: Particle[] = [];
      particles.push({
        id: next(),
        type: "fx-shock",
        style: {
          background: "radial-gradient(circle, rgba(216, 91, 107, 0.55), transparent 70%)",
          borderColor: "#d85b6b",
        } as React.CSSProperties,
      });
      for (let i = 0; i < 16; i += 1) {
        const angle = Math.random() * Math.PI * 2;
        const dist = 40 + Math.random() * 80;
        particles.push({
          id: next(),
          type: "fx-petal",
          style: {
            ["--dx" as string]: `${Math.cos(angle) * dist}px`,
            ["--dy" as string]: `${Math.sin(angle) * dist - 30}px`,
            ["--rot" as string]: `${Math.random() * 540 - 270}deg`,
            animationDelay: `${i * 20}ms`,
          } as React.CSSProperties,
        });
      }
      return particles;
    }

    case "herb-mint":
    case "herb-rue":
    case "herb-thyme": {
      const color =
        kind === "herb-mint" ? "#b9f6d0" : kind === "herb-rue" ? "#cad7ff" : "#98c7ff";
      const particles: Particle[] = [];
      particles.push({
        id: next(),
        type: "fx-shock",
        style: {
          background: `radial-gradient(circle, ${color}66, transparent 70%)`,
          borderColor: color,
        } as React.CSSProperties,
      });
      for (let i = 0; i < 14; i += 1) {
        const angle = Math.random() * Math.PI * 2;
        const dist = 40 + Math.random() * 80;
        particles.push({
          id: next(),
          type: "fx-leaf",
          style: {
            ["--dx" as string]: `${Math.cos(angle) * dist}px`,
            ["--dy" as string]: `${Math.sin(angle) * dist - 20}px`,
            ["--rot" as string]: `${Math.random() * 720 - 360}deg`,
            color,
            animationDelay: `${i * 30}ms`,
          } as React.CSSProperties,
          content: LEAVES[i % LEAVES.length],
        });
      }
      return particles;
    }

    case "candle": {
      const particles: Particle[] = [];
      particles.push({
        id: next(),
        type: "fx-shock",
        style: {
          background: "radial-gradient(circle, rgba(255, 178, 75, 0.75), transparent 70%)",
          borderColor: "#ffb24b",
        } as React.CSSProperties,
      });
      // Étincelles montantes
      for (let i = 0; i < 18; i += 1) {
        const offset = (Math.random() - 0.5) * 60;
        particles.push({
          id: next(),
          type: "fx-ember",
          style: {
            ["--dx" as string]: `${offset}px`,
            ["--dy" as string]: `${-80 - Math.random() * 60}px`,
            animationDelay: `${i * 25}ms`,
          } as React.CSSProperties,
        });
      }
      return particles;
    }

    case "spark": {
      const particles: Particle[] = [];
      particles.push({
        id: next(),
        type: "fx-shock",
        style: {
          background: "radial-gradient(circle, rgba(255, 245, 168, 0.85), transparent 70%)",
          borderColor: "#fff5a8",
        } as React.CSSProperties,
      });
      for (let i = 0; i < 12; i += 1) {
        const angle = (i / 12) * Math.PI * 2;
        const dist = 30 + Math.random() * 60;
        particles.push({
          id: next(),
          type: "fx-spark",
          style: {
            ["--dx" as string]: `${Math.cos(angle) * dist}px`,
            ["--dy" as string]: `${Math.sin(angle) * dist - 30}px`,
            color: i % 2 === 0 ? "#fff5a8" : "#ffd580",
            animationDelay: `${i * 35}ms`,
          } as React.CSSProperties,
          content: i % 3 === 0 ? "✦" : i % 3 === 1 ? "✧" : "✺",
        });
      }
      return particles;
    }

    case "book": {
      const particles: Particle[] = [];
      particles.push({
        id: next(),
        type: "fx-shock",
        style: {
          background: "radial-gradient(circle, rgba(255, 229, 162, 0.7), transparent 70%)",
          borderColor: "#ffe5a2",
        } as React.CSSProperties,
      });
      // Runes qui s'envolent en spirale
      for (let i = 0; i < 10; i += 1) {
        const angle = (i / 10) * Math.PI * 2;
        const dist = 70 + i * 6;
        particles.push({
          id: next(),
          type: "fx-rune-fly",
          style: {
            ["--dx" as string]: `${Math.cos(angle) * dist}px`,
            ["--dy" as string]: `${Math.sin(angle) * dist - 30}px`,
            ["--rot" as string]: `${Math.random() * 360}deg`,
            animationDelay: `${i * 50}ms`,
          } as React.CSSProperties,
          content: RUNES[i % RUNES.length],
        });
      }
      // Pages qui tourbillonnent
      for (let i = 0; i < 4; i += 1) {
        const angle = (i / 4) * Math.PI * 2 + 0.4;
        particles.push({
          id: next(),
          type: "fx-page-fly",
          style: {
            ["--dx" as string]: `${Math.cos(angle) * 90}px`,
            ["--dy" as string]: `${Math.sin(angle) * 60 - 20}px`,
            ["--rot" as string]: `${Math.random() * 540 - 270}deg`,
            animationDelay: `${i * 80}ms`,
          } as React.CSSProperties,
        });
      }
      return particles;
    }

    case "mortar": {
      const particles: Particle[] = [];
      particles.push({
        id: next(),
        type: "fx-shock",
        style: {
          background: "radial-gradient(circle, rgba(121, 255, 146, 0.7), transparent 70%)",
          borderColor: "#79ff92",
        } as React.CSSProperties,
      });
      // Nuage de poudre verte
      for (let i = 0; i < 24; i += 1) {
        const angle = Math.random() * Math.PI * 2;
        const dist = 30 + Math.random() * 90;
        particles.push({
          id: next(),
          type: "fx-spice",
          style: {
            ["--dx" as string]: `${Math.cos(angle) * dist}px`,
            ["--dy" as string]: `${Math.sin(angle) * dist - 40}px`,
            background: i % 3 === 0 ? "#79ff92" : i % 3 === 1 ? "#a5e0c0" : "#d4f5b2",
            animationDelay: `${i * 12}ms`,
          } as React.CSSProperties,
        });
      }
      return particles;
    }

    case "drawer": {
      const particles: Particle[] = [];
      particles.push({
        id: next(),
        type: "fx-shock",
        style: {
          background: "radial-gradient(circle, rgba(209, 162, 86, 0.55), transparent 70%)",
          borderColor: "#d1a256",
        } as React.CSSProperties,
      });
      for (let i = 0; i < 6; i += 1) {
        const angle = (i / 6) * Math.PI * 2;
        const dist = 50;
        particles.push({
          id: next(),
          type: "fx-cork",
          style: {
            ["--dx" as string]: `${Math.cos(angle) * dist}px`,
            ["--dy" as string]: `${Math.sin(angle) * dist}px`,
            ["--rot" as string]: `${Math.random() * 540}deg`,
            animationDelay: `${i * 50}ms`,
          } as React.CSSProperties,
        });
      }
      return particles;
    }

    case "cat": {
      const particles: Particle[] = [];
      particles.push({
        id: next(),
        type: "fx-shock",
        style: {
          background: "radial-gradient(circle, rgba(255, 213, 92, 0.55), transparent 70%)",
          borderColor: "#ffd55c",
        } as React.CSSProperties,
      });
      for (let i = 0; i < 8; i += 1) {
        const offset = (Math.random() - 0.5) * 80;
        particles.push({
          id: next(),
          type: "fx-heart",
          style: {
            ["--dx" as string]: `${offset}px`,
            ["--dy" as string]: `${-70 - Math.random() * 60}px`,
            animationDelay: `${i * 80}ms`,
          } as React.CSSProperties,
          content: HEARTS[i % HEARTS.length],
        });
      }
      return particles;
    }

    case "labels": {
      const particles: Particle[] = [];
      particles.push({
        id: next(),
        type: "fx-shock",
        style: {
          background: "radial-gradient(circle, rgba(240, 215, 148, 0.6), transparent 70%)",
          borderColor: "#f0d794",
        } as React.CSSProperties,
      });
      for (let i = 0; i < 10; i += 1) {
        const angle = Math.random() * Math.PI * 2;
        const dist = 40 + Math.random() * 60;
        particles.push({
          id: next(),
          type: "fx-paper",
          style: {
            ["--dx" as string]: `${Math.cos(angle) * dist}px`,
            ["--dy" as string]: `${Math.sin(angle) * dist - 20}px`,
            ["--rot" as string]: `${Math.random() * 540 - 270}deg`,
            animationDelay: `${i * 40}ms`,
          } as React.CSSProperties,
        });
      }
      return particles;
    }

    case "alambic": {
      const particles: Particle[] = [];
      particles.push({
        id: next(),
        type: "fx-shock",
        style: {
          background: "radial-gradient(circle, rgba(159, 220, 255, 0.7), transparent 70%)",
          borderColor: "#9fdcff",
        } as React.CSSProperties,
      });
      for (let i = 0; i < 12; i += 1) {
        const offset = (Math.random() - 0.5) * 70;
        particles.push({
          id: next(),
          type: "fx-vapor",
          style: {
            ["--dx" as string]: `${offset}px`,
            ["--dy" as string]: `${-90 - Math.random() * 50}px`,
            animationDelay: `${i * 50}ms`,
          } as React.CSSProperties,
        });
      }
      return particles;
    }

    case "balance": {
      const particles: Particle[] = [];
      particles.push({
        id: next(),
        type: "fx-shock",
        style: {
          background: "radial-gradient(circle, rgba(255, 213, 128, 0.6), transparent 70%)",
          borderColor: "#ffd580",
        } as React.CSSProperties,
      });
      for (let i = 0; i < 12; i += 1) {
        const angle = Math.random() * Math.PI * 2;
        const dist = 40 + Math.random() * 50;
        particles.push({
          id: next(),
          type: "fx-coin",
          style: {
            ["--dx" as string]: `${Math.cos(angle) * dist}px`,
            ["--dy" as string]: `${Math.sin(angle) * dist - 10}px`,
            ["--rot" as string]: `${Math.random() * 720}deg`,
            animationDelay: `${i * 30}ms`,
          } as React.CSSProperties,
        });
      }
      return particles;
    }

    case "ink": {
      const particles: Particle[] = [];
      particles.push({
        id: next(),
        type: "fx-shock",
        style: {
          background: "radial-gradient(circle, rgba(90, 50, 120, 0.6), transparent 70%)",
          borderColor: "#8a5cb0",
        } as React.CSSProperties,
      });
      for (let i = 0; i < 16; i += 1) {
        const angle = Math.random() * Math.PI * 2;
        const dist = 30 + Math.random() * 80;
        particles.push({
          id: next(),
          type: "fx-ink-drop",
          style: {
            ["--dx" as string]: `${Math.cos(angle) * dist}px`,
            ["--dy" as string]: `${Math.sin(angle) * dist}px`,
            animationDelay: `${i * 25}ms`,
          } as React.CSSProperties,
        });
      }
      // Quelques plumes qui s'envolent
      for (let i = 0; i < 4; i += 1) {
        const offset = (Math.random() - 0.5) * 120;
        particles.push({
          id: next(),
          type: "fx-feather",
          style: {
            ["--dx" as string]: `${offset}px`,
            ["--dy" as string]: `${-60 - Math.random() * 50}px`,
            ["--rot" as string]: `${Math.random() * 540 - 270}deg`,
            animationDelay: `${i * 100}ms`,
          } as React.CSSProperties,
          content: "🪶",
        });
      }
      return particles;
    }

    case "sand": {
      const particles: Particle[] = [];
      particles.push({
        id: next(),
        type: "fx-shock",
        style: {
          background: "radial-gradient(circle, rgba(255, 213, 128, 0.65), transparent 70%)",
          borderColor: "#ffd580",
        } as React.CSSProperties,
      });
      // Éclat de temps
      particles.push({
        id: next(),
        type: "fx-burst",
        style: {
          background: "radial-gradient(circle, rgba(255, 240, 200, 0.9), rgba(255, 200, 100, 0.5) 40%, transparent 70%)",
        } as React.CSSProperties,
      });
      for (let i = 0; i < 28; i += 1) {
        const angle = Math.random() * Math.PI * 2;
        const dist = 20 + Math.random() * 90;
        particles.push({
          id: next(),
          type: "fx-sand-grain",
          style: {
            ["--dx" as string]: `${Math.cos(angle) * dist}px`,
            ["--dy" as string]: `${Math.sin(angle) * dist + 10}px`,
            animationDelay: `${i * 14}ms`,
          } as React.CSSProperties,
        });
      }
      return particles;
    }

    case "crystal": {
      const particles: Particle[] = [];
      particles.push({
        id: next(),
        type: "fx-shock",
        style: {
          background: "radial-gradient(circle, rgba(200, 230, 255, 0.7), transparent 70%)",
          borderColor: "#c8e6ff",
        } as React.CSSProperties,
      });
      particles.push({
        id: next(),
        type: "fx-burst",
        style: {
          background: "radial-gradient(circle, rgba(255, 255, 255, 0.95), rgba(180, 220, 255, 0.4) 50%, transparent 75%)",
        } as React.CSSProperties,
      });
      for (let i = 0; i < 12; i += 1) {
        const angle = (i / 12) * Math.PI * 2;
        const dist = 50 + Math.random() * 40;
        particles.push({
          id: next(),
          type: "fx-crystal-shard",
          style: {
            ["--dx" as string]: `${Math.cos(angle) * dist}px`,
            ["--dy" as string]: `${Math.sin(angle) * dist}px`,
            ["--rot" as string]: `${Math.random() * 360}deg`,
            animationDelay: `${i * 35}ms`,
          } as React.CSSProperties,
        });
      }
      return particles;
    }

    case "bell": {
      const particles: Particle[] = [];
      particles.push({
        id: next(),
        type: "fx-shock",
        style: {
          background: "radial-gradient(circle, rgba(255, 220, 140, 0.7), transparent 70%)",
          borderColor: "#ffd580",
        } as React.CSSProperties,
      });
      // Anneaux sonores concentriques
      for (let i = 0; i < 4; i += 1) {
        particles.push({
          id: next(),
          type: "fx-bell-ring",
          style: {
            borderColor: "rgba(255, 213, 128, 0.7)",
            animationDelay: `${i * 140}ms`,
          } as React.CSSProperties,
        });
      }
      // Notes musicales
      for (let i = 0; i < 6; i += 1) {
        const offset = (Math.random() - 0.5) * 100;
        particles.push({
          id: next(),
          type: "fx-music-note",
          style: {
            ["--dx" as string]: `${offset}px`,
            ["--dy" as string]: `${-70 - Math.random() * 40}px`,
            animationDelay: `${i * 80}ms`,
          } as React.CSSProperties,
          content: ["♪", "♫", "♬"][i % 3],
        });
      }
      return particles;
    }

    default:
      return [];
  }
}

export function ClickFXLayer({ events, onComplete }: { events: FxEvent[]; onComplete: (id: number) => void }) {
  return (
    <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden" aria-hidden="true">
      {events.map((event) => (
        <ClickFXBurst key={event.id} event={event} onComplete={() => onComplete(event.id)} />
      ))}
    </div>
  );
}

function ClickFXBurst({ event, onComplete }: { event: FxEvent; onComplete: () => void }) {
  const particles = useMemo(() => buildParticles(event.kind), [event.kind]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => setMounted(true));
    const timer = window.setTimeout(onComplete, 2400);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
  }, [onComplete]);

  return (
    <div
      className="fx-anchor"
      style={{ left: event.x, top: event.y, opacity: mounted ? 1 : 0 }}
    >
      {particles.map((p) => (
        <span key={p.id} className={p.type} style={p.style}>
          {p.content}
        </span>
      ))}
    </div>
  );
}
