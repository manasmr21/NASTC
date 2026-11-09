"use client";

import React, { useState } from "react";
import { GOOGLE_FORM_URL } from "@/data/nastcData";
import { HandHeart, Share2, Award, Mail, ExternalLink, X, FileText } from "lucide-react";

export const MembershipSection: React.FC = () => {
  const [modalOpen, setModalOpen] = useState(false);

  const handleGoogleFormClick = (e: React.MouseEvent) => {
    if (!GOOGLE_FORM_URL) {
      e.preventDefault();
      setModalOpen(true);
    }
  };

  const membershipTiers = [
    {
      icon: HandHeart,
      title: "Volunteer Activist",
      desc: "Help mobilize campus programs, manage logistic setup for awareness rallies, and support community camps.",
      actionText: "Join as Volunteer",
    },
    {
      icon: Share2,
      title: "Community Ambassador",
      desc: "Distribute educational pamphlets, talk to friends and local families, and break hereditary disease stigma.",
      actionText: "Spread the Word",
    },
    {
      icon: Award,
      title: "Registered Member",
      desc: "Formal society membership with voting rights, policy participation, and leadership committees.",
      actionText: "Request Membership",
    },
  ];

  return (
    <section id="join" className="py-20 bg-transparent transition-colors border-t border-slate-200/80 dark:border-[#43282c]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold tracking-widest text-[#b31224] dark:text-[#ff4d64] uppercase mb-2 block">
            Get Involved
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4 tracking-tight">
            Join the Movement
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-rose-100/80 leading-relaxed">
            Membership is open to healthcare workers, university students, social workers, and every
            citizen who believes no child should inherit preventable suffering.
          </p>
        </div>

        {/* 3 Blood-Red Themed Action Pathway Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {membershipTiers.map((tier, index) => {
            const Icon = tier.icon;
            return (
              <div
                key={index}
                className="rounded-3xl bg-gradient-to-br from-[#9e1122] via-[#7d0d1a] to-[#590712] text-white border border-[#ff6b81]/35 p-7 shadow-xl shadow-[#9e1122]/25 flex flex-col justify-between hover:shadow-2xl hover:shadow-[#b81427]/40 transition-all duration-300 hover:-translate-y-1"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-white/15 text-[#ffe0e4] flex items-center justify-center mb-5 border border-white/20">
                    <Icon className="w-6 h-6 text-[#ff6b81]" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-white mb-2">
                    {tier.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-rose-100/90 leading-relaxed mb-6 font-normal">
                    {tier.desc}
                  </p>
                </div>

                <a
                  href="mailto:official.nastc@gmail.com?subject=NASTC%20Involvement%20Interest"
                  className="inline-flex items-center justify-center py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider text-[#b31224] bg-white hover:bg-rose-50 shadow-md transition-all hover:-translate-y-0.5"
                >
                  {tier.actionText}
                </a>
              </div>
            );
          })}
        </div>

        {/* Large Blood-Red Themed Banner Card */}
        <div className="rounded-3xl bg-gradient-to-br from-[#a31223] via-[#850d1b] to-[#590712] p-8 sm:p-12 text-white text-center shadow-2xl shadow-[#a31223]/35 border border-[#ff6b81]/40">
          <h3 className="font-serif text-2xl sm:text-3xl font-bold mb-3 text-white">
            Ready to make a difference in Odisha?
          </h3>
          <p className="text-sm sm:text-base text-rose-100/90 max-w-xl mx-auto mb-8 font-light">
            Fill out the digital membership application or write directly to our secretariat to receive
            the official society bylaws and membership pack.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={GOOGLE_FORM_URL || "#"}
              onClick={handleGoogleFormClick}
              target={GOOGLE_FORM_URL ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-none font-bold text-xs uppercase tracking-wider bg-white text-[#7a0f1b] border border-white hover:bg-transparent hover:text-white transition-all duration-200 shadow-md active:scale-[0.98]"
            >
              <FileText className="w-4 h-4 text-[#1a73e8] group-hover:text-white transition-colors" />
              <span>Fill Membership Google Form</span>
              <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-white transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href="mailto:official.nastc@gmail.com?subject=NASTC%20Membership%20Form%20Request"
              className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-none font-bold text-xs uppercase tracking-wider border border-white text-white hover:bg-white hover:text-[#7a0f1b] transition-all duration-200 shadow-md active:scale-[0.98]"
            >
              <Mail className="w-4 h-4 text-[#ff9aa6] group-hover:text-[#7a0f1b] transition-colors" />
              <span>Request Form via Email</span>
            </a>
          </div>
        </div>

        {/* Modal for Google Form */}
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
            <div className="bg-gradient-to-br from-[#a31223] to-[#590712] text-white rounded-3xl p-7 sm:p-9 max-w-md w-full border border-[#ff6b81]/45 shadow-2xl relative">
              <button
                onClick={() => setModalOpen(false)}
                className="absolute top-4 right-4 p-1.5 rounded-lg text-rose-200 hover:bg-white/15"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-12 h-12 rounded-2xl bg-white/15 text-[#ff6b81] flex items-center justify-center mb-4 border border-white/20">
                <FileText className="w-6 h-6" />
              </div>

              <h4 className="font-serif text-xl font-bold text-white mb-2">
                Digital Form Link Updating
              </h4>
              <p className="text-sm text-rose-100/90 leading-relaxed mb-6 font-normal">
                The centralized Google Form link is currently undergoing seasonal verification. In the
                meantime, please email our administrative team directly to receive the registration kit.
              </p>

              <div className="flex gap-3">
                <a
                  href="mailto:official.nastc@gmail.com?subject=NASTC%20Membership%20Form%20Request"
                  className="flex-1 text-center py-3 rounded-none font-bold text-xs uppercase tracking-wider text-[#7a0f1b] bg-white border border-white hover:bg-transparent hover:text-white transition-all duration-200 shadow-md active:scale-[0.98]"
                >
                  Email Us Now
                </a>
                <button
                  onClick={() => setModalOpen(false)}
                  className="px-5 py-3 rounded-none font-bold text-xs uppercase tracking-wider border border-white text-white hover:bg-white hover:text-[#7a0f1b] transition-all duration-200 active:scale-[0.98]"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
