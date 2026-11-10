import { GalleryItem } from "@/types";

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: "all" | "medical" | "community" | "awareness";
  categoryLabel: string;
  location: string;
  date: string;
  description: string;
  width: number;
  height: number;
}

export const ROW_1 = [
  {
    src: "/images/gallery/gallery_r1_1.jpg",
    alt: "Physician clinical consultation and screening session",
    width: 606,
    height: 250,
  },
  {
    src: "/images/gallery/gallery_r1_2.jpg",
    alt: "NASTC volunteer outreach youth team",
    width: 502,
    height: 250,
  },
  {
    src: "/images/gallery/gallery_r1_3.jpg",
    alt: "Medical seminar and awareness address by NASTC leadership",
    width: 496,
    height: 250,
  },
];

export const ROW_2 = [
  {
    src: "/images/gallery/gallery_r2_1.jpg",
    alt: "Pediatric screening and oral examination checkup",
    width: 408,
    height: 204,
  },
  {
    src: "/images/gallery/gallery_r2_2.jpg",
    alt: "College campus educational presentation on hemoglobinopathies",
    width: 416,
    height: 204,
  },
  {
    src: "/images/gallery/gallery_r2_3.jpg",
    alt: "Volunteers recording patient registration and screening details",
    width: 414,
    height: 204,
  },
  {
    src: "/images/gallery/gallery_r2_4.jpg",
    alt: "Community awareness canopy and field mobilization desk",
    width: 350,
    height: 204,
  },
];

export const ROW_3 = [
  {
    src: "/images/gallery/gallery_r3_1.jpg",
    alt: "Participants queueing at outdoor hemoglobin screening tents",
    width: 538,
    height: 196,
  },
  {
    src: "/images/gallery/gallery_r3_2.jpg",
    alt: "Community educational wall mural painting initiative",
    width: 528,
    height: 196,
  },
  {
    src: "/images/gallery/gallery_r3_3.jpg",
    alt: "Environmental health and community sapling plantation drive",
    width: 538,
    height: 196,
  },
];

export const GALLERY_COLLECTION: GalleryPhoto[] = [
  {
    id: "gal-1",
    src: "/images/gallery/gallery_r1_1.jpg",
    alt: "Physician clinical consultation and screening session",
    title: "Clinical Consultation & Diagnostic Guidance",
    category: "medical",
    categoryLabel: "Medical & Clinical",
    location: "Hotel Atmaram, Bhubaneswar",
    date: "September 2026",
    description: "Expert hematologists and physicians interacting directly with sickle cell patients and counseling them on medication adherence and pain management.",
    width: 1200,
    height: 800,
  },
  {
    id: "gal-2",
    src: "/images/gallery/gallery_r1_2.jpg",
    alt: "NASTC volunteer outreach youth team",
    title: "NASTC Volunteer Network & Patient Advocates",
    category: "community",
    categoryLabel: "Community Outreach",
    location: "Bhubaneswar Secretariat",
    date: "August 2026",
    description: "Dedicated patient volunteers and organizers collaborating to support UDID card documentation and family outreach across all 30 districts.",
    width: 1200,
    height: 800,
  },
  {
    id: "gal-3",
    src: "/images/gallery/gallery_r1_3.jpg",
    alt: "Medical seminar and awareness address by NASTC leadership",
    title: "State-Level Sickle Cell Symposium & Keynote",
    category: "medical",
    categoryLabel: "Medical & Clinical",
    location: "Jaydev Vihar, Bhubaneswar",
    date: "26th September 2026",
    description: "Senior medical faculty and NHM dignitaries addressing attendees during the landmark State-Level Sickle Cell Awareness Programme.",
    width: 1200,
    height: 800,
  },
  {
    id: "gal-4",
    src: "/images/gallery/gallery_r2_1.jpg",
    alt: "Pediatric screening and oral examination checkup",
    title: "Pediatric Patient Health & Dental Examination",
    category: "medical",
    categoryLabel: "Medical & Clinical",
    location: "Community Health Block, Odisha",
    date: "July 2026",
    description: "Specialized pediatric health check-up monitoring growth parameters, dental health, and spleen palpation for young sickle cell patients.",
    width: 1200,
    height: 800,
  },
  {
    id: "gal-5",
    src: "/images/gallery/gallery_r2_2.jpg",
    alt: "College campus educational presentation on hemoglobinopathies",
    title: "College Campus Hemoglobin Genetics Forum",
    category: "awareness",
    categoryLabel: "Awareness & Education",
    location: "Patitapaban Degree Mahavidyalaya",
    date: "May 2026",
    description: "Interactive youth awareness presentation discussing trait inheritance, premarital counseling, and overcoming stigma surrounding hemoglobin disorders.",
    width: 1200,
    height: 800,
  },
  {
    id: "gal-6",
    src: "/images/gallery/gallery_r2_3.jpg",
    alt: "Volunteers recording patient registration and screening details",
    title: "UDID Card Guidance & Patient Registration Desk",
    category: "community",
    categoryLabel: "Community Outreach",
    location: "District Field Camp, Odisha",
    date: "June 2026",
    description: "Field volunteers guiding patients through digital registration, portal uploads, and government disability card benefit entitlements.",
    width: 1200,
    height: 800,
  },
  {
    id: "gal-7",
    src: "/images/gallery/gallery_r2_4.jpg",
    alt: "Community awareness canopy and field mobilization desk",
    title: "Community Outreach & Helpdesk Canopy",
    category: "community",
    categoryLabel: "Community Outreach",
    location: "Rural Block Center, Odisha",
    date: "June 2026",
    description: "Grassroots awareness camp providing educational literature in Odia, counseling families, and registering local patients for regular follow-ups.",
    width: 1200,
    height: 800,
  },
  {
    id: "gal-8",
    src: "/images/gallery/gallery_r3_1.jpg",
    alt: "Participants queueing at outdoor hemoglobin screening tents",
    title: "Community Blood Screening Camp",
    category: "community",
    categoryLabel: "Community Outreach",
    location: "Sub-Divisional Health Unit",
    date: "April 2026",
    description: "Community members gathering at the free diagnostic and screening facility organized by NASTC in collaboration with local health bodies.",
    width: 1200,
    height: 800,
  },
  {
    id: "gal-9",
    src: "/images/gallery/gallery_r3_2.jpg",
    alt: "Community educational wall mural painting initiative",
    title: "Youth Art & Creative Expression Against Stigma",
    category: "awareness",
    categoryLabel: "Awareness & Education",
    location: "District Educational Complex",
    date: "March 2026",
    description: "Creative student mural and poster contest illustrating healthy blood cells and spreading positive awareness regarding genetic traits.",
    width: 1200,
    height: 800,
  },
  {
    id: "gal-10",
    src: "/images/gallery/gallery_r3_3.jpg",
    alt: "Environmental health and community sapling plantation drive",
    title: "Community Health & Environmental Wellness Drive",
    category: "awareness",
    categoryLabel: "Awareness & Education",
    location: "Angul / Dhenkanal District",
    date: "March 2026",
    description: "Promoting community well-being, clean environment, and holistic health through student and youth tree-planting drives.",
    width: 1200,
    height: 800,
  },
];

export const GALLERY_DATA: GalleryItem[] = GALLERY_COLLECTION.map((photo) => ({
  id: photo.id,
  type: "photo",
  category: photo.category === "medical" ? "screening" : photo.category === "awareness" ? "awareness" : "screening",
  title: photo.title,
  src: photo.src,
  description: photo.description,
}));

