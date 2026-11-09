"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { User, ArrowLeft, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { MEMBERS_DATA } from "@/data/nastcData";

export const MembersSection: React.FC = () => {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const scrollToIndex = (index: number) => {
    const container = carouselRef.current;
    if (!container) return;
    const cards = container.children;
    if (cards && cards[index]) {
      const targetCard = cards[index] as HTMLElement;
      const firstCard = cards[0] as HTMLElement;
      const baseOffset = firstCard ? firstCard.offsetLeft : 0;
      const targetLeft = targetCard.offsetLeft - baseOffset;
      container.scrollTo({
        left: targetLeft,
        behavior: "smooth",
      });
      setCurrentIndex(index);
    }
  };

  const handlePrev = () => {
    const prev = currentIndex > 0 ? currentIndex - 1 : MEMBERS_DATA.length - 1;
    scrollToIndex(prev);
  };

  const handleNext = () => {
    const next = currentIndex < MEMBERS_DATA.length - 1 ? currentIndex + 1 : 0;
    scrollToIndex(next);
  };

  // Sync index when user scrolls manually via touch/trackpad
  const handleScroll = () => {
    const container = carouselRef.current;
    if (!container) return;
    const scrollLeft = container.scrollLeft;
    const cards = container.children;
    if (!cards.length) return;
    const firstCard = cards[0] as HTMLElement;
    const baseOffset = firstCard ? firstCard.offsetLeft : 0;

    let closest = 0;
    let minDiff = Infinity;
    for (let i = 0; i < cards.length; i++) {
      const card = cards[i] as HTMLElement;
      const cardLeft = card.offsetLeft - baseOffset;
      const diff = Math.abs(cardLeft - scrollLeft);
      if (diff < minDiff) {
        minDiff = diff;
        closest = i;
      }
    }
    setCurrentIndex(closest);
  };

  return (
    <section
      id="members"
      className="relative w-full bg-[#faf5f0] text-[#231618] py-14 sm:py-18 lg:py-20 overflow-hidden select-none"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Section Tag at Top-Left Corner with Scroll Reveal */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-3 mb-6 sm:mb-8"
        >
          <motion.span
            initial={{ width: 0 }}
            whileInView={{ width: "2rem" }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-[2px] bg-[#8a1422] inline-block"
          />
          <span className="text-[11px] font-sans font-semibold tracking-[0.28em] text-[#8a1422] uppercase">
            EXECUTIVE LEADERSHIP
          </span>
        </motion.div>

        {/* 2-Column: Left Editorial Intro + Right Wide-Card Carousel */}
        <div className="flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-12">
          {/* Left Column: Heading, Subtitle & Carousel Navigation Buttons with Scroll Reveal */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="w-full lg:w-[280px] xl:w-[310px] flex-shrink-0 flex flex-col justify-between"
          >
            <div>
              {/* Refined Cormorant Garamond / Display title */}
              <h2 className="font-display text-4xl sm:text-5xl font-light text-[#231618] tracking-tight leading-[1.08] mb-3">
                Our<br />
                <span className="italic font-normal text-[#8a1422]">Members</span>
              </h2>

              {/* Subtitle paragraph */}
              <p className="text-[#5c4a47] font-sans text-sm sm:text-[15px] leading-relaxed max-w-xs font-normal">
                The dedicated clinicians, social workers, and organizers steering NASTC forward.
              </p>
            </div>

            {/* Circular Carousel Navigation Arrow Buttons */}
            <div className="flex items-center gap-3 mt-6 sm:mt-8">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous member"
                className="w-11 h-11 rounded-full border border-[#8a1422]/60 text-[#8a1422] hover:bg-[#8a1422] hover:text-white flex items-center justify-center transition-all duration-200 cursor-pointer active:scale-95 shadow-xs select-none"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next member"
                className="w-11 h-11 rounded-full border border-[#8a1422]/60 text-[#8a1422] hover:bg-[#8a1422] hover:text-white flex items-center justify-center transition-all duration-200 cursor-pointer active:scale-95 shadow-xs select-none"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>

          {/* Right Column: Wide & Transparent Theme-Bordered Carousel Track with Slide-In Reveal */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.85, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="flex-1 w-full min-w-0 overflow-hidden"
          >
            <div
              ref={carouselRef}
              onScroll={handleScroll}
              className="relative flex gap-4 sm:gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-3 pt-1 px-1 scrollbar-none"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {MEMBERS_DATA.map((member, index) => (
                <div
                  key={index}
                  className="snap-start w-[290px] sm:w-[325px] lg:w-[345px] flex-shrink-0 group rounded-none bg-transparent border border-[#8a1422]/35 hover:border-[#8a1422] p-3.5 sm:p-4 pb-5 sm:pb-5.5 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_25px_rgba(138,20,34,0.08)]"
                >
                  {/* Photo Frame (0px border radius, transparent background, theme colored border) */}
                  <div className="relative w-full h-[175px] sm:h-[195px] rounded-none overflow-hidden bg-transparent border border-[#8a1422]/20 group-hover:border-[#8a1422]/40 transition-colors duration-300 flex items-center justify-center mb-3.5 select-none">
                    {member.photo ? (
                      <Image
                        src={member.photo}
                        alt={member.name}
                        fill
                        sizes="(max-width: 640px) 290px, 345px"
                        className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-[#8a1422]/45 gap-1.5 p-3 text-center">
                        <User className="w-10 h-10 stroke-[1.1] text-[#8a1422]/50 group-hover:scale-110 transition-transform duration-300" />
                        <span className="text-[10px] tracking-[0.2em] uppercase font-sans text-[#5c4a47]/70 font-medium">
                          Executive Portrait
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Member Meta Info */}
                  <div className="px-0.5 flex flex-col items-start">
                    <h3 className="font-display text-xl sm:text-[22px] font-medium text-[#231618] leading-tight mb-1 tracking-tight">
                      {member.name}
                    </h3>
                    <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.2em] text-[#8a1422] uppercase font-sans leading-tight mb-2.5">
                      {member.role}
                    </span>
                    {/* Delicate Theme Red Accent Line */}
                    <span className="w-8 h-[1.5px] bg-[#8a1422] inline-block" />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
