"use client";

import React from "react";
import Image from "next/image";
import { motion, type Variants } from "motion/react";

const textContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.1,
    },
  },
};

const emergeLeftVariants: Variants = {
  hidden: {
    opacity: 0,
    x: -36,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.75,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

interface AboutSectionProps {
  skipAnimations?: boolean;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ skipAnimations = false }) => {
  return (
    <section
      id="about"
      className="relative min-h-screen py-20 sm:py-28 lg:py-36 bg-[#faf5f0] text-[#231618] overflow-hidden flex items-center"
    >
      {/* Giant Faint Typography Watermark in Top-Right Background */}
      <div
        className="absolute right-[-2%] sm:right-[1%] -top-4 sm:top-2 lg:top-4 text-[130px] sm:text-[190px] lg:text-[250px] xl:text-[280px] font-serif font-bold text-[#8a1422]/[0.05] dark:text-white/[0.03] select-none pointer-events-none leading-none z-0 tracking-tight"
        aria-hidden="true"
      >
        NASTC
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 xl:px-16 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 xl:gap-14 items-center">

          {/* Left Column: Architectural Cellular Artwork Collage with Smooth Reveal */}
          <motion.div
            initial={skipAnimations ? false : { opacity: 0, scale: 0.96, y: 20 }}
            whileInView={skipAnimations ? undefined : { opacity: 1, scale: 1, y: 0 }}
            animate={skipAnimations ? { opacity: 1, scale: 1, y: 0 } : undefined}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: skipAnimations ? 0 : 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex items-center justify-center lg:justify-start"
          >
            {/* Architectural Arch & Stepped Collage Composition */}
            <div className="relative w-full max-w-[340px] sm:max-w-[400px] lg:max-w-[430px] group">
              {/* Fine Orbital Arc radiating out toward the right column */}
              <svg
                className="absolute -right-20 sm:-right-28 -top-12 sm:-top-16 w-[340px] sm:w-[420px] h-[340px] sm:h-[420px] pointer-events-none select-none opacity-40 z-0"
                viewBox="0 0 500 500"
                fill="none"
              >
                <circle
                  cx="210"
                  cy="270"
                  r="210"
                  stroke="#8a1422"
                  strokeWidth="0.8"
                  strokeOpacity="0.45"
                />
              </svg>

              {/* Cellular Artwork: Arch + Stepped Tower + Frosted Glass Square */}
              <div className="relative z-10 select-none">
                <Image
                  src="/images/about-composite-art-trans.png"
                  alt="A Registered Society for a Healthier Tomorrow - Microscopic Hematology Cellular Composition"
                  width={710}
                  height={800}
                  priority
                  className="w-full h-auto drop-shadow-xl transition-transform duration-500 group-hover:scale-[1.015]"
                />
              </div>
            </div>
          </motion.div>

          {/* Right Column: Editorial Typography Emerging From Left to Right */}
          <motion.div
            initial={skipAnimations ? "visible" : "hidden"}
            whileInView={skipAnimations ? undefined : "visible"}
            animate={skipAnimations ? "visible" : undefined}
            viewport={{ once: true, amount: 0.15 }}
            variants={textContainerVariants}
            className="lg:col-span-6 flex flex-col justify-center max-w-xl lg:max-w-none"
          >
            {/* Eyebrow Label with Accent Hairline Bar */}
            <motion.div variants={emergeLeftVariants} className="flex items-center gap-3.5 mb-6">
              <span className="text-xs sm:text-[13px] font-semibold tracking-[0.25em] text-[#5c4a47] uppercase font-sans">
                ABOUT US
              </span>
              <motion.span
                initial={{ width: 0 }}
                whileInView={{ width: "3.5rem" }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.25 }}
                className="h-[1.5px] bg-[#5c4a47]/30 inline-block"
              />
            </motion.div>

            {/* Master Headline: Line-by-Line Left-to-Right Emerging Typography */}
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-[50px] xl:text-[54px] font-normal text-[#231618] leading-[1.12] mb-6 tracking-tight flex flex-col items-start">
              {/* Line 1 */}
              <motion.span variants={emergeLeftVariants} className="block">
                A Registered Society
              </motion.span>

              {/* Line 2 */}
              <motion.span variants={emergeLeftVariants} className="block">
                for a{" "}
                <span className="italic font-normal text-[#8a1422]">Healthier</span>
              </motion.span>

              {/* Line 3 */}
              <motion.span variants={emergeLeftVariants} className="block italic font-normal text-[#8a1422]">
                Tomorrow
              </motion.span>
            </h2>

            {/* Description Paragraphs Emerging From Left */}
            <div className="space-y-4 max-w-xl text-[#5c4a47] text-xs sm:text-sm lg:text-[14.5px] leading-relaxed font-sans font-normal">
              <motion.p variants={emergeLeftVariants}>
                NASTC is a registered society headquartered in Bhubaneswar, Odisha working on Sickle Cell  Disease and Thalassemia Control. Our society is committed to transform the landscape of care and prevention of these severe inherited blood disorders across affected regions.
              </motion.p>
              <motion.p variants={emergeLeftVariants}>
                Recognizing the substantial physical, social, and economic challenges these diseases impose on individuals, families, and communities, our mission is to reduce this burden by integrating comprehensive medical care, robust prevention mechanisms, and extensive community empowerment into one sustainable model.
              </motion.p>
              <motion.p variants={emergeLeftVariants}>
                Our vision reflects the goal of fostering healthier communities where affected individuals receive timely, effective treatment while new cases are prevented through education and early intervention. We associate to reduce the burden of sickle cell disease and thalassemia by delivering accessible, quality medical care, promoting early detection, and fostering awareness, thereby contributing to healthier communities.
              </motion.p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
