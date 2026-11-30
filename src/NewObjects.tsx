/*
 * Articles enchantés de qualité pour l'apothicairerie.
 * Chaque objet a ses graphismes CSS soignés et son histoire unique.
 * Créé par Hylst — Geoffroy.
 */

import { type MouseEvent, type ReactNode } from "react";

import { type FxKind } from "./ClickFX";
import { cn } from "./utils/cn";

export type Story = {
  id: string;
  title: string;
  text: string;
  category: string;
};

export type SfxName = "clink" | "page" | "bubble" | "spark" | "chime" | "grind" | "herb" | "wood" | "purr";

export type InspectPayload = {
  story: Story;
  sfx: SfxName;
  fx: FxKind;
};

export type InspectHandler = (payload: InspectPayload, event: MouseEvent<HTMLButtonElement>) => void;

type ObjectProps = {
  onInspect: InspectHandler;
  discovered: Set<string>;
};

function ObjectCaption({ children, found }: { children: ReactNode; found: boolean }) {
  return (
    <span className="mt-2 flex items-center gap-1.5 font-serif text-xs text-[#dbc184] transition group-hover:text-[#fff4bd] group-focus-visible:text-[#fff4bd]">
      <span className={cn("discovery-mark", found && "discovery-mark-found")} aria-hidden="true">
        {found ? "✓" : ""}
      </span>
      {children}
    </span>
  );
}

function fire(
  payload: { story: Story; sfx: SfxName; fx: FxKind },
  e: MouseEvent<HTMLButtonElement>,
  onInspect: InspectHandler,
) {
  onInspect(payload as Parameters<InspectHandler>[0], e);
}

/* ================================================================
   ENCRIER DE HIBOU & PLUME
   ================================================================ */

const OWL_STORY: Story = {
  id: "owl-ink",
  category: "Herbes & Simples",
  title: "Encrier de hibou — plume d'écriture enchantée",
  text: "L'encre sent la pluie d'automne et le papier vieilli. La plume, elle, écrit toute seule dès qu'on lui tourne le dos — des poèmes, des adresses, et parfois une recette qu'on n'a pas demandée. Ne pas la laisser près d'un contrat.",
};

export function OwlInkwell({ onInspect, discovered }: ObjectProps) {
  const found = discovered.has(OWL_STORY.id);
  return (
    <button
      type="button"
      className={cn("object-button group flex min-w-[7rem] flex-col items-center justify-end outline-none", found && "is-discovered")}
      onClick={(e) => fire({ story: OWL_STORY, sfx: "spark", fx: "ink" }, e, onInspect)}
      aria-label="Examiner l'encrier de hibou"
    >
      <div className="owl-scene relative h-36 w-28" aria-hidden="true">
        <span className="owl-feather feather-1" />
        <span className="owl-feather feather-2" />
        <span className="owl-feather feather-3" />
        <div className="owl-inkwell">
          <span className="owl-ink-surface" />
          <span className="owl-ink-drip" />
          <span className="owl-inkwell-label font-serif">ENCRE</span>
        </div>
        <span className="owl-ink-glow" />
      </div>
      <ObjectCaption found={found}>Encrier de hibou</ObjectCaption>
    </button>
  );
}

/* ================================================================
   CLOCHE D'APPEL
   ================================================================ */

const BELL_STORY: Story = {
  id: "counter-bell",
  category: "Herbes & Simples",
  title: "Cloche de comptoir — le seul appel entendu",
  text: "Son tintement traverse les murs, les étagères et parfois le temps lui-même. Maître Hylst l'entend jusque dans ses rêves ; Grimoire, lui, fait semblant de dormir. Trois coups pour une commande, deux pour un conseil, un seul pour dire merci.",
};

