"use client";

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ArrowLeft } from "lucide-react";
import { motion } from "motion/react";

export default function DonatePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#faf5f0] text-[#231618]">
      <Navbar />

      <main className="flex-1 pt-28 sm:pt-36 pb-20 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-md w-full bg-white border border-[#231618]/10 p-10 sm:p-14 text-center rounded-none shadow-xs"
        >
          {/* Eyebrow */}
          <div className="inline-flex items-center justify-center gap-2.5 mb-5 select-none">
            <span className="w-6 h-[1.5px] bg-[#8a1422]/60" />
            <span className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-[0.25em] text-[#8a1422]">
              DONATIONS
            </span>
            <span className="w-6 h-[1.5px] bg-[#8a1422]/60" />
          </div>

          {/* Master Headline */}
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-[#231618] tracking-tight mb-8">
            Coming <span className="italic font-normal text-[#8a1422]">Soon</span>
          </h1>

          {/* Clean Return Button */}
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#7a0f1b] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#520911] transition-colors rounded-none shadow-xs"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </Link>
          </div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}


