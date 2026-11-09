"use client";

import React from "react";
import Image from "next/image";
import { motion, type Variants } from "motion/react";

interface PillarItem {
  id: string;
  number: string;
  image: string;
  titlePrimary: string;
  titleSecondary: string;
  desc: string;
  focusPoints: string[];
}

const PILLARS: PillarItem[] = [
  {
    id: "awareness",
    number: "01",
    image: "/images/cells/rbc_biconcave.png",
    titlePrimary: "Awareness &",
    titleSecondary: "Education",
    desc: "Conducting proactive educational programs to demystify sickle cell disease and thalassemia, dispelling societal taboos.",
    focusPoints: [
      "College Campus Seminars",
      "High School Genetics Workshops",
      "Bilingual Literature (Odia & English)",
    ],
  },
  {
    id: "prevention",
    number: "02",
    image: "/images/cells/wbc_lymphocyte.png",
    titlePrimary: "Prevention &",
    titleSecondary: "Screening",
    desc: "Promoting early detection via Hemoglobin Electrophoresis (HPLC) and genetic counseling.",
    focusPoints: [
      "Carrier Status Advocacy",
      "Pre-marital Screening Guidance",
      "Early Infant Diagnosis Encouragement",
    ],
  },
  {
    id: "community",
    number: "03",
    image: "/images/cells/sickle_cell_arch.png",
    titlePrimary: "Community &",
    titleSecondary: "Patient Support",
    desc: "Standing shoulder-to-shoulder with affected individuals and families through clinical guidance, psychosocial counseling and mutual aid.",
    focusPoints: [
      "Care Guidance & Navigation",
      "Emergency Blood Donor Network",
      "Family Counseling Forums",
    ],
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const pillarCardVariants: Variants = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export const FocusSection: React.FC = () => {
  return (
    <section
      id="focus"
      className="relative min-h-screen py-20 sm:py-28 lg:py-32 bg-[#faf5f0] text-[#231618] overflow-hidden flex flex-col justify-center border-t border-[#231618]/[0.08]"
    >
      {/* Background Watermark Typography */}
      <div
        className="absolute right-[-2%] sm:right-[1%] -top-4 sm:top-2 lg:top-4 text-[130px] sm:text-[190px] lg:text-[250px] xl:text-[280px] font-serif font-bold text-[#8a1422]/[0.05] dark:text-white/[0.03] select-none pointer-events-none leading-none z-0 tracking-tight"
        aria-hidden="true"
      >
        FOCUS
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 xl:px-16 w-full">
        {/* Section Header with Scroll Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-16 lg:mb-20 px-4"
        >
          {/* Eyebrow */}
          <div className="inline-flex items-center justify-center gap-3 mb-4 select-none">
            <span className="w-8 h-[1px] bg-[#8a1422]/40" />
            <span className="text-xs sm:text-[13px] font-semibold tracking-[0.25em] text-[#8a1422] uppercase font-sans">
              OUR CORE FOCUS
            </span>
            <span className="w-8 h-[1px] bg-[#8a1422]/40" />
          </div>

          {/* Main Title */}
          <h2 className="font-serif text-3xl sm:text-5xl lg:text-[54px] font-normal text-[#231618] leading-[1.12] tracking-tight mb-4">
            Strategic Pillars of{" "}
            <span className="italic font-normal text-[#8a1422]">NASTC</span>
          </h2>

          {/* Subtitle */}
          <p className="text-sm sm:text-base text-[#5c4a47] max-w-2xl mx-auto leading-relaxed font-sans font-normal">
            Three guiding pillars shape every initiative, camp, and dialogue
            undertaken by NASTC.
          </p>
        </motion.div>

        {/* 3 Columns Grid with Delicate Hairline Dividers & Staggered Scroll Entrance */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#231618]/10"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={containerVariants}
        >
          {PILLARS.map((pillar) => (
            <motion.div
              key={pillar.id}
              variants={pillarCardVariants}
              className="px-4 sm:px-6 lg:px-10 py-10 md:py-4 flex flex-col justify-between group"
            >
              <div>
                {/* Step Number Tag + Floating 3D Cell Display */}
                <div className="relative flex items-start justify-between min-h-[170px] sm:min-h-[190px] mb-6">
                  {/* 01 Number Tag with Short Line */}
                  <div className="inline-flex flex-col items-start gap-1 select-none pt-1">
                    <span className="font-mono text-xs sm:text-[13px] font-bold text-[#231618] tracking-wider">
                      {pillar.number}
                    </span>
                    <span className="w-6 h-[1.5px] bg-[#8a1422]/70" />
                  </div>

                  {/* Floating 3D Cell Visual with Circular Contour Ring */}
                  <div className="relative w-36 h-36 sm:w-40 sm:h-40 flex items-center justify-center mr-2">
                    {/* Fine Architectural Circular Arc behind cell */}
                    <svg
                      className="absolute inset-0 w-full h-full pointer-events-none text-[#8a1422]/20 select-none scale-105"
                      viewBox="0 0 120 120"
                      fill="none"
                    >
                      <circle
                        cx="60"
                        cy="60"
                        r="54"
                        stroke="currentColor"
                        strokeWidth="0.8"
                      />
                    </svg>

                    {/* 3D Cell Image */}
                    <Image
                      src={pillar.image}
                      alt={pillar.titlePrimary}
                      width={280}
                      height={280}
                      className="w-28 h-28 sm:w-32 sm:h-32 object-contain drop-shadow-[0_16px_28px_rgba(138,20,34,0.22)] transition-transform duration-500 ease-out group-hover:scale-105 select-none pointer-events-none"
                    />
                  </div>
                </div>

                {/* Pillar Title */}
                <h3 className="font-serif text-2xl sm:text-[28px] lg:text-[32px] font-normal text-[#231618] leading-[1.18] mb-4 tracking-tight">
                  {pillar.titlePrimary}
                  <br />
                  <span className="italic font-normal text-[#8a1422]">
                    {pillar.titleSecondary}
                  </span>
                </h3>

                {/* Pillar Description */}
                <p className="text-[#5c4a47] text-xs sm:text-[13.5px] leading-relaxed mb-6 font-sans font-normal">
                  {pillar.desc}
                </p>
              </div>

              {/* Bullet Points */}
              <ul className="space-y-2.5 pt-4 border-t border-[#231618]/[0.08]">
                {pillar.focusPoints.map((point, pIdx) => (
                  <li
                    key={pIdx}
                    className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#5c4a47] leading-snug"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#8a1422] flex-shrink-0 mt-1.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
