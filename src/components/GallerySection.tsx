"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { ROW_1, ROW_2, ROW_3 } from "@/constants/gallery";

interface GalleryImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

interface GalleryRowProps {
  images: GalleryImage[];
  direction: -1 | 1; // -1 = moves left, 1 = moves right
  heightClass: string;
  scrollVelocityRef: React.MutableRefObject<number>;
}

const InfiniteMarqueeRow: React.FC<GalleryRowProps> = ({
  images,
  direction,
  heightClass,
  scrollVelocityRef,
}) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const setRef = useRef<HTMLDivElement>(null);
  const posRef = useRef(0);
  const singleWidthRef = useRef(0);

  useEffect(() => {
    const track = trackRef.current;
    const setEl = setRef.current;
    if (!track || !setEl) return;

    const measureWidth = () => {
      const rect = setEl.getBoundingClientRect();
      const style = window.getComputedStyle(track);
      const gap = parseFloat(style.columnGap || style.gap) || 14;
      if (rect.width > 0) {
        singleWidthRef.current = rect.width + gap;
      }
    };

    measureWidth();

    // Auto-update as soon as images finish loading and lay out
    const ro = new ResizeObserver(() => {
      measureWidth();
    });
    ro.observe(setEl);

    let rafId: number;

    const animate = () => {
      const w = singleWidthRef.current;
      if (w > 0 && track) {
        // Calm, elegant cruising speed (0.35px per frame)
        const baseSpeed = 0.35 * direction;
        const scrollInfluence = scrollVelocityRef.current * 0.12 * direction;
        const currentSpeed = baseSpeed + scrollInfluence;

        posRef.current += currentSpeed;

        // Perfectly continuous modulo wrapping:
        // Keeps posRef strictly inside [-w, 0].
        // At -w, Set 1 has slid into Set 0's exact origin, so resetting to 0 has zero pixel delta.
        while (posRef.current <= -w) {
          posRef.current += w;
        }
        while (posRef.current > 0) {
          posRef.current -= w;
        }

        track.style.transform = `translate3d(${posRef.current}px, 0, 0)`;
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [direction, scrollVelocityRef]);

  // Render a clean set of images matching their native proportions
  const renderSet = (isObserved: boolean, keyPrefix: string) => (
    <div
      ref={isObserved ? setRef : undefined}
      key={keyPrefix}
      className="flex gap-2.5 sm:gap-3.5 shrink-0 h-full"
    >
      {images.map((item, idx) => (
        <div
          key={`${keyPrefix}-${idx}`}
          className="relative h-full w-auto flex-shrink-0 rounded-none overflow-hidden bg-[#e8ded3]/40 shadow-xs hover:shadow-md transition-shadow duration-300 group"
        >
          <Image
            src={item.src}
            alt={item.alt}
            width={item.width}
            height={item.height}
            sizes="(max-width: 640px) 240px, 380px"
            className="h-full w-auto object-cover group-hover:scale-105 transition-transform duration-500 ease-out select-none pointer-events-none"
          />
          <div className="absolute inset-0 rounded-none border border-black/[0.04] pointer-events-none" />
        </div>
      ))}
    </div>
  );

  return (
    <div className={`w-full overflow-hidden select-none ${heightClass}`}>
      <div
        ref={trackRef}
        className="flex gap-2.5 sm:gap-3.5 h-full will-change-transform"
        style={{ transform: "translate3d(0, 0, 0)" }}
      >
        {renderSet(true, "set-0")}
        {renderSet(false, "set-1")}
        {renderSet(false, "set-2")}
        {renderSet(false, "set-3")}
        {renderSet(false, "set-4")}
      </div>
    </div>
  );
};

export const GallerySection: React.FC = () => {
  const scrollVelocityRef = useRef(0);
  const lastScrollYRef = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollYRef.current;
      lastScrollYRef.current = currentY;

      // Dampen velocity to prevent spikes while keeping quick responsiveness
      scrollVelocityRef.current = Math.max(-60, Math.min(60, delta));
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    let decayRaf: number;
    const decay = () => {
      scrollVelocityRef.current *= 0.91;
      if (Math.abs(scrollVelocityRef.current) < 0.05) {
        scrollVelocityRef.current = 0;
      }
      decayRaf = requestAnimationFrame(decay);
    };
    decayRaf = requestAnimationFrame(decay);

    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(decayRaf);
    };
  }, []);

  return (
    <section
      id="gallery"
      className="relative w-full bg-[#faf5f0] text-[#231618] py-8 sm:py-10 lg:py-12 overflow-hidden"
    >
      <div className="relative z-10 w-full">
        {/* Compact Editorial Header with Scroll Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto px-4 mb-5 sm:mb-6 select-none"
        >
          {/* Eyebrow with bilateral hairline bars */}
          <div className="inline-flex items-center justify-center gap-3 mb-2">
            <span className="w-8 sm:w-10 h-[1.5px] bg-[#8a1422]/60 inline-block" />
            <span className="text-[11px] sm:text-xs font-semibold tracking-[0.25em] text-[#8a1422] uppercase font-sans">
              GALLERY
            </span>
            <span className="w-8 sm:w-10 h-[1.5px] bg-[#8a1422]/60 inline-block" />
          </div>

          {/* Main Title */}
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] text-[#231618] font-normal leading-tight tracking-tight mb-1">
            Our <span className="italic font-normal text-[#8a1422]">Gallery</span>
          </h2>

          {/* Subtitle */}
          <p className="text-[#5c4a47] font-serif italic text-xs sm:text-sm leading-relaxed max-w-md mx-auto">
            A glimpse into our events, programs, and initiatives.
          </p>
        </motion.div>

        {/* 3 Compact Infinite Rows with Smooth Fade-in Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-2.5 sm:gap-3 w-full"
        >
          {/* Row 1: Moves Left Slowly */}
          <InfiniteMarqueeRow
            images={ROW_1}
            direction={-1}
            heightClass="h-[110px] sm:h-[130px] lg:h-[145px]"
            scrollVelocityRef={scrollVelocityRef}
          />

          {/* Row 2: Moves Right Slowly */}
          <InfiniteMarqueeRow
            images={ROW_2}
            direction={1}
            heightClass="h-[100px] sm:h-[120px] lg:h-[135px]"
            scrollVelocityRef={scrollVelocityRef}
          />

          {/* Row 3: Moves Left Slowly */}
          <InfiniteMarqueeRow
            images={ROW_3}
            direction={-1}
            heightClass="h-[95px] sm:h-[115px] lg:h-[130px]"
            scrollVelocityRef={scrollVelocityRef}
          />
        </motion.div>

        {/* Bottom Call to Action Button with Sharp Corners */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 sm:mt-8 flex justify-center"
        >
          <Link
            href="/gallery"
            className="group inline-flex items-center gap-2.5 px-7 py-2.5 rounded-none border border-[#8a1422] bg-white text-[#8a1422] text-xs font-semibold uppercase tracking-wider hover:bg-[#8a1422] hover:text-white transition-all duration-300 shadow-xs"
          >
            <span>View Full Gallery</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};
