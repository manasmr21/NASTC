import { Achievement } from "@/types";
import { CLOUDINARY_ASSETS } from "@/utils/cloudinary";

export interface ExtendedAchievement extends Achievement {
  registrationNo?: string;
  venue?: string;
  chiefGuest?: string;
  distinguishedGuests?: string[];
  medicalExperts?: string[];
  motto?: string;
}

export const ACHIEVEMENTS_DATA: ExtendedAchievement[] = [
  {
    id: "empowering-patients-udid-milestone",
    title: "NASTC’s Remarkable Achievement in Empowering Sickle Cell and Thalassemia Patients Across Odisha",
    tagline: "Together for Awareness, Support and a Better Tomorrow",
    shortDesc:
      "Bringing together more than 470 Sickle Cell and Thalassemia patients from all districts of Odisha within 6 months, and successfully facilitating over 100 UDID Card applications to unlock rightful government welfare support.",
    fullDesc:
      "The National Alliance for Sickle Cell and Thalassemia Control (NASTC) has achieved a significant milestone in its mission to support, empower, and create awareness among Sickle Cell Disease (SCD) and Thalassemia patients across Odisha.\n\nWith official recognition from the Government of Odisha and registration as a society under Registration No. 1040/1820202600048, NASTC has made remarkable progress within just six months of its establishment.\n\nDuring this short period, NASTC has successfully brought together more than 470 Sickle Cell and Thalassemia patients from all districts of Odisha, creating a growing network of patients, families, volunteers, and healthcare professionals.\n\nWhile connecting with patients, we discovered that many were unaware of important government welfare schemes and facilities, particularly the Unique Disability ID (UDID) Card, which can help eligible individuals access various disability-related benefits and government services.\n\nRecognising this gap, NASTC took the initiative to educate and assist its members through regular online meetings, awareness sessions, and individual guidance. Our team has continuously worked to help patients understand the application process, required documents, eligibility criteria, and potential benefits of the UDID Card.\n\nAs a result of these collective efforts, NASTC has successfully facilitated the application of more than 100 UDID Cards for its members to date.\n\nThis achievement is not merely about numbers; it represents more than 100 steps towards awareness, empowerment, and access to rightful government support.\n\nNASTC believes that no patient should be deprived of government facilities simply because of a lack of information or guidance. We remain committed to reaching every corner of Odisha, strengthening patient support networks, spreading awareness, and ensuring that every eligible Sickle Cell and Thalassemia patient receives the guidance and assistance they deserve.\n\nOur journey has just begun. Together, we can turn awareness into action and support into empowerment.",
    date: "October 2026",
    year: "2026",
    category: "Community Outreach",
    location: "All 30 Districts, Odisha",
    heroImage: CLOUDINARY_ASSETS.achievements.udidMilestoneHero,
    gallery: [
      CLOUDINARY_ASSETS.gallery.r2_3,
      CLOUDINARY_ASSETS.gallery.r1_2,
      CLOUDINARY_ASSETS.gallery.r2_4,
      CLOUDINARY_ASSETS.gallery.r3_1,
    ],
    metrics: [
      {
        label: "Patients Connected",
        value: "470+",
        subtext: "Across all districts of Odisha",
      },
      {
        label: "UDID Cards Facilitated",
        value: "100+",
        subtext: "Official government disability IDs assisted",
      },
      {
        label: "Geographic Coverage",
        value: "All 30",
        subtext: "Districts actively mobilized in Odisha",
      },
      {
        label: "Rapid Milestone",
        value: "6 Months",
        subtext: "Achieved since formal establishment",
      },
    ],
    highlights: [
      "Official society registration granted under Registration No. 1040/1820202600048 by the Government of Odisha.",
      "Mobilized an active statewide alliance uniting over 470 Sickle Cell and Thalassemia patients and families.",
      "Identified pervasive welfare unawareness and conducted structured virtual sessions on disability rights and government benefits.",
      "Provided step-by-step personalized assistance on UDID Card documentation, eligibility criteria, and online portal filings.",
      "Successfully facilitated over 100 UDID Card applications to date, directly empowering patients with government welfare access.",
      "Established continuous patient support hotlines and district-level volunteer follow-ups to ensure zero drop-outs.",
    ],
    challenge:
      "A vast majority of Sickle Cell and Thalassemia patients in Odisha, particularly across rural and tribal districts, were completely unaware of official government welfare schemes—most notably the Unique Disability ID (UDID) Card. Without proper documentation and guidance, eligible individuals were systematically deprived of disability concessions, financial aid, and state healthcare benefits.",
    solution:
      "NASTC recognized this critical information barrier and launched intensive virtual education meetings, simplified bilingual guides, and one-on-one document assistance. Our core team handheld patients through medical board certification, document verification, and the digital portal application until their UDID Cards were successfully processed.",
    impactStory:
      "Within just six months, NASTC transformed confusion into empowerment for over 100 patients who now possess official UDID Cards. Beyond numbers, this achievement provides lifelong dignity, travel concessions, medical subsidies, and educational benefits to families who previously had no guidance.",
    quote: {
      text: "This achievement is not merely about numbers; it represents more than 100 steps towards awareness, empowerment, and access to rightful government support.",
      author: "NASTC Governing Body",
      role: "Society Registration No. 1040/1820202600048, Govt. of Odisha",
    },
    partners: [
      "Government of Odisha (Society Reg. No. 1040/1820202600048)",
      "National Health Mission, Odisha",
      "Department of Social Security and Empowerment of Persons with Disabilities",
      "District Health & Welfare Administrations",
    ],
    registrationNo: "1040/1820202600048",
    motto: "NASTC – Together for Awareness, Support and a Better Tomorrow.",
    featured: true,
  },
  {
    id: "state-level-awareness-doctor-patient-interaction",
    title: "A Landmark Achievement: State-Level Sickle Cell Awareness Programme & Doctor–Patient Live Interaction",
    tagline: "Together for a Sickle Cell-Free Future",
    shortDesc:
      "A groundbreaking state-level symposium on 26th September 2026 at Hotel Atmaram, Jaydev Vihar, Bhubaneswar, bringing together Dr. Ruby Khan (NHM, Madhya Pradesh), top government health authorities, senior hematologists, and patients on a unified live dialogue platform.",
    fullDesc:
      "The National Alliance for Sickle Cell and Thalassemia Control (NASTC) achieved another major milestone by successfully organising a Sickle Cell Awareness Programme and Doctor–Patient Live Interaction on 26th September 2026 at Hotel Atmaram, Jaydev Vihar, Bhubaneswar, Odisha.\n\nThis programme marked an important step in NASTC's mission to bridge the gap between patients, medical professionals, and healthcare authorities.\n\nThe event brought together distinguished medical experts, government health officials, Sickle Cell patients, their families, and representatives of NASTC under one platform. The programme was graced by Dr. Ruby Khan, National Health Mission (NHM), Madhya Pradesh, as the Chief Guest, along with Dr. Dinabandhu Sahoo and Dr. Bijay Mohapatra from NHM, Odisha, and other distinguished guests.\n\nRenowned medical experts, including Prof. R. K. Jena, Prof. M. R. Mahapatra, Prof. T. K. Dolai, Prof. Jina Bhattacharyya, Prof. Maitreyee Bhattacharyya, Prof. H. Pati, and others, contributed their valuable knowledge and expertise.\n\nOne of the most significant aspects of this initiative was creating a common platform where patients could directly interact with experienced doctors, discuss their concerns, understand available healthcare facilities, and receive valuable guidance.\n\nOrganising such a programme with the participation of senior medical professionals and government health representatives was a proud achievement for NASTC, especially as a growing patient-support organisation.\n\nThis initiative demonstrated that NASTC is not merely building a patient network but actively working to connect patients with healthcare professionals, promote awareness, encourage collaboration, and improve access to healthcare services.\n\nFor NASTC, this was more than an event. It was a step towards building a stronger, more informed, and patient-centred Sickle Cell care ecosystem in Odisha.\n\nTogether for a Sickle Cell-Free Future.",
    date: "26th September 2026",
    year: "2026",
    category: "Frontline Healthcare",
    location: "Hotel Atmaram, Jaydev Vihar, Bhubaneswar, Odisha",
    venue: "Hotel Atmaram, Jaydev Vihar, Bhubaneswar",
    heroImage: CLOUDINARY_ASSETS.achievements.symposiumHero,
    gallery: [
      CLOUDINARY_ASSETS.gallery.r1_3,
      CLOUDINARY_ASSETS.gallery.r1_1,
      CLOUDINARY_ASSETS.gallery.r2_2,
      CLOUDINARY_ASSETS.gallery.r1_2,
    ],
    chiefGuest: "Dr. Ruby Khan, National Health Mission (NHM), Madhya Pradesh",
    distinguishedGuests: [
      "Dr. Dinabandhu Sahoo (National Health Mission, Odisha)",
      "Dr. Bijay Mohapatra (National Health Mission, Odisha)",
    ],
    medicalExperts: [
      "Prof. R. K. Jena (Former Prof. & Head, Dept. of Clinical Hematology, SCB Medical College, Cuttack)",
      "Prof. M. R. Mahapatra (Distinguished Clinical Hematologist)",
      "Prof. T. K. Dolai (Eminent Professor of Hematology)",
      "Prof. Jina Bhattacharyya (Professor & Clinical Hematology Specialist)",
      "Prof. Maitreyee Bhattacharyya (Senior Hematology Faculty & Researcher)",
      "Prof. H. Pati (Renowned Hematopathology & Clinical Specialist)",
    ],
    metrics: [
      {
        label: "Symposium Venue",
        value: "Hotel Atmaram",
        subtext: "Jaydev Vihar, Bhubaneswar",
      },
      {
        label: "Chief Guest",
        value: "Dr. Ruby Khan",
        subtext: "National Health Mission (NHM), Madhya Pradesh",
      },
      {
        label: "Medical Experts Panel",
        value: "6+ Professors",
        subtext: "Top hematologists and researchers",
      },
      {
        label: "Core Format",
        value: "Live Interaction",
        subtext: "Direct patient-to-doctor open Q&A",
      },
    ],
    highlights: [
      "Convened on 26th September 2026 at Hotel Atmaram, Jaydev Vihar, Bhubaneswar, Odisha.",
      "Chief Guest: Dr. Ruby Khan, National Health Mission (NHM), Madhya Pradesh, reaffirming state health policy support.",
      "Honored presence and addresses by Dr. Dinabandhu Sahoo and Dr. Bijay Mohapatra from NHM, Odisha.",
      "Comprehensive expert panel featuring Prof. R. K. Jena, Prof. M. R. Mahapatra, Prof. T. K. Dolai, Prof. Jina Bhattacharyya, Prof. Maitreyee Bhattacharyya, Prof. H. Pati, and others.",
      "Created an unprecedented common platform enabling sickle cell patients to directly interact with leading doctors, clarify doubts, and receive clinical advice.",
      "Catalyzed direct collaboration between patient communities, medical faculty, and government healthcare leadership for a patient-centered care ecosystem.",
    ],
    challenge:
      "Sickle cell patients often face immense barriers in accessing super-specialist hematologists and navigating complex health administration systems. Misinformation regarding pain crises, modern therapeutics, and available state welfare facilities often leads to delayed treatment and preventable complications.",
    solution:
      "NASTC brought senior government health officials, top academic hematologists, and grassroot patients together into a single room. Instead of traditional lecture-only seminars, this event dedicated substantial time to open, direct live dialogue where patients and parents could voice personal struggles and receive authoritative, compassionate medical guidance.",
    impactStory:
      "Patients and parents from various parts of Odisha shared their lived challenges directly with Dr. Ruby Khan (NHM, Madhya Pradesh) and eminent professors of hematology. The interactive format cleared deep-seated anxieties about hydroxyurea therapy, emergency hospital protocols, and daily hydration management, while alerting authorities to on-ground supply realities.",
    quote: {
      text: "For NASTC, this was more than an event. It was a step towards building a stronger, more informed, and patient-centred Sickle Cell care ecosystem in Odisha.",
      author: "Organizing Committee",
      role: "State-Level Sickle Cell Awareness Programme, Bhubaneswar",
    },
    partners: [
      "National Health Mission (NHM), Government of Odisha",
      "Eastern Hematology Group & Odisha Hematology",
      "SCB Medical College & Hospital Hematology Alumni",
      "NASTC Patient Advisory Network",
    ],
    motto: "Together for a Sickle Cell-Free Future.",
    featured: true,
  },
];

export function getAllAchievements(): ExtendedAchievement[] {
  return ACHIEVEMENTS_DATA;
}

export function getAchievementById(id: string): ExtendedAchievement | undefined {
  return ACHIEVEMENTS_DATA.find((item) => item.id === id);
}

