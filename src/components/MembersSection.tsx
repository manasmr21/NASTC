"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "motion/react";
import { MEMBERS_DATA } from "@/constants/members";

/**
 * SkeletonCurtain: A grayish wireframe placeholder curtain that starts
 * covering the element (like a skeleton loader), then smoothly wipes and shrinks
 * away to reveal the finished typography/content underneath.
 */
const SkeletonCurtain: React.FC<{
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  isActive?: boolean;
}> = ({
  children,
  delay = 0.1,
  duration = 0.52,
  className = "",
  isActive = true,
}) => {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Actual Content underneath */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isActive ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.05, delay: delay + duration * 0.42 }}
        className="w-full h-full"
      >
        {children}
      </motion.div>

      {/* Gray-ish Skeleton Curtain Overlay */}
      <motion.div
        initial={{ left: "0%", width: "100%" }}
        animate={
          isActive
            ? {
                left: ["0%", "0%", "100%"],
                width: ["100%", "100%", "0%"],
              }
            : { left: "0%", width: "100%" }
        }
        transition={{
          duration,
          times: [0, 0.42, 1],
          ease: [0.65, 0, 0.35, 1],
          delay,
        }}
        className="absolute inset-0 z-20 pointer-events-none bg-gradient-to-r from-[#ded6cf] via-[#e8e2dc] to-[#ded6cf]"
      />
    </div>
  );
};

interface MembersSectionProps {
  isLoaded?: boolean;
  skipAnimations?: boolean;
}

