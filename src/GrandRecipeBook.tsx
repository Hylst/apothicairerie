/*
 * Grand livre des recettes : interactif, poétique, avec 18 formules fantasques.
 * Animations de pages en 3D, favoris, onglets par catégorie et secrets d'apothicaire.
 * Créé par Hylst : Geoffroy.
 */

import { useEffect, useMemo, useState } from "react";

import { playSfx } from "./audio";
import { cn } from "./utils/cn";

type Recipe = {
  id: string;
  title: string;
  subtitle: string;
  ingredients: string[];
  steps: string[];
  secret: string;
  mood: string;
  category: "Apaisement" | "Songes" | "Ombres" | "Élixirs" | "Curiosités";
};

const RECIPES: Recipe[] = [
  {
    id: "r1",
    category: "Apaisement",
    title: "Cordial de Menthe-Lune",
    subtitle: "Pour apaiser les pensées qui font trop de bruit.",
    ingredients: [
      "3 feuilles de menthe-lune fraîche",
      "1 larme de rosée d'argent",
      "1 pincée de sel d'étoiles",
      "1 promesse sincère",
    ],
    steps: [
      "Écrasez la menthe-lune dans un mortier froid jusqu'à ce que la verdure soupire.",
      "Ajoutez la rosée et remuez exactement dans le sens où la lune se couche.",
      "Laissez reposer sous un linge de lin jusqu'à ce qu'une petite bulle bleue chante.",
    ],
    secret: "Le dernier tour de cuillère se fait en souriant, sinon la liqueur devient légèrement pointilleuse.",
    mood: "Calme",
  },
  {
    id: "r2",
    category: "Songes",
    title: "Sirop pour Lune Fatiguée",
    subtitle: "Quand la nuit voudrait dormir un peu plus longtemps.",
    ingredients: [
      "2 gouttes d'ambre vive du Tonique",
      "1 pétale de rose éternelle pressé",
      "1 cuillère à dessert de miel de forêt",
      "La poussière d'un rêve ancien",
    ],
    steps: [
      "Chauffez le miel à la bougie noire jusqu'à ce qu'il se souvienne du printemps.",
      "Incorporez l'ambre vive goutte à goutte en lui demandant pardon pour le dérangement.",
      "Terminez par le pétale et une phrase dite en chuchotant.",
    ],
    secret: "Ne buvez pas tout : déposez une larme sur le rebord de la fenêtre pour les voyageurs de passage.",
    mood: "Onirique",
  },
  {
    id: "r3",
    category: "Curiosités",
    title: "Confiture de Minuit",
    subtitle: "Pour les tartines qui veulent des confidences.",
    ingredients: [
      "12 mûres cueillies sans lune",
      "1 zeste de citron très pâle",
      "1 plume de hibou en remuoir",
      "2 grains de sable du sablier magique",
    ],
    steps: [
      "Mettez les mûres à fondre dans un petit chaudron en fonte émaillée.",
      "Remuez avec la plume jusqu'à entendre tinter la première douzième heure.",
      "Versez dans des pots de grès et laissez le hibou signer l'étiquette.",
    ],
    secret: "Si le pot chuchote votre prénom en l'ouvrant, c'est que la confiture est parfaitement mûre.",
    mood: "Gourmand",
  },
  {
    id: "r4",
    category: "Ombres",
    title: "Encre de Belladone",
    subtitle: "Pour écrire ce qu'on n'ose pas prononcer à voix haute.",
    ingredients: [
      "3 baies de belladone violette",
      "1 larme d'encre de noix de gale",
      "1 fragment d'ombre d'escalier",
      "Le silence d'un vieux corridor",
    ],
    steps: [
      "Mélangez les baies à l'encre jusqu'à obtenir un petit miroir sombre.",
      "Filtrez à travers un buvard qui a déjà beaucoup gardé de secrets.",
      "Laissez la préparation s'asseoir une heure avant de tremper votre plume.",
    ],
    secret: "Les mots rédigés avec cette formule reviennent parfois la nuit pour tenir compagnie à l'auteur.",
    mood: "Ténébreux",
  },
  {
    id: "r5",
    category: "Songes",
    title: "Tisane des Nuages Égarés",
    subtitle: "Pour retrouver l'insouciance de flotter.",
    ingredients: [
      "1 fleur de bourrasque d'automne",
      "2 brins de thym des rêves",
      "1 morceau de brume matinale confite",
      "1 petit ronronnement de chat noir",
    ],
    steps: [
      "Faites infuser le thym dans une eau à peine surprise par la chaleur.",
      "Ajoutez la brume confite et comptez patiemment jusqu'à sept étoiles.",
      "Servez dans une tasse en terre cuite qui a connu le grand air.",
    ],
    secret: "Buvez en regardant le ciel : si vous fermez les yeux, vous sentirez vos talons décoller de trois millimètres.",
    mood: "Aérien",
  },
  {
    id: "r6",
    category: "Curiosités",
    title: "Brouillard de Poche",
    subtitle: "Pour s'éclipser poliment en cas de conversation barbante.",
    ingredients: [
      "3 pincées de sel d'étoiles finement broyé",
      "1 larme de vapeur de l'alambic",
      "1 poignée de toile d'araignée grise",
      "1 excuse tout à fait irréprochable",
    ],
    steps: [
      "Enfermez la vapeur et le sel dans une fiole à large goulot.",
      "Scellez hermétiquement avec de la cire rouge frappée au tampon.",
      "Gardez au gilet ; ouvrez en cas d'urgence et faites deux pas en arrière.",
    ],
    secret: "Le nuage produit sent légèrement la violette et laisse tout le monde extrêmement poli.",
    mood: "Fantasque",
  },
  {
    id: "r7",
    category: "Élixirs",
    title: "Beurre d'Étoiles",
    subtitle: "Pour graisser les gonds un peu rouillés de l'avenir.",
    ingredients: [
      "1 cuillère de crème de lait nocturne",
      "4 grains de lumière de la jarre à lucioles",
      "1 brin de rue d'argent pilée",
      "1 souhait pour l'année qui vient",
    ],
    steps: [
      "Battez la crème en chantant une vieille chanson de marin.",
      "Ajoutez les lucioles une à une pour que le beurre prenne sa lueur dorée.",
      "Formez une petite motte et laissez-la figer sous le rayon du prisme.",
    ],
    secret: "Étalez sur le loquet de la porte d'entrée : les lendemains entreront beaucoup plus doucement.",
    mood: "Lumineux",
  },
  {
    id: "r8",
    category: "Apaisement",
    title: "Élixir des Serments Oubliés",
    subtitle: "Pour se rappeler exactement ce qu'on s'était promis à sept ans.",
    ingredients: [
      "3 racines de mandragore tressées",
      "1 feuille de cahier d'écolier",
      "2 larmes d'eau de pluie d'été",
      "Le parfum d'une craie taillée",
    ],
    steps: [
      "Dénouez les racines de mandragore avec une douceur infinie.",
      "Faites tremper la feuille de cahier jusqu'à ce que l'encre disparaisse.",
      "Distillez le tout dans l'alambic en écoutant le cliquetis du pendule.",
    ],
    secret: "En buvant, vous reverrez l'arbre sur lequel vous aviez juré de devenir un grand explorateur.",
    mood: "Mélancolique",
  },
  {
    id: "r9",
    category: "Apaisement",
    title: "Larmes de Rire Séchées",
    subtitle: "Indispensable pour assaisonner les dimanches un peu trop gris.",
    ingredients: [
      "12 éclats de rire surpris au vol",
      "1 rayon de soleil capturé dans un bocal",
      "1 pincée de sel marin d'équinoxe",
      "La clochette d'un fou du roi",
    ],
    steps: [
      "Disposez les rires sur une plaque de bois et exposez-les au rayon de soleil.",
      "Saupoudrez de sel pour que la joie conserve son croustillant.",
      "Broyer au mortier jusqu'à obtenir une poudre dorée étincelante.",
    ],
    secret: "Une seule pincée dans le potage suffit à faire sourire le grand-père le plus grognon.",
    mood: "Pétillant",
  },
  {
    id: "r10",
    category: "Curiosités",
    title: "Soupe de Mousse au Crépuscule",
    subtitle: "Réchauffe les pieds froids et donne très envie de saluer les chênes.",
    ingredients: [
      "1 poignée de mousse des champignons",
      "3 tranches de champignon de brume",
      "1 bouillon d'écorce de saule",
      "1 regard complice de Grimoire le chat",
    ],
    steps: [
      "Faites mijoter la mousse et les champignons dans le bouillon de saule.",
      "Tournez doucement en imitant le balancement des branches sous le vent.",
      "Servez bien chaud dès que la cuisine commence à sentir la forêt d'octobre.",
    ],
    secret: "Après avoir soupé, ne vous étonnez pas si les oiseaux du jardin viennent picorer sur vos chaussures.",
    mood: "Rustique",
  },
  {
    id: "r11",
    category: "Ombres",
    title: "Onguent pour Ombre Froissée",
    subtitle: "À appliquer généreusement après une grosse frayeur ou un faux pas.",
    ingredients: [
      "1 cuillère de cire fondue de la bougie noire",
      "2 brins de rue d'argent",
      "1 soupçon d'huile d'amande douce",
      "1 murmure d'encouragement",
    ],
    steps: [
      "Malaxez la cire et l'huile jusqu'à obtenir une pâte souple comme de la soie.",
      "Incorporez la rue pilée pour chasser les mauvais frissons.",
      "Lissez la préparation avec le plat d'un couteau d'argent.",
    ],
    secret: "Massez vos chevilles avant de dormir : votre ombre s'allongera paisiblement au lieu de se cacher sous le lit.",
    mood: "Protecteur",
  },
  {
    id: "r12",
    category: "Élixirs",
    title: "Philtre de Clarté Absolue",
    subtitle: "Permet de comprendre la logique des chats pendant trois minutes exactes.",
    ingredients: [
      "3 reflets du miroir de lune",
      "1 moustaches tombée de Grimoire (récoltée poliment)",
      "1 cuillère d'eau de source très claire",
      "1 patience d'horloger",
    ],
    steps: [
      "Placez la moustache au centre de la boule de cristal pour qu'elle s'imprègne de lumière.",
      "Diluez les reflets dans l'eau de source sans trembler.",
      "Unissez les deux éléments en regardant fixement la bougie.",
    ],
    secret: "Durant les trois minutes de clarté, vous saurez enfin pourquoi le chat regarde fixement le mur vide du salon.",
    mood: "Mystique",
  },
  {
    id: "r13",
    category: "Songes",
    title: "Miel de Somnambule",
    subtitle: "Pour visiter les vergers voisins sans avoir besoin de quitter ses draps.",
    ingredients: [
      "1 cuillère de miel de trèfle",
      "3 fleurs de thym des rêves",
      "1 fil de toile d'araignée pour tenir le chemin",
      "Le grincement lointain d'une girouette",
    ],
    steps: [
      "Laissez le thym infuser à froid dans le miel pendant trois nuits de lune croissante.",
      "Tracez un petit cercle de sel autour du pot pour empêcher les songes de déborder.",
      "Dégustez une demi-cuillère avant de moucher la chandelle.",
    ],
    secret: "Au petit matin, vous retrouverez parfois une vraie feuille de cerisier glissée sous votre oreiller.",
    mood: "Nocturne",
  },
  {
    id: "r14",
    category: "Apaisement",
    title: "Gouttes de Seconde Chance",
    subtitle: "Efface la dernière maladresse, à condition d'en être sincèrement navré.",
    ingredients: [
      "3 larmes de l'Élixir de Guérison",
      "1 jeton d'os gravé d'une lune",
      "1 soupir de soulagement",
      "1 seconde d'hésitation retournée",
    ],
    steps: [
      "Déposez le jeton au fond d'une coupe de porcelaine blanche.",
      "Versez les larmes d'émeraude et contemplez le cercle qui se forme.",
      "Soufflez délicatement sur la surface pour disperser le regret.",
    ],
    secret: "La personne offensée aura soudain l'impression qu'un nuage frais vient d'effacer sa contrariété.",
    mood: "Clément",
  },
  {
    id: "r15",
    category: "Élixirs",
    title: "Rosée de Céladon",
    subtitle: "Donne aux yeux, pour une soirée, la vivacité des rivières glaciaires.",
    ingredients: [
      "2 éclats de lumière du prisme de lune",
      "1 goutte d'encre bleue du Sommeil de Verre",
      "1 feuille de menthe-lune givrée",
      "1 flocon d'hiver gardé au frais",
    ],
    steps: [
      "Faites fondre le flocon sur la menthe-lune pour réveiller le givre.",
      "Incorporez l'encre bleue jusqu'à obtenir un turquoise parfait.",
      "Touchez vos paupières avec le bout de votre petit doigt trempé.",
    ],
    secret: "Vos regards accrocheront la lumière des lustres comme deux diamants minuscules et très curieux.",
    mood: "Glacé",
  },
  {
    id: "r16",
    category: "Curiosités",
    title: "Vin de Comète",
    subtitle: "Pétillant, sec et légèrement risqué pour le sens de la gravité.",
    ingredients: [
      "1 verre de vin blanc des coteaux abrupts",
      "3 pincées de sel d'étoiles",
      "1 étincelle d'alambic attrapée au vol",
      "1 folie douce",
    ],
    steps: [
      "Versez le vin d'un geste haut pour qu'il mousse avec ardeur.",
      "Jetez le sel d'étoiles : la boisson se mettra à crépiter de petites lumières blanches.",
      "Scellez immédiatement au Liège pour ne pas laisser fuir la voûte céleste.",
    ],
    secret: "Excellent pour célébrer les grandes réussites ou les idées formidables et parfaitement déraisonnables.",
    mood: "Festif",
  },
  {
    id: "r17",
    category: "Élixirs",
    title: "Poudre de Fée-Artisan",
    subtitle: "Accélère prodigieusement le raccommodage des ourlets et des vieilles amitiés.",
    ingredients: [
      "1 bout de fil de mandragore tressé",
      "2 jetons de buis réduits en sciure",
      "1 larme de cire rouge",
      "1 grand coup de balai",
    ],
    steps: [
      "Réduisez le buis et le fil de mandragore en une poussière ultra-fine.",
      "Ajoutez la cire fondue pour lier les vertus réparatrices.",
      "Saupoudrez au fond des tiroirs de l'atelier ou dans vos poches de veste.",
    ],
    secret: "Les objets égarés ont soudainement très envie de reparaître exactement là où on les cherche.",
    mood: "Industrieux",
  },
  {
    id: "r18",
    category: "Ombres",
    title: "Dernier Souffle de la Bougie",
    subtitle: "Pour fermer un long chapitre, une vieille lettre ou une journée, en toute paix.",
    ingredients: [
      "Le panache de fumée grise d'une mèche éteinte",
      "1 brin de rue d'argent séchée",
      "1 grand silence bienveillant",
      "1 clé qui n'ouvre plus rien",
    ],
    steps: [
      "Prenez la clé dans votre paume jusqu'à ce qu'elle prenne votre chaleur.",
      "Passez-la trois fois dans la fumée de la chandelle qui s'endort.",
      "Déposez le brin de rue sur le livre fermé et souriez à la pénombre.",
    ],
    secret: "Vous dormirez d'un sommeil profond, sans rêve lourd, prêt à inventer un tout nouveau matin.",
    mood: "Serein",
  },
];