export function CounterBell({ onInspect, discovered }: ObjectProps) {
  const found = discovered.has(BELL_STORY.id);
  return (
    <button
      type="button"
      className={cn("object-button group flex min-w-[7rem] flex-col items-center justify-end outline-none", found && "is-discovered")}
      onClick={(e) => fire({ story: BELL_STORY, sfx: "chime", fx: "bell" }, e, onInspect)}
      aria-label="Examiner la cloche d'appel"
    >
      <div className="counter-bell-scene relative h-28 w-28" aria-hidden="true">
        <span className="bell-ring-1" />
        <span className="bell-ring-2" />
        <div className="bell-body">
          <span className="bell-highlight" />
          <span className="bell-clapper" />
        </div>
        <div className="bell-base" />
      </div>
      <ObjectCaption found={found}>Cloche d'appel</ObjectCaption>
    </button>
  );
}

/* ================================================================
   FLEUR ÉTERNELLE SOUS CLOCHE
   ================================================================ */

const ROSE_STORY: Story = {
  id: "ever-rose",
  category: "Potions & Élixirs",
  title: "Rose éternelle — fleur sous cloche de verre",
  text: "Cueillie un mardi de 1743, elle n'a jamais fané. Son parfum change selon l'heure : lavande à l'aube, cire d'abeille à midi, et à minuit, une odeur qu'on ne retrouve nulle part ailleurs. Certains clients viennent juste pour la respirer.",
};

export function EverRose({ onInspect, discovered }: ObjectProps) {
  const found = discovered.has(ROSE_STORY.id);
  return (
    <button
      type="button"
      className={cn("object-button group flex min-w-[8rem] flex-col items-center justify-end outline-none", found && "is-discovered")}
      onClick={(e) => fire({ story: ROSE_STORY, sfx: "spark", fx: "crystal" }, e, onInspect)}
      aria-label="Examiner la rose éternelle sous cloche"
    >
      <div className="ever-rose-scene relative h-40 w-32" aria-hidden="true">
        <div className="rose-glass">
          <span className="rose-glass-highlight" />
          <div className="rose-inside">
            <span className="rose-stem" />
            <span className="rose-leaf leaf-l" />
            <span className="rose-leaf leaf-r" />
            <div className="rose-flower">
              <span className="rose-petal petal-1" />
              <span className="rose-petal petal-2" />
              <span className="rose-petal petal-3" />
              <span className="rose-petal petal-4" />
              <span className="rose-center" />
            </div>
          </div>
        </div>
        <span className="rose-base" />
        <span className="rose-sparkle sparkle-a" />
        <span className="rose-sparkle sparkle-b" />
        <span className="rose-sparkle sparkle-c" />
      </div>
      <ObjectCaption found={found}>Rose éternelle</ObjectCaption>
    </button>
  );
}

/* ================================================================
   SABLIER ENCHANTÉ
   ================================================================ */

const HOURGLASS_STORY: Story = {
  id: "hourglass",
  category: "Potions & Élixirs",
  title: "Sablier enchanté — grains d'or et patience",
  text: "On dit qu'il compte le temps qu'il reste, et non celui qui passe. Ses grains d'or tombent avec un son de carillon minuscule, comme si chaque seconde était une petite pièce jetée dans le puits du monde. Ne pas le retourner : il se fâche.",
};

export function Hourglass({ onInspect, discovered }: ObjectProps) {
  const found = discovered.has(HOURGLASS_STORY.id);
  return (
    <button
      type="button"
      className={cn("object-button group flex min-w-[7rem] flex-col items-center justify-end outline-none", found && "is-discovered")}
      onClick={(e) => fire({ story: HOURGLASS_STORY, sfx: "clink", fx: "sand" }, e, onInspect)}
      aria-label="Examiner le sablier enchanté"
    >
      <div className="hourglass-scene relative h-40 w-28" aria-hidden="true">
        <span className="hg-cap hg-cap-top" />
        <div className="hg-body">
          <span className="hg-glass-top" />
          <span className="hg-glass-bottom" />
          <span className="hg-sand-top" />
          <span className="hg-sand-stream" />
          <span className="hg-sand-bottom" />
          <span className="hg-grain grain-1" />
          <span className="hg-grain grain-2" />
          <span className="hg-grain grain-3" />
        </div>
        <span className="hg-cap hg-cap-bottom" />
        <span className="hg-glow" />
      </div>
      <ObjectCaption found={found}>Sablier enchanté</ObjectCaption>
    </button>
  );
}

