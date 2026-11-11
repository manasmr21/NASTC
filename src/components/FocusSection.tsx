"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "motion/react";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";

interface FocusPillar {
  heading: string;
  text: string;
}

interface ObjectiveItem {
  id: string;
  number: string;
  tabTitle: string;
  titlePrimary: string;
  titleSecondary: string;
  desc: string;
  pillars: FocusPillar[];
  expectedOutcome: string;
}

const OBJECTIVES: ObjectiveItem[] = [
  {
    id: "healthcare",
    number: "01",
    tabTitle: "01 · Healthcare Access",
    titlePrimary: "Comprehensive Healthcare",
    titleSecondary: "Access & Management",
    desc: "The Society's first objective is to make affordable, accessible and high-quality healthcare available to every person living with Sickle Cell Disease (SCD) or Thalassemia, from initial screening to advanced treatment, building an unbroken continuum of lifelong care.",
    pillars: [
      {
        heading: "Accurate Diagnosis & Early Detection",
        text: "Promoting solubility testing for initial screening and automated HPLC for confirmatory diagnosis, ensuring carriers and patients are identified accurately and early.",
      },
      {
        heading: "Treatment & Clinical Management",
        text: "Delivering hydroxyurea therapy, safe blood transfusion services, iron chelation to avert organ damage, pain crisis management, infection prophylaxis, and early prenatal diagnosis.",
      },
      {
        heading: "Network of Care & Patient Registries",
        text: "Developing equipped centres from primary health posts to tertiary hospitals, staffed by trained specialists and linked via integrated registries for continuous longitudinal care.",
      },
    ],
    expectedOutcome:
      "Patients receive timely, standardised and affordable care close to home, with fewer complications, fewer hospitalisations and better quality of life.",
  },
  {
    id: "awareness",
    number: "02",
    tabTitle: "02 · Awareness & Education",
    titlePrimary: "Awareness, Education &",
    titleSecondary: "Community Mobilization",
    desc: "Demystifying sickle cell disease and thalassemia through proactive, evidence-based educational campaigns to dispel deep-rooted societal taboos across schools, colleges, and rural communities.",
    pillars: [
      {
        heading: "College & School Genetics Forums",
        text: "Interactive biology and genetics seminars explaining inheritance patterns, carrier traits, and preventive health across high schools and universities.",
      },
      {
        heading: "Bilingual Educational Literature",
        text: "Publishing and circulating scientifically accurate brochures, infographics, and multimedia resources in both Odia and English.",
      },
      {
        heading: "Grassroots Dialogue & Stigma Reduction",
        text: "Engaging village leaders, youth clubs, and women's self-help groups to normalize public conversations around carrier status.",
      },
    ],
    expectedOutcome:
      "An informed public with reduced societal stigma, proactive health-seeking behavior, and widespread awareness of carrier traits.",
  },
  {
    id: "screening",
    number: "03",
    tabTitle: "03 · Screening & Detection",
    titlePrimary: "Early Detection, Screening &",
    titleSecondary: "Genetic Counseling",
    desc: "Promoting early diagnostic interventions and systematic population screening via high-precision testing to identify carriers before marriage and birth, preventing severe hemoglobinopathy manifestations.",
    pillars: [
      {
        heading: "HPLC & Electrophoresis Camps",
        text: "Organizing mobile diagnostic testing camps utilizing automated High-Performance Liquid Chromatography (HPLC) across high-prevalence districts.",
      },
      {
        heading: "Pre-Marital & Prenatal Guidance",
        text: "Trained genetic counselors advising youth and prospective couples on carrier matching, genetic compatibility, and responsible family planning.",
      },
      {
        heading: "Newborn & Infant Screening Advocacy",
        text: "Advocating for early infant diagnosis to initiate life-saving penicillin prophylaxis, pneumococcal immunizations, and parental education.",
      },
    ],
    expectedOutcome:
      "Significant reduction in high-risk pregnancies, early identification of pediatric cases, and empowered carrier decision-making.",
  },
  {
    id: "clinical",
    number: "04",
    tabTitle: "04 · Clinical Care & Protocols",
    titlePrimary: "Comprehensive Clinical Care &",
    titleSecondary: "Treatment Access",
    desc: "Ensuring affected individuals and warriors receive protocol-driven clinical care, essential disease-modifying therapies, and safe transfusion support without facing catastrophic economic ruin.",
    pillars: [
      {
        heading: "Essential Medicine & Hydroxyurea Access",
        text: "Facilitating consistent, affordable supply of disease-modifying hydroxyurea, folic acid, and oral iron chelators for transfusion-dependent patients.",
      },
      {
        heading: "Safe Blood Transfusion Network",
        text: "Coordinating dedicated voluntary blood donor pools to secure leukodepleted, phenotypically matched, infection-screened blood units.",
      },
      {
        heading: "Crisis Management & Pain Protocols",
        text: "Establishing day-care emergency protocols for rapid intravenous hydration and analgesia during severe vaso-occlusive bone pain crises.",
      },
    ],
    expectedOutcome:
      "Lower incidence of acute chest syndrome and crisis hospitalizations, improved hemoglobin stability, and enhanced life expectancy.",
  },
  {
    id: "support",
    number: "05",
    tabTitle: "05 · Patient & Family Support",
    titlePrimary: "Patient and Family",
    titleSecondary: "Support Systems",
    desc: "SCD and Thalassemia affect far more than the body. Repeated hospital visits, chronic pain, dependence on transfusions and financial strain take a heavy psychological and social toll on patients and on the families who care for them. The fourth objective addresses this wider burden.",
    pillars: [
      {
        heading: "Support groups and psychological counselling",
        text: "The Society will establish support groups where patients and caregivers can share experiences, receive psychological counselling and learn coping strategies. These services aim to reduce stress, improve adherence to treatment and enhance overall quality of life.",
      },
      {
        heading: "Patient registry and data system",
        text: "A comprehensive patient registry will maintain longitudinal records, meaning information tracked over many years, for each patient. This supports individual case management, helps ensure no patient is lost to follow-up, and provides reliable data that can be used for policy advocacy.",
      },
      {
        heading: "Linkage to social welfare schemes",
        text: "Many affected families face loss of income and high out-of-pocket costs. The Society will help patients connect with social welfare schemes so that they receive financial and social support beyond medical care, such as benefits and entitlements for which they may be eligible but unaware.",
      },
    ],
    expectedOutcome:
      "Patients and caregivers who feel supported, follow treatment more consistently, and are able to access the financial and social assistance available to them.",
  },
  {
    id: "collaboration",
    number: "06",
    tabTitle: "06 · Collaboration & Partnerships",
    titlePrimary: "Collaboration and",
    titleSecondary: "Strategic Partnerships",
    desc: "Controlling SCD and Thalassemia across a country as large and diverse as India is beyond the capacity of any single organisation. The fifth objective is to build strong partnerships so that efforts are coordinated, resourced and sustained.",
    pillars: [
      {
        heading: "Multi-Stakeholder Alliances & Coordinated Action",
        text: "Partners include government health missions, NGOs, state governments, community organisations and research institutions—each bringing vital infrastructure, funding, community trust, and specialized clinical capability.",
      },
      {
        heading: "Inter-Sectoral Convergence & Resource Sharing",
        text: "Bringing health, tribal welfare, education, and social justice together so that a patient's medical and social needs are met while sharing facilities, trained personnel, and diagnostic outreach channels.",
      },
      {
        heading: "Policy-Level Advocacy & Scalable Replicable Models",
        text: "Advocating for sustainable funding and integration into mainstream public health strategies, creating cooperative operational models that can be adapted and replicated across all affected Indian states.",
      },
    ],
    expectedOutcome:
      "Stronger coordination, more efficient use of resources, and programmes that continue and expand over the long term.",
  },
];