export function GrandRecipeBook({ resetKey = 0 }: { resetKey?: number }) {
  const [index, setIndex] = useState(0);
  const [flipping, setFlipping] = useState<"next" | "prev" | false>(false);
  const [activeCategory, setActiveCategory] = useState<string>("Toutes");
  const [favorites, setFavorites] = useState<Set<string>>(() => {
    try {
      const raw = localStorage.getItem("apothicairerie:favorites:v1");
      const ids = raw ? (JSON.parse(raw) as unknown) : [];
      return new Set(Array.isArray(ids) ? ids.filter((id): id is string => typeof id === "string") : []);
    } catch {
      return new Set();
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("apothicairerie:favorites:v1", JSON.stringify([...favorites]));
    } catch {
      /* stockage indisponible */
    }
  }, [favorites]);

  useEffect(() => {
    if (resetKey > 0) setFavorites(new Set());
  }, [resetKey]);

  const filteredRecipes = useMemo(() => {
    if (activeCategory === "Toutes") return RECIPES;
    return RECIPES.filter((r) => r.category === activeCategory);
  }, [activeCategory]);

  // Si on change de filtre et que l'index dépasse
  const safeIndex = useMemo(() => {
    if (index >= filteredRecipes.length) return 0;
    return index;
  }, [index, filteredRecipes]);

  const recipe = filteredRecipes[safeIndex] || RECIPES[0];

  const hints = useMemo(
    () => [
      "✦ Calligraphié à la plume d'oie",
      "✦ Éclairé à la bougie noire",
      "✦ Corner pour garder en mémoire",
      "✦ Formules éprouvées depuis 1817",
    ],
    [],
  );

  const toggleFavorite = (id: string) => {
    playSfx("clink");
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const next = () => {
    if (flipping) return;
    playSfx("page");
    setFlipping("next");
    window.setTimeout(() => {
      setIndex((i) => (i + 1) % filteredRecipes.length);
      setFlipping(false);
    }, 280);
  };

  const prev = () => {
    if (flipping) return;
    playSfx("page");
    setFlipping("prev");
    window.setTimeout(() => {
      setIndex((i) => (i - 1 + filteredRecipes.length) % filteredRecipes.length);
      setFlipping(false);
    }, 280);
  };

  const selectRecipe = (targetRecipe: Recipe) => {
    const targetIdx = filteredRecipes.findIndex((r) => r.id === targetRecipe.id);
    if (targetIdx !== -1 && targetIdx !== safeIndex && !flipping) {
      playSfx("page");
      setFlipping(targetIdx > safeIndex ? "next" : "prev");
      window.setTimeout(() => {
        setIndex(targetIdx);
        setFlipping(false);
      }, 280);
    }
  };

  const isFav = favorites.has(recipe.id);

  return (
    <section className="grand-book-shell relative z-20 mx-auto mt-16 w-full max-w-7xl px-4 pb-12 sm:px-8 lg:px-10" aria-label="Grand livre de recettes">
      <div className="grand-book-title-wrap mx-auto text-center max-w-3xl mb-8">
        <p className="grand-book-eyebrow font-serif uppercase tracking-[0.38em] text-[#e5c06a] text-xs sm:text-sm">
          Le Grimoire Magistral ({RECIPES.length} Recettes Secrètes)
        </p>
        <h2 className="grand-book-title font-serif text-3xl text-[#fff6d8] sm:text-5xl mt-2 leading-tight">
          Formules, Prodiges &amp; Folies Douces
        </h2>
        <p className="mx-auto mt-3 text-sm leading-6 text-[#d8c69d] sm:text-base">
          Consultez le grand recueil de la famille. Sélectionnez un rayon ou parcourez les pages à la recherche du remède
          ou du merveilleux qui manque à votre journée. Vous pouvez corner une page pour la retenir.
        </p>
      </div>

      {/* Onglets de filtres par catégorie */}
      <div className="grand-book-filters flex flex-wrap justify-center gap-2 mb-6">
        {["Toutes", "Apaisement", "Songes", "Ombres", "Élixirs", "Curiosités"].map((cat) => (
          <button
            key={cat}
            type="button"
            className={cn("grand-book-filter-btn", activeCategory === cat && "active-filter")}
            onClick={() => {
              if (activeCategory !== cat) {
                playSfx("wood");
                setActiveCategory(cat);
                setIndex(0);
              }
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Le Livre Physique en 3D */}
      <div className="grand-book relative perspective-[1800px] mx-auto max-w-6xl">
        <div className="grand-book-leather absolute inset-0 rounded-2xl bg-gradient-to-b from-[#5a2e15] to-[#2a140a] border-2 border-[#caa15a]/40 shadow-[0_30px_70px_rgba(0,0,0,0.8)]" />

        <div className="grand-book-spine absolute top-0 bottom-0 left-1/2 w-8 -translate-x-1/2 bg-gradient-to-r from-[#241008] via-[#502812] to-[#241008] border-x border-[#8b5a28]/40 z-10 flex flex-col justify-between py-6 items-center shadow-inner">
          <span className="text-[#ffd580] text-xs">❦</span>
          <span className="w-4 h-1 bg-[#caa15a]/60 rounded-full" />
          <span className="w-4 h-1 bg-[#caa15a]/60 rounded-full" />
          <span className="text-[#ffd580] text-xs">❦</span>
        </div>

        {/* Espace des 2 pages ouvertes */}
        <div className={cn("grand-book-spread relative grid grid-cols-1 md:grid-cols-2 gap-6 p-4 sm:p-8 min-h-[30rem] z-20", flipping && `flip-animation-${flipping}`)}>
          
          {/* Signet / Marque-page Favori */}
          <button
            type="button"
            className={cn("grand-bookmark absolute -top-3 right-6 sm:right-12 w-8 sm:w-10 h-16 sm:h-20 transition-all z-30 cursor-pointer focus-visible:outline-none flex flex-col items-center", isFav && "is-bookmarked")}
            onClick={() => toggleFavorite(recipe.id)}
            aria-label={isFav ? "Retirer le marque-page" : "Corner / Marquer cette page"}
            title={isFav ? "Marque-page brodé déposé" : "Cliquer pour déposer le marque-page"}
          >
            <span className="w-full h-full bg-gradient-to-b from-[#b82536] via-[#e64556] to-[#680c18] rounded-b-md shadow-lg border-x border-b border-[#ffe5a3]/40 flex items-end justify-center pb-2 text-[#fffef5] text-xs sm:text-sm tracking-widest font-serif">
              {isFav ? "★" : "☆"}
            </span>
            <span className="w-2 h-4 bg-[#caa15a] rounded-full -mt-2 shadow" />
          </button>

          {/* PAGE GAUCHE */}
          <div className="grand-page left-page flex flex-col justify-between bg-gradient-to-br from-[#fffbde] to-[#f2dfb1] rounded-l-xl p-6 sm:p-8 border border-[#8b5a28]/30 shadow-[inset_0_0_30px_rgba(80,40,10,0.15)] text-[#4b2b14]">
            <div>
              <div className="flex justify-between items-center border-b border-[#8b5a28]/20 pb-3 mb-4">
                <span className="font-serif text-xs uppercase tracking-[0.25em] text-[#8c5320] font-semibold">
                  Recette n° {safeIndex + 1} / {filteredRecipes.length}
                </span>
                <span className="font-serif text-xs px-2.5 py-1 rounded-full bg-[#8b5a28]/10 text-[#70421c] font-medium tracking-wider">
                  {recipe.mood}
                </span>
              </div>

              <h3 className="font-serif text-2xl sm:text-4xl leading-none font-bold text-[#3d2310] transition-colors">
                {recipe.title}
              </h3>
              <p className="font-serif italic text-sm sm:text-base text-[#70421c] mt-2">
                {recipe.subtitle}
              </p>

              <div className="mt-6">
                <h4 className="font-serif text-xs uppercase tracking-[0.2em] text-[#8c5320] font-bold mb-3 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c08642]" /> Éléments requis
                </h4>
                <ul className="space-y-2.5 font-serif text-sm sm:text-base pl-1">
                  {recipe.ingredients.map((ing) => (
                    <li key={ing} className="flex items-center gap-2.5">
                      <span className="text-[#c08642] text-xs">✦</span>
                      <span>{ing}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-[#8b5a28]/15 flex justify-between items-center text-xs font-serif text-[#8c5320]/70">
              <span>L'Apothicairerie de Racine-de-Lune</span>
              <span>Page {safeIndex * 2 + 1}</span>
            </div>
          </div>

          {/* PAGE DROITE */}
          <div className="grand-page right-page flex flex-col justify-between bg-gradient-to-bl from-[#fffbde] to-[#f2dfb1] rounded-r-xl p-6 sm:p-8 border border-[#8b5a28]/30 shadow-[inset_0_0_30px_rgba(80,40,10,0.15)] text-[#4b2b14]">
            <div>
              <h4 className="font-serif text-xs uppercase tracking-[0.2em] text-[#8c5320] font-bold mb-4 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#c08642]" /> Mode de préparation
              </h4>
              <ol className="space-y-3 font-serif text-sm sm:text-base pl-1">
                {recipe.steps.map((step, idx) => (
                  <li key={step} className="flex items-start gap-3">
                    <span className="font-bold text-[#c08642] min-w-[1.2rem] mt-0.5">
                      {idx + 1}.
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>

              {/* Encadré de secret mystique */}
              <div className="mt-8 p-4 sm:p-5 rounded-xl bg-gradient-to-r from-[#8b5a28]/15 via-[#8b5a28]/10 to-[#8b5a28]/15 border border-[#8b5a28]/30 shadow-sm relative">
                <span className="absolute -top-2.5 left-6 px-2 py-0.5 rounded bg-[#4a2614] text-[#fff6d8] font-serif uppercase tracking-[0.2em] text-[0.62rem] shadow">
                  Avertissement d'Alchimiste
                </span>
                <p className="font-serif text-xs sm:text-sm text-[#3d2310] leading-relaxed italic pt-1 flex items-start gap-2">
                  <span className="text-[#c08642] not-italic font-bold text-base">❝</span>
                  <span>{recipe.secret}</span>
                </p>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-[#8b5a28]/15 flex justify-between items-center text-xs font-serif text-[#8c5320]/70">
              <span>Page {safeIndex * 2 + 2}</span>
              <span>Grimoire du Maître</span>
            </div>
          </div>

        </div>

        {/* Index de Navigation rapide (Liste des recettes) */}
        <div className="grand-book-index relative z-20 border-t-2 border-[#caa15a]/30 bg-[#1a0c05]/90 p-4 sm:p-6 rounded-b-2xl flex flex-col items-center">
          <p className="font-serif text-xs uppercase tracking-[0.25em] text-[#e5c06a] mb-3">
            Accès direct aux 18 formules du grimoire
          </p>
          <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2 max-w-5xl">
            {filteredRecipes.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className={cn(
                  "recipe-pill font-serif text-xs px-3 py-1.5 rounded-full border border-[#8b5a28]/40 transition-all cursor-pointer flex items-center gap-1.5",
                  idx === safeIndex
                    ? "bg-gradient-to-r from-[#caa15a] to-[#8b5a28] text-[#1a0c05] font-bold shadow-md scale-105 border-[#ffe5a3]"
                    : "bg-[#2d170d]/80 text-[#d8c69d] hover:text-[#fff6d8] hover:border-[#caa15a]",
                )}
                onClick={() => selectRecipe(item)}
              >
                <span>{idx + 1}.</span>
                <span>{item.title}</span>
                {favorites.has(item.id) && <span className="text-[#ff4566] text-[0.65rem]">★</span>}
              </button>
            ))}
          </div>

          {/* Flèches de navigation de pages */}
          <div className="flex items-center gap-4 mt-6 w-full justify-between max-w-md">
            <button
              type="button"
              className="page-turn-btn flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#6f3e1a] to-[#4a2614] border border-[#caa15a]/50 text-[#fff6d8] font-serif text-xs sm:text-sm uppercase tracking-widest hover:scale-105 transition shadow-lg cursor-pointer active:scale-95"
              onClick={prev}
            >
              <span>←</span>
              <span>Tourner à Gauche</span>
            </button>
            <span className="font-serif text-[#caa15a] text-sm">
              ❦
            </span>
            <button
              type="button"
              className="page-turn-btn flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#4a2614] to-[#6f3e1a] border border-[#caa15a]/50 text-[#fff6d8] font-serif text-xs sm:text-sm uppercase tracking-widest hover:scale-105 transition shadow-lg cursor-pointer active:scale-95"
              onClick={next}
            >
              <span>Tourner à Droite</span>
              <span>→</span>
            </button>
          </div>
        </div>

        {/* Ambient hints */}
        <div className="flex justify-center gap-6 mt-4 pointer-events-none">
          {hints.map((h, i) => (
            <span key={h} className="font-serif text-xs text-[#d8c69d]/60 italic animate-pulse" style={{ animationDelay: `${i * 1.2}s` }}>
              {h}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
