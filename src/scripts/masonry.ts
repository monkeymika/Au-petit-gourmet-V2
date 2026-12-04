// Masonry "ligne par ligne" : les CSS columns remplissent colonne par colonne,
// donc les premières photos s'empilent toutes à gauche. Ici on répartit chaque
// photo dans la colonne la plus courte (hauteur estimée via width/height de
// l'<img>), ce qui place les N premières en haut de chaque colonne.
// Sans JS, le conteneur garde son rendu CSS columns (fallback).
//
// Usage : <div data-masonry="1,640:2,1024:3,1280:4" class="columns-… gap-…">
//   → "colonnes par défaut, puis minWidth:colonnes" (breakpoints Tailwind).

const parseBreakpoints = (spec: string) => {
  const [base, ...rest] = spec.split(",");
  const bps = rest.map((p) => p.split(":").map(Number) as [number, number]);
  return () => {
    let cols = Number(base);
    for (const [min, n] of bps) if (window.innerWidth >= min) cols = n;
    return cols;
  };
};

const ratio = (el: HTMLElement) => {
  const img = el.querySelector("img");
  const w = Number(img?.getAttribute("width"));
  const h = Number(img?.getAttribute("height"));
  return w > 0 && h > 0 ? h / w : 1;
};

const initMasonry = (root: HTMLElement) => {
  const items = Array.from(root.children) as HTMLElement[];
  const ratios = items.map(ratio);
  const getCols = parseBreakpoints(root.dataset.masonry || "1");
  let current = 0;

  const layout = () => {
    const n = getCols();
    if (n === current) return;
    current = n;
    const cols = Array.from({ length: n }, () => {
      const col = document.createElement("div");
      col.className = "flex min-w-0 flex-1 flex-col";
      return col;
    });
    const heights = new Array(n).fill(0);
    items.forEach((item, i) => {
      const k = heights.indexOf(Math.min(...heights));
      cols[k].appendChild(item);
      heights[k] += ratios[i];
    });
    root.style.columns = "auto";
    root.style.display = "flex";
    root.style.alignItems = "flex-start";
    root.replaceChildren(...cols);
  };

  layout();
  window.addEventListener("resize", layout, { passive: true });
};

document
  .querySelectorAll<HTMLElement>("[data-masonry]")
  .forEach(initMasonry);
