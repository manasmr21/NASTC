"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronUp, ChevronDown, Dna, Activity, ShieldCheck, ArrowRight } from "lucide-react";
import {
  motion,
  AnimatePresence,
  type Variants,
  useMotionValue,
  useSpring,
} from "motion/react";
import { CLOUDINARY_ASSETS } from "@/utils/cloudinary";

interface CellDiseaseItem {
  id: string;
  number: string;
  name: string;
  scientificName: string;
  image: string;
  category: string;
  definition: string;
  diagnosis: string;
  inheritance: string;
  welfare: string;
  clinicalImpact: string;
  href: string;
}

const CELLS: CellDiseaseItem[] = [
  {
    id: "sickle-cell",
    number: "01",
    name: "Sickle Cell Disease",
    scientificName: "Drepanocyte (HbS Polymerization)",
    image: "/images/cells/sickle_cell_arch.png",
    category: "Hemoglobinopathy",
    definition:
      "An inherited genetic blood disorder where abnormal hemoglobin S polymerizes under low oxygen conditions, turning flexible red cells into rigid, sticky sickles that obstruct microvascular blood flow.",
    diagnosis: "Automated HPLC Test",
    inheritance: "Autosomal Recessive",
    welfare: "UDID Card Eligible",
    clinicalImpact:
      "Capillary entrapment triggers severe episodic vaso-occlusive pain crises, acute chest syndrome, and chronic hemolytic anemia.",
    href: "/diseases/sickle-cell",
  },
  {
    id: "thalassemia",
    number: "02",
    name: "Thalassemia",
    scientificName: "Microcytic Hypochromic Codocyte",
    image: "/images/cells/thalassemia-cell.png",
    category: "Globin Chain Defect",
    definition:
      "A hereditary hemoglobin disorder caused by impaired alpha or beta-globin chain synthesis, producing fragile, pale 'target' red blood cells, severe chronic anemia, and regular transfusion dependency.",
    diagnosis: "HPLC Quantification (HbA2 & HbF)",
    inheritance: "Autosomal Recessive",
    welfare: "UDID Card Eligible",
    clinicalImpact:
      "Produces profound chronic anemia, bone marrow cavity expansion, splenomegaly, and secondary transfusional iron overload.",
    href: "/diseases/thalassemia",
  },
];

const reelScrollVariants: Variants = {
  enter: (direction: number) => ({
    y: direction > 0 ? 80 : -80,
    opacity: 0,
    scale: 0.88,
  }),
  center: {
    y: 0,
    opacity: 1,
    scale: 1,
    transition: {
      y: { type: "spring", stiffness: 300, damping: 28 },
      opacity: { duration: 0.3 },
      scale: { duration: 0.35 },
    },
  },
  exit: (direction: number) => ({
    y: direction > 0 ? -80 : 80,
    opacity: 0,
    scale: 0.88,
    transition: {
      y: { type: "spring", stiffness: 300, damping: 28 },
      opacity: { duration: 0.25 },
      scale: { duration: 0.25 },
    },
  }),
};

