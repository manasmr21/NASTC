"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ExtendedAchievement } from "@/constants/achievements";
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  Calendar,
  Share2,
  Check,
  CheckCircle2,
  Quote,
  Building2,
  ShieldCheck,
  Eye,
  Award,
  ChevronLeft,
  ChevronRight,
  X,
  Users,
  Stethoscope,
  Sparkles,
  FileCheck2,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface AchievementDetailClientProps {
  achievement: ExtendedAchievement;
  prevAchievement?: ExtendedAchievement;
  nextAchievement?: ExtendedAchievement;
}

export const AchievementDetailClient: React.FC<AchievementDetailClientProps> = ({
  achievement,
  prevAchievement,
  nextAchievement,
}) => {
  const [copied, setCopied] = useState(false);
  const [activePhoto, setActivePhoto] = useState<string | null>(null);

  const handleShare = async () => {
    if (typeof window !== "undefined") {
      try {
        if (navigator.clipboard) {
          await navigator.clipboard.writeText(window.location.href);
          setCopied(true);
          setTimeout(() => setCopied(false), 2500);
        }
      } catch (err) {
        console.error("Failed to copy URL:", err);
      }
    }
  };

  const galleryImages =
    achievement.gallery && achievement.gallery.length > 0
      ? achievement.gallery
      : [achievement.heroImage];

  // Parse narrative paragraphs from fullDesc
  const paragraphs = achievement.fullDesc.split("\n\n").filter(Boolean);

  return (
    <div className="w-full">
      {/* Main Header Hero */}
      <section className="relative px-4 sm:px-6 lg:px-12 xl:px-16 pt-6 sm:pt-8 pb-8">
        <div className="max-w-7xl mx-auto">
          {/* Top Actions (Seamless without background strip) */}
          <div className="flex items-center justify-between pb-6 mb-2">
            <Link
              href="/achievements"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#7a0f1b] hover:text-[#520911] transition-colors group"
            >
              <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-1" />
              <span>Back to All Milestones</span>
            </Link>

            <button
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5c4a47] hover:text-[#8a1422] transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700 font-semibold">Link Copied!</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Share Milestone</span>
                </>
              )}
            </button>
          </div>

          {/* Metadata Badges */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 mb-4">
            <span className="px-3 py-1 bg-[#7a0f1b] text-white text-[11px] font-bold tracking-wider uppercase">
              {achievement.category}
            </span>
            <span className="flex items-center gap-1.5 text-xs text-[#5c4a47] font-medium bg-white/80 px-3 py-1 border border-[#231618]/10">
              <Calendar className="w-3.5 h-3.5 text-[#8a1422]" />
              {achievement.date}
            </span>
            <span className="flex items-center gap-1.5 text-xs text-[#5c4a47] font-medium bg-white/80 px-3 py-1 border border-[#231618]/10">
              <MapPin className="w-3.5 h-3.5 text-[#8a1422]" />
              {achievement.location}
            </span>
            {achievement.registrationNo && (
              <span className="flex items-center gap-1.5 text-xs text-[#7a0f1b] font-semibold bg-[#8a1422]/10 px-3 py-1 border border-[#8a1422]/20 font-mono">
                <ShieldCheck className="w-3.5 h-3.5" />
                Reg No. {achievement.registrationNo}
              </span>
            )}
          </div>

          {/* Title */}
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-[50px] font-bold text-[#231618] tracking-tight leading-[1.18] mb-4">
            {achievement.title}
          </h1>

          {/* Tagline */}
          <p className="font-serif italic text-base sm:text-xl text-[#7a0f1b] leading-relaxed max-w-4xl mb-8">
            &ldquo;{achievement.tagline}&rdquo;
          </p>

          {/* Key Metrics Strip (4 Prominent KPI Boxes) */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-10">
            {achievement.metrics.map((metric, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="bg-white p-5 border border-[#231618]/10 shadow-xs text-center sm:text-left rounded-none"
              >
                <span className="block font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#8a1422] leading-none mb-1.5">
                  {metric.value}
                </span>
                <span className="block font-sans text-xs sm:text-[13px] font-semibold text-[#231618] uppercase tracking-wider mb-1">
                  {metric.label}
                </span>
                {metric.subtext && (
                  <span className="block text-[11px] text-[#5c4a47] leading-tight">
                    {metric.subtext}
                  </span>
                )}
              </motion.div>
            ))}
          </div>

          {/* Primary Featured Hero Image */}
          <div className="relative w-full h-[320px] sm:h-[460px] lg:h-[520px] overflow-hidden border border-[#231618]/10 shadow-lg bg-[#e8ded3]/50 rounded-none">
            <Image
              src={achievement.heroImage}
              alt={achievement.title}
              fill
              priority
              sizes="(max-width: 1200px) 100vw, 1200px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white text-xs">
              <span className="bg-black/60 backdrop-blur-xs px-3 py-1.5 rounded-none font-medium text-[11px] max-w-lg truncate">
                Documentation: {achievement.title}
              </span>
              <button
                onClick={() => setActivePhoto(achievement.heroImage)}
                className="inline-flex items-center gap-1.5 bg-white text-[#231618] hover:bg-[#8a1422] hover:text-white px-3 py-1.5 text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer shadow-md rounded-none"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>View Full Size</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Narrative & Sidebar 2-Column Layout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 xl:px-16 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          
          {/* Main Narrative Column (8 Cols) */}
          <div className="lg:col-span-8 space-y-10">
            
            {/* Executive Full Narrative */}
            <div className="bg-white p-6 sm:p-8 border border-[#231618]/10 shadow-xs rounded-none">
              <div className="flex items-center gap-3 mb-6">
                <span className="w-6 h-[2px] bg-[#8a1422]" />
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#231618] tracking-tight">
                  Official Record & Mission Report
                </h2>
              </div>
              
              <div className="space-y-4 text-sm sm:text-base text-[#3d2f2d] font-sans leading-relaxed">
                {paragraphs.map((p, pIdx) => (
                  <p key={pIdx} className={pIdx === 0 ? "font-medium text-[#231618] text-base sm:text-lg leading-relaxed" : ""}>
                    {p}
                  </p>
                ))}
              </div>
            </div>

            {/* Special Section: Dignitaries & Medical Faculty Panel (For Doctor-Patient Symposium) */}
            {(achievement.chiefGuest || achievement.medicalExperts) && (
              <div className="bg-[#fcfaf7] p-6 sm:p-8 border-2 border-[#8a1422]/20 shadow-xs rounded-none">
                <div className="flex items-center gap-2.5 mb-6 pb-4 border-b border-[#8a1422]/15">
                  <Stethoscope className="w-6 h-6 text-[#8a1422]" />
                  <div>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#231618]">
                      Distinguished Dignitaries & Medical Faculty Panel
                    </h3>
                    <p className="text-xs text-[#5c4a47]">
                      Conducted on {achievement.date} at {achievement.venue || achievement.location}
                    </p>
                  </div>
                </div>

                {/* Chief Guest Spotlight */}
                {achievement.chiefGuest && (
                  <div className="bg-white p-5 border-l-4 border-[#8a1422] border-y border-r border-[#231618]/10 mb-6">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#8a1422] block mb-1">
                      Chief Guest of Honour
                    </span>
                    <h4 className="font-serif text-lg font-bold text-[#231618]">
                      {achievement.chiefGuest}
                    </h4>
                  </div>
                )}

                {/* Distinguished Guests */}
                {achievement.distinguishedGuests && achievement.distinguishedGuests.length > 0 && (
                  <div className="mb-6">
                    <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#5c4a47] block mb-3">
                      National Health Mission (NHM) Leadership & Special Guests
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {achievement.distinguishedGuests.map((guest, gIdx) => (
                        <div key={gIdx} className="bg-white p-3.5 border border-[#231618]/10 flex items-center gap-2.5">
                          <Users className="w-4 h-4 text-[#8a1422] flex-shrink-0" />
                          <span className="text-xs font-semibold text-[#231618]">{guest}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Medical Experts */}
                {achievement.medicalExperts && achievement.medicalExperts.length > 0 && (
                  <div>
                    <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#5c4a47] block mb-3">
                      Eminent Clinical Hematologists & Medical Experts Panel
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {achievement.medicalExperts.map((expert, eIdx) => (
                        <div key={eIdx} className="bg-white p-3.5 border border-[#231618]/10 flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-[#8a1422] flex-shrink-0 mt-0.5" />
                          <span className="text-xs text-[#231618] font-medium leading-snug">{expert}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Special Section: UDID Card Empowerment & Official Society Status */}
            {achievement.registrationNo && (
              <div className="bg-[#fcfaf7] p-6 sm:p-8 border-2 border-[#8a1422]/20 shadow-xs rounded-none">
                <div className="flex items-center gap-2.5 mb-6 pb-4 border-b border-[#8a1422]/15">
                  <FileCheck2 className="w-6 h-6 text-[#8a1422]" />
                  <div>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#231618]">
                      Statewide UDID Card Facilitation Milestone
                    </h3>
                    <p className="text-xs text-[#5c4a47]">
                      Official Society Registration No: <span className="font-mono font-bold text-[#8a1422]">{achievement.registrationNo}</span> (Govt. of Odisha)
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div className="bg-white p-4 border border-[#231618]/10 text-center">
                    <span className="block font-serif text-3xl font-bold text-[#8a1422] mb-1">
                      470+
                    </span>
                    <span className="text-xs font-medium text-[#231618] block">
                      Patients Connected
                    </span>
                    <span className="text-[11px] text-[#5c4a47]">
                      All 30 districts of Odisha
                    </span>
                  </div>
                  <div className="bg-white p-4 border border-[#231618]/10 text-center">
                    <span className="block font-serif text-3xl font-bold text-[#8a1422] mb-1">
                      100+
                    </span>
                    <span className="text-xs font-medium text-[#231618] block">
                      UDID Cards Facilitated
                    </span>
                    <span className="text-[11px] text-[#5c4a47]">
                      End-to-end portal support
                    </span>
                  </div>
                  <div className="bg-white p-4 border border-[#231618]/10 text-center">
                    <span className="block font-serif text-3xl font-bold text-[#8a1422] mb-1">
                      6 Mos
                    </span>
                    <span className="text-xs font-medium text-[#231618] block">
                      Rapid Progress
                    </span>
                    <span className="text-[11px] text-[#5c4a47]">
                      Since society establishment
                    </span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-[#4a3a38] leading-relaxed">
                  NASTC took the proactive initiative to bridge the critical information gap surrounding the Unique Disability ID (UDID) Card. Through regular online meetings, awareness sessions, and individual guidance, our teams handheld patients in obtaining required medical certificates and filing applications—ensuring rightful access to disability concessions and government welfare schemes.
                </p>
              </div>
            )}

            {/* The Challenge & Intervention Strategy */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Challenge */}
              <div className="bg-white p-6 border border-[#231618]/10 relative rounded-none shadow-xs">
                <div className="absolute -top-3 left-4 px-2.5 py-0.5 bg-[#e8ded3] text-[#5c4a47] font-mono text-[10px] font-bold tracking-wider uppercase">
                  The Ground Barrier
                </div>
                <h3 className="font-serif text-lg font-bold text-[#231618] mt-2 mb-3">
                  The Challenge in Odisha
                </h3>
                <p className="text-xs sm:text-sm text-[#5c4a47] leading-relaxed">
                  {achievement.challenge}
                </p>
              </div>

              {/* Solution */}
              <div className="bg-[#faf3ee] p-6 border border-[#8a1422]/20 relative rounded-none shadow-xs">
                <div className="absolute -top-3 left-4 px-2.5 py-0.5 bg-[#7a0f1b] text-white font-mono text-[10px] font-bold tracking-wider uppercase">
                  NASTC Action
                </div>
                <h3 className="font-serif text-lg font-bold text-[#7a0f1b] mt-2 mb-3">
                  Our Intervention Strategy
                </h3>
                <p className="text-xs sm:text-sm text-[#5c4a47] leading-relaxed">
                  {achievement.solution}
                </p>
              </div>
            </div>

            {/* Key Accomplishments Checklist */}
            <div className="bg-white p-6 sm:p-8 border border-[#231618]/10 rounded-none shadow-xs">
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#231618] mb-6 flex items-center gap-2.5">
                <Award className="w-5 h-5 text-[#8a1422]" />
                <span>Key Deliverables & Action Outcomes</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {achievement.highlights.map((highlight, hIdx) => (
                  <div key={hIdx} className="flex items-start gap-3 text-xs sm:text-sm text-[#4a3a38]">
                    <CheckCircle2 className="w-4 h-4 text-[#8a1422] flex-shrink-0 mt-0.5" />
                    <span className="leading-snug">{highlight}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Real-World Case & Impact Story */}
            <div className="border-l-4 border-[#7a0f1b] pl-6 py-2 bg-white/70">
              <span className="text-[11px] font-bold tracking-wider uppercase text-[#7a0f1b] block mb-1">
                Community Transformation
              </span>
              <h3 className="font-serif text-lg sm:text-xl font-bold text-[#231618] mb-2">
                Ground Reality & Lasting Impact
              </h3>
              <p className="font-sans text-xs sm:text-sm text-[#5c4a47] leading-relaxed">
                {achievement.impactStory}
              </p>
            </div>

            {/* Quote / Testimonial Box */}
            {achievement.quote && (
              <div className="bg-gradient-to-r from-[#6e0e1a] to-[#8a1422] text-white p-8 sm:p-10 relative overflow-hidden rounded-none shadow-md">
                <Quote className="w-16 h-16 text-white/10 absolute -bottom-2 right-4 pointer-events-none" />
                <p className="font-serif italic text-base sm:text-lg lg:text-xl text-white/95 leading-relaxed mb-5 relative z-10">
                  &ldquo;{achievement.quote.text}&rdquo;
                </p>
                <div className="relative z-10 border-t border-white/20 pt-4 flex items-center justify-between">
                  <div>
                    <span className="font-sans font-bold text-sm text-white block">
                      {achievement.quote.author}
                    </span>
                    <span className="text-xs text-white/80 block">
                      {achievement.quote.role}
                    </span>
                  </div>
                  {achievement.motto && (
                    <span className="hidden sm:inline-block text-[11px] font-mono text-[#ff8595] uppercase tracking-wider font-semibold">
                      {achievement.motto}
                    </span>
                  )}
                </div>
              </div>
            )}

            {/* Field Photo Gallery */}
            {galleryImages.length > 1 && (
              <div className="pt-4">
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#231618] mb-4">
                  Visual Documentation Gallery
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {galleryImages.map((imgSrc, imgIdx) => (
                    <div
                      key={imgIdx}
                      onClick={() => setActivePhoto(imgSrc)}
                      className="relative h-32 sm:h-40 overflow-hidden border border-[#231618]/10 cursor-pointer group bg-[#e8ded3]/30 rounded-none shadow-xs"
                    >
                      <Image
                        src={imgSrc}
                        alt={`Photo ${imgIdx + 1}`}
                        fill
                        sizes="(max-width: 640px) 50vw, 25vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                        <Eye className="w-5 h-5 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar Column (4 Cols) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Quick Facts Card */}
            <div className="bg-white p-6 border border-[#231618]/10 shadow-xs rounded-none">
              <h3 className="font-serif text-base font-bold text-[#231618] border-b border-[#231618]/10 pb-3 mb-4 uppercase tracking-wider text-xs">
                Milestone Specifications
              </h3>
              <dl className="space-y-3.5 text-xs">
                <div>
                  <dt className="text-[#7a6a68] uppercase text-[10px] font-semibold tracking-wider">Classification</dt>
                  <dd className="text-[#231618] font-medium font-sans mt-0.5">{achievement.category}</dd>
                </div>
                <div>
                  <dt className="text-[#7a6a68] uppercase text-[10px] font-semibold tracking-wider">Timeline / Date</dt>
                  <dd className="text-[#231618] font-medium font-sans mt-0.5">{achievement.date} ({achievement.year})</dd>
                </div>
                <div>
                  <dt className="text-[#7a6a68] uppercase text-[10px] font-semibold tracking-wider">Geographic Scope</dt>
                  <dd className="text-[#231618] font-medium font-sans mt-0.5">{achievement.location}</dd>
                </div>
                {achievement.venue && (
                  <div>
                    <dt className="text-[#7a6a68] uppercase text-[10px] font-semibold tracking-wider">Official Venue</dt>
                    <dd className="text-[#231618] font-medium font-sans mt-0.5">{achievement.venue}</dd>
                  </div>
                )}
                {achievement.registrationNo && (
                  <div>
                    <dt className="text-[#7a6a68] uppercase text-[10px] font-semibold tracking-wider">Society Registration</dt>
                    <dd className="text-[#7a0f1b] font-mono font-bold mt-0.5">No. {achievement.registrationNo}</dd>
                  </div>
                )}
                <div>
                  <dt className="text-[#7a6a68] uppercase text-[10px] font-semibold tracking-wider">Verification Authority</dt>
                  <dd className="text-[#231618] font-medium font-sans mt-0.5 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#8a1422]" />
                    <span>Government of Odisha & NASTC</span>
                  </dd>
                </div>
              </dl>
            </div>

            {/* Official Motto Banner */}
            {achievement.motto && (
              <div className="bg-[#faf3ee] p-5 border-l-4 border-[#8a1422] border-y border-r border-[#8a1422]/20 rounded-none">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#8a1422] block mb-1">
                  Alliance Motto
                </span>
                <p className="font-serif italic text-sm sm:text-base font-bold text-[#231618]">
                  &ldquo;{achievement.motto}&rdquo;
                </p>
              </div>
            )}

            {/* Partner Organizations */}
            {achievement.partners && achievement.partners.length > 0 && (
              <div className="bg-white p-6 border border-[#231618]/10 shadow-xs rounded-none">
                <h3 className="font-serif text-base font-bold text-[#231618] border-b border-[#231618]/10 pb-3 mb-4 uppercase tracking-wider text-xs flex items-center gap-2">
                  <Building2 className="w-3.5 h-3.5 text-[#8a1422]" />
                  <span>Institutional Partners & Authorities</span>
                </h3>
                <ul className="space-y-2.5">
                  {achievement.partners.map((partner, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-2 text-xs text-[#5c4a47]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#8a1422] mt-1.5 flex-shrink-0" />
                      <span className="font-medium text-[#231618]">{partner}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Collaborate Callout */}
            <div className="bg-[#f2e6dc]/60 p-6 border border-[#c59a6c]/50 rounded-none">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#7a0f1b] block mb-1">
                Collaborate with Us
              </span>
              <h4 className="font-serif text-base font-bold text-[#231618] mb-2">
                Join or Support This Movement
              </h4>
              <p className="text-xs text-[#5c4a47] leading-relaxed mb-4">
                Whether you need assistance with UDID Card applications or wish to organize a doctor-patient symposium in your district, our team is here to support.
              </p>
              <Link
                href="/#enquiry"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#7a0f1b] hover:text-[#520911] underline underline-offset-4"
              >
                <span>Connect with NASTC</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Prev / Next Achievement Navigation Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 xl:px-16 pt-10 pb-16 border-t border-[#231618]/10">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {prevAchievement ? (
            <Link
              href={`/achievements/${prevAchievement.id}`}
              className="p-5 bg-white border border-[#231618]/10 hover:border-[#8a1422] hover:shadow-md transition-all group flex items-center justify-between rounded-none"
            >
              <div className="flex items-center gap-3">
                <ChevronLeft className="w-5 h-5 text-[#8a1422] group-hover:-translate-x-1 transition-transform" />
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#7a6a68] tracking-wider block">
                    Previous Milestone
                  </span>
                  <span className="font-serif text-sm sm:text-base font-bold text-[#231618] group-hover:text-[#8a1422] transition-colors line-clamp-1">
                    {prevAchievement.title}
                  </span>
                </div>
              </div>
            </Link>
          ) : (
            <div className="p-5 bg-white/40 border border-[#231618]/5 text-xs text-[#a89694] flex items-center rounded-none">
              First Milestone
            </div>
          )}

          {nextAchievement ? (
            <Link
              href={`/achievements/${nextAchievement.id}`}
              className="p-5 bg-white border border-[#231618]/10 hover:border-[#8a1422] hover:shadow-md transition-all group flex items-center justify-between text-right rounded-none"
            >
              <div className="ml-auto">
                <span className="text-[10px] uppercase font-bold text-[#7a6a68] tracking-wider block">
                  Next Milestone
                </span>
                <span className="font-serif text-sm sm:text-base font-bold text-[#231618] group-hover:text-[#8a1422] transition-colors line-clamp-1">
                  {nextAchievement.title}
                </span>
              </div>
              <ChevronRight className="w-5 h-5 text-[#8a1422] group-hover:translate-x-1 transition-transform ml-3" />
            </Link>
          ) : (
            <div className="p-5 bg-white/40 border border-[#231618]/5 text-xs text-[#a89694] flex items-center justify-end rounded-none">
              Latest Milestone
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal for Full-Resolution Photo Viewing */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePhoto(null)}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <div
              className="relative max-w-5xl w-full h-[80vh] flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActivePhoto(null)}
                aria-label="Close photo preview"
                className="absolute -top-10 right-0 text-white hover:text-[#ff8595] transition-colors flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold cursor-pointer"
              >
                <span>Close</span>
                <X className="w-5 h-5" />
              </button>

              <div className="relative w-full h-full">
                <Image
                  src={activePhoto}
                  alt="Expanded field photo"
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
