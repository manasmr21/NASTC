"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Dna, FlaskConical, Layers, ArrowDown, ArrowRight } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { CurtainReveal } from "./CurtainReveal";

interface HeroProps {
  isLoaded?: boolean;
}

export const Hero: React.FC<HeroProps> = ({ isLoaded = true }) => {
  // Cursor tracking for realistic 3D cell parallax & interaction
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 22, stiffness: 140, mass: 0.8 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      // Map cursor coordinates from center: -1 (left/top) to 1 (right/bottom)
      const x = (e.clientX / innerWidth - 0.5) * 2;
      const y = (e.clientY / innerHeight - 0.5) * 2;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  // Differential 3D parallax offsets for each biological cellular layer
  const rbcX = useTransform(smoothX, [-1, 1], [-48, 48]);
  const rbcY = useTransform(smoothY, [-1, 1], [-38, 38]);

  const sickleX = useTransform(smoothX, [-1, 1], [-36, 36]);
  const sickleY = useTransform(smoothY, [-1, 1], [-44, 44]);

  const wbcNeutrophilX = useTransform(smoothX, [-1, 1], [-40, 40]);
  const wbcNeutrophilY = useTransform(smoothY, [-1, 1], [-30, 30]);

  const wbcLymphocyteX = useTransform(smoothX, [-1, 1], [-26, 26]);
  const wbcLymphocyteY = useTransform(smoothY, [-1, 1], [-32, 32]);

  const bgCellX = useTransform(smoothX, [-1, 1], [-18, 18]);
  const bgCellY = useTransform(smoothY, [-1, 1], [-15, 15]);

  const handleScrollTo = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string
  ) => {
    e.preventDefault();
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname);
    }
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="top"
      className="relative min-h-screen min-h-[100dvh] w-full flex flex-col justify-between overflow-hidden bg-[#faf5f0] text-[#231618] pt-28 sm:pt-32 pb-6 lg:pb-8"
    >
      {/* High-Resolution Flowing Blood-Silk Fluid Wave Background */}
      <div className="absolute inset-0 w-full h-full pointer-events-none select-none z-0">
        <Image
          src="/images/new-bg-hero.png"
          alt="Flowing Blood Wave Texture Background"
          fill
          priority
          unoptimized
          className="object-cover object-center"
        />
      </div>

      {/* Delicate Scientific & Celestial Geometry (Fine Line Orbit & Crosshairs) */}
      <svg
        className="absolute right-[6%] sm:right-[12%] top-[8%] sm:top-[10%] w-[320px] sm:w-[440px] lg:w-[520px] h-[320px] sm:h-[440px] lg:h-[520px] pointer-events-none z-10 opacity-70 select-none"
        viewBox="0 0 500 500"
      >
        {/* Delicate Circular Orbit */}
        <circle
          cx="250"
          cy="250"
          r="190"
          fill="none"
          stroke="#8a1422"
          strokeWidth="0.8"
          strokeOpacity="0.35"
        />
        {/* Top Orbit Crosshair */}
        <g transform="translate(250, 60)">
          <line x1="-12" y1="0" x2="12" y2="0" stroke="#8a1422" strokeWidth="1" strokeOpacity="0.6" />
          <line x1="0" y1="-12" x2="0" y2="12" stroke="#8a1422" strokeWidth="1" strokeOpacity="0.6" />
          <circle cx="0" cy="0" r="1.5" fill="#8a1422" fillOpacity="0.8" />
        </g>
        {/* Right Subtle Crosshair */}
        <g transform="translate(430, 310)">
          <line x1="-8" y1="0" x2="8" y2="0" stroke="#8a1422" strokeWidth="0.8" strokeOpacity="0.4" />
          <line x1="0" y1="-8" x2="0" y2="8" stroke="#8a1422" strokeWidth="0.8" strokeOpacity="0.4" />
        </g>
      </svg>

      {/* Floating 3D Cellular Elements Layered Seamlessly on the Silk Wave with Real-Time Cursor Reactivity */}
      <div className="absolute inset-0 pointer-events-none select-none z-10 overflow-hidden">
        {/* Center Large Biconcave Erythrocyte - Multi-Layer Motion (Cursor Parallax + Organic Float + Reactive Hover) */}
        <motion.div
          style={{ x: rbcX, y: rbcY }}
          className="absolute right-[14%] sm:right-[19%] lg:right-[23%] top-[33%] sm:top-[32%] w-[160px] sm:w-[220px] lg:w-[270px] z-20 pointer-events-auto cursor-pointer"
        >
          <motion.div
            animate={{
              y: [-8, 8, -8],
              rotate: [-1, 1.5, -1],
            }}
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="w-full h-full"
          >
            <motion.div
              whileHover={{
                scale: 1.09,
                filter: "drop-shadow(0 20px 35px rgba(163, 18, 35, 0.45))",
              }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: "spring", stiffness: 350, damping: 20 }}
              className="w-full h-full drop-shadow-2xl"
            >
              <Image
                src="/images/cells/rbc_biconcave.png"
                alt="Biconcave Red Blood Cell Erythrocyte"
                width={433}
                height={350}
                className="w-full h-auto select-none pointer-events-none -rotate-[14deg]"
                priority
              />
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Right Iconic Sickle Cell Arch - Multi-Layer Motion */}
        <motion.div
          style={{ x: sickleX, y: sickleY }}
          className="absolute right-[1.5%] sm:right-[3.5%] lg:right-[6%] top-[14%] sm:top-[13%] w-[115px] sm:w-[155px] lg:w-[195px] z-20 pointer-events-auto cursor-pointer"
        >
          <motion.div
            animate={{
              y: [-10, 10, -10],
              rotate: [1, -2, 1],
            }}
            transition={{
              duration: 8.2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.6,
            }}
            className="w-full h-full"
          >
            <motion.div
              whileHover={{
                scale: 1.11,
                rotate: 4,
                filter: "drop-shadow(0 20px 30px rgba(163, 18, 35, 0.45))",
              }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: "spring", stiffness: 350, damping: 20 }}
              className="w-full h-full drop-shadow-xl"
            >
              <Image
                src="/images/cells/sickle_cell_arch.png"
                alt="Sickle Cell Hemoglobin S Crescent Morphology"
                width={314}
                height={366}
                className="w-full h-auto select-none pointer-events-none rotate-[6deg]"
                priority
              />
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Textured Spherical White Blood Cell (Neutrophil) - Multi-Layer Motion */}
        <motion.div
          style={{ x: wbcNeutrophilX, y: wbcNeutrophilY }}
          className="absolute right-[11%] sm:right-[15%] lg:right-[18%] top-[51%] sm:top-[50%] w-[115px] sm:w-[150px] lg:w-[180px] z-20 pointer-events-auto cursor-pointer"
        >
          <motion.div
            animate={{
              y: [-7, 9, -7],
              rotate: [-2, 2, -2],
            }}
            transition={{
              duration: 6.8,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1.2,
            }}
            className="w-full h-full"
          >
            <motion.div
              whileHover={{
                scale: 1.1,
                filter: "drop-shadow(0 20px 30px rgba(180, 140, 180, 0.45))",
              }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: "spring", stiffness: 350, damping: 20 }}
              className="w-full h-full drop-shadow-xl"
            >
              <Image
                src="/images/cells/wbc_neutrophil.png"
                alt="White Blood Cell Leukocyte"
                width={307}
                height={290}
                className="w-full h-auto select-none pointer-events-none rotate-[10deg]"
                priority
              />
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Top-Right Secondary White Blood Cell (Lymphocyte) - Multi-Layer Motion */}
        <motion.div
          style={{ x: wbcLymphocyteX, y: wbcLymphocyteY }}
          className="absolute right-[11%] sm:right-[13%] lg:right-[14%] top-[8%] sm:top-[8%] w-[55px] sm:w-[75px] lg:w-[90px] z-10 pointer-events-auto cursor-pointer"
        >
          <motion.div
            animate={{
              y: [-6, 6, -6],
              rotate: [2, -2, 2],
            }}
            transition={{
              duration: 7.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1.8,
            }}
            className="w-full h-full"
          >
            <motion.div
              whileHover={{
                scale: 1.12,
                filter: "drop-shadow(0 15px 25px rgba(160, 120, 170, 0.4))",
              }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: "spring", stiffness: 350, damping: 20 }}
              className="w-full h-full"
            >
              <Image
                src="/images/cells/wbc_lymphocyte.png"
                alt="Immune Cell Lymphocyte"
                width={300}
                height={290}
                className="w-full h-auto opacity-90 select-none pointer-events-none"
              />
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Depth-of-Field Blurred Cells in Distance Along Silk Ribbon - Subtle Parallax & Organic Motion Float */}
        <motion.div
          style={{ x: bgCellX, y: bgCellY }}
          className="absolute right-[44%] sm:right-[46%] top-[58%] w-[70px] sm:w-[95px] z-10 opacity-75 pointer-events-none select-none"
        >
          <motion.div
            animate={{ y: [-5, 6, -5] }}
            transition={{ duration: 8.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
            className="w-full h-full"
          >
            <Image
              src="/images/cells/rbc_blur.png"
              alt="Distant Red Blood Cell"
              width={433}
              height={350}
              className="w-full h-auto -rotate-[35deg]"
            />
          </motion.div>
        </motion.div>

        <motion.div
          style={{ x: bgCellX, y: bgCellY }}
          className="absolute right-[28%] sm:right-[30%] top-[19%] w-[50px] sm:w-[68px] z-10 opacity-70 pointer-events-none select-none"
        >
          <motion.div
            animate={{ y: [-6, 5, -6] }}
            transition={{ duration: 9.2, repeat: Infinity, ease: "easeInOut", delay: 2.1 }}
            className="w-full h-full"
          >
            <Image
              src="/images/cells/sickle_blur.png"
              alt="Distant Sickle Cell"
              width={314}
              height={366}
              className="w-full h-auto rotate-[42deg]"
            />
          </motion.div>
        </motion.div>

        <motion.div
          style={{ x: bgCellX, y: bgCellY }}
          className="absolute right-[30%] sm:right-[32%] top-[64%] w-[42px] sm:w-[54px] z-10 opacity-80 pointer-events-none select-none"
        >
          <motion.div
            animate={{ y: [-4, 5, -4] }}
            transition={{ duration: 7.8, repeat: Infinity, ease: "easeInOut", delay: 1.8 }}
            className="w-full h-full"
          >
            <Image
              src="/images/cells/rbc_blur.png"
              alt="Small Red Blood Cell"
              width={433}
              height={350}
              className="w-full h-auto"
            />
          </motion.div>
        </motion.div>

        <motion.div
          style={{ x: bgCellX, y: bgCellY }}
          className="absolute right-[22%] sm:right-[23%] top-[29%] w-[36px] sm:w-[46px] z-10 opacity-70 pointer-events-none select-none"
        >
          <motion.div
            animate={{ y: [-4, 4, -4] }}
            transition={{ duration: 8.8, repeat: Infinity, ease: "easeInOut", delay: 3.2 }}
            className="w-full h-full"
          >
            <Image
              src="/images/cells/rbc_blur.png"
              alt="Micro Red Blood Cell"
              width={433}
              height={350}
              className="w-full h-auto -rotate-[15deg]"
            />
          </motion.div>
        </motion.div>

        <motion.div
          style={{ x: bgCellX, y: bgCellY }}
          className="absolute right-[6%] sm:right-[8%] top-[13%] w-[38px] sm:w-[48px] z-10 opacity-65 pointer-events-none select-none"
        >
          <motion.div
            animate={{ y: [-5, 5, -5] }}
            transition={{ duration: 9.6, repeat: Infinity, ease: "easeInOut", delay: 4.1 }}
            className="w-full h-full"
          >
            <Image
              src="/images/cells/sickle_blur.png"
              alt="Distant Sickle Cell"
              width={314}
              height={366}
              className="w-full h-auto -rotate-[30deg]"
            />
          </motion.div>
        </motion.div>
      </div>


      {/* Hero Primary Content (Left Editorial Column) */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl lg:max-w-3xl flex flex-col justify-center"
        >
          {/* Pre-title with horizontal red accent bar */}
          <div className="flex items-center gap-2.5 mb-6">
            <motion.span
              initial={{ width: 0 }}
              animate={isLoaded ? { width: "1.5rem" } : { width: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="h-[2px] bg-[#8a1422] inline-block"
            />
            <span className="text-[11px] sm:text-xs font-semibold tracking-[0.2em] text-[#5c4a47] uppercase">
              REGISTERED SOCIETY · ODISHA, INDIA
            </span>
          </div>

          {/* Master Headline: Only these 3 lines have the Expand & Shrink Curtain Reveal */}
          <h1 className="flex flex-col items-start mb-6">
            {/* Line 1 */}
            <CurtainReveal isActive={isLoaded} delay={0.15} curtainColor="#7a0f1b" className="inline-block mb-1">
              <span className="font-serif text-4xl sm:text-5xl lg:text-[62px] font-normal text-[#231618] leading-[1.12] tracking-tight block py-0.5 pr-2">
                National Alliance for
              </span>
            </CurtainReveal>

            {/* Line 2 */}
            <CurtainReveal isActive={isLoaded} delay={0.32} curtainColor="#7a0f1b" className="inline-block mb-1">
              <span className="font-serif text-4xl sm:text-5xl lg:text-[62px] font-normal text-[#231618] leading-[1.12] tracking-tight block py-0.5 pr-2">
                <span className="italic font-normal text-[#8a1422]">Sickle Cell</span> and
              </span>
            </CurtainReveal>

            {/* Line 3 */}
            <CurtainReveal isActive={isLoaded} delay={0.48} curtainColor="#7a0f1b" className="inline-block">
              <span className="font-serif text-4xl sm:text-5xl lg:text-[62px] font-normal text-[#231618] leading-[1.12] tracking-tight block py-0.5 pr-2">
                Thalassemia Control
              </span>
            </CurtainReveal>
          </h1>

          {/* Subtitle paragraph: Each line has its own Expand & Shrink Curtain Reveal */}
          <div className="flex flex-col items-start mb-9 max-w-lg">
            {/* Subtitle Line 1 */}
            <CurtainReveal isActive={isLoaded} delay={0.62} curtainColor="#7a0f1b" className="inline-block mb-1">
              <span className="text-[#5c4a47] text-sm sm:text-base leading-relaxed font-sans font-normal block py-0.5 pr-2">
                Working together for awareness, early detection and community
              </span>
            </CurtainReveal>

            {/* Subtitle Line 2 */}
            <CurtainReveal isActive={isLoaded} delay={0.76} curtainColor="#7a0f1b" className="inline-block mb-1">
              <span className="text-[#5c4a47] text-sm sm:text-base leading-relaxed font-sans font-normal block py-0.5 pr-2">
                support, so no family faces sickle cell disease or thalassemia
              </span>
            </CurtainReveal>

            {/* Subtitle Line 3 */}
            <CurtainReveal isActive={isLoaded} delay={0.9} curtainColor="#7a0f1b" className="inline-block">
              <span className="text-[#5c4a47] text-sm sm:text-base leading-relaxed font-sans font-normal block py-0.5 pr-2">
                unprepared.
              </span>
            </CurtainReveal>
          </div>

          {/* Primary & Secondary Call to Actions */}
          <div className="flex flex-wrap items-center gap-6 sm:gap-8">
            <Link
              href="#about"
              onClick={(e) => handleScrollTo(e, "about")}
              className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-none font-semibold text-xs sm:text-[13px] tracking-wider uppercase text-white bg-[#7a0f1b] border border-[#7a0f1b] hover:bg-white hover:text-[#7a0f1b] hover:border-[#7a0f1b] shadow-xs transition-all duration-200 active:scale-[0.98]"
            >
              <span>Learn More</span>
              <ArrowDown className="w-3.5 h-3.5 -rotate-45 transition-transform duration-300 ease-out group-hover:rotate-0 group-hover:translate-y-1" />
            </Link>

            <Link
              href="#contact"
              onClick={(e) => handleScrollTo(e, "contact")}
              className="group inline-flex items-center gap-2 text-xs sm:text-[13px] font-semibold text-[#231618] border-b border-[#231618] pb-0.5 hover:text-[#8a1422] hover:border-[#8a1422] transition-all duration-200"
            >
              <span>Get in Touch</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#8a1422] -rotate-45 transition-transform duration-300 ease-out group-hover:rotate-0 group-hover:translate-x-1" />
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Hero Bottom Strip: Clinical Snapshot Stats */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-6">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center justify-end pt-4 border-t border-[#231618]/[0.08]"
        >
          {/* 3 Metric Badges Separated by Vertical Hairline Dividers */}
          <div className="flex flex-wrap items-center gap-6 sm:gap-8 lg:gap-10">
            {/* Stat 1: Clinical Snapshot */}
            <div className="flex items-center gap-3">
              <Dna className="w-5 h-5 text-[#8a1422] flex-shrink-0" />
              <div className="flex flex-col">
                <span className="text-xs sm:text-[13px] font-bold text-[#231618] leading-tight">
                  Clinical Snapshot
                </span>
                <span className="text-[10px] sm:text-[11px] text-[#7a6b68] leading-tight">
                  Genetics & screening
                </span>
              </div>
            </div>

            {/* Hairline Divider */}
            <div className="hidden sm:block w-[1px] h-7 bg-[#231618]/15" />

            {/* Stat 2: HPLC Test */}
            <div className="flex items-center gap-3">
              <FlaskConical className="w-5 h-5 text-[#8a1422] flex-shrink-0" />
              <div className="flex flex-col">
                <span className="text-xs sm:text-[13px] font-bold text-[#231618] leading-tight">
                  HPLC Test
                </span>
                <span className="text-[10px] sm:text-[11px] text-[#7a6b68] leading-tight">
                  Gold standard
                </span>
              </div>
            </div>

            {/* Hairline Divider */}
            <div className="hidden sm:block w-[1px] h-7 bg-[#231618]/15" />

            {/* Stat 3: Carrier Risk */}
            <div className="flex items-center gap-3">
              <Layers className="w-5 h-5 text-[#8a1422] flex-shrink-0" />
              <div className="flex flex-col">
                <span className="text-xs sm:text-[13px] font-bold text-[#231618] leading-tight">
                  Carrier Risk
                </span>
                <span className="text-[10px] sm:text-[11px] text-[#7a6b68] leading-tight">
                  1 in 4 probability
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
