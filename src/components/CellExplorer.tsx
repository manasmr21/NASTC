"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { ChevronUp, ChevronDown, Clock, Dna, Activity } from "lucide-react";
import {
  motion,
  AnimatePresence,
  type Variants,
  useMotionValue,
  useSpring,
} from "motion/react";

interface CellItem {
  id: string;
  number: string;
  name: string;
  scientificName: string;
  image: string;
  category: string;
  shortDesc: string;
  lifespan: string;
  hemoglobin: string;
  membrane: string;
  clinicalImpact: string;
}

const CELLS: CellItem[] = [
  {
    id: "erythrocyte",
    number: "01",
    name: "Normal Red Blood Cell",
    scientificName: "Normocytic Normochromic Erythrocyte",
    image: "/images/cells/rbc_biconcave.png",
    category: "Healthy Physiology",
    shortDesc:
      "A flexible, biconcave disc engineered for maximum surface area and effortless deformation through tight microcapillaries.",
    lifespan: "120 Days",
    hemoglobin: "HbA (Normal Adult)",
    membrane: "High Elastic Deformability",
    clinicalImpact:
      "Delivers steady oxygen to vital organs and brain tissues with smooth, laminar microvascular flow.",
  },
  {
    id: "sickle",
    number: "02",
    name: "Sickle Cell Drepanocyte",
    scientificName: "Drepanocyte (HbS Polymerization)",
    image: "/images/cells/sickle_cell_arch.png",
    category: "Hemoglobinopathy",
    shortDesc:
      "Rigid, fragile crescent structure formed when abnormal hemoglobin (HbS) polymerizes under deoxygenated conditions.",
    lifespan: "10–20 Days",
    hemoglobin: "HbS (β6 Point Mutation)",
    membrane: "Rigid & Hyper-Adhesive",
    clinicalImpact:
      "Capillary entrapment triggers severe vaso-occlusive bone pain crises, acute chest syndrome, and organ ischemia.",
  },
  {
    id: "thalassemia",
    number: "03",
    name: "Thalassemia Target Cell",
    scientificName: "Microcytic Hypochromic Codocyte",
    image: "/images/cells/thalassemia-cell.png",
    category: "Globin Chain Defect",
    shortDesc:
      "Thin, pale erythrocyte with reduced hemoglobin synthesis displaying a characteristic 'bullseye' target membrane appearance.",
    lifespan: "30–50 Days",
    hemoglobin: "Imbalanced Globin Chains (α/β)",
    membrane: "Microcytic & Fragile",
    clinicalImpact:
      "Produces chronic microcytic anemia, chronic fatigue, splenomegaly, and in major cases lifelong transfusion needs.",
  },
  {
    id: "neutrophil",
    number: "04",
    name: "Immune Neutrophil",
    scientificName: "Segmented Granulocyte Leukocyte",
    image: "/images/cells/wbc_neutrophil.png",
    category: "Innate Immunity",
    shortDesc:
      "Primary frontline phagocytic leukocyte with multi-lobed nucleus and antimicrobial granules protecting against invasive bacteremia.",
    lifespan: "1–3 Days",
    hemoglobin: "N/A (Immune Cell)",
    membrane: "Amoeboid Chemotaxis",
    clinicalImpact:
      "Critical frontline defense preventing life-threatening bacterial sepsis in sickle warriors with functional asplenia.",
  },
];

