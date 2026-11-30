export type MenuPrice = {
  amount: number;
  variant?: string;
};

export type MenuItem = {
  name: string;
  description?: string;
  prices: MenuPrice[];
  allergens?: string;
};

export type MenuSection = {
  slug: string;
  title: string;
  items: MenuItem[];
};

export const menu: { sections: MenuSection[] } = {
  sections: [
    {
      slug: "entrees",
      title: "Entrées",
      items: [
        {
          name: "Foie gras de canard français",
          description:
            "Au whisky de Rozelieures, pain d'épices, gelée de coing et sa mini crème brûlée.",
          prices: [{ amount: 19 }],
          allergens: "12/1/3/7",
        },
        {
          name: "Oeuf cocotte vosgien",
          description: "Lard, munster, oignon et crème, et ses mouillettes.",
          prices: [{ amount: 9.5 }],
          allergens: "7/3/1",
        },
        {
          name: "Boeuf mariné façon tataki",
          description: "Salade de chou rouge et sésame.",
          prices: [{ amount: 15 }],
          allergens: "11/10/6",
        },
        {
          name: "Carpaccio de betteraves",
          description:
            "Vinaigre de poivrons et piments, mousse citronnée, gravlax de saumon et perles de yuzu.",
          prices: [{ amount: 12.5 }],
          allergens: "7/10/11/1/5",
        },
        {
          name: "Saint Jacques snackées",
          description: "Sur lit de fondue de poireaux et tuile au parmesan.",
          prices: [{ amount: 16 }],
          allergens: "14/7/10",
        },
        {
          name: "Camembert rôti au miel de nos ruchers",
          description: "Noix et jambon cru.",
          prices: [{ amount: 13.5 }],
          allergens: "7/8",
        },
      ],
    },
    {
      slug: "plats",
      title: "Plats",
      items: [
        {
          name: "Ravioles aux gambas",
          description: "Sauce citronnée et gambas rôtie.",
          prices: [{ amount: 26 }],
          allergens: "2/1/7",
        },
        {
          name: "Filet d'églefin",
          description: "Poêlée de légumes et sauce à l'orange.",
          prices: [{ amount: 19 }],
          allergens: "7/5",
        },
        {
          name: "Jarret de porc",
          description: "Sauce munster et frites maison.",
          prices: [{ amount: 22 }],
          allergens: "7",
        },
        {
          name: "Faux filet",
          description: "Gratin dauphinois, carottes fanes et jus réduit corsé.",
          prices: [{ amount: 26 }],
          allergens: "7",
        },
        {
          name: "Burger ou version veggie",
          description:
            "Steak haché ou steak végétal, raclette, lard, sauce moutarde/miel, confit d'oignons, frites fraîches maison et salade verte.",
          prices: [
            { amount: 19, variant: "Simple" },
            { amount: 22, variant: "Double" },
          ],
          allergens: "1/7/8/11/4/10",
        },
        {
          name: "Pavé de cerf",
          description:
            "Sauce grand veneur et son écrasé de pommes de terre truffé.",
          prices: [{ amount: 28 }],
          allergens: "7",
        },
      ],
    },
    {
      slug: "fromages",
      title: "Fromages",
      items: [
        {
          name: "Assiette de trois fromages locaux",
          description: "Salade verte, cuillère de confiture maison.",
          prices: [{ amount: 10.5 }],
          allergens: "7/10",
        },
      ],
    },
    {
      slug: "desserts",
      title: "Desserts",
      items: [
        {
          name: "Coupe glacée « La vosgienne »",
          description:
            "Glace noisette, poire pochée aux épices, dés de pain d'épices, caramel au beurre salé et chantilly.",
          prices: [{ amount: 11 }],
          allergens: "1/7/3/8",
        },
        {
          name: "Café ou thé gourmand",
          description: "Trio de mini desserts du moment.",
          prices: [{ amount: 8.5 }],
          allergens: "1/7/3/8",
        },
        {
          name: "Tarte tatin",
          description:
            "Glace cannelle et mousse mascarpone aux épices de Noël.",
          prices: [{ amount: 9 }],
          allergens: "7/8",
        },
        {
          name: "Brownie aux noix de pécan",
          description: "Crème anglaise et sorbet framboise/violette.",
          prices: [{ amount: 13 }],
          allergens: "7/3/1/8",
        },
        {
          name: "Profiterole",
          description:
            "Glace cacahuète/chocolat, chocolat chaud, amandes effilées et chantilly.",
          prices: [{ amount: 10.5 }],
          allergens: "7/1/3/8/4",
        },
      ],
    },
  ],
};

export const menuFooter = {
  pricingNote: "Tous nos prix sont en euros et TTC, service compris.",
};

export const formatPrice = (amount: number): string => {
  const decimals = Number.isInteger(amount) ? 0 : 2;
  return amount.toFixed(decimals).replace(".", ",") + " €";
};
