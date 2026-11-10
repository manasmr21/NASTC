"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ACHIEVEMENTS_DATA } from "@/data/achievementsData";
import {
  Award,
  MapPin,
  Calendar,
  ArrowRight,
} from "lucide-react";
import { motion } from "motion/react";

export default function AchievementsPage() {
  const achievements = ACHIEVEMENTS_DATA;

  return (
    <div className="min-h-screen flex flex-col bg-[#faf5f0] text-[#231618]">
      <Navbar />

      <main className="flex-1 pt-28 sm:pt-32 pb-20">
        {/* Editorial Page Hero Section */}
        <section className="relative overflow-hidden px-4 sm:px-6 lg:px-12 xl:px-16 mb-12 sm:mb-16">
          {/* Subtle Watermark */}
          <div
            className="absolute right-[-4%] -top-10 text-[110px] sm:text-[180px] lg:text-[240px] font-serif font-bold text-[#8a1422]/[0.04] select-none pointer-events-none leading-none z-0"
            aria-hidden="true"
          >
            IMPACT
          </div>

          <div className="relative z-10 max-w-6xl mx-auto text-center">
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center justify-center gap-3 mb-3"
            >
              <span className="w-8 sm:w-10 h-[1.5px] bg-[#8a1422]/60 inline-block" />
              <span className="text-[11px] sm:text-xs font-semibold tracking-[0.25em] text-[#8a1422] uppercase font-sans flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5" />
                MILESTONES & IMPACT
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
              Transforming Lives, One{" "}
              <span className="italic font-normal text-[#8a1422]">Milestone</span> at a Time
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="font-sans text-sm sm:text-base text-[#5c4a47] max-w-2xl mx-auto leading-relaxed"
            >
              A documented record of NASTC&apos;s statewide patient empowerment, UDID card facilitation,
              and doctor–patient clinical interactions across Odisha under Registration No. 1040/1820202600048.
            </motion.p>

            {/* Quantifiable Highlights Strip */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-10 sm:mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto"
            >
              <div className="bg-white/80 backdrop-blur-xs p-5 rounded-none border border-[#231618]/[0.08] text-center shadow-xs">
                <span className="block font-serif text-2xl sm:text-3xl font-bold text-[#8a1422]">
                  470+
                </span>
                <span className="text-[11px] sm:text-xs font-medium text-[#5c4a47] uppercase tracking-wider mt-1 block">
                  Patients Connected
                </span>
              </div>
              <div className="bg-white/80 backdrop-blur-xs p-5 rounded-none border border-[#231618]/[0.08] text-center shadow-xs">
                <span className="block font-serif text-2xl sm:text-3xl font-bold text-[#8a1422]">
                  100+
                </span>
                <span className="text-[11px] sm:text-xs font-medium text-[#5c4a47] uppercase tracking-wider mt-1 block">
                  UDID Cards Facilitated
                </span>
              </div>
              <div className="bg-white/80 backdrop-blur-xs p-5 rounded-none border border-[#231618]/[0.08] text-center shadow-xs">
                <span className="block font-serif text-2xl sm:text-3xl font-bold text-[#8a1422]">
                  30
                </span>
                <span className="text-[11px] sm:text-xs font-medium text-[#5c4a47] uppercase tracking-wider mt-1 block">
                  Districts Covered
                </span>
              </div>
              <div className="bg-white/80 backdrop-blur-xs p-5 rounded-none border border-[#231618]/[0.08] text-center shadow-xs">
                <span className="block font-serif text-2xl sm:text-3xl font-bold text-[#8a1422]">
                  Live
                </span>
                <span className="text-[11px] sm:text-xs font-medium text-[#5c4a47] uppercase tracking-wider mt-1 block">
                  Doctor–Patient Forum
                </span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Section Header Divider */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 xl:px-16 mb-8">
          <div className="flex items-center justify-between pb-4 border-b border-[#231618]/10">
            <div className="flex items-center gap-3">
              <span className="w-5 h-[2px] bg-[#8a1422]" />
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#231618]">
                All Documented Milestones
              </h2>
            </div>
            <span className="text-xs font-medium text-[#5c4a47]">
              {achievements.length} Initiatives
            </span>
          </div>
        </section>

        {/* Achievements Cards Grid (All Achievements Displayed) */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 xl:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {achievements.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="group bg-white rounded-none border border-[#231618]/10 overflow-hidden shadow-xs hover:shadow-xl hover:border-[#8a1422]/30 transition-all duration-300 flex flex-col"
              >
                {/* Card Media Header */}
                <Link
                  href={`/achievements/${item.id}`}
                  className="relative block h-56 sm:h-60 w-full overflow-hidden bg-[#e8ded3]/40"
                >
                  <Image
                    src={item.heroImage}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                  {/* Category Badge */}
                  <span className="absolute top-3.5 left-3.5 px-3 py-1 bg-white/95 backdrop-blur-xs text-[#8a1422] text-[10px] font-bold tracking-wider uppercase border border-white/40">
                    {item.category}
                  </span>

                  {/* Year Badge */}
                  <span className="absolute top-3.5 right-3.5 px-2.5 py-1 bg-black/50 backdrop-blur-xs text-white text-[10px] font-mono font-medium">
                    {item.year}
                  </span>

                  {/* Location Chip over Image bottom */}
                  <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-white/90 text-xs">
                    <span className="flex items-center gap-1.5 truncate text-[11px]">
                      <MapPin className="w-3.5 h-3.5 text-[#ff8595] flex-shrink-0" />
                      <span className="truncate">{item.location}</span>
                    </span>
                    <span className="flex items-center gap-1 text-[11px] text-white/80 flex-shrink-0">
                      <Calendar className="w-3 h-3 text-[#ff8595]" />
                      {item.date}
                    </span>
                  </div>
                </Link>

                {/* Card Content Body */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Title */}
                    <Link href={`/achievements/${item.id}`} className="block group-hover:text-[#8a1422]">
                      <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#231618] group-hover:text-[#8a1422] transition-colors leading-snug mb-2.5">
                        {item.title}
                      </h2>
                    </Link>

                    {/* Tagline / Subtitle */}
                    <p className="text-xs text-[#7a6a68] italic font-serif leading-relaxed mb-3">
                      &ldquo;{item.tagline}&rdquo;
                    </p>

                    {/* Narrative summary */}
                    <p className="text-xs text-[#5c4a47] line-clamp-3 leading-relaxed mb-5 font-sans">
                      {item.shortDesc}
                    </p>

                    {/* Key Metrics Chips */}
                    <div className="grid grid-cols-2 gap-2 mb-6 pt-4 border-t border-[#231618]/[0.08]">
                      {item.metrics.slice(0, 2).map((m, mIdx) => (
                        <div key={mIdx} className="bg-[#faf5f0] p-2.5 border border-[#231618]/[0.06]">
                          <span className="block font-serif text-base font-bold text-[#8a1422] leading-none mb-1">
                            {m.value}
                          </span>
                          <span className="block text-[10px] text-[#5c4a47] font-medium uppercase tracking-tight truncate">
                            {m.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Card Footer CTA Button */}
                  <div className="pt-2">
                    <Link
                      href={`/achievements/${item.id}`}
                      className="w-full inline-flex items-center justify-between px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#7a0f1b] bg-white border border-[#7a0f1b] hover:bg-[#7a0f1b] hover:text-white transition-all duration-200 group/btn"
                    >
                      <span>Explore Full Initiative</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* Collaborative Invitation Banner */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 xl:px-16 mt-20">
          <div className="relative bg-gradient-to-r from-[#6e0e1a] via-[#8a1422] to-[#540812] text-white p-8 sm:p-12 lg:p-14 overflow-hidden border border-[#ff8595]/20 shadow-xl">
            <div className="relative z-10 max-w-3xl">
              <span className="text-[11px] sm:text-xs font-bold tracking-widest text-[#ff8595] uppercase block mb-2">
                Join the Movement
              </span>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-white mb-3 tracking-tight">
                Partner with NASTC for Your District or Campus
              </h2>
              <p className="text-xs sm:text-sm text-white/85 font-sans leading-relaxed mb-6">
                Whether you represent a college aiming to host a hemoglobin genetics seminar, a hospital
                seeking patient registry integration, or a community organization planning a carrier
                screening camp, our medical and outreach leadership is ready to collaborate.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/#enquiry"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white text-[#7a0f1b] font-semibold text-xs uppercase tracking-wider hover:bg-[#faf5f0] transition-colors"
                >
                  <span>Submit Partnership Request</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <a
                  href="mailto:official.nastc@gmail.com?subject=Partnership%20with%20NASTC"
                  className="inline-flex items-center gap-2 px-6 py-3 border border-white/60 text-white font-semibold text-xs uppercase tracking-wider hover:bg-white/10 transition-colors"
                >
                  <span>Email Official Secretariat</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
