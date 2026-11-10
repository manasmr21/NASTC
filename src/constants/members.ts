import { Member } from "@/types";
import { CLOUDINARY_ASSETS } from "@/utils/cloudinary";

export const MEMBERS_DATA: Member[] = [
  {
    name: "Dr. Arpita Priyadarshini",
    role: "President",
    credentials: [
      "Professor, Dept. of Physiology, DRIEMS Institute of Medical Sciences",
    ],
    photo: CLOUDINARY_ASSETS.members.drArpita,
  },
  {
    name: "Prof. Dr. R. K. Jena",
    role: "Chief Advisor",
    credentials: [
      "BMT Physician Former Professor & Head Dept.of Clinical Hematology S.C.B.Medical College & Hospital, Cuttack",
      "President : Indian Society of Hematology, 2019-20",
      "Secretary : Indian College of Hematology, Eastern Hematology Group, Odisha Hematology",
    ],
    photo: CLOUDINARY_ASSETS.members.drRkJena,
  },
  {
    name: "Dr. Dinabandhu Sahoo",
    role: "Advisor",
    credentials: [
      "Former Team Leader, OSHSRC, National Health Mission, Odisha",
    ],
    photo: CLOUDINARY_ASSETS.members.drDinabandhu,
  },
  {
    name: "Dr. Madhusmita Bal",
    role: "Technical Advisor",
    credentials: [
      "Scientist-E, ICMR - RMRC, Bhubaneswar",
    ],
    photo: CLOUDINARY_ASSETS.members.drMadhusmita,
  },
];
