import { CLOUDINARY_ASSETS } from "@/utils/cloudinary";

export interface DiseaseInfo {
  id: string; // "sickle-cell" | "thalassemia"
  name: string;
  scientificName: string;
  shortDefinition: string;
  fullDefinition: string;
  image: string;
  category: string;
  inheritance: string;
  primaryDefect: string;
  keySymptoms: string[];
  diagnosticStandard: string;
  clinicalManagement: string[];
  complications: string[];
  udidEntitlement: string;
  preventionAdvisory: string;
}

export const DISEASES_DATA: DiseaseInfo[] = [
  {
    id: "sickle-cell",
    name: "Sickle Cell Disease",
    scientificName: "Drepanocytosis / Hemoglobin S (HbS) Hemoglobinopathy",
    shortDefinition:
      "An inherited genetic blood disorder where abnormal hemoglobin S causes red blood cells to deform into rigid, sticky sickles, causing severe pain crises and capillary blockages.",
    fullDefinition:
      "Sickle Cell Disease (SCD) is an inherited red blood cell disorder caused by a single point mutation in the beta-globin gene on chromosome 11. Under deoxygenated conditions, abnormal hemoglobin molecules (HbS) polymerize into long, stiff rods within red cells, stretching them into rigid, crescent-like 'sickles.' Unlike normal flexible erythrocytes that glide effortlessly through capillaries, sickle cells become sticky and fragile, clogging microvascular blood vessels, impeding oxygen delivery, and prematurely breaking down within 10 to 20 days.",
    image: "/images/cells/sickle_cell_arch.png",
    category: "Autosomal Recessive Hemoglobinopathy",
    inheritance: "Autosomal Recessive (1 in 4 chance when both parents are carriers)",
    primaryDefect: "Valine substitution for glutamic acid at codon 6 of β-globin chain",
    keySymptoms: [
      "Severe episodic vaso-occlusive bone and joint pain crises",
      "Chronic hemolytic anemia, fatigue, and jaundice",
      "Swelling of hands and feet (dactylitis) in infants",
      "Frequent infections and spleen vulnerability (functional asplenia)",
      "Delayed growth and pubertal maturation in adolescents",
    ],
    diagnosticStandard: "Automated High-Performance Liquid Chromatography (HPLC) & Confirmatory Genetic Testing",
    clinicalManagement: [
      "Daily disease-modifying Hydroxyurea therapy to boost protective Fetal Hemoglobin (HbF)",
      "Daily prophylactic folic acid supplementation",
      "Pneumococcal and meningococcal immunizations plus prophylactic penicillin",
      "Rapid intravenous hydration and protocol-driven analgesia during vaso-occlusive crises",
      "Safe, leukodepleted blood transfusions for acute chest syndrome or stroke risk",
      "Curative Allogeneic Bone Marrow / Stem Cell Transplantation for eligible candidates",
    ],
    complications: [
      "Acute Chest Syndrome (ACS) — life-threatening pulmonary vaso-occlusion",
      "Silent cerebral infarcts and overt stroke in children",
      "Avascular necrosis (AVN) of the femoral and humeral head",
      "Chronic kidney disease and retinopathy",
      "Splenic sequestration and functional asplenia",
    ],
    udidEntitlement:
      "Classified as a benchmark disability under the Rights of Persons with Disabilities (RPwD) Act, 2016. Entitled to official Government UDID Cards, medical travel concessions, and educational scholarships.",
    preventionAdvisory:
      "Universal premarital carrier screening with HPLC testing prevents carrier-to-carrier marriages, safeguarding future generations against inheriting clinical sickle cell disease.",
  },
  {
    id: "thalassemia",
    name: "Thalassemia",
    scientificName: "Microcytic Hypochromic Codocytosis (Alpha & Beta Globin Defects)",
    shortDefinition:
      "A hereditary blood disorder caused by impaired globin chain synthesis, producing fragile, pale target cells, severe chronic anemia, and lifelong transfusion dependency.",
    fullDefinition:
      "Thalassemia is an inherited hemoglobin synthesis disorder characterized by the absent or deficient production of normal alpha or beta-globin chains. Without balanced globin chains, the body cannot form healthy adult hemoglobin (HbA). Red blood cells become microcytic (unusually small), hypochromic (pale), and fragile, exhibiting a distinctive 'target cell' morphology. The bone marrow attempts futile, ineffective erythropoiesis, leading to massive expansion of marrow cavities, facial bone deformities, profound anemia, and extreme dependence on regular blood transfusions.",
    image: "/images/cells/thalassemia-cell.png",
    category: "Quantitative Globin Chain Deficiency",
    inheritance: "Autosomal Recessive (Both parents must carry beta-thalassemia minor trait)",
    primaryDefect: "Gene deletions (alpha-thalassemia) or point mutations (beta-thalassemia) impairing globin chain output",
    keySymptoms: [
      "Profound pallor, listlessness, and chronic severe anemia starting in early infancy",
      "Failure to thrive, poor weight gain, and stunted physical development",
      "Abdominal distension due to severe splenomegaly and hepatomegaly",
      "Facial bone changes (prominent cheekbones, forehead bossing, malocclusion)",
      "Iron overload complications in the heart, liver, and endocrine organs",
    ],
    diagnosticStandard: "Automated HPLC (Quantification of HbA2 > 3.5% & elevated HbF) & Molecular Mutation Analysis",
    clinicalManagement: [
      "Regular leukodepleted, phenotypically matched packed red blood cell transfusions (every 2–4 weeks)",
      "Daily oral or subcutaneous Iron Chelation Therapy (Deferasirox, Deferiprone, or Desferrioxamine) to prevent lethal hemosiderosis",
      "Regular serum ferritin monitoring and T2* cardiac and hepatic MRI assessments",
      "Splenectomy consideration in patients with hypersplenism and escalating transfusion requirements",
      "Curative Allogeneic Hematopoietic Stem Cell Transplantation (BMT) from matched sibling or unrelated donors",
    ],
    complications: [
      "Transfusional hemosiderosis (cardiac failure, liver cirrhosis, endocrine failure)",
      "Severe osteoporosis, pathological fractures, and bone deformities",
      "Endocrine disorders (diabetes mellitus, hypogonadism, hypoparathyroidism)",
      "Pulmonary hypertension and chronic leg ulcers",
    ],
    udidEntitlement:
      "Recognized disability under the RPwD Act, 2016. Patients holding official UDID Cards receive free blood transfusions, transport concessions, and state welfare allowances.",
    preventionAdvisory:
      "Mandatory carrier screening before marriage ensures that trait carriers (Beta-Thalassemia Minor) can receive expert prenatal genetic counseling and avoid giving birth to transfusion-dependent Thalassemia Major children.",
  },
];

export function getDiseaseById(id: string): DiseaseInfo | undefined {
  return DISEASES_DATA.find((d) => d.id === id);
}

