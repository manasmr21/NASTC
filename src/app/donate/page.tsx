"use client";

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Heart, Clock, ArrowRight, ShieldCheck, Mail, Phone } from "lucide-react";
import { motion } from "motion/react";
import { CONTACT_DATA } from "@/constants/contact";

export default function DonatePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#faf5f0] text-[#231618]">
      <Navbar />

      <main className="flex-1 pt-32 pb-24 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl w-full bg-white border border-[#231618]/10 p-8 sm:p-12 text-center rounded-none shadow-sm relative overflow-hidden"
        >
          {/* Subtle Background Watermark */}
          <div
            className="absolute -right-8 -bottom-8 text-[120px] sm:text-[150px] font-serif font-bold text-[#8a1422]/[0.03] select-none pointer-events-none leading-none"
            aria-hidden="true"
          >
            CARE
          </div>

          {/* Icon Badge */}
          <div className="w-16 h-16 mx-auto mb-6 bg-[#8a1422]/[0.06] border border-[#8a1422]/20 flex items-center justify-center text-[#8a1422] rounded-none">
            <Heart className="w-8 h-8 fill-[#8a1422]/10" />
          </div>

          {/* Eyebrow */}
          <div className="inline-flex items-center justify-center gap-2 mb-3">
            <Clock className="w-3.5 h-3.5 text-[#8a1422]" />
            <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#8a1422]">
              COMING SOON
            </span>
          </div>

          {/* Main Title */}
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#231618] tracking-tight mb-4 leading-tight">
            Online Donations & Support Facility
          </h1>

          {/* Description */}
          <p className="font-sans text-sm sm:text-base text-[#5c4a47] leading-relaxed max-w-lg mx-auto mb-8">
            We are currently in the process of finalizing our dedicated society banking channels
            and tax exemption clearances under Section 80G. Online contributions to support Sickle
            Cell and Thalassemia patients across Odisha will be active shortly.
          </p>

          {/* Verification Box */}
          <div className="bg-[#faf5f0] border border-[#231618]/10 p-4 mb-8 text-left max-w-md mx-auto text-xs text-[#5c4a47] font-sans">
            <div className="flex items-center gap-2 text-[#7a0f1b] font-semibold mb-1">
              <ShieldCheck className="w-4 h-4 flex-shrink-0" />
              <span>Official Society Registration</span>
            </div>
            <p className="font-mono text-[11px] text-[#231618]">
              {CONTACT_DATA.registrationNo}
            </p>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/#enquiry"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#7a0f1b] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#520911] transition-colors rounded-none shadow-xs"
            >
              <span>Direct Assistance Enquiry</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-white border border-[#231618]/15 text-[#231618] hover:border-[#7a0f1b] hover:text-[#7a0f1b] text-xs font-semibold uppercase tracking-wider transition-colors rounded-none"
            >
              <span>Back to Home</span>
            </Link>
          </div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}