/**
 * SkeletonCurtain: A grayish wireframe placeholder curtain that starts
 * covering the element (like a skeleton loader), then smoothly wipes and shrinks
 * away to reveal the finished typography/content underneath.
 */
const SkeletonCurtain: React.FC<{
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  isActive?: boolean;
}> = ({
  children,
  delay = 0.1,
  duration = 0.52,
  className = "",
  isActive = true,
}) => {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        {/* Actual Content underneath */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isActive ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.05, delay: delay + duration * 0.42 }}
          className="w-full h-full"
        >
          {children}
        </motion.div>

        {/* Gray-ish Skeleton Curtain Overlay */}
        <motion.div
          initial={{ left: "0%", width: "100%" }}
          animate={
            isActive
              ? {
                left: ["0%", "0%", "100%"],
                width: ["100%", "100%", "0%"],
              }
              : { left: "0%", width: "100%" }
          }
          transition={{
            duration,
            times: [0, 0.42, 1],
            ease: [0.65, 0, 0.35, 1],
            delay,
          }}
          className="absolute inset-0 z-20 pointer-events-none bg-gradient-to-r from-[#ded6cf] via-[#e8e2dc] to-[#ded6cf]"
        />
      </div>
    );
  };

interface FocusSectionProps {
  isLoaded?: boolean;
  skipAnimations?: boolean;
}