export const MembersSection: React.FC<MembersSectionProps> = ({ isLoaded = true, skipAnimations = false }) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inViewTrigger = useInView(sectionRef, { once: true, amount: 0.15 });

  // Only animate when the section is in view AND the initial site loading is complete!
  // If returning via client navigation, immediately revealed without delay
  const hasRevealed = isLoaded && (skipAnimations || inViewTrigger);

  return (
    <section
      id="members"
      className="relative w-full bg-[#faf5f0] text-[#231618] py-16 sm:py-20 lg:py-24 overflow-hidden select-none border-t border-[#231618]/[0.08]"
    >
      {/* Background Watermark Typography */}
      <div
        className="absolute right-[-2%] sm:right-[1%] -top-4 sm:top-2 lg:top-4 text-[120px] sm:text-[160px] lg:text-[220px] font-serif font-bold text-[#8a1422]/[0.04] dark:text-white/[0.03] select-none pointer-events-none leading-none z-0 tracking-tight"
        aria-hidden="true"
      >
        LEADERSHIP
      </div>

      <div ref={sectionRef} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Section Header with Scroll Reveal */}
        <motion.div
          initial={skipAnimations ? false : { opacity: 0, y: 25 }}
          whileInView={skipAnimations ? undefined : { opacity: 1, y: 0 }}
          animate={skipAnimations ? { opacity: 1, y: 0 } : undefined}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: skipAnimations ? 0 : 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 px-4"
        >
          {/* Eyebrow */}
          <div className="inline-flex items-center justify-center gap-3 mb-3 select-none">
            <span className="w-8 h-[1.5px] bg-[#8a1422]/40" />
            <span className="text-xs sm:text-[12.5px] font-semibold tracking-[0.25em] text-[#8a1422] uppercase font-sans">
              EXECUTIVE LEADERSHIP
            </span>
            <span className="w-8 h-[1.5px] bg-[#8a1422]/40" />
          </div>

          {/* Main Title */}
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-normal text-[#231618] leading-[1.15] tracking-tight mb-3">
            Our <span className="italic font-normal text-[#8a1422]">Members</span>
          </h2>

          {/* Subtitle */}
          <p className="text-xs sm:text-sm text-[#5c4a47] max-w-lg mx-auto leading-relaxed font-sans font-normal">
            The dedicated clinicians, public health leaders, and advisors steering NASTC forward.
          </p>
        </motion.div>

        {/* 4-Column Responsive Grid with Architectural Self-Drawing Reveal */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
          {MEMBERS_DATA.map((member, index) => {
            const cardBaseDelay = 0.08 + index * 0.12;

            const initials = member.name
              .replace(/^Dr\.\s*/i, "")
              .split(/\s+/)
              .map((part) => part[0])
              .join("")
              .toUpperCase();

            return (
              <div
                key={index}
                className="relative rounded-none bg-[#fcf9f5] p-5 sm:p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_12px_32px_rgba(138,20,34,0.08)] group h-full"
              >
                {/* Architectural Frame: Self-Drawing Border Lines */}
                {/* Top Line (draws left to right) */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={hasRevealed ? { scaleX: 1 } : { scaleX: 0 }}
                  style={{ originX: 0 }}
                  transition={{ duration: 0.45, delay: cardBaseDelay, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute top-0 left-0 right-0 h-[1.5px] bg-[#8a1422]/35 pointer-events-none"
                />
                {/* Bottom Line (draws right to left) */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={hasRevealed ? { scaleX: 1 } : { scaleX: 0 }}
                  style={{ originX: 1 }}
                  transition={{ duration: 0.45, delay: cardBaseDelay + 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#8a1422]/35 pointer-events-none"
                />
                {/* Left Line (draws bottom to top) */}
                <motion.div
                  initial={{ scaleY: 0 }}
                  animate={hasRevealed ? { scaleY: 1 } : { scaleY: 0 }}
                  style={{ originY: 1 }}
                  transition={{ duration: 0.4, delay: cardBaseDelay + 0.12, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute top-0 bottom-0 left-0 w-[1.5px] bg-[#8a1422]/35 pointer-events-none"
                />
                {/* Right Line (draws top to bottom) */}
                <motion.div
                  initial={{ scaleY: 0 }}
                  animate={hasRevealed ? { scaleY: 1 } : { scaleY: 0 }}
                  style={{ originY: 0 }}
                  transition={{ duration: 0.4, delay: cardBaseDelay + 0.12, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute top-0 bottom-0 right-0 w-[1.5px] bg-[#8a1422]/35 pointer-events-none"
                />

                {/* Four Scientific Corner Crosshairs */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={hasRevealed ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ duration: 0.3, delay: cardBaseDelay + 0.2 }}
                  className="absolute -top-1.5 -left-1.5 w-3 h-3 text-[#8a1422]/60 font-mono text-[10px] leading-none select-none pointer-events-none"
                >
                  +
                </motion.div>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={hasRevealed ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ duration: 0.3, delay: cardBaseDelay + 0.2 }}
                  className="absolute -top-1.5 -right-1.5 w-3 h-3 text-[#8a1422]/60 font-mono text-[10px] leading-none select-none pointer-events-none"
                >
                  +
                </motion.div>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={hasRevealed ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ duration: 0.3, delay: cardBaseDelay + 0.2 }}
                  className="absolute -bottom-1.5 -left-1.5 w-3 h-3 text-[#8a1422]/60 font-mono text-[10px] leading-none select-none pointer-events-none"
                >
                  +
                </motion.div>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={hasRevealed ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ duration: 0.3, delay: cardBaseDelay + 0.2 }}
                  className="absolute -bottom-1.5 -right-1.5 w-3 h-3 text-[#8a1422]/60 font-mono text-[10px] leading-none select-none pointer-events-none"
                >
                  +
                </motion.div>

                <div>
                  {/* Photo Frame with Skeleton Curtain Reveal */}
                  <SkeletonCurtain
                    isActive={hasRevealed}
                    delay={cardBaseDelay + 0.12}
                    duration={0.52}
                    className="w-full mb-5"
                  >
                    <div className="relative w-full h-[180px] sm:h-[200px] rounded-none overflow-hidden bg-[#faf5f0] border border-[#8a1422]/20 group-hover:border-[#8a1422]/40 transition-colors duration-300 flex items-center justify-center select-none">
                      {member.photo ? (
                        <Image
                          src={member.photo}
                          alt={member.name}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="flex flex-col items-center justify-center text-[#8a1422]/60 gap-2.5 p-4 text-center">
                          <div className="w-14 h-14 rounded-none border border-[#8a1422]/35 flex items-center justify-center bg-[#8a1422]/[0.04]">
                            <span className="font-serif font-bold text-lg text-[#8a1422] tracking-wider">
                              {initials || "DR"}
                            </span>
                          </div>
                          <span className="text-[10px] tracking-[0.22em] uppercase font-mono text-[#5c4a47]/75 font-semibold">
                            Portrait to be added
                          </span>
                        </div>
                      )}
                    </div>
                  </SkeletonCurtain>

                  {/* Member Meta Info */}
                  <div className="flex flex-col items-start">
                    {/* Name with Skeleton Curtain */}
                    <SkeletonCurtain
                      isActive={hasRevealed}
                      delay={cardBaseDelay + 0.18}
                      duration={0.48}
                      className="block mb-2"
                    >
                      <h3 className="font-serif text-xl sm:text-[22px] font-semibold text-[#231618] leading-tight tracking-tight py-0.5">
                        {member.name}
                      </h3>
                    </SkeletonCurtain>

                    {/* Highlighted Designation under Name */}
                    <SkeletonCurtain
                      isActive={hasRevealed}
                      delay={cardBaseDelay + 0.24}
                      duration={0.45}
                      className="inline-block mb-3"
                    >
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#7a0f1b] text-white rounded-none shadow-xs">
                        <span className="text-[11px] sm:text-xs font-mono font-bold tracking-wider uppercase">
                          {member.role}
                        </span>
                      </div>
                    </SkeletonCurtain>

                    {/* Thin Separator */}
                    <div className="w-full h-[1px] bg-[#8a1422]/15 my-2" />

                    {/* Institutional Affiliations & Credentials with Skeleton Curtain */}
                    {member.credentials && member.credentials.length > 0 && (
                      <SkeletonCurtain
                        isActive={hasRevealed}
                        delay={cardBaseDelay + 0.3}
                        duration={0.5}
                        className="w-full mt-1.5"
                      >
                        <div className="flex flex-col gap-2 w-full py-0.5">
                          {member.credentials.map((cred, cIdx) => (
                            <div
                              key={cIdx}
                              className="flex items-start gap-2 text-xs sm:text-[13px] text-[#5c4a47]"
                            >
                              <span className="w-1.5 h-1.5 bg-[#8a1422]/70 mt-1.5 flex-shrink-0" />
                              <span className="font-sans leading-relaxed">{cred}</span>
                            </div>
                          ))}
                        </div>
                      </SkeletonCurtain>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