/* ================================================================
   BOULE DE CRISTAL
   ================================================================ */

const CRYSTAL_STORY: Story = {
  id: "crystal-ball",
  category: "L'Atelier",
  title: "Boule de cristal — voyance sur commande",
  text: "Posée sur son pied torsadé en laiton, elle montre ce qu'on n'a pas encore osé demander. Les jours de pluie, elle affiche des nuages ; les jours de chance, des pièces d'or qui tournent. Le mardi, elle refuse de travailler — jour de repos des oracles.",
};

export function CrystalBall({ onInspect, discovered }: ObjectProps) {
  const found = discovered.has(CRYSTAL_STORY.id);
  return (
    <button
      type="button"
      className={cn("object-button group flex min-w-[9rem] flex-col items-center justify-end outline-none", found && "is-discovered")}
      onClick={(e) => fire({ story: CRYSTAL_STORY, sfx: "chime", fx: "crystal" }, e, onInspect)}
      aria-label="Examiner la boule de cristal"
    >
      <div className="crystal-scene relative h-40 w-36" aria-hidden="true">
        <div className="crystal-sphere">
          <span className="crystal-highlight crystal-h1" />
          <span className="crystal-highlight crystal-h2" />
          <span className="crystal-nebula nebula-1" />
          <span className="crystal-nebula nebula-2" />
          <span className="crystal-star star-1" />
          <span className="crystal-star star-2" />
          <span className="crystal-star star-3" />
        </div>
        <div className="crystal-base">
          <span className="crystal-base-ring" />
        </div>
        <span className="crystal-glow" />
      </div>
      <ObjectCaption found={found}>Boule de cristal</ObjectCaption>
    </button>
  );
}

/* ================================================================
   PENDULE D'APOTHICAIRE
   ================================================================ */

const PENDULUM_STORY: Story = {
  id: "pendulum",
  category: "L'Atelier",
  title: "Pendule de sourcier — poids de laiton",
  text: "Son fil est en crin de licorne, son poids en laiton fondu un jour d'éclipse. Il oscille trois fois avant de répondre : oui, non, ou « pas maintenant ». Les apprentis le consultent pour savoir s'ils ont le droit de déjeuner.",
};

export function Pendulum({ onInspect, discovered }: ObjectProps) {
  const found = discovered.has(PENDULUM_STORY.id);
  return (
    <button
      type="button"
      className={cn("object-button group flex min-w-[6rem] flex-col items-center justify-end outline-none", found && "is-discovered")}
      onClick={(e) => fire({ story: PENDULUM_STORY, sfx: "clink", fx: "bell" }, e, onInspect)}
      aria-label="Examiner le pendule d'apothicaire"
    >
      <div className="pendulum-scene relative h-40 w-24" aria-hidden="true">
        <span className="pendulum-hook" />
        <div className="pendulum-swing">
          <span className="pendulum-chain" />
          <span className="pendulum-weight" />
        </div>
      </div>
      <ObjectCaption found={found}>Pendule de sourcier</ObjectCaption>
    </button>
  );
}

/* ================================================================
   BOUGEOIR TRIPLE
   ================================================================ */

const CANDELABRA_STORY: Story = {
  id: "candelabra",
  category: "L'Atelier",
  title: "Bougeoir à trois branches — veilleuse de l'atelier",
  text: "Trois flammes pour trois veilles : celle de la cuisine, celle du laboratoire, celle des rêves. Maître Hylst dit que si l'une d'elles s'éteint sans raison, c'est qu'un client a menti quelque part dans le village — et il faudra retrouver lequel.",
};

