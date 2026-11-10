import { Member, GalleryItem, CellTypeInfo, ActivityEvent, ContactInfo } from "@/types";

export const CONTACT_DATA: ContactInfo = {
  address: {
    line1: "Plot No. 1252/1824, Khandagiri Vihar",
    line2: "Khandagiri",
    city: "Bhubaneswar",
    district: "Khordha",
    state: "Odisha",
    pincode: "751030",
    country: "India",
  },
  email: "official.nastc@gmail.com",
  phones: ["+91 8763528433", "+91 7205835346"],
  registrationNo: "Registered under Trusts Act, Government of Odisha | PAN: AABTN3060M",
};

export const MEMBERS_DATA: Member[] = [
  {
    name: "Dr. Arpita Priyadarshini",
    role: "President of NASTC",
    credentials: [
      "Professor, Dept. of Physiology",
      "DRIEMS Institute of Medical Sciences",
    ],
    photo: "",
  },
  {
    name: "Dr. Dinabandhu Sahoo",
    role: "Former Team Leader, OSHSRC",
    credentials: [
      "National Health Mission",
      "Odisha",
    ],
    photo: "",
  },
  {
    name: "Dr. R. K. Jena",
    role: "BMT Physician",
    credentials: [
      "Former Professor & Head",
      "Dept. of Clinical Hematology",
      "S.C.B. Medical College & Hospital, Cuttack",
    ],
    photo: "",
  },
];

export const GALLERY_DATA: GalleryItem[] = [
  {
    id: "g1",
    type: "photo",
    category: "awareness",
    title: "College Awareness Drive",
    description: "Orientation session with students on inherited hemoglobin traits.",
  },
  {
    id: "g2",
    type: "photo",
    category: "awareness",
    title: "Community Outreach",
    description: "Interactive village meeting addressing misconceptions around blood disorders.",
  },
  {
    id: "g3",
    type: "photo",
    category: "competition",
    title: "Essay & Drawing Competition",
    description: "Students expressing awareness through art and creative essays.",
  },
  {
    id: "g4",
    type: "photo",
    category: "competition",
    title: "Prize Distribution Ceremony",
    description: "Felicitation of winners promoting sickle cell awareness among youth.",
  },
  {
    id: "g5",
    type: "photo",
    category: "screening",
    title: "Screening Camp & Diagnostics",
    description: "Early screening and counseling setup for vulnerable communities.",
  },
  {
    id: "g6",
    type: "photo",
    category: "screening",
    title: "Blood Sample Collection",
    description: "Trained healthcare workers conducting safe HPLC screening.",
  },
  {
    id: "g7",
    type: "video",
    category: "awareness",
    title: "Program Highlights & Testimonials",
    description: "Documentary recording community feedback and survivor stories.",
  },
  {
    id: "g8",
    type: "video",
    category: "screening",
    title: "Camp Documentation Video",
    description: "Video coverage of rural health screening and genetic counseling.",
  },
];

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

export const ACTIVITIES_DATA: ActivityEvent[] = [
  {
    title: "Sickle Cell Disease Awareness & Student Creative Forum",
    category: "Campus Awareness Program",
    location: "Patitapaban Degree Mahavidyalaya, Jarapada, Odisha",
    description:
      "A comprehensive campus-wide initiative designed to educate college students about genetic inheritance, carrier screening, and prevention of sickle cell disease.",
    highlights: [
      "Interactive expert seminar on carrier genetics and marital pre-screening",
      "Statewide essay competition on 'Breaking the Silence on Sickle Cell'",
      "Student visual arts & drawing competition depicting blood health",
      "Distribution of educational brochures in Odia and English",
    ],
    date: "Recent Initiative",
  },
];

export const GOOGLE_FORM_URL = ""; // Fill when official Google Form is available

