export type FixedMenu = {
  slug: string;
  title: string;
  subtitle?: string;
  price: number;
  schedule?: string;
  /** Habillage festif (confettis dorés) — menus de fête ponctuels */
  festive?: boolean;
  courses?: { label: string; items?: string[]; allergens?: string }[];
};

export const menus: FixedMenu[] = [
  {
    slug: "menu-nouvel-an",
    title: "Menu du jour de l'An",
    subtitle: "Menu de fête",
    price: 65,
    festive: true,
    schedule:
      "Servi le 31 décembre au réveillon et le 1er janvier au déjeuner",
    courses: [
      {
        label: "Mise en bouche",
        items: [
          "Velouté de châtaignes.",
          "Blini's au saumon fumé et mousse citronnée.",
        ],
      },
      {
        label: "Entrée marine",
        items: [
          "Carpaccio de Saint-Jacques, pomme verte et fenouil croquant, marinade aux agrumes et huile d'aneth.",
        ],
      },
      {
        label: "Entrée gourmande",
        items: [
          "Foie gras au whisky de Rozelieures, gelée de coing et pain d'épices.",
        ],
      },
      {
        label: "Plats principaux",
        items: [
          "Pavé de cerf, sauce aux airelles, pommes dauphine truffées et carottes fanes caramélisées au miel de nos ruchers.",
          "ou",
          "Dos de cabillaud en nage, coquillages, sauce safranée et petits légumes.",
        ],
      },
      {
        label: "Fromage",
        items: [
          "Brie truffé, éclats de noix, raisin, salade verte et gelée de groseilles.",
        ],
      },
      {
        label: "Dessert",
        items: [
          "Farandole de gourmandises — mini baba au rhum, quenelle de sorbet au litchi, écrin chocolaté, douceur de fève de tonka et marrons glacés, poire pochée aux épices de Noël, mini tartelette au citron et meringue italienne.",
        ],
      },
    ],
  },
  {
    slug: "menu-du-jour",
    title: "Menu",
    subtitle: "Entrée + Plat + Dessert",
    price: 21.5,
    schedule: "Formules servies du lundi au vendredi midi",
    courses: [
      { label: "Entrée", items: ["Gaspacho de melon et dés de fêta."] },
      {
        label: "Plat",
        items: [
          "Boulettes de boeuf façon kefta, crème aux herbes et semoule à la menthe.",
        ],
      },
      {
        label: "Dessert",
        items: [
          "Assiette de 2 fromages locaux.",
          "ou",
          "Panna cotta aux fruits.",
        ],
      },
    ],
  },
  {
    slug: "formule-express",
    title: "Formule Express",
    price: 17,
    courses: [
      { label: "Entrée + Plat" },
      { label: "ou" },
      { label: "Plat + Café gourmand" },
    ],
  },
  {
    slug: "menu-gourmet",
    title: "Menu Gourmet",
    price: 36,
    schedule:
      "Menu servi uniquement le vendredi soir, samedi soir et dimanche midi et les jours fériés",
    courses: [
      {
        label: "Entrées",
        items: [
          "Poireaux vinaigrette, émietté d'oeuf et croustillant au bacon.",
          "Boeuf mariné façon tataki, salade de chou rouge et sésame.",
        ],
        allergens: "*3/1/10 · *11/6/10",
      },
      {
        label: "Plats",
        items: [
          "Filet d'églefin, légumes d'hiver et sauce à l'orange.",
          "Paleron de boeuf façon carbonnade et ses spaetzles.",
        ],
        allergens: "*7 · *1/7",
      },
      {
        label: "Desserts",
        items: [
          "Tiramisu à la mousse de marron et brisures de spéculos.",
          "Coupe « La vosgienne » — glace noisette, poire pochée aux épices, dés de pain d'épices, caramel au beurre salé et chantilly.",
        ],
        allergens: "*1/7/3 · *7/1/8/3",
      },
    ],
  },
  {
    slug: "menu-signature",
    title: "Menu Signature",
    price: 47,
    schedule:
      "Menu servi uniquement le vendredi soir, samedi soir et dimanche midi et les jours fériés",
    courses: [
      {
        label: "Entrées",
        items: [
          "Duo de foie gras — foie gras de canard au whisky de Rozelieures, pain d'épices, gelée de coing, mini crème brûlée au foie gras.",
          "Ravioles aux gambas, sauce citronnée et gambas rôtie.",
        ],
        allergens: "*12/1/3/7 · *1/2/3/7",
      },
      {
        label: "Plats",
        items: [
          "Pavé de cerf, sauce grand veneur et son écrasé de pommes de terre truffé.",
          "Noix de Saint Jacques snackées et son riz rouge « Empereur » façon risotto aux dés de chorizo.",
        ],
        allergens: "*7/10 · *14/7",
      },
      {
        label: "Fromage",
        items: ["Assiette de 2 fromages locaux et sa confiture."],
        allergens: "*7/10",
      },
      {
        label: "Desserts",
        items: [
          "Tarte tatin, glace cannelle et mousse mascarpone aux épices de Noël.",
          "Poire pochée sur ganache au chocolat et crumble au cacao.",
        ],
        allergens: "*1/7/3 · *1/7/8",
      },
    ],
  },
  {
    slug: "menu-moules",
    title: "Menu Moules",
    price: 20,
    courses: [
      {
        label: "Moules",
        items: ["Moules marinières.", "ou", "Moules au roquefort."],
      },
      {
        label: "Dessert du jour (+ 4 €)",
        items: ["Mousse au chocolat."],
      },
    ],
  },
  {
    slug: "menu-enfant",
    title: "Menu Enfant",
    subtitle: "Menu jusqu'à 12 ans",
    price: 13,
    courses: [
      {
        label: "Boissons",
        items: [
          "Boissons au choix — Coca Cola, Diabolo ou sirop (fraise, grenadine, menthe, pêche, cerise, citron, violette).",
        ],
      },
      {
        label: "Plats",
        items: [
          "Steak haché de la maison Courtillet, frites maison ou légumes.",
          "ou",
          "Fish and chips avec frites ou légumes.",
        ],
      },
      {
        label: "Desserts",
        items: [
          "Glaces en pot vanille/fraise ou vanille/chocolat.",
          "ou",
          "Moelleux au chocolat et chantilly.",
        ],
      },
    ],
  },
];