export function Candelabra({ onInspect, discovered }: ObjectProps) {
  const found = discovered.has(CANDELABRA_STORY.id);
  return (
    <button
      type="button"
      className={cn("object-button group flex min-w-[9rem] flex-col items-center justify-end outline-none", found && "is-discovered")}
      onClick={(e) => fire({ story: CANDELABRA_STORY, sfx: "spark", fx: "candle" }, e, onInspect)}
      aria-label="Examiner le bougeoir triple"
    >
      <div className="candelabra-scene relative h-40 w-40" aria-hidden="true">
        <div className="candelabra-frame">
          <span className="candelabra-arm arm-l" />
          <span className="candelabra-arm arm-r" />
          <span className="candelabra-stem" />
          <span className="candelabra-base" />
        </div>
        <div className="candelabra-candle candle-l">
          <span className="candelabra-wick" />
          <span className="candelabra-flame flame-l" />
        </div>
        <div className="candelabra-candle candle-c">
          <span className="candelabra-wick" />
          <span className="candelabra-flame flame-c" />
        </div>
        <div className="candelabra-candle candle-r">
          <span className="candelabra-wick" />
          <span className="candelabra-flame flame-r" />
        </div>
      </div>
      <ObjectCaption found={found}>Bougeoir triple</ObjectCaption>
    </button>
  );
}

/* ================================================================
   LANTERNE DU MARAIS
   ================================================================ */

const LANTERN_STORY: Story = {
  id: "marsh-lantern",
  category: "Curiosités",
  title: "Lanterne du marais — feu tranquille",
  text: "Dans son chapeau d'étain, une flamme verte veille sur la nuit. On dit qu'elle suit les chemins humides, éclaire les pas perdus et fait rire les grenouilles. La pluie la lave, le vent la polit, et le marais la garde comme un secret bienveillant.",
};

export function LanternMarsh({ onInspect, discovered }: ObjectProps) {
  const found = discovered.has(LANTERN_STORY.id);
  return (
    <button
      type="button"
      className={cn("object-button group flex min-w-[7rem] flex-col items-center justify-end outline-none", found && "is-discovered")}
      onClick={(e) => fire({ story: LANTERN_STORY, sfx: "spark", fx: "candle" }, e, onInspect)}
      aria-label="Examiner la lanterne du marais"
    >
      <div className="lantern-scene relative h-36 w-28" aria-hidden="true">
        <div className="lantern-body">
          <span className="lantern-frame frame-l" />
          <span className="lantern-frame frame-r" />
          <span className="lantern-frame frame-top" />
          <span className="lantern-flame" />
          <span className="lantern-glass-glow" />
          <span className="lantern-handle" />
        </div>
        <span className="lantern-mist mist-1" />
        <span className="lantern-mist mist-2" />
      </div>
      <ObjectCaption found={found}>Lanterne du marais</ObjectCaption>
    </button>
  );
}

/* ================================================================
   MIROIR DE LUNE
   ================================================================ */

const MIRROR_STORY: Story = {
  id: "moon-mirror",
  category: "Curiosités",
  title: "Miroir de lune — reflet de velours",
  text: "Ce miroir rond renvoie les visages avec une demi-seconde de retard, juste assez pour laisser la pensée arriver avant l'image. Les soirs calmes, il montre une lune plus douce que la vraie. Les clients y cherchent des réponses, mais y trouvent surtout de la poésie.",
};

export function MoonMirror({ onInspect, discovered }: ObjectProps) {
  const found = discovered.has(MIRROR_STORY.id);
  return (
    <button
      type="button"
      className={cn("object-button group flex min-w-[7rem] flex-col items-center justify-end outline-none", found && "is-discovered")}
      onClick={(e) => fire({ story: MIRROR_STORY, sfx: "chime", fx: "crystal" }, e, onInspect)}
      aria-label="Examiner le miroir de lune"
    >
      <div className="moonmirror-scene relative h-36 w-28" aria-hidden="true">
        <div className="moonmirror-frame">
          <span className="moonmirror-frame-glow" />
          <span className="moonmirror-sky" />
          <span className="moonmirror-moon" />
          <span className="moonmirror-star star-a" />
          <span className="moonmirror-star star-b" />
          <span className="moonmirror-star star-c" />
        </div>
        <span className="moonmirror-stand" />
      </div>
      <ObjectCaption found={found}>Miroir de lune</ObjectCaption>
    </button>
  );
}

