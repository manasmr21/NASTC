"use client";

import React, { useState } from "react";
import { CONTACT_DATA } from "@/data/nastcData";
import { MapPin, Mail, Phone, Copy, Check, ExternalLink } from "lucide-react";

export const ContactSection: React.FC = () => {
  const [addressCopied, setAddressCopied] = useState(false);

  const fullAddress = `${CONTACT_DATA.address.line1}, ${CONTACT_DATA.address.line2}, ${CONTACT_DATA.address.city} – ${CONTACT_DATA.address.pincode}, ${CONTACT_DATA.address.district}, ${CONTACT_DATA.address.state}, ${CONTACT_DATA.address.country}`;

  const copyAddress = () => {
    navigator.clipboard.writeText(fullAddress);
    setAddressCopied(true);
    setTimeout(() => setAddressCopied(false), 2000);
  };

  return (
    <section id="contact" className="relative min-h-screen py-20 sm:py-24 bg-transparent transition-colors border-t border-slate-200/80 dark:border-[#43282c] flex flex-col justify-center">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold tracking-widest text-[#b31224] dark:text-[#ff4d64] uppercase mb-2 block">
            Get In Touch
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4 tracking-tight">
            Contact NASTC
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-rose-100/80 leading-relaxed">
            Our secretariat and volunteer helpline are available to assist with medical consultations,
            screening referrals, and campus outreach.
          </p>
        </div>

        {/* 3 Blood-Red Themed Contact Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {/* Registered Address Card */}
          <div className="rounded-3xl bg-gradient-to-br from-[#9e1122] via-[#7d0d1a] to-[#590712] text-white border border-[#ff6b81]/35 p-7 shadow-xl shadow-[#9e1122]/25 flex flex-col justify-between hover:shadow-2xl hover:shadow-[#b81427]/40 transition-all duration-300 hover:-translate-y-1">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-white/15 text-[#ffe0e4] flex items-center justify-center mb-5 border border-white/20">
                <MapPin className="w-6 h-6 text-[#ff6b81]" />
              </div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#ffe0e4] mb-3">
                Registered Secretariat
              </h3>
              <p className="text-xs sm:text-sm text-white leading-relaxed mb-5 font-normal">
                {CONTACT_DATA.address.line1}, {CONTACT_DATA.address.line2},<br />
                {CONTACT_DATA.address.city} – {CONTACT_DATA.address.pincode},<br />
                {CONTACT_DATA.address.district}, {CONTACT_DATA.address.state}, {CONTACT_DATA.address.country}
              </p>
            </div>

            <button
              onClick={copyAddress}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-white hover:text-rose-200 pt-3 border-t border-white/20"
            >
              {addressCopied ? (
                <>
                  <Check className="w-4 h-4 text-[#ff9aa6]" />
                  <span>Address Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-[#ffe0e4]" />
                  <span>Copy Address to Clipboard</span>
                </>
              )}
            </button>
          </div>

          {/* Email Card */}
          <div className="rounded-3xl bg-gradient-to-br from-[#9e1122] via-[#7d0d1a] to-[#590712] text-white border border-[#ff6b81]/35 p-7 shadow-xl shadow-[#9e1122]/25 flex flex-col justify-between hover:shadow-2xl hover:shadow-[#b81427]/40 transition-all duration-300 hover:-translate-y-1">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-white/15 text-[#ffe0e4] flex items-center justify-center mb-5 border border-white/20">
                <Mail className="w-6 h-6 text-[#ff6b81]" />
              </div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#ffe0e4] mb-3">
                Official Email
              </h3>
              <p className="text-xs text-rose-100/90 mb-3">
                For administrative inquiries, sponsorship, and institutional collaborations:
              </p>
              <a
                href={`mailto:${CONTACT_DATA.email}`}
                className="text-sm sm:text-base font-bold text-white hover:text-[#ff9aa6] transition-colors block break-all"
              >
                {CONTACT_DATA.email}
              </a>
            </div>

            <a
              href={`mailto:${CONTACT_DATA.email}`}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-white hover:text-rose-200 pt-3 border-t border-white/20"
            >
              <span>Compose Email</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Phone Helplines Card */}
          <div className="rounded-3xl bg-gradient-to-br from-[#9e1122] via-[#7d0d1a] to-[#590712] text-white border border-[#ff6b81]/35 p-7 shadow-xl shadow-[#9e1122]/25 flex flex-col justify-between hover:shadow-2xl hover:shadow-[#b81427]/40 transition-all duration-300 hover:-translate-y-1">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-white/15 text-[#ffe0e4] flex items-center justify-center mb-5 border border-white/20">
                <Phone className="w-6 h-6 text-[#ff6b81]" />
              </div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#ffe0e4] mb-3">
                Telephone & Helplines
              </h3>
              <p className="text-xs text-rose-100/90 mb-3">
                Direct coordinator assistance across Odisha:
              </p>
              <div className="space-y-2">
                {CONTACT_DATA.phones.map((phone, pIdx) => (
                  <a
                    key={pIdx}
                    href={`tel:${phone}`}
                    className="block text-sm sm:text-base font-bold text-white hover:text-[#ff9aa6] transition-colors"
                  >
                    {phone.replace("+91", "+91 ")}
                  </a>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-white/20 text-[11px] text-rose-200/90">
              Available Monday – Saturday (9:00 AM – 6:00 PM IST)
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
