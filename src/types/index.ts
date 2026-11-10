export interface Member {
  name: string;
  role: string;
  credentials?: string[];
  note?: string;
  photo?: string;
}

export interface GalleryItem {
  id: string;
  type: "photo" | "video";
  category: "awareness" | "competition" | "screening";
  title: string;
  src?: string;
  href?: string;
  description?: string;
}

export interface CellTypeInfo {
  id: "healthy" | "sickle" | "thalassemia";
  name: string;
  scientificName: string;
  svgId: string;
  image?: string;
  shortDesc: string;
  fullDesc: string;
  characteristics: string[];
  clinicalImpact: string;
  pathologyColor: string;
}

export interface ActivityEvent {
  title: string;
  category: string;
  location: string;
  description: string;
  highlights: string[];
  date?: string;
}

export interface ContactInfo {
  address: {
    line1: string;
    line2: string;
    city: string;
    district: string;
    state: string;
    pincode: string;
    country: string;
  };
  email: string;
  phones: string[];
  registrationNo: string;
}

export type AchievementCategory =
  | "Screening & Diagnostics"
  | "Awareness & Education"
  | "Frontline Healthcare"
  | "Community Outreach"
  | "Patient Care & Treatment"
  | "Research & Policy";

export interface AchievementMetric {
  label: string;
  value: string;
  subtext?: string;
}

export interface AchievementQuote {
  text: string;
  author: string;
  role: string;
}

export interface Achievement {
  id: string; // url-friendly slug
  title: string;
  tagline: string;
  shortDesc: string;
  fullDesc: string;
  date: string;
  year: string;
  category: AchievementCategory;
  location: string;
  heroImage: string;
  gallery?: string[];
  metrics: AchievementMetric[];
  highlights: string[];
  challenge: string;
  solution: string;
  impactStory: string;
  quote?: AchievementQuote;
  partners?: string[];
  featured?: boolean;
}


