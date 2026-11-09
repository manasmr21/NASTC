"use client";

import React, { useState } from "react";
import { CONTACT_DATA } from "@/data/nastcData";
import { User, Phone, MessageSquare, Send, Info, Check, Copy } from "lucide-react";
import { motion } from "motion/react";

export const EnquirySection: React.FC = () => {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !mobile.trim() || !query.trim()) return;

    const emailSubject = `NASTC Enquiry from ${name.trim()}`;
    const emailBody = `Full Name: ${name.trim()}\nMobile Number: ${mobile.trim()}\n\nQuery / Request:\n${query.trim()}`;
    const mailtoUrl = `mailto:${CONTACT_DATA.email}?subject=${encodeURIComponent(
      emailSubject
    )}&body=${encodeURIComponent(emailBody)}`;

    window.location.href = mailtoUrl;
  };

  const handleCopy = () => {
    const text = `Full Name: ${name.trim()}\nMobile Number: ${mobile.trim()}\nQuery: ${query.trim()}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section
      id="enquiry"
      className="relative w-full bg-[#faf5f0] text-[#231618] py-14 sm:py-18 lg:py-20 border-t border-[#231618]/[0.08] overflow-hidden select-none"
    >
      <div className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 xl:gap-16 items-center">
          
          {/* Left Column: Direct Assistance Tag, Editorial Heading & Subtitle with Scroll Reveal */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-center"
          >
            {/* Tag with horizontal dash line */}
            <div className="flex items-center gap-3 mb-4 sm:mb-5">
              <span className="text-[11px] sm:text-xs font-sans font-bold tracking-[0.22em] text-[#8a1422] uppercase">
                DIRECT ASSISTANCE
              </span>
              <motion.span
                initial={{ width: 0 }}
                whileInView={{ width: "2.5rem" }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="h-[1.5px] bg-[#8a1422]/60 inline-block"
              />
            </div>

            {/* Editorial Heading: "Send an" (Roman) + "Enquiry" (Italic Crimson) */}
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#231618] font-normal leading-[1.08] tracking-tight">
              Send an{" "}
              <span className="italic text-[#8a1422] block sm:inline lg:block">
                Enquiry
              </span>
            </h2>

            {/* Subtitle Description */}
            <p className="mt-5 sm:mt-6 text-sm sm:text-base text-[#5c4a47] font-sans font-normal leading-relaxed max-w-md">
              Need guidance regarding testing centers, counseling, or program participation?
              Submit your query below.
            </p>
          </motion.div>

          {/* Right Column: Rectilinear Enquiry Form Card with Upward Scroll Reveal */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 w-full max-w-2xl mx-auto lg:max-w-none"
          >
            <div className="relative">
              {/* Subtle rectilinear theme-colored framing outline matching recent design aesthetics */}
              <div className="bg-white/85 backdrop-blur-xs border border-[#8a1422]/20 p-6 sm:p-9 lg:p-10 rounded-none shadow-xs">
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Full Name field */}
                  <div>
                    <label
                      htmlFor="enq-name"
                      className="block text-xs sm:text-[13px] font-semibold text-[#231618] mb-2 font-sans"
                    >
                      Full Name <span className="text-[#8a1422] font-bold">*</span>
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-[#8a1422]/75 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="enq-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        autoComplete="name"
                        placeholder="e.g. Priyabrata Mohanty"
                        className="w-full pl-10 pr-4 py-3 bg-[#faf5f0]/50 border border-[#231618]/15 focus:border-[#8a1422] focus:bg-white text-[#231618] placeholder-[#5c4a47]/50 text-sm rounded-none outline-none transition-colors font-sans"
                      />
                    </div>
                  </div>

                  {/* Mobile Number field */}
                  <div>
                    <label
                      htmlFor="enq-mobile"
                      className="block text-xs sm:text-[13px] font-semibold text-[#231618] mb-2 font-sans"
                    >
                      Mobile Number <span className="text-[#8a1422] font-bold">*</span>
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-[#8a1422]/75 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="enq-mobile"
                        type="tel"
                        required
                        pattern="[0-9+ ]{10,15}"
                        inputMode="tel"
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                        autoComplete="tel"
                        placeholder="10-digit mobile number (e.g. 8763855122)"
                        className="w-full pl-10 pr-4 py-3 bg-[#faf5f0]/50 border border-[#231618]/15 focus:border-[#8a1422] focus:bg-white text-[#231618] placeholder-[#5c4a47]/50 text-sm rounded-none outline-none transition-colors font-sans"
                      />
                    </div>
                  </div>

                  {/* Query / Consultation textarea */}
                  <div>
                    <label
                      htmlFor="enq-query"
                      className="block text-xs sm:text-[13px] font-semibold text-[#231618] mb-2 font-sans"
                    >
                      Your Question or Consultation Request <span className="text-[#8a1422] font-bold">*</span>
                    </label>
                    <div className="relative">
                      <MessageSquare className="w-4 h-4 text-[#8a1422]/75 absolute left-3.5 top-3.5 pointer-events-none" />
                      <textarea
                        id="enq-query"
                        required
                        rows={4}
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="How can NASTC assist you or your family?"
                        className="w-full pl-10 pr-4 py-3 bg-[#faf5f0]/50 border border-[#231618]/15 focus:border-[#8a1422] focus:bg-white text-[#231618] placeholder-[#5c4a47]/50 text-sm rounded-none outline-none resize-y transition-colors font-sans leading-relaxed"
                      />
                    </div>
                  </div>

                  {/* Primary Action Button: Full-width crimson rounded-none with signature white inversion hover */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      className="group w-full py-3.5 px-6 rounded-none font-semibold text-xs sm:text-[13px] tracking-wider uppercase text-white bg-[#7a0f1b] border border-[#7a0f1b] hover:bg-white hover:text-[#7a0f1b] hover:border-[#7a0f1b] transition-all duration-200 flex items-center justify-center gap-2.5 shadow-xs hover:shadow-md active:scale-[0.99] cursor-pointer"
                    >
                      <Send className="w-4 h-4 text-white group-hover:text-[#7a0f1b] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      <span>Send Enquiry by Email</span>
                    </button>
                  </div>

                  {/* Info Notice & Optional Copy Action */}
                  <div className="pt-2 flex flex-col sm:flex-row sm:items-start justify-between gap-3 text-xs text-[#5c4a47] font-sans leading-relaxed">
                    <div className="flex items-start gap-2.5">
                      <Info className="w-4 h-4 text-[#8a1422] flex-shrink-0 mt-0.5" />
                      <p>
                        Clicking <strong className="text-[#231618] font-semibold">Send Enquiry</strong> will open your default email app pre-addressed to{" "}
                        <a
                          href={`mailto:${CONTACT_DATA.email}`}
                          className="text-[#8a1422] font-semibold underline underline-offset-2 hover:text-[#a01828]"
                        >
                          {CONTACT_DATA.email}
                        </a>{" "}
                        with your query.
                      </p>
                    </div>

                    {name && mobile && query && (
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center gap-1.5 text-xs text-[#8a1422] hover:text-[#6b0b16] font-medium underline underline-offset-2 flex-shrink-0 self-start sm:self-auto cursor-pointer"
                      >
                        {copied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            <span className="text-emerald-700 font-semibold">Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy query draft</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </form>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