export const CellExplorer: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isHoveringSection, setIsHoveringSection] = useState(false);
  const [isOverInteractive, setIsOverInteractive] = useState(false);
  const [isHoveringCell, setIsHoveringCell] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);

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

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowUp") {
        e.preventDefault();
        handleStep(-1);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        handleStep(1);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Vertical rolling reel / scroll animation for the card
  const reelScrollVariants: Variants = {
    enter: (dir: number) => ({
      y: dir > 0 ? "110%" : "-110%",
      opacity: 0,
      scale: 0.88,
    }),
    center: {
      y: "0%",
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.55,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
    exit: (dir: number) => ({
      y: dir > 0 ? "-110%" : "110%",
      opacity: 0,
      scale: 0.88,
      transition: {
        duration: 0.4,
        ease: [0.7, 0, 0.84, 0] as const,
      },
    }),
  };

  // Staggered reveal for right information
  const infoRevealVariants: Variants = {
    enter: (dir: number) => ({
      y: dir > 0 ? 20 : -20,
      opacity: 0,
    }),
    center: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.45,
        delay: 0.08,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
    exit: {
      opacity: 0,
      transition: { duration: 0.2 },
    },
  };

  return (
    <section
      id="cells"
      onMouseEnter={() => setIsHoveringSection(true)}
      onMouseLeave={() => {
        setIsHoveringSection(false);
        setIsOverInteractive(false);
      }}
      onMouseMove={handleMouseMove}
      className={`relative min-h-screen py-20 sm:py-28 lg:py-32 bg-[#faf5f0] text-[#231618] overflow-hidden flex items-center border-t border-[#231618]/[0.08] ${
        isHoveringSection && !isOverInteractive ? "md:cursor-none" : ""
      }`}
    >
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
        CELLS
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 xl:px-16 w-full">
        {/* Editorial Section Header with Scroll Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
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
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="h-[1.5px] bg-[#5c4a47]/30 inline-block"
            />
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl lg:text-[50px] font-normal text-[#231618] leading-[1.12] tracking-tight">
            Understanding the Cells &{" "}
            <span className="italic font-normal text-[#8a1422]">
              Hemoglobin Variants
            </span>
          </h2>
        </motion.div>

        {/* Interactive Reel Layout with Staggered Scroll Reveal */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-0">
          
          {/* Left Block: Vertical Controls + Floating Reel Cell */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex items-center gap-4 sm:gap-6 lg:gap-8 flex-shrink-0 justify-center"
          >
            {/* Left-most Up & Down Arrow Controls */}
            <div className="flex flex-col items-center gap-3 select-none flex-shrink-0 z-20">
              <button
                onClick={() => handleStep(-1)}
                onMouseEnter={() => setIsOverInteractive(true)}
                onMouseLeave={() => setIsOverInteractive(false)}
                aria-label="Previous cell (scroll up)"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-[#231618]/25 bg-transparent hover:bg-[#8a1422] hover:border-[#8a1422] text-[#231618] hover:text-white transition-all duration-300 shadow-xs flex items-center justify-center cursor-pointer group active:scale-95"
              >
                <ChevronUp className="w-5 h-5 transition-transform duration-200 group-hover:-translate-y-0.5" />
              </button>

              <button
                onClick={() => handleStep(1)}
                onMouseEnter={() => setIsOverInteractive(true)}
                onMouseLeave={() => setIsOverInteractive(false)}
                aria-label="Next cell (scroll down)"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-[#231618]/25 bg-transparent hover:bg-[#8a1422] hover:border-[#8a1422] text-[#231618] hover:text-white transition-all duration-300 shadow-xs flex items-center justify-center cursor-pointer group active:scale-95"
              >
                <ChevronDown className="w-5 h-5 transition-transform duration-200 group-hover:translate-y-0.5" />
              </button>
            </div>

            {/* The Floating Cell Viewport (NO background, NO card shape, vertical scrolling reel) */}
            <div
              onMouseEnter={() => setIsHoveringCell(true)}
              onMouseLeave={() => setIsHoveringCell(false)}
              onClick={() => handleStep(1)}
              className="relative w-[260px] sm:w-[320px] lg:w-[360px] h-[320px] sm:h-[380px] overflow-hidden flex items-center justify-center select-none"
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
                  {/* Floating 3D Cell with Natural Specular Shadow & Depth */}
                  <div className="relative w-52 sm:w-64 h-52 sm:h-64 flex items-center justify-center">
                    <Image
                      src={currentCell.image}
                      alt={currentCell.name}
                      width={420}
                      height={420}
                      priority
                      className="w-full h-auto max-h-full object-contain drop-shadow-[0_20px_35px_rgba(138,20,34,0.28)] pointer-events-none"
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
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.65,
                  delay: 0.35,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="h-[1px] bg-[#8a1422]/60"
              />
            </div>

            {/* End Dot (Box side): pops right when the line reaches 100% width */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.2, delay: 0.95 }}
              className="w-1.5 h-1.5 rounded-full bg-[#8a1422] flex-shrink-0"
            />
          </div>

          {/* Right Details Panel: Revealed right after the line reaches 100% width */}
          <motion.div
            initial={{ opacity: 0, x: -18, scale: 0.98 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.65,
              delay: isDesktop ? 1.0 : 0.3,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="flex-1 max-w-xl lg:max-w-none w-full"
          >
            <div className="relative p-6 sm:p-8 lg:p-9 bg-transparent border border-[#8a1422]/30 rounded-[6px]">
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
                    <span className="text-xs font-mono font-semibold tracking-[0.2em] text-[#8a1422] uppercase">
                      STAGE {currentCell.number} / 0{CELLS.length} · {currentCell.category}
                    </span>
                  </div>

                  {/* Heading & Scientific Name */}
                  <h3 className="font-serif text-2xl sm:text-3xl lg:text-[38px] font-normal text-[#231618] leading-[1.12] mb-1.5 tracking-tight">
                    {currentCell.name}
                  </h3>
                  <p className="italic text-[#8a1422] text-sm sm:text-base font-serif mb-4">
                    {currentCell.scientificName}
                  </p>

                  {/* Concise 2-line Description */}
                  <p className="text-[#5c4a47] text-sm sm:text-base leading-relaxed mb-6 font-sans font-normal max-w-lg">
                    {currentCell.shortDesc}
                  </p>

                  {/* Key Metrics Strip: 3 Punchy Data Points */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                    <div className="p-3 bg-transparent border border-[#8a1422]/20">
                      <div className="flex items-center gap-1.5 text-xs text-[#8a1422] font-semibold mb-1">
                        <Clock className="w-3.5 h-3.5 flex-shrink-0" />
                        <span>Lifespan</span>
                      </div>
                      <span className="text-xs sm:text-[13px] font-bold text-[#231618] block">
                        {currentCell.lifespan}
                      </span>
                    </div>

                    <div className="p-3 bg-transparent border border-[#8a1422]/20">
                      <div className="flex items-center gap-1.5 text-xs text-[#8a1422] font-semibold mb-1">
                        <Dna className="w-3.5 h-3.5 flex-shrink-0" />
                        <span>Hemoglobin</span>
                      </div>
                      <span className="text-xs sm:text-[13px] font-bold text-[#231618] block truncate">
                        {currentCell.hemoglobin}
                      </span>
                    </div>

                    <div className="p-3 bg-transparent border border-[#8a1422]/20">
                      <div className="flex items-center gap-1.5 text-xs text-[#8a1422] font-semibold mb-1">
                        <Activity className="w-3.5 h-3.5 flex-shrink-0" />
                        <span>Membrane</span>
                      </div>
                      <span className="text-xs sm:text-[13px] font-bold text-[#231618] block truncate">
                        {currentCell.membrane}
                      </span>
                    </div>
                  </div>

                  {/* Clinical Keynote */}
                  <div className="border-l-2 border-[#8a1422] pl-3.5 py-1">
                    <p className="text-xs sm:text-[13px] text-[#5c4a47] leading-relaxed">
                      <strong className="text-[#231618] font-bold">Clinical Key: </strong>
                      {currentCell.clinicalImpact}
                    </p>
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