/* ================================================================
   JARRE À LUCIOLES
   ================================================================ */

const FIREFLY_STORY: Story = {
  id: "firefly-jar",
  category: "Curiosités",
  title: "Jarre à lucioles — petit or vivant",
  text: "Une poignée de lucioles y répète chaque soir le même ballet, comme un chœur minuscule. Lorsqu'on secoue doucement la jarre, elles dessinent des constellations, des virgules d'or et parfois le prénom de quelqu'un qui manque.",
};

export function FireflyJar({ onInspect, discovered }: ObjectProps) {
  const found = discovered.has(FIREFLY_STORY.id);
  return (
    <button
      type="button"
      className={cn("object-button group flex min-w-[7rem] flex-col items-center justify-end outline-none", found && "is-discovered")}
      onClick={(e) => fire({ story: FIREFLY_STORY, sfx: "bubble", fx: "spark" }, e, onInspect)}
      aria-label="Examiner la jarre à lucioles"
    >
      <div className="firefly-scene relative h-36 w-28" aria-hidden="true">
        <div className="firefly-jar">
          <span className="firefly-lid" />
          <span className="firefly-glass" />
          <span className="firefly-light light-1" />
          <span className="firefly-light light-2" />
          <span className="firefly-light light-3" />
          <span className="firefly-light light-4" />
        </div>
        <span className="firefly-moth mote-1" />
        <span className="firefly-moth mote-2" />
        <span className="firefly-moth mote-3" />
      </div>
      <ObjectCaption found={found}>Jarre à lucioles</ObjectCaption>
    </button>
  );
}

/* ================================================================
   CHAMPIGNONS DES SOUS-BOIS
   ================================================================ */

const MUSHROOM_STORY: Story = {
  id: "mushroom-cluster",
  category: "Curiosités",
  title: "Champignons des sous-bois — lueur de mousse",
  text: "Trois chapeaux couleur de brume poussent sur un coussin de mousse. Ils ne se mangent pas, mais ils éclairent les idées quand on les regarde trop longtemps. Les taupes les considèrent comme des lampadaires et les escargots comme des places publiques.",
};

export function MushroomCluster({ onInspect, discovered }: ObjectProps) {
  const found = discovered.has(MUSHROOM_STORY.id);
  return (
    <button
      type="button"
      className={cn("object-button group flex min-w-[7rem] flex-col items-center justify-end outline-none", found && "is-discovered")}
      onClick={(e) => fire({ story: MUSHROOM_STORY, sfx: "herb", fx: "jar-petals" }, e, onInspect)}
      aria-label="Examiner le groupe de champignons"
    >
      <div className="mushroom-scene relative h-36 w-28" aria-hidden="true">
        <div className="mushroom-moss" />
        <span className="mushroom-cap cap-1" />
        <span className="mushroom-cap cap-2" />
        <span className="mushroom-cap cap-3" />
        <span className="mushroom-stem stem-1" />
        <span className="mushroom-stem stem-2" />
        <span className="mushroom-stem stem-3" />
        <span className="mushroom-glow" />
      </div>
      <ObjectCaption found={found}>Champignons des sous-bois</ObjectCaption>
    </button>
  );
}

/* ================================================================
   ASTROLABE DE BRONZE
   ================================================================ */

const ASTROLABE_STORY: Story = {
  id: "astrolabe-bronze",
  category: "Curiosités",
  title: "Astrolabe de bronze — compas des brumes",
  text: "Ses anneaux imbriqués pivotent en silence pour calculer la position des étoiles invisibles. Maître Hylst l'utilise pour savoir de quel côté du ciel les vents magiques vont souffler la semaine prochaine.",
};