const infoRevealVariants: Variants = {
  enter: (direction: number) => ({
    y: direction > 0 ? 18 : -18,
    opacity: 0,
  }),
  center: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.35,
      ease: [0.16, 1, 0.3, 1],
    },
  },
  exit: (direction: number) => ({
    y: direction > 0 ? -18 : 18,
    opacity: 0,
    transition: {
      duration: 0.2,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

export const CellExplorer: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isHoveringSection, setIsHoveringSection] = useState(false);
  const [isOverInteractive, setIsOverInteractive] = useState(false);
  const [isHoveringCell, setIsHoveringCell] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);

  // Touch swipe support for mobile devices
  const touchStartY = React.useRef<number | null>(null);
  const touchStartX = React.useRef<number | null>(null);

  useEffect(() => {
    const checkDesktop = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    checkDesktop();
    window.addEventListener("resize", checkDesktop);
    return () => window.removeEventListener("resize", checkDesktop);
  }, []);

  const currentCell = CELLS[currentIndex];

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 28, stiffness: 400, mass: 0.5 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    mouseX.set(e.clientX);
    mouseY.set(e.clientY);
  };

  const handleStep = (step: number) => {
    setDirection(step);
    setCurrentIndex((prev) => (prev + step + CELLS.length) % CELLS.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartY.current = e.touches[0].clientY;
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartY.current === null || touchStartX.current === null) return;
    const deltaY = e.changedTouches[0].clientY - touchStartY.current;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;

    // Detect vertical or horizontal swipe
    if (Math.abs(deltaY) > Math.abs(deltaX)) {
      if (Math.abs(deltaY) > 30) {
        handleStep(deltaY < 0 ? 1 : -1);
      }
    } else {
      if (Math.abs(deltaX) > 30) {
        handleStep(deltaX < 0 ? 1 : -1);
      }
    }
    touchStartY.current = null;
    touchStartX.current = null;
  };

  return (
    <section
      id="diseases"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHoveringSection(true)}
      onMouseLeave={() => {
        setIsHoveringSection(false);
        setIsHoveringCell(false);
      }}
      className={`relative w-full bg-[#faf5f0] text-[#231618] py-16 sm:py-20 lg:py-24 border-t border-[#231618]/[0.08] overflow-hidden select-none ${
        isHoveringSection && !isOverInteractive ? "md:cursor-none" : ""
      }`}
    >
      {/* Anchor for backward compatibility with #cells */}
      <div id="cells" className="absolute -top-20" aria-hidden="true" />

      {/* Custom Cursor Badge saying "EXPLORE" across the entire Explore Section */}
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{
          opacity: isHoveringSection && !isOverInteractive ? 1 : 0,
          scale: isHoveringSection && !isOverInteractive ? 1 : 0.6,
        }}
        transition={{ duration: 0.15, ease: "easeOut" }}
        className="pointer-events-none fixed top-0 left-0 z-50 hidden md:flex items-center justify-center select-none"
      >
        <div className="px-3.5 py-1.5 rounded-full bg-[#8a1422] text-white shadow-lg shadow-[#8a1422]/35 flex items-center gap-1.5 border border-white/20 backdrop-blur-xs">
          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
          <span className="text-[11px] font-mono tracking-widest font-bold uppercase text-white min-w-[50px] text-center transition-all duration-150">
            {isHoveringCell ? "CLICK" : "EXPLORE"}
          </span>
        </div>
      </motion.div>

      {/* Background Watermark Typography */}
      <div
        className="absolute right-[-2%] sm:right-[1%] -top-4 sm:top-2 lg:top-4 text-[130px] sm:text-[190px] lg:text-[250px] xl:text-[280px] font-serif font-bold text-[#8a1422]/[0.05] dark:text-white/[0.03] select-none pointer-events-none leading-none z-0 tracking-tight"
        aria-hidden="true"
      >
        DISEASES
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 xl:px-16 w-full">
        {/* Editorial Section Header with Scroll Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2, margin: "0px 0px -50px 0px" }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mb-12 lg:mb-16"
        >
          <div className="flex items-center gap-3.5 mb-5">
            <span className="text-xs sm:text-[13px] font-semibold tracking-[0.25em] text-[#5c4a47] uppercase font-sans">
              HEMATOLOGY VISUALIZER
            </span>
            <motion.span
              initial={{ width: 0 }}
              whileInView={{ width: "3.5rem" }}
              viewport={{ once: true, amount: 0.2, margin: "0px 0px -50px 0px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="h-[1.5px] bg-[#5c4a47]/30 inline-block"
            />
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl lg:text-[50px] font-normal text-[#231618] leading-[1.12] tracking-tight">
            Understanding the{" "}
            <span className="italic font-normal text-[#8a1422]">
              Diseases & Cells
            </span>
          </h2>
        </motion.div>

        {/* Interactive Reel Layout with Staggered Scroll Reveal */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-0">
          
          {/* Left Block: Vertical Controls + Floating Reel Cell */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2, margin: "0px 0px -50px 0px" }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex items-center gap-2.5 sm:gap-6 lg:gap-8 flex-shrink-0 justify-center w-full lg:w-auto"
          >
            {/* Left-most Up & Down Arrow Controls */}
            <div className="flex flex-col items-center gap-2.5 sm:gap-3 select-none flex-shrink-0 z-20">
              <button
                onClick={() => handleStep(-1)}
                onMouseEnter={() => setIsOverInteractive(true)}
                onMouseLeave={() => setIsOverInteractive(false)}
                aria-label="Previous disease cell"
                className="w-9 h-9 sm:w-11 sm:h-11 rounded-full border border-[#231618]/25 bg-transparent hover:bg-[#8a1422] hover:border-[#8a1422] text-[#231618] hover:text-white transition-all duration-300 shadow-xs flex items-center justify-center cursor-pointer group active:scale-95"
              >
                <ChevronUp className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-200 group-hover:-translate-y-0.5" />
              </button>

              <button
                onClick={() => handleStep(1)}
                onMouseEnter={() => setIsOverInteractive(true)}
                onMouseLeave={() => setIsOverInteractive(false)}
                aria-label="Next disease cell"
                className="w-9 h-9 sm:w-11 sm:h-11 rounded-full border border-[#231618]/25 bg-transparent hover:bg-[#8a1422] hover:border-[#8a1422] text-[#231618] hover:text-white transition-all duration-300 shadow-xs flex items-center justify-center cursor-pointer group active:scale-95"
              >
                <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-200 group-hover:translate-y-0.5" />
              </button>
            </div>

            {/* The Floating Cell Viewport (Touch Swipe Enabled, Scaled for Mobile Viewports) */}
            <div
              onMouseEnter={() => setIsHoveringCell(true)}
              onMouseLeave={() => setIsHoveringCell(false)}
              onClick={() => handleStep(1)}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="relative w-full max-w-[220px] xs:max-w-[260px] sm:max-w-[320px] lg:max-w-[360px] h-[240px] xs:h-[280px] sm:h-[340px] lg:h-[360px] overflow-hidden flex items-center justify-center select-none cursor-pointer"
            >
              <AnimatePresence mode="popLayout" custom={direction}>
                <motion.div
                  key={currentCell.id}
                  custom={direction}
                  variants={reelScrollVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="w-full h-full flex flex-col items-center justify-center"
                >
                  {/* Floating 3D Cell with Specular Depth */}
                  <div className="relative w-40 xs:w-48 sm:w-64 h-40 xs:h-48 sm:h-64 flex items-center justify-center">
                    <Image
                      src={currentCell.image}
                      alt={currentCell.name}
                      width={400}
                      height={400}
                      priority
                      className="w-full h-auto max-h-full object-contain drop-shadow-[0_20px_35px_rgba(138,20,34,0.28)] pointer-events-none transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Thin Horizontal Connecting Line (Seamlessly connects Cell to Details Border) */}
          <div className="hidden lg:flex items-center flex-shrink-0 w-12 sm:w-16 xl:w-20 -mr-[1px] z-10">
            {/* Start Dot (Cell side) */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.2, delay: 0.25 }}
              className="w-1.5 h-1.5 rounded-full bg-[#8a1422] flex-shrink-0"
            />

            {/* Thin Horizontal Line: Expands from 0% to 100% width from left to right */}
            <div className="flex-1 flex items-center h-[1px]">
              <motion.div
                initial={{ width: "0%" }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true, amount: 0.2, margin: "0px 0px -50px 0px" }}
                transition={{
                  duration: 0.65,
                  delay: 0.25,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="h-[1px] bg-[#8a1422]/60"
              />
            </div>

            {/* End Dot (Box side): pops right when the line reaches 100% width */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.2, margin: "0px 0px -50px 0px" }}
              transition={{ duration: 0.2, delay: 0.8 }}
              className="w-1.5 h-1.5 rounded-full bg-[#8a1422] flex-shrink-0"
            />
          </div>

          {/* Right Details Panel: Revealed right after the line reaches 100% width */}
          <motion.div
            initial={{ opacity: 0, x: -18, scale: 0.98 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2, margin: "0px 0px -50px 0px" }}
            transition={{
              duration: 0.65,
              delay: isDesktop ? 0.8 : 0.25,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="flex-1 max-w-xl lg:max-w-none w-full"
          >
            <div className="relative p-5 sm:p-8 lg:p-9 bg-transparent border border-[#8a1422]/30 rounded-none shadow-xs group">
              {/* Four Corner Crosshairs */}
              <div className="absolute -top-1.5 -left-1.5 w-3 h-3 text-[#8a1422]/60 font-mono text-[10px] leading-none pointer-events-none">
                +
              </div>
              <div className="absolute -top-1.5 -right-1.5 w-3 h-3 text-[#8a1422]/60 font-mono text-[10px] leading-none pointer-events-none">
                +
              </div>
              <div className="absolute -bottom-1.5 -left-1.5 w-3 h-3 text-[#8a1422]/60 font-mono text-[10px] leading-none pointer-events-none">
                +
              </div>
              <div className="absolute -bottom-1.5 -right-1.5 w-3 h-3 text-[#8a1422]/60 font-mono text-[10px] leading-none pointer-events-none">
                +
              </div>

              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={currentCell.id}
                  custom={direction}
                  variants={infoRevealVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="flex flex-col justify-center"
                >
                  {/* Eyebrow Label */}
                  <div className="flex items-center gap-2.5 mb-2.5">
                    <span className="text-[11px] sm:text-xs font-mono font-semibold tracking-[0.18em] sm:tracking-[0.2em] text-[#8a1422] uppercase">
                      DISEASE {currentCell.number} / 0{CELLS.length} · {currentCell.category}
                    </span>
                  </div>

                  {/* Heading & Scientific Name */}
                  <h3 className="font-serif text-2xl sm:text-3xl lg:text-[38px] font-normal text-[#231618] leading-[1.12] mb-1.5 tracking-tight">
                    {currentCell.name}
                  </h3>
                  <p className="italic text-[#8a1422] text-xs sm:text-base font-serif mb-3.5 sm:mb-4">
                    {currentCell.scientificName}
                  </p>

                  {/* Clear Definition / Short Description */}
                  <p className="text-[#5c4a47] text-xs sm:text-[15px] leading-relaxed mb-5 sm:mb-6 font-sans font-normal max-w-lg">
                    {currentCell.definition}
                  </p>

                  {/* Key Metrics Strip: 3 Punchy Data Points */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 mb-5 sm:mb-6">
                    <div className="p-2.5 sm:p-3 bg-[#8a1422]/[0.03] sm:bg-transparent border border-[#8a1422]/20 rounded-none flex sm:flex-col justify-between sm:justify-start items-center sm:items-start gap-1">
                      <div className="flex items-center gap-1.5 text-xs text-[#8a1422] font-semibold flex-shrink-0">
                        <Activity className="w-3.5 h-3.5 flex-shrink-0" />
                        <span>Diagnosis</span>
                      </div>
                      <span className="text-xs sm:text-[12.5px] font-bold text-[#231618] text-right sm:text-left">
                        {currentCell.diagnosis}
                      </span>
                    </div>

                    <div className="p-2.5 sm:p-3 bg-[#8a1422]/[0.03] sm:bg-transparent border border-[#8a1422]/20 rounded-none flex sm:flex-col justify-between sm:justify-start items-center sm:items-start gap-1">
                      <div className="flex items-center gap-1.5 text-xs text-[#8a1422] font-semibold flex-shrink-0">
                        <Dna className="w-3.5 h-3.5 flex-shrink-0" />
                        <span>Genetics</span>
                      </div>
                      <span className="text-xs sm:text-[12.5px] font-bold text-[#231618] text-right sm:text-left">
                        {currentCell.inheritance}
                      </span>
                    </div>

                    <div className="p-2.5 sm:p-3 bg-[#8a1422]/[0.03] sm:bg-transparent border border-[#8a1422]/20 rounded-none flex sm:flex-col justify-between sm:justify-start items-center sm:items-start gap-1">
                      <div className="flex items-center gap-1.5 text-xs text-[#8a1422] font-semibold flex-shrink-0">
                        <ShieldCheck className="w-3.5 h-3.5 flex-shrink-0" />
                        <span>Welfare</span>
                      </div>
                      <span className="text-xs sm:text-[12.5px] font-bold text-[#231618] text-right sm:text-left">
                        {currentCell.welfare}
                      </span>
                    </div>
                  </div>

                  {/* Clinical Keynote */}
                  <div className="border-l-2 border-[#8a1422] pl-3.5 py-1 mb-5 sm:mb-6">
                    <p className="text-xs sm:text-[13px] text-[#5c4a47] leading-relaxed">
                      <strong className="text-[#231618] font-bold">Clinical Key: </strong>
                      {currentCell.clinicalImpact}
                    </p>
                  </div>

                  {/* Action Link: "Read More" button */}
                  <div>
                    <Link
                      href={currentCell.href}
                      className="inline-flex items-center gap-2.5 px-6 py-2.5 bg-[#7a0f1b] hover:bg-[#520911] text-white text-xs font-semibold uppercase tracking-wider transition-all duration-200 rounded-none shadow-xs group/btn"
                    >
                      <span>Read More Details</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-1" />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