export const FocusSection: React.FC<FocusSectionProps> = ({ isLoaded = true }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);
  const inViewTrigger = useInView(carouselRef, { once: true, amount: 0.2, margin: "0px 0px -50px 0px" });

  // Touch swipe support for mobile
  const touchStartX = useRef<number | null>(null);

  // Only animate when the section is in view AND the initial site loading is complete!
  const hasRevealed = isLoaded && inViewTrigger;

  const activeObjective = OBJECTIVES[currentIndex];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % OBJECTIVES.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + OBJECTIVES.length) % OBJECTIVES.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(deltaX) > 35) {
      if (deltaX < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
    touchStartX.current = null;
  };

  return (
    <section
      id="focus"
      className="relative min-h-screen py-16 sm:py-20 lg:py-24 bg-[#faf5f0] text-[#231618] overflow-hidden flex flex-col justify-center border-t border-[#231618]/[0.08]"
    >
      {/* Background Watermark Typography */}
      <div
        className="absolute right-[-2%] sm:right-[1%] -top-4 sm:top-2 lg:top-4 text-[120px] sm:text-[160px] lg:text-[220px] xl:text-[240px] font-serif font-bold text-[#8a1422]/[0.05] dark:text-white/[0.03] select-none pointer-events-none leading-none z-0 tracking-tight"
        aria-hidden="true"
      >
        OBJECTIVES
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Section Header with Scroll Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2, margin: "0px 0px -50px 0px" }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 px-4"
        >
          {/* Eyebrow */}
          <div className="inline-flex items-center justify-center gap-3 mb-3 select-none">
            <span className="w-8 h-[1.5px] bg-[#8a1422]/40" />
            <span className="text-xs sm:text-[12.5px] font-semibold tracking-[0.25em] text-[#8a1422] uppercase font-sans">
              OUR CORE FOCUS
            </span>
            <span className="w-8 h-[1.5px] bg-[#8a1422]/40" />
          </div>

          {/* Main Title */}
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-normal text-[#231618] leading-[1.15] tracking-tight mb-3">
            Objectives of the{" "}
            <span className="italic font-normal text-[#8a1422]">Society</span>
          </h2>

          {/* Subtitle */}
          <p className="text-xs sm:text-sm text-[#5c4a47] max-w-xl mx-auto leading-relaxed font-sans font-normal">
            Sickle Cell Disease and Thalassemia Control — Strategic Action Objectives
          </p>
        </motion.div>

        {/* Carousel Slide Card Container with Touch Swipe Gestures */}
        <div
          ref={carouselRef}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative w-full max-w-4xl mx-auto"
        >
          <AnimatePresence mode="wait">
            <div
              key={activeObjective.id}
              className="relative bg-[#fcf9f5] p-5 sm:p-7 lg:p-9 shadow-sm rounded-none"
            >
              {/* Architectural Frame: Self-Drawing Border Lines */}
              {/* Top Line (draws left to right) */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={hasRevealed ? { scaleX: 1 } : { scaleX: 0 }}
                style={{ originX: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="absolute top-0 left-0 right-0 h-[1.5px] bg-[#8a1422]/35 pointer-events-none"
              />
              {/* Bottom Line (draws right to left) */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={hasRevealed ? { scaleX: 1 } : { scaleX: 0 }}
                style={{ originX: 1 }}
                transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#8a1422]/35 pointer-events-none"
              />
              {/* Left Line (draws bottom to top) */}
              <motion.div
                initial={{ scaleY: 0 }}
                animate={hasRevealed ? { scaleY: 1 } : { scaleY: 0 }}
                style={{ originY: 1 }}
                transition={{ duration: 0.4, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="absolute top-0 bottom-0 left-0 w-[1.5px] bg-[#8a1422]/35 pointer-events-none"
              />
              {/* Right Line (draws top to bottom) */}
              <motion.div
                initial={{ scaleY: 0 }}
                animate={hasRevealed ? { scaleY: 1 } : { scaleY: 0 }}
                style={{ originY: 0 }}
                transition={{ duration: 0.4, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="absolute top-0 bottom-0 right-0 w-[1.5px] bg-[#8a1422]/35 pointer-events-none"
              />

              {/* Four Scientific Corner Crosshairs matching the rest of the site */}
              <div className="absolute -top-1.5 -left-1.5 w-3 h-3 text-[#8a1422]/60 font-mono text-[10px] leading-none select-none pointer-events-none">
                +
              </div>
              <div className="absolute -top-1.5 -right-1.5 w-3 h-3 text-[#8a1422]/60 font-mono text-[10px] leading-none select-none pointer-events-none">
                +
              </div>
              <div className="absolute -bottom-1.5 -left-1.5 w-3 h-3 text-[#8a1422]/60 font-mono text-[10px] leading-none select-none pointer-events-none">
                +
              </div>
              <div className="absolute -bottom-1.5 -right-1.5 w-3 h-3 text-[#8a1422]/60 font-mono text-[10px] leading-none select-none pointer-events-none">
                +
              </div>

              {/* Card Header: Eyebrow, Title & Overview with Skeleton Curtain Reveal */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 pb-5 border-b border-[#8a1422]/15 items-start">
                {/* Left: Eyebrow + Headline */}
                <div className="lg:col-span-6 flex flex-col justify-start">
                  <SkeletonCurtain isActive={hasRevealed} delay={0.12} duration={0.48} className="inline-block mb-2">
                    <div className="inline-flex items-center gap-2 select-none py-0.5">
                      <span className="font-mono text-xs font-bold text-[#8a1422] tracking-widest uppercase">
                        OBJECTIVE {activeObjective.number}
                      </span>
                      <span className="w-5 h-[1.5px] bg-[#8a1422]/60" />
                    </div>
                  </SkeletonCurtain>

                  <SkeletonCurtain isActive={hasRevealed} delay={0.18} duration={0.52} className="block">
                    <h3 className="font-serif text-xl sm:text-2xl lg:text-[28px] font-normal text-[#231618] leading-[1.16] tracking-tight py-0.5">
                      {activeObjective.titlePrimary}{" "}
                      <span className="italic font-normal text-[#8a1422]">
                        {activeObjective.titleSecondary}
                      </span>
                    </h3>
                  </SkeletonCurtain>
                </div>

                {/* Right: Context / Overview Paragraph with Skeleton Curtain */}
                <div className="lg:col-span-6 flex flex-col justify-center">
                  <SkeletonCurtain isActive={hasRevealed} delay={0.24} duration={0.54} className="block">
                    <p className="text-[#5c4a47] text-xs sm:text-[13.5px] leading-relaxed font-sans font-normal py-0.5">
                      {activeObjective.desc}
                    </p>
                  </SkeletonCurtain>
                </div>
              </div>

              {/* Card Body: 3 Structured Focus Pillars with Staggered Gray-ish Skeleton Curtain Reveal */}
              <div className="py-5 sm:py-6">
                <SkeletonCurtain isActive={hasRevealed} delay={0.28} duration={0.45} className="inline-block mb-4">
                  <div className="text-[10.5px] font-mono tracking-widest uppercase text-[#8a1422] font-bold flex items-center gap-2 py-0.5">
                    <span>STRATEGIC SYSTEM PILLARS</span>
                    <span className="w-5 h-[1px] bg-[#8a1422]/30" />
                  </div>
                </SkeletonCurtain>

                {/* 3 Pillars Row with Fine Hairline Separators */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5">
                  {activeObjective.pillars.map((pillar, pIdx) => (
                    <SkeletonCurtain
                      key={pIdx}
                      isActive={hasRevealed}
                      delay={0.32 + pIdx * 0.08}
                      duration={0.55}
                      className="h-full"
                    >
                      <div className="p-3.5 sm:p-4 bg-transparent border border-[#8a1422]/20 h-full flex flex-col justify-between group hover:border-[#8a1422]/50 transition-colors duration-200">
                        <div>
                          {/* Number & Accent Line */}
                          <div className="flex items-center gap-1.5 mb-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#8a1422] flex-shrink-0" />
                            <span className="font-mono text-[11px] font-bold text-[#8a1422]">
                              0{pIdx + 1}
                            </span>
                            <span className="w-4 h-[1px] bg-[#8a1422]/40" />
                          </div>

                          {/* Bold Heading */}
                          <h4 className="font-sans font-bold text-[#231618] text-xs sm:text-[13.5px] leading-snug mb-2">
                            {pillar.heading}
                          </h4>

                          {/* Informative Text */}
                          <p className="font-sans text-[11.5px] sm:text-xs text-[#5c4a47] leading-relaxed">
                            {pillar.text}
                          </p>
                        </div>
                      </div>
                    </SkeletonCurtain>
                  ))}
                </div>
              </div>

              {/* Card Footer: Expected Outcome with Grayish Skeleton Curtain */}
              <SkeletonCurtain isActive={hasRevealed} delay={0.52} duration={0.5} className="block mt-1">
                <div className="border-l-2 border-[#8a1422] pl-3.5 py-2 bg-[#8a1422]/[0.03] flex items-start gap-2.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#8a1422] flex-shrink-0 mt-0.5" />
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2 text-[11.5px] sm:text-xs">
                    <strong className="font-sans font-bold text-[#231618] uppercase tracking-wider text-[11px] whitespace-nowrap">
                      Expected Outcome:
                    </strong>
                    <span className="font-sans text-[#5c4a47] leading-relaxed">
                      {activeObjective.expectedOutcome}
                    </span>
                  </div>
                </div>
              </SkeletonCurtain>
            </div>
          </AnimatePresence>

          {/* Stylized Carousel Bottom Navigation Bar */}
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 pt-3.5 border-t border-[#231618]/10 select-none">
            {/* Left: Step Counter & Progress Track */}
            <div className="flex items-center gap-4">
              <span className="font-mono text-xs sm:text-[13px] font-bold text-[#231618] tracking-widest">
                0{currentIndex + 1} <span className="text-[#8a1422]/50">/</span> 0{OBJECTIVES.length}
              </span>
              <div className="w-28 sm:w-36 h-[2px] bg-[#231618]/15 overflow-hidden">
                <motion.div
                  className="h-full bg-[#8a1422]"
                  initial={false}
                  animate={{
                    width: `${((currentIndex + 1) / OBJECTIVES.length) * 100}%`,
                  }}
                  transition={{ duration: 0.35, ease: "easeInOut" }}
                />
              </div>
              <span className="text-[11px] font-mono text-[#5c4a47] hidden sm:inline-block uppercase tracking-wider">
                {activeObjective.tabTitle.split("·")[1]?.trim()}
              </span>
            </div>

            {/* Right: Previous & Next Buttons with Rectilinear Styling */}
            <div className="flex items-center gap-2.5 sm:gap-3">
              <button
                onClick={handlePrev}
                aria-label="Previous Objective"
                className="group inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 rounded-none font-semibold text-xs tracking-wider uppercase text-[#231618] bg-transparent border border-[#231618]/25 hover:bg-[#7a0f1b] hover:border-[#7a0f1b] hover:text-white transition-all duration-200 cursor-pointer active:scale-95"
              >
                <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-1" />
                <span>Prev</span>
              </button>

              <button
                onClick={handleNext}
                aria-label="Next Objective"
                className="group inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 rounded-none font-semibold text-xs tracking-wider uppercase text-white bg-[#7a0f1b] border border-[#7a0f1b] hover:bg-white hover:text-[#7a0f1b] hover:border-[#7a0f1b] transition-all duration-200 cursor-pointer shadow-xs active:scale-95"
              >
                <span>Next</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