export function Astrolabe({ onInspect, discovered }: ObjectProps) {
  const found = discovered.has(ASTROLABE_STORY.id);
  return (
    <button
      type="button"
      className={cn("object-button group flex min-w-[7.5rem] flex-col items-center justify-end outline-none", found && "is-discovered")}
      onClick={(e) => fire({ story: ASTROLABE_STORY, sfx: "clink", fx: "balance" }, e, onInspect)}
      aria-label="Examiner l'astrolabe de bronze"
    >
      <div className="astrolabe-scene relative h-36 w-32 flex flex-col items-center justify-end" aria-hidden="true">
        <div className="astrolabe-ring ring-1">
          <div className="astrolabe-ring ring-2">
            <div className="astrolabe-ring ring-3">
              <span className="astrolabe-pointer" />
            </div>
          </div>
        </div>
        <span className="astrolabe-stand" />
      </div>
      <ObjectCaption found={found}>Astrolabe de bronze</ObjectCaption>
    </button>
  );
}

/* ================================================================
   CACHET DE CIRE & SCEAUX
   ================================================================ */

const WAX_STORY: Story = {
  id: "sealing-wax",
  category: "L'Atelier",
  title: "Bâton de cire & tampon d'argent",
  text: "Cire cramoisie parfumée à la cannelle et poinçon d'argent portant le cimier de l'apothicairerie (un croissant de lune tressé de menthe). Scelle les ordonnances secrètes et les lettres d'excuses aux dragons.",
};

export function SealingWaxSet({ onInspect, discovered }: ObjectProps) {
  const found = discovered.has(WAX_STORY.id);
  return (
    <button
      type="button"
      className={cn("object-button group flex min-w-[7rem] flex-col items-center justify-end outline-none", found && "is-discovered")}
      onClick={(e) => fire({ story: WAX_STORY, sfx: "wood", fx: "ink" }, e, onInspect)}
      aria-label="Examiner le cachet de cire"
    >
      <div className="wax-scene relative h-36 w-28 flex flex-col items-center justify-end" aria-hidden="true">
        <span className="wax-stick" />
        <div className="wax-stamp">
          <span className="stamp-handle" />
          <span className="stamp-base" />
        </div>
        <span className="wax-seal-sample">❦</span>
      </div>
      <ObjectCaption found={found}>Cachet de cire</ObjectCaption>
    </button>
  );
}

/* ================================================================
   PRISME DE LUNE
   ================================================================ */

const PRISM_STORY: Story = {
  id: "crystal-prism",
  category: "Curiosités",
  title: "Prisme de lune — diviseur de songes",
  text: "Un bloc de quartz taillé à huit faces. Traversé par un rayon de lune, il projette sur le plancher de la boutique des arcs-en-ciel de couleurs froides (indigo, céladon, argent, mauve) qui dansent lentement.",
};

export function CrystalPrism({ onInspect, discovered }: ObjectProps) {
  const found = discovered.has(PRISM_STORY.id);
  return (
    <button
      type="button"
      className={cn("object-button group flex min-w-[7rem] flex-col items-center justify-end outline-none", found && "is-discovered")}
      onClick={(e) => fire({ story: PRISM_STORY, sfx: "chime", fx: "crystal" }, e, onInspect)}
      aria-label="Examiner le prisme de lune"
    >
      <div className="prism-scene relative h-36 w-28 flex flex-col items-center justify-end" aria-hidden="true">
        <div className="prism-crystal">
          <span className="prism-facet facet-1" />
          <span className="prism-facet facet-2" />
          <span className="prism-facet facet-3" />
          <span className="prism-core" />
        </div>
        <span className="prism-ray ray-in" />
        <span className="prism-ray ray-out-1" />
        <span className="prism-ray ray-out-2" />
      </div>
      <ObjectCaption found={found}>Prisme de lune</ObjectCaption>
    </button>
  );
}

/* ================================================================
   FIOLE DU CŒUR
   ================================================================ */

