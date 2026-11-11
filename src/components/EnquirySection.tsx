"use client";

import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import { CONTACT_DATA } from "@/data/nastcData";
import {
  User,
  Phone,
  MessageSquare,
  Send,
  Info,
  Check,
  Copy,
  Loader2,
  CheckCircle2,
  AlertCircle,
  RotateCcw,
  Mail,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export const EnquirySection: React.FC = () => {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [query, setQuery] = useState("");
  const [consent, setConsent] = useState(false);

  // Submission lifecycle states: "idle" | "submitting" | "success" | "error"
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [lastSubmitted, setLastSubmitted] = useState({ name: "", mobile: "" });
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !mobile.trim() || !query.trim() || !consent) return;

    setStatus("submitting");

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "";
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "";
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "";

    if (!serviceId || !templateId || !publicKey) {
      console.error("EmailJS configuration is missing. Ensure NEXT_PUBLIC_EMAILJS_* environment variables are set.");
      setStatus("error");
      return;
    }

    // Comprehensive parameter mapping to match any template field naming in EmailJS
    const templateParams = {
      // Name synonyms
      from_name: name.trim(),
      name: name.trim(),
      user_name: name.trim(),

      // Phone synonyms
      phone_number: mobile.trim(),
      mobile: mobile.trim(),
      phone: mobile.trim(),
      contact_number: mobile.trim(),

      // Message synonyms
      message: query.trim(),
      query: query.trim(),

      // Meta info & recipients
      to_email: CONTACT_DATA.email,
      submitted_at: new Date().toLocaleString("en-IN", {
        timeZone: "Asia/Kolkata",
        dateStyle: "medium",
        timeStyle: "short",
      }),
    };

    try {
      await emailjs.send(serviceId, templateId, templateParams, {
        publicKey: publicKey,
      });

      setLastSubmitted({ name: name.trim(), mobile: mobile.trim() });
      setStatus("success");
      setName("");
      setMobile("");
      setQuery("");
    } catch (err: unknown) {
      // Technical details kept in developer console only; never shown to website visitors
      console.error("EmailJS transmission error:", err);
      setStatus("error");
    }
  };

  const handleMailtoFallback = () => {
    const emailSubject = `NASTC Enquiry from ${name.trim() || lastSubmitted.name || "Visitor"}`;
    const emailBody = `Full Name: ${name.trim() || lastSubmitted.name}\nMobile Number: ${mobile.trim() || lastSubmitted.mobile
      }\n\nQuery / Request:\n${query.trim()}`;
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

  const handleResetForm = () => {
    setStatus("idle");
    setConsent(false);
  };

  return (
    <section
      id="enquiry"
      className="relative w-full bg-[#faf5f0] text-[#231618] py-14 sm:py-18 lg:py-20 border-t border-[#231618]/[0.08] overflow-hidden select-none"
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-10 lg:px-16 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 xl:gap-16 items-center">
          {/* Left Column: Direct Assistance Tag, Editorial Heading & Subtitle */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2, margin: "0px 0px -50px 0px" }}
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
                viewport={{ once: true, amount: 0.2, margin: "0px 0px -50px 0px" }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="h-[1.5px] bg-[#8a1422]/60 inline-block"
              />
            </div>

            {/* Editorial Heading */}
            <h2 className="font-serif text-3xl xs:text-4xl sm:text-5xl lg:text-6xl text-[#231618] font-normal leading-[1.08] tracking-tight">
              Send an{" "}
              <span className="italic text-[#8a1422] block sm:inline lg:block">
                Enquiry
              </span>
            </h2>

            {/* Subtitle Description */}
            <p className="mt-4 sm:mt-6 text-sm sm:text-base text-[#5c4a47] font-sans font-normal leading-relaxed max-w-md">
              Need guidance regarding screening centers, genetic counseling, or program
              participation? Submit your query below and our team will get in touch with you.
            </p>
          </motion.div>

          {/* Right Column: Rectilinear Enquiry Card */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2, margin: "0px 0px -50px 0px" }}
            transition={{ duration: 0.85, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 w-full max-w-2xl mx-auto lg:max-w-none"
          >
            <div className="relative">
              <div className="relative bg-[#fcf9f5] border border-[#8a1422]/30 p-5 sm:p-9 lg:p-10 rounded-none shadow-xs">
                {/* Four Corner Crosshairs matching architectural site design */}
                <div className="absolute -top-1.5 -left-1.5 w-3 h-3 text-[#8a1422]/50 font-mono text-[10px] leading-none select-none pointer-events-none">
                  +
                </div>
                <div className="absolute -top-1.5 -right-1.5 w-3 h-3 text-[#8a1422]/50 font-mono text-[10px] leading-none select-none pointer-events-none">
                  +
                </div>
                <div className="absolute -bottom-1.5 -left-1.5 w-3 h-3 text-[#8a1422]/50 font-mono text-[10px] leading-none select-none pointer-events-none">
                  +
                </div>
                <div className="absolute -bottom-1.5 -right-1.5 w-3 h-3 text-[#8a1422]/50 font-mono text-[10px] leading-none select-none pointer-events-none">
                  +
                </div>

                <AnimatePresence mode="wait">
                  {status === "success" ? (
                    /* SUCCESS SCREEN */
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="py-6 sm:py-8 text-center flex flex-col items-center"
                    >
                      {/* Crimson Badge Icon */}
                      <div className="w-14 h-14 rounded-none border border-[#8a1422]/40 bg-[#8a1422]/[0.06] flex items-center justify-center mb-5">
                        <CheckCircle2 className="w-7 h-7 text-[#8a1422]" />
                      </div>

                      <div className="inline-flex items-center gap-2 mb-2 select-none">
                        <span className="w-5 h-[1.5px] bg-[#8a1422]/50" />
                        <span className="text-xs font-mono font-bold tracking-widest uppercase text-[#8a1422]">
                          TRANSMISSION CONFIRMED
                        </span>
                        <span className="w-5 h-[1.5px] bg-[#8a1422]/50" />
                      </div>

                      <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#231618] mb-3 tracking-tight">
                        Thank You, {lastSubmitted.name || "Friend"}
                      </h3>

                      <p className="text-sm sm:text-base text-[#5c4a47] max-w-md mx-auto leading-relaxed mb-6 font-sans">
                        Your message has been delivered directly to the NASTC team. We will
                        reach out to you at{" "}
                        <strong className="text-[#231618] font-semibold">
                          {lastSubmitted.mobile}
                        </strong>{" "}
                        shortly.
                      </p>

                      <div className="w-24 h-[1px] bg-[#8a1422]/20 mb-6" />

                      <button
                        type="button"
                        onClick={handleResetForm}
                        className="group inline-flex items-center gap-2 px-6 py-3 rounded-none font-semibold text-xs tracking-wider uppercase text-white bg-[#7a0f1b] border border-[#7a0f1b] hover:bg-white hover:text-[#7a0f1b] hover:border-[#7a0f1b] transition-all duration-200 cursor-pointer shadow-xs active:scale-95"
                      >
                        <RotateCcw className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-rotate-45" />
                        <span>Send Another Enquiry</span>
                      </button>
                    </motion.div>
                  ) : (
                    /* ENQUIRY FORM */
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit}
                      className="space-y-5"
                    >
                      {/* Error Alert Banner */}
                      {status === "error" && (
                        <div className="p-3.5 bg-[#8a1422]/[0.05] border-l-2 border-[#8a1422] text-xs sm:text-[13px] flex items-start gap-2.5">
                          <AlertCircle className="w-4 h-4 text-[#8a1422] flex-shrink-0 mt-0.5" />
                          <div className="flex-1 leading-relaxed">
                            <p className="font-semibold text-[#8a1422] mb-0.5">
                              Unable to send enquiry right now.
                            </p>
                            <p className="text-[#5c4a47]">
                              Please try again in a moment, or reach us directly at{" "}
                              <a
                                href={`mailto:${CONTACT_DATA.email}`}
                                className="text-[#8a1422] font-semibold underline underline-offset-2 hover:text-[#6b0b16]"
                              >
                                {CONTACT_DATA.email}
                              </a>
                              .
                            </p>
                            <button
                              type="button"
                              onClick={handleMailtoFallback}
                              className="mt-2 inline-flex items-center gap-1.5 font-bold text-[#8a1422] underline underline-offset-2 hover:text-[#6b0b16] cursor-pointer"
                            >
                              <Mail className="w-3.5 h-3.5" />
                              <span>Open in your Mail Client instead</span>
                            </button>
                          </div>
                        </div>
                      )}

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
                            disabled={status === "submitting"}
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            autoComplete="name"
                            placeholder="e.g. Priyabrata Mohanty"
                            className="w-full pl-10 pr-4 py-3 bg-[#faf5f0]/60 border border-[#231618]/15 focus:border-[#8a1422] focus:bg-white text-[#231618] placeholder-[#5c4a47]/50 text-sm rounded-none outline-none transition-colors font-sans disabled:opacity-60"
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
                            disabled={status === "submitting"}
                            pattern="[0-9+ ]{10,15}"
                            inputMode="tel"
                            value={mobile}
                            onChange={(e) => setMobile(e.target.value)}
                            autoComplete="tel"
                            placeholder="10-digit mobile number (e.g. 8763855122)"
                            className="w-full pl-10 pr-4 py-3 bg-[#faf5f0]/60 border border-[#231618]/15 focus:border-[#8a1422] focus:bg-white text-[#231618] placeholder-[#5c4a47]/50 text-sm rounded-none outline-none transition-colors font-sans disabled:opacity-60"
                          />
                        </div>
                      </div>

                      {/* Query / Consultation textarea */}
                      <div>
                        <label
                          htmlFor="enq-query"
                          className="block text-xs sm:text-[13px] font-semibold text-[#231618] mb-2 font-sans"
                        >
                          Your Question or Consultation Request{" "}
                          <span className="text-[#8a1422] font-bold">*</span>
                        </label>
                        <div className="relative">
                          <MessageSquare className="w-4 h-4 text-[#8a1422]/75 absolute left-3.5 top-3.5 pointer-events-none" />
                          <textarea
                            id="enq-query"
                            required
                            disabled={status === "submitting"}
                            rows={4}
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="How can NASTC assist you or your family?"
                            className="w-full pl-10 pr-4 py-3 bg-[#faf5f0]/60 border border-[#231618]/15 focus:border-[#8a1422] focus:bg-white text-[#231618] placeholder-[#5c4a47]/50 text-sm rounded-none outline-none resize-y transition-colors font-sans leading-relaxed disabled:opacity-60"
                          />
                        </div>
                      </div>

                      {/* Consent Checkbox */}
                      <div className="pt-1">
                        <label className="flex items-start gap-3 cursor-pointer select-none group">
                          <input
                            type="checkbox"
                            required
                            checked={consent}
                            onChange={(e) => setConsent(e.target.checked)}
                            disabled={status === "submitting"}
                            className="mt-0.5 w-4 h-4 rounded-none accent-[#7a0f1b] cursor-pointer"
                          />
                          <span className="text-xs text-[#5c4a47] group-hover:text-[#231618] transition-colors leading-snug">
                            Consent to sharing email and phone number{" "}
                            <span className="text-[#8a1422] font-bold">*</span>
                          </span>
                        </label>
                      </div>

                      {/* Primary Action Button */}
                      <div className="pt-2">
                        <button
                          type="submit"
                          disabled={status === "submitting"}
                          className="group w-full py-3.5 px-6 rounded-none font-semibold text-xs sm:text-[13px] tracking-wider uppercase text-white bg-[#7a0f1b] border border-[#7a0f1b] hover:bg-white hover:text-[#7a0f1b] hover:border-[#7a0f1b] transition-all duration-200 flex items-center justify-center gap-2.5 shadow-xs hover:shadow-md active:scale-[0.99] cursor-pointer disabled:opacity-75 disabled:pointer-events-none"
                        >
                          {status === "submitting" ? (
                            <>
                              <Loader2 className="w-4 h-4 text-white animate-spin" />
                              <span>Transmitting Enquiry...</span>
                            </>
                          ) : (
                            <>
                              <Send className="w-4 h-4 text-white group-hover:text-[#7a0f1b] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                              <span>Send Enquiry</span>
                            </>
                          )}
                        </button>
                      </div>

                      {/* Info Notice & Optional Copy Action */}
                      <div className="pt-2 flex flex-col sm:flex-row sm:items-start justify-between gap-3 text-xs text-[#5c4a47] font-sans leading-relaxed">
                        <div className="flex items-start gap-2.5">
                          <Info className="w-4 h-4 text-[#8a1422] flex-shrink-0 mt-0.5" />
                          <p>
                            Enquiries are securely delivered to{" "}
                            <strong className="text-[#231618] font-semibold">
                              {CONTACT_DATA.email}
                            </strong>
                            . Your contact details are kept strictly confidential.
                          </p>
                        </div>

                        {name && mobile && query && status !== "submitting" && (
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
                                <span>Copy draft</span>
                              </>
                            )}
                          </button>
                        )}
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
