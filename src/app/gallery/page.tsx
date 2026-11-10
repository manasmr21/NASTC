"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { GALLERY_COLLECTION } from "@/constants/gallery";
import {
  Camera,
  X,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function DedicatedGalleryPage() {
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);

  const activePhoto =
    activePhotoIndex !== null && GALLERY_COLLECTION[activePhotoIndex]
      ? GALLERY_COLLECTION[activePhotoIndex]
      : null;

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activePhotoIndex !== null) {
      setActivePhotoIndex(
        activePhotoIndex === 0 ? GALLERY_COLLECTION.length - 1 : activePhotoIndex - 1
      );
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activePhotoIndex !== null) {
      setActivePhotoIndex(
        activePhotoIndex === GALLERY_COLLECTION.length - 1 ? 0 : activePhotoIndex + 1
      );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#faf5f0] text-[#231618]">
      <Navbar />

      <main className="flex-1 pt-28 sm:pt-32 pb-20">
        {/* Editorial Header Section */}
        <section className="relative overflow-hidden px-4 sm:px-6 lg:px-12 xl:px-16 mb-10 sm:mb-14">
          {/* Subtle Watermark */}
          <div
            className="absolute right-[-3%] -top-10 text-[110px] sm:text-[180px] lg:text-[230px] font-serif font-bold text-[#8a1422]/[0.04] select-none pointer-events-none leading-none z-0"
            aria-hidden="true"
          >
            GALLERY
          </div>

          <div className="relative z-10 max-w-5xl mx-auto text-center">
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center justify-center gap-3 mb-3"
            >
              <span className="w-8 sm:w-10 h-[1.5px] bg-[#8a1422]/60 inline-block" />
              <span className="text-[11px] sm:text-xs font-semibold tracking-[0.25em] text-[#8a1422] uppercase font-sans flex items-center gap-1.5">
                <Camera className="w-3.5 h-3.5" />
                PHOTOGRAPHIC ARCHIVE
              </span>
              <span className="w-8 sm:w-10 h-[1.5px] bg-[#8a1422]/60 inline-block" />
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#231618] font-bold tracking-tight leading-[1.15] mb-5"
            >
              Moments of <span className="italic font-normal text-[#8a1422]">Impact</span> & Care
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="font-sans text-sm sm:text-base text-[#5c4a47] max-w-2xl mx-auto leading-relaxed"
            >
              A photographic documentary of NASTC&apos;s state-level medical symposiums, doctor–patient
              dialogues, UDID card guidance sessions, and grassroots outreach camps across Odisha.
            </motion.p>
          </div>
        </section>

        {/* Gallery Archive Count Bar */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 xl:px-16 mb-8 sm:mb-10">
          <div className="flex items-center justify-between pb-4 border-b border-[#231618]/10 text-xs text-[#5c4a47]">
            <span className="font-semibold uppercase tracking-wider text-[#7a6a68]">
              Archive Collection
            </span>
            <span className="font-mono">
              {GALLERY_COLLECTION.length} Photographs
            </span>
          </div>
        </section>

        {/* Photographic Grid - Strictly Just The Pictures */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 xl:px-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {GALLERY_COLLECTION.map((photo, idx) => (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.03 }}
                className="group relative aspect-[3/2] w-full overflow-hidden bg-[#e8ded3]/40 border border-[#231618]/15 hover:border-[#7a0f1b] transition-colors duration-200 cursor-pointer shadow-xs hover:shadow-lg"
                onClick={() => setActivePhotoIndex(idx)}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out select-none"
                />
              </motion.div>
            ))}
          </div>
        </section>

        {/* Return to Milestones Callout */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 xl:px-16 mt-16">
          <div className="bg-white p-8 sm:p-10 border border-[#231618]/10 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-6 rounded-none">
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#8a1422] block mb-1">
                Alliance Achievements
              </span>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#231618] mb-1">
                Read the Detailed Milestone Reports
              </h2>
              <p className="text-xs sm:text-sm text-[#5c4a47]">
                Learn about our UDID card facilitation across 30 districts and our state-level live symposium.
              </p>
            </div>
            <Link
              href="/achievements"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#7a0f1b] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#520911] transition-colors flex-shrink-0 rounded-none shadow-xs"
            >
              <span>Explore Milestones</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </section>
      </main>

      {/* Full-Screen Lightbox Modal for Photo Inspection */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePhotoIndex(null)}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
          >
            <div
              className="relative max-w-6xl w-full h-[90dvh] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Top Header Bar */}
              <div className="flex items-center justify-between text-white pb-3 border-b border-white/10 shrink-0">
                <span className="text-xs text-white/80 font-mono">
                  Photo {(activePhotoIndex ?? 0) + 1} of {GALLERY_COLLECTION.length}
                </span>
                <button
                  onClick={() => setActivePhotoIndex(null)}
                  className="inline-flex items-center gap-1.5 text-xs text-white/80 hover:text-white uppercase tracking-wider font-semibold cursor-pointer transition-colors"
                >
                  <span>Close</span>
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Main Image Frame with Previous/Next Controls */}
              <div className="relative flex-1 my-3 overflow-hidden flex items-center justify-center bg-black/30">
                <Image
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  fill
                  className="object-contain select-none"
                  priority
                />

                {/* Left Navigation Arrow */}
                <button
                  onClick={handlePrev}
                  aria-label="Previous photo"
                  className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 bg-black/60 hover:bg-[#7a0f1b] text-white transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>

                {/* Right Navigation Arrow */}
                <button
                  onClick={handleNext}
                  aria-label="Next photo"
                  className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 bg-black/60 hover:bg-[#7a0f1b] text-white transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}

