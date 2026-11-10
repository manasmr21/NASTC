"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  MapPin,
  Mail,
  Phone,
  FileText,
  ArrowRight,
  ArrowUpRight,
  Award,
  Camera,
  Heart,
} from "lucide-react";

/* Clean Inline Instagram Icon */
const InstagramIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);
import { motion } from "motion/react";
import { CONTACT_DATA, JOIN_ALLIANCE_FORM_URL } from "@/data/nastcData";
import { CLOUDINARY_ASSETS } from "@/utils/cloudinary";

/* Official NASTC Circular Logo Emblem in Footer */
const FooterEmblem: React.FC = () => (
  <div className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center flex-shrink-0 select-none bg-[#faf5f0] p-0.5 shadow-sm">
    <Image
      src="/images/logo.png"
      alt="NASTC Official Logo"
      width={48}
      height={48}
      className="w-full h-full object-contain rounded-full select-none"
    />
  </div>
);

export const Footer: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const isHomePage = pathname === "/";

  const handleScrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (!isHomePage) {
      router.push("/");
      return;
    }
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname);
    }
    const topEl = document.getElementById("top") || document.documentElement;
    topEl.scrollIntoView({ behavior: "smooth" });
  };

  const handleScrollToEnquiry = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (!isHomePage) {
      router.push("/#enquiry");
      return;
    }
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname);
    }
    document.getElementById("enquiry")?.scrollIntoView({ behavior: "smooth" });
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
          className="relative max-w-7xl mx-auto px-4 sm:px-10 lg:px-16 py-8 sm:py-10 flex flex-col sm:flex-row items-center justify-between gap-6 z-10"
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
          <a
            href={JOIN_ALLIANCE_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 px-6 py-2.5 rounded-none font-semibold text-xs sm:text-[13px] tracking-wider uppercase text-white bg-[#7a0f1b] border border-[#7a0f1b] hover:bg-white hover:text-[#7a0f1b] hover:border-[#7a0f1b] transition-all duration-200 shadow-xs active:scale-[0.98] flex-shrink-0 cursor-pointer"
          >
            <span>Join Alliance</span>
            <ArrowRight className="w-3.5 h-3.5 text-white group-hover:text-[#7a0f1b] transition-all duration-200 group-hover:translate-x-1" />
          </a>
        </motion.div>
      </div>

      {/* Main Footer: Deep Crimson Wine Background (#630d17) */}
      <div className="w-full bg-[#630d17] text-white pt-10 sm:pt-12 pb-8 sm:pb-10">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-7xl mx-auto px-4 sm:px-10 lg:px-16"
        >
          {/* Top Row: Brand & Society Title */}
          <div className="flex items-center gap-3.5 sm:gap-4">
            <FooterEmblem />
            <div className="flex flex-col">
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-wider text-white leading-none mb-1">
                NASTC
              </span>
              <span className="text-xs sm:text-[13px] text-white/80 font-sans font-normal leading-tight">
                National Alliance for Sickle Cell and Thalassemia Control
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
                  <span>Back to Top</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Column 3: CONTACT */}
            <div>
              <h4 className="text-[11px] sm:text-xs font-bold tracking-wider text-white uppercase mb-3 font-sans">
                CONTACT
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

            {/* Column 4: QUICK LINKS & SOCIALS */}
            <div>
              <h4 className="text-[11px] sm:text-xs font-bold tracking-wider text-white uppercase mb-3 font-sans">
                QUICK LINKS
              </h4>
              <ul className="space-y-2.5 font-sans text-xs mb-5">
                <li>
                  <Link
                    href="/gallery"
                    className="inline-flex items-center gap-1.5 text-white/90 hover:text-white transition-colors group"
                  >
                    <Camera className="w-3.5 h-3.5 text-[#ff8595]" />
                    <span className="underline underline-offset-2">Photographic Gallery</span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/donate"
                    className="inline-flex items-center gap-1.5 text-white/90 hover:text-white transition-colors group"
                  >
                    <Heart className="w-3.5 h-3.5 text-[#ff8595]" />
                    <span className="underline underline-offset-2">Donations</span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/achievements"
                    className="inline-flex items-center gap-1.5 text-white/90 hover:text-white transition-colors group"
                  >
                    <Award className="w-3.5 h-3.5 text-[#ff8595]" />
                    <span className="underline underline-offset-2">Achievements & Milestones</span>
                  </Link>
                </li>
              </ul>

              <h4 className="text-[11px] sm:text-xs font-bold tracking-wider text-white uppercase mb-2.5 font-sans">
                SOCIALS
              </h4>
              <a
                href="https://www.instagram.com/official.nastc?xtok=eWhkbHpjeWoydmZq"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs text-white/90 hover:text-[#ff8595] transition-colors group"
              >
                <InstagramIcon className="w-4 h-4 text-[#ff8595] group-hover:scale-110 transition-transform" />
                <span className="font-sans">@official.nastc</span>
              </a>
            </div>
          </div>

          {/* Hairline Divider */}
          <div className="w-full h-[1px] bg-white/15 my-6 sm:my-8" />

          {/* Bottom Legal Registration Strip (Instead of copyright) */}
          <div className="text-center text-xs text-white/80 font-sans tracking-wide">
            <p>
              Registered under Society Act (No.XXI of 1860).
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};
