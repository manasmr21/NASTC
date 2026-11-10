"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { GALLERY_COLLECTION, GalleryPhoto } from "@/constants/gallery";
import {
  Camera,
  MapPin,
  Calendar,
  X,
  ChevronLeft,
  ChevronRight,
  Eye,
  ArrowRight,
  Filter,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

type CategoryFilter = "all" | "medical" | "community" | "awareness";

const CATEGORIES: { key: CategoryFilter; label: string }[] = [
  { key: "all", label: "All Photos" },
  { key: "medical", label: "Medical & Clinical" },
  { key: "community", label: "Community Outreach" },
  { key: "awareness", label: "Awareness & Education" },
];

export default function DedicatedGalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>("all");
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);

  const filteredPhotos =
    selectedCategory === "all"
      ? GALLERY_COLLECTION
      : GALLERY_COLLECTION.filter((p) => p.category === selectedCategory);

  const activePhoto =
    activePhotoIndex !== null && filteredPhotos[activePhotoIndex]
      ? filteredPhotos[activePhotoIndex]
      : null;

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activePhotoIndex !== null) {
      setActivePhotoIndex(
        activePhotoIndex === 0 ? filteredPhotos.length - 1 : activePhotoIndex - 1
      );
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activePhotoIndex !== null) {
      setActivePhotoIndex(
        activePhotoIndex === filteredPhotos.length - 1 ? 0 : activePhotoIndex + 1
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

        {/* Filter Toolbar (Sharp Corners, No Rounded) */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 xl:px-16 mb-8">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#231618]/10">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#7a6a68] flex items-center gap-1.5 mr-2">
                <Filter className="w-3.5 h-3.5 text-[#8a1422]" />
                Filter:
              </span>
              {CATEGORIES.map((cat) => {
                const isActive = selectedCategory === cat.key;
                return (
                  <button
                    key={cat.key}
                    onClick={() => {
                      setSelectedCategory(cat.key);
                      setActivePhotoIndex(null);
                    }}
                    className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-none border transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "bg-[#7a0f1b] border-[#7a0f1b] text-white shadow-xs"
                        : "bg-white border-[#231618]/15 text-[#5c4a47] hover:border-[#7a0f1b] hover:text-[#7a0f1b]"
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            <span className="text-xs font-medium text-[#5c4a47]">
              Showing {filteredPhotos.length} Documented Photos
            </span>
          </div>
        </section>

        {/* Photographic Grid (Strictly Sharp Corners / rounded-none) */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 xl:px-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredPhotos.map((photo, idx) => (
              <motion.article
                key={photo.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: idx * 0.04 }}
                className="group bg-white rounded-none border border-[#231618]/10 overflow-hidden shadow-xs hover:shadow-xl hover:border-[#8a1422]/30 transition-all duration-300 flex flex-col cursor-pointer"
                onClick={() => setActivePhotoIndex(idx)}
              >
                {/* Media Container with Sharp Corners */}
                <div className="relative h-60 sm:h-64 w-full overflow-hidden bg-[#e8ded3]/40 rounded-none">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out rounded-none select-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent pointer-events-none" />

                  {/* Category Pill Tag */}
                  <span className="absolute top-3.5 left-3.5 px-3 py-1 bg-white/95 backdrop-blur-xs text-[#8a1422] text-[10px] font-bold tracking-wider uppercase border border-white/40 rounded-none shadow-xs">
                    {photo.categoryLabel}
                  </span>

                  {/* Magnify Icon Trigger */}
                  <div className="absolute top-3.5 right-3.5 w-8 h-8 bg-black/50 backdrop-blur-xs rounded-none flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <Eye className="w-4 h-4" />
                  </div>

                  {/* Overlaid Date & Location */}
                  <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-white text-xs">
                    <span className="flex items-center gap-1.5 text-[11px] truncate text-white/90">
                      <MapPin className="w-3.5 h-3.5 text-[#ff8595] flex-shrink-0" />
                      <span className="truncate">{photo.location}</span>
                    </span>
                    <span className="flex items-center gap-1 text-[11px] text-white/80 flex-shrink-0">
                      <Calendar className="w-3 h-3 text-[#ff8595]" />
                      {photo.date}
                    </span>
                  </div>
                </div>

                {/* Photo Description Body */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h2 className="font-serif text-lg font-bold text-[#231618] group-hover:text-[#8a1422] transition-colors leading-snug mb-2">
                      {photo.title}
                    </h2>
                    <p className="text-xs text-[#5c4a47] line-clamp-3 leading-relaxed font-sans">
                      {photo.description}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-[#231618]/[0.08] flex items-center justify-between text-xs font-semibold text-[#7a0f1b]">
                    <span>View In High Resolution</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </div>
                </div>
              </motion.article>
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
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <div
              className="relative max-w-5xl w-full h-[85vh] flex flex-col justify-between"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Top Header Bar */}
              <div className="flex items-center justify-between text-white pb-3 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <span className="px-2.5 py-0.5 bg-[#8a1422] text-white text-[10px] font-bold uppercase tracking-wider rounded-none">
                    {activePhoto.categoryLabel}
                  </span>
                  <span className="text-xs text-white/70 font-mono">
                    Photo {(activePhotoIndex ?? 0) + 1} of {filteredPhotos.length}
                  </span>
                </div>
                <button
                  onClick={() => setActivePhotoIndex(null)}
                  className="inline-flex items-center gap-1.5 text-xs text-white/80 hover:text-white uppercase tracking-wider font-semibold cursor-pointer transition-colors"
                >
                  <span>Close</span>
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Main Image Frame with Previous/Next Controls */}
              <div className="relative flex-1 my-3 overflow-hidden flex items-center justify-center bg-black/40 rounded-none">
                <Image
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  fill
                  className="object-contain rounded-none select-none"
                  priority
                />

                {/* Left Navigation Arrow */}
                <button
                  onClick={handlePrev}
                  aria-label="Previous photo"
                  className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 p-2.5 bg-black/60 hover:bg-[#8a1422] text-white transition-colors cursor-pointer rounded-none"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>

                {/* Right Navigation Arrow */}
                <button
                  onClick={handleNext}
                  aria-label="Next photo"
                  className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 p-2.5 bg-black/60 hover:bg-[#8a1422] text-white transition-colors cursor-pointer rounded-none"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>

              {/* Modal Caption Footer */}
              <div className="bg-white/10 backdrop-blur-sm p-4 border border-white/10 text-white rounded-none">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-1.5">
                  <h3 className="font-serif text-base sm:text-lg font-bold text-white">
                    {activePhoto.title}
                  </h3>
                  <div className="flex items-center gap-3 text-xs text-white/80 font-mono">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#ff8595]" />
                      {activePhoto.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#ff8595]" />
                      {activePhoto.date}
                    </span>
                  </div>
                </div>
                <p className="text-xs text-white/85 font-sans leading-relaxed">
                  {activePhoto.description}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}

