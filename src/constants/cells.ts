import { CellTypeInfo } from "@/types";

export const CELL_INFO_DATA: CellTypeInfo[] = [
  {
    id: "healthy",
    name: "Healthy Red Blood Cell",
    scientificName: "Normocytic Normochromic Erythrocyte",
    svgId: "rbc",
    image: "/images/cells/erythrocyte.png",
    shortDesc: "Round, flexible and biconcave disc, gliding smoothly through micro-capillaries.",
    fullDesc:
      "Normal red blood cells contain adult hemoglobin (HbA). Their flexible, biconcave shape maximizes surface area for oxygen diffusion and enables them to deform gracefully as they pass through blood vessels narrower than their own diameter.",
    characteristics: [
      "Biconcave disc with optimal surface-to-volume ratio",
      "Highly pliable and elastic cell membrane",
      "Average lifespan of approximately 120 days",
      "Smooth microvascular blood flow without obstruction",
    ],
    clinicalImpact:
      "Delivers steady oxygen supply to vital organs, muscles, and brain tissues with minimal friction.",
    pathologyColor: "#c42336",
  },
  {
    id: "sickle",
    name: "Sickle Cell",
    scientificName: "Drepanocyte (HbS Polymerization)",
    svgId: "scl",
    image: "/images/cells/sickle-cell.png",
    shortDesc: "Rigid, crescent-shaped cell that clumps and causes vaso-occlusion.",
    fullDesc:
      "In Sickle Cell Disease, a point mutation causes abnormal hemoglobin (HbS) to polymerize under low oxygen conditions. The red cell stretches into a rigid sickle shape that gets trapped in small capillaries, precipitating severe pain episodes and tissue ischemia.",
    characteristics: [
      "Rigid, fragile crescent structure",
      "Prone to premature hemolysis (lifespan drops to 10–20 days)",
      "High cell stickiness leading to vaso-occlusive crises",
      "Chronic hemolytic anemia and organ strain",
    ],
    clinicalImpact:
      "Blocks microvascular circulation, causing intense pain crises, acute chest syndrome, and organ vulnerability.",
    pathologyColor: "#a82237",
  },
  {
    id: "thalassemia",
    name: "Thalassemia Cell",
    scientificName: "Microcytic Hypochromic Erythrocyte",
    svgId: "rbcp",
    image: "/images/cells/thalassemia-cell.png",
    shortDesc: "Small, pale target cell with reduced hemoglobin synthesis.",
    fullDesc:
      "Thalassemia is an inherited blood disorder characterized by impaired globin chain synthesis (alpha or beta). Cells appear microcytic (unusually small) and hypochromic (pale), with abnormal target-cell morphology and significantly lowered oxygen-carrying capacity.",
    characteristics: [
      "Microcytic (small) and hypochromic (pale)",
      "Target-like 'bullseye' appearance under smear",
      "Ineffective erythropoiesis in bone marrow",
      "Severe chronic anemia requiring regular transfusions in major cases",
    ],
    clinicalImpact:
      "Results in chronic fatigue, paleness, spleen enlargement, and requires meticulous iron-chelation therapy.",
    pathologyColor: "#d9606f",
  },
];

