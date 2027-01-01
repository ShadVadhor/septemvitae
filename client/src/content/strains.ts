export type StrainShape =
  | "chain"
  | "yeast"
  | "curved"
  | "rodFlagella"
  | "rodSpore"
  | "oval"
  | "helix";

export type Strain = {
  id: string;
  name: string;
  short: string;
  category: string;
  role: string;
  rationale: string;
  /** Muted, lab-palette colour used in the 3D model and legend. */
  color: string;
  shape: StrainShape;
  /** Position inside the carrier (scene units). */
  position: [number, number, number];
  rotation: [number, number, number];
};

export const STRAINS: Strain[] = [
  {
    id: "lp",
    name: "Lactobacillus plantarum",
    short: "L. plantarum",
    category: "Lactic-acid bacterium",
    role: "Organic-acid metabolism and nutrient mobilisation",
    rationale: "Lowers local pH in the rhizosphere and conditions the soil matrix.",
    color: "#6A8199",
    shape: "chain",
    position: [-0.55, 0.75, 0.15],
    rotation: [0.3, 0.2, 0.9],
  },
  {
    id: "sc",
    name: "Saccharomyces cerevisiae",
    short: "S. cerevisiae",
    category: "Yeast",
    role: "Organic-matter metabolism and bioactive compounds",
    rationale: "Contributes vitamins and growth factors; improves organic-matter turnover.",
    color: "#B08E5C",
    shape: "yeast",
    position: [0.95, 0.35, -0.25],
    rotation: [0, 0, 0.4],
  },
  {
    id: "rp",
    name: "Rhodopseudomonas palustris",
    short: "R. palustris",
    category: "Phototrophic bacterium",
    role: "Versatile metabolism and nitrogen-fixing potential",
    rationale: "Dual metabolic pathways; degrades complex carbon compounds.",
    color: "#8F647A",
    shape: "curved",
    position: [0.25, 1.15, -0.55],
    rotation: [0.4, 0.6, 0],
  },
  {
    id: "pp",
    name: "Pseudomonas putida",
    short: "P. putida",
    category: "Root-associated bacterium",
    role: "Phosphorus mobilisation and root-associated activity",
    rationale: "Solubilises phosphate and produces siderophores that improve iron access.",
    color: "#5E8A79",
    shape: "rodFlagella",
    position: [-1.15, 0.1, -0.45],
    rotation: [0.2, -0.5, -0.6],
  },
  {
    id: "bs",
    name: "Bacillus subtilis",
    short: "B. subtilis",
    category: "Endospore-forming bacterium",
    role: "Enzyme activity and rhizosphere support",
    rationale: "Secretes enzymes and lipopeptides; stress-tolerant, spore-forming.",
    color: "#79874F",
    shape: "rodSpore",
    position: [0.85, -0.65, 0.35],
    rotation: [0.5, 0.3, 0.5],
  },
  {
    id: "ac",
    name: "Azotobacter chroococcum",
    short: "A. chroococcum",
    category: "Free-living diazotroph",
    role: "Free-living biological nitrogen fixation",
    rationale: "Fixes atmospheric nitrogen independently of root association.",
    color: "#4E5C6C",
    shape: "oval",
    position: [0.15, -0.9, -0.6],
    rotation: [0, 0.4, 0.2],
  },
  {
    id: "ab",
    name: "Azospirillum brasilense",
    short: "A. brasilense",
    category: "Associative diazotroph",
    role: "Root-associated nitrogen fixation and auxin signalling",
    rationale: "Associative N-fixation and auxin production stimulate root growth.",
    color: "#A5664E",
    shape: "helix",
    position: [-0.85, -0.45, 0.6],
    rotation: [0.2, 0.8, 0.3],
  },
];
