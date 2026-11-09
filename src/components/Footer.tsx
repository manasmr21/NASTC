"use client";

import React from "react";
import Link from "next/link";
import {
  MapPin,
  Mail,
  Phone,
  FileText,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";
import { motion } from "motion/react";
import { CONTACT_DATA } from "@/data/nastcData";

/* Concentric Red Biological Cell Medallion matching the exact reference icon */
const FooterEmblem: React.FC = () => (
  <div className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center flex-shrink-0 select-none">
    <svg viewBox="0 0 100 100" className="w-full h-full" fill="none">
      <circle cx="50" cy="50" r="46" stroke="#ff8595" strokeWidth="1" strokeOpacity="0.3" />
      <circle cx="50" cy="50" r="40" stroke="#ff8595" strokeWidth="1" strokeOpacity="0.45" />
      <circle cx="50" cy="50" r="33" stroke="#ff8595" strokeWidth="1.2" strokeOpacity="0.6" />
      <circle cx="50" cy="50" r="26" stroke="#ff8595" strokeWidth="1.4" strokeOpacity="0.75" />
      <circle cx="50" cy="50" r="18" fill="url(#footerCoreGrad)" />
      <defs>
        <radialGradient id="footerCoreGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ff4d64" />
          <stop offset="55%" stopColor="#c4162a" />
          <stop offset="100%" stopColor="#7a0a16" />
        </radialGradient>
      </defs>
    </svg>
  </div>
);

export const Footer: React.FC = () => {
  const handleScrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname);
    }
    const topEl = document.getElementById("top") || document.documentElement;
    topEl.scrollIntoView({ behavior: "smooth" });
  };

  const handleScrollToEnquiry = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname);
    }
    document.getElementById("enquiry")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleScrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname);
    }
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer id="contact" className="w-full relative overflow-hidden select-none">
      {/* Top Banner: Warm Ivory "Join Us" Call-To-Action Strip */}
      <div className="relative w-full bg-[#faf5f0] border-t border-[#231618]/[0.08] overflow-hidden">
        {/* Subtle Silk Wave Corners matching editorial site aesthetics with Scroll Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-8 sm:py-10 flex flex-col sm:flex-row items-center justify-between gap-6 z-10"
        >
          {/* Left Title & Mission Subtitle */}
          <div className="flex flex-col sm:flex-row items-center sm:items-baseline gap-3 sm:gap-4 text-center sm:text-left">
            <h3 className="italic text-3xl sm:text-4xl text-[#7a0f1b] font-normal leading-none tracking-tight [font-family:Georgia,serif]">
              Join Us
            </h3>
            <span className="w-[1px] h-6 bg-[#231618]/20 hidden sm:inline-block self-center" />
            <p className="text-xs sm:text-[13px] text-[#5c4a47] font-sans font-normal leading-normal">
              Be part of our mission and make a difference with NASTC.
            </p>
          </div>

          {/* Right Action Button: Rectilinear (0 border-radius) with signature white inversion hover */}
          <Link
            href="#enquiry"
            onClick={handleScrollToEnquiry}
            className="group inline-flex items-center gap-2 px-6 py-2.5 rounded-none font-semibold text-xs sm:text-[13px] tracking-wider uppercase text-white bg-[#7a0f1b] border border-[#7a0f1b] hover:bg-white hover:text-[#7a0f1b] hover:border-[#7a0f1b] transition-all duration-200 shadow-xs active:scale-[0.98] flex-shrink-0 cursor-pointer"
          >
            <span>Get Involved</span>
            <ArrowRight className="w-3.5 h-3.5 text-white group-hover:text-[#7a0f1b] transition-all duration-200 group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>

      {/* Main Footer: Deep Crimson Wine Background (#630d17) */}
      <div className="w-full bg-[#630d17] text-white pt-10 sm:pt-12 pb-8 sm:pb-10">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16"
        >
          {/* Top Row: Brand & Society Title */}
          <div className="flex items-center gap-3.5 sm:gap-4">
            <FooterEmblem />
            <div className="flex flex-col">
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-wider text-white leading-none mb-1">
                NASTC
              </span>
              <span className="text-xs sm:text-[13px] text-white/80 font-sans font-normal leading-tight">
                National Alliance for Sickle Cell and Thalassemia Control, Bhubaneswar, Odisha
              </span>
            </div>
          </div>

          {/* Hairline Divider */}
          <div className="w-full h-[1px] bg-white/15 my-6 sm:my-8" />

          {/* 4 Columns Contact & Identity Information Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 text-xs text-white/85">
            {/* Column 1: REGISTERED HEAD OFFICE */}
            <div>
              <h4 className="text-[11px] sm:text-xs font-bold tracking-wider text-white uppercase mb-3 font-sans">
                REGISTERED HEAD OFFICE
              </h4>
              <div className="flex items-start gap-2.5 leading-relaxed font-sans">
                <MapPin className="w-4 h-4 text-white/70 flex-shrink-0 mt-0.5" />
                <p>
                  {CONTACT_DATA.address.line1},<br />
                  {CONTACT_DATA.address.line2},<br />
                  {CONTACT_DATA.address.city} – {CONTACT_DATA.address.pincode},<br />
                  {CONTACT_DATA.address.district}, {CONTACT_DATA.address.state}, {CONTACT_DATA.address.country}
                </p>
              </div>
            </div>

            {/* Column 2: OFFICIAL EMAIL */}
            <div>
              <h4 className="text-[11px] sm:text-xs font-bold tracking-wider text-white uppercase mb-3 font-sans">
                OFFICIAL EMAIL
              </h4>
              <div className="flex flex-col items-start gap-2.5 font-sans">
                <div className="flex items-center gap-2.5 text-white/85">
                  <Mail className="w-4 h-4 text-white/70 flex-shrink-0" />
                  <a
                    href={`mailto:${CONTACT_DATA.email}`}
                    className="hover:text-white transition-colors"
                  >
                    {CONTACT_DATA.email}
                  </a>
                </div>

                <a
                  href="#top"
                  onClick={handleScrollToTop}
                  className="inline-flex items-center gap-1 text-xs text-white underline underline-offset-4 hover:text-white/80 transition-colors mt-2"
                >
                  <span>Visit Our Website</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Column 3: PHONE NUMBERS */}
            <div>
              <h4 className="text-[11px] sm:text-xs font-bold tracking-wider text-white uppercase mb-3 font-sans">
                PHONE NUMBERS
              </h4>
              <div className="flex items-start gap-2.5 font-sans">
                <Phone className="w-4 h-4 text-white/70 flex-shrink-0 mt-0.5" />
                <div className="space-y-1.5 text-white/85">
                  {CONTACT_DATA.phones.map((phone, idx) => (
                    <a
                      key={idx}
                      href={`tel:${phone.replace(/\s+/g, "")}`}
                      className="block hover:text-white transition-colors"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Column 4: LEGAL IDENTITY */}
            <div>
              <h4 className="text-[11px] sm:text-xs font-bold tracking-wider text-white uppercase mb-3 font-sans">
                LEGAL IDENTITY
              </h4>
              <div className="flex items-start gap-2.5 leading-relaxed font-sans">
                <FileText className="w-4 h-4 text-white/70 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="mb-2">
                    Registered under Trusts Act,<br />
                    Government of Odisha
                  </p>
                  <p className="font-mono text-[11px] font-semibold text-white tracking-wide">
                    PAN : AABTN3060M
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Hairline Divider */}
          <div className="w-full h-[1px] bg-white/15 my-6 sm:my-8" />

          {/* Bottom Legal Copyright & Navigation Strip */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/75 font-sans">
            <p className="text-center sm:text-left">
              © 2026 NASTC. National Alliance for Sickle Cell and Thalassemia Control. All rights reserved.
            </p>

            <div className="flex items-center gap-3 text-xs text-white/80 font-sans">
              <a
                href="#top"
                onClick={handleScrollToTop}
                className="hover:text-white transition-colors"
              >
                Home
              </a>
              <span className="text-white/30">|</span>
              <span className="hover:text-white transition-colors cursor-pointer">
                Privacy Policy
              </span>
              <span className="text-white/30">|</span>
              <span className="hover:text-white transition-colors cursor-pointer">
                Sitemap
              </span>
              <span className="text-white/30">|</span>
              <a
                href="#contact"
                onClick={handleScrollToContact}
                className="hover:text-white transition-colors"
              >
                Contact
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};