export const allergensList: { code: string; label: string }[] = [
  {
    code: "1",
    label:
      "Céréales contenant du gluten (blé, seigle, orge, avoine, épeautre, kamut ou leurs souches hybridées) et produits à base de ces céréales",
  },
  { code: "2", label: "Crustacés et produits à base de crustacés" },
  { code: "3", label: "Œufs et produits à base d'œufs" },
  { code: "4", label: "Arachides et produits à base d'arachides" },
  { code: "5", label: "Poissons et produits à base de poisson" },
  { code: "6", label: "Soja et produits à base de soja" },
  {
    code: "7",
    label: "Lait et produits à base de lait (y compris le lactose)",
  },
  {
    code: "8",
    label:
      "Fruits à coques (amandes, noisettes, noix, noix de cajou, pécan, macadamia, du brésil, du queensland, pistaches) et produits à base de ces fruits",
  },
  { code: "9", label: "Céleri et produits à base de céleri" },
  { code: "10", label: "Moutarde et produits à base de moutarde" },
  {
    code: "11",
    label: "Graines de sésames et produits à base de graines de sésame",
  },
  {
    code: "12",
    label:
      "Anhydride sulfureux et sulfites en concentration de plus de 10mg/kg ou 10mg/L",
  },
  { code: "13", label: "Lupin et produits à base de lupin" },
  { code: "14", label: "Mollusques et produits à base de mollusque" },
];
