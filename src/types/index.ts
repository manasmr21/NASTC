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