const HEART_STORY: Story = {
  id: "heart-philtre",
  category: "Potions & Élixirs",
  title: "Philtre de Souvenir — fiole rubis",
  text: "Sa forme d'amphore retient un liquide tiède qui bat au rythme d'un pouls lointain. Quiconque en respire le bouchon se rappelle instantanément le goût de son premier gâteau d'anniversaire.",
};

export function HeartPhiltre({ onInspect, discovered }: ObjectProps) {
  const found = discovered.has(HEART_STORY.id);
  return (
    <button
      type="button"
      className={cn("object-button group flex min-w-[6.5rem] flex-col items-center justify-end outline-none", found && "is-discovered")}
      onClick={(e) => fire({ story: HEART_STORY, sfx: "bubble", fx: "potion-amber" }, e, onInspect)}
      aria-label="Examiner la fiole du cœur"
    >
      <div className="heartphiltre-scene relative h-36 w-28 flex flex-col items-center justify-end" aria-hidden="true">
        <div className="heart-stopper" />
        <div className="heart-neck" />
        <div className="heart-vessel">
          <span className="heart-liquid" />
          <span className="heart-shimmer" />
          <span className="heart-pulse-glow" />
        </div>
      </div>
      <ObjectCaption found={found}>Philtre Rubis</ObjectCaption>
    </button>
  );
}

/* ================================================================
   BOÎTE À THÉ ENCHANTÉE
   ================================================================ */

const TEA_STORY: Story = {
  id: "tea-tin",
  category: "Herbes & Simples",
  title: "Boîte à Thé des Brumes — laiton vieilli",
  text: "Contient un thé vert aux bourgeons de jasmin et fleurs de pêcher. L'étiquette jure qu'une tasse bue sous un pommier guérit la timidité et donne une voix magnifique pour chanter.",
};

export function TeaTin({ onInspect, discovered }: ObjectProps) {
  const found = discovered.has(TEA_STORY.id);
  return (
    <button
      type="button"
      className={cn("object-button group flex min-w-[7rem] flex-col items-center justify-end outline-none", found && "is-discovered")}
      onClick={(e) => fire({ story: TEA_STORY, sfx: "clink", fx: "jar-roots" }, e, onInspect)}
      aria-label="Examiner la boîte à thé"
    >
      <div className="teatin-scene relative h-36 w-28 flex flex-col items-center justify-end" aria-hidden="true">
        <div className="teatin-cap font-serif">THÉ</div>
        <div className="teatin-body">
          <span className="teatin-label font-serif">Jasmin &amp; Pêcher</span>
          <span className="teatin-pattern w-full h-2" />
        </div>
      </div>
      <ObjectCaption found={found}>Boîte à Thé</ObjectCaption>
    </button>
  );
}

/* ================================================================
   PILE DE JETONS & SCEAUX
   ================================================================ */

const TOKEN_STORY: Story = {
  id: "token-stack",
  category: "L'Atelier",
  title: "Jetons de Comptoir — buis & os gravés",
  text: "Ces disques de buis et d'os gravés servent de monnaie d'échange entre alchimistes. Chaque symbole correspond à une dette de sel, un prêt de grimoire ou une promesse de ne pas faire exploser la vallée.",
};

export function TokenStack({ onInspect, discovered }: ObjectProps) {
  const found = discovered.has(TOKEN_STORY.id);
  return (
    <button
      type="button"
      className={cn("object-button group flex min-w-[7rem] flex-col items-center justify-end outline-none", found && "is-discovered")}
      onClick={(e) => fire({ story: TOKEN_STORY, sfx: "wood", fx: "balance" }, e, onInspect)}
      aria-label="Examiner les jetons de comptoir"
    >
      <div className="tokens-scene relative h-36 w-28 flex flex-col items-center justify-end" aria-hidden="true">
        <div className="token-stack-wrap">
          <span className="token-disk disc-1">⚝</span>
          <span className="token-disk disc-2">☽</span>
          <span className="token-disk disc-3">❋</span>
          <span className="token-disk disc-4">✦</span>
        </div>
      </div>
      <ObjectCaption found={found}>Jetons gravés</ObjectCaption>
    </button>
  );
}
