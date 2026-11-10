"use client";

import React from "react";
import { motion } from "motion/react";

interface CurtainRevealProps {
  children: React.ReactNode;
  className?: string;
  curtainColor?: string;
  delay?: number;
  duration?: number;
  isActive?: boolean;
  skipAnimation?: boolean;
}

/**
 * CurtainReveal: Two-phase expand-and-shrink masked reveal.
 * 1. Curtain expands from left to right across the text (width: 0% -> 100%).
 * 2. Text reveals underneath as the curtain shrinks to the right (left: 0% -> 100%, width: 100% -> 0%).
 * If skipAnimation is true (on client route navigation), the content is immediately visible without overlay.
 */
export const CurtainReveal: React.FC<CurtainRevealProps> = ({
  children,
  className = "",
  curtainColor = "#7a0f1b",
  delay = 0.1,
  duration = 0.9,
  isActive = true,
  skipAnimation = false,
}) => {
  if (skipAnimation) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <div className="w-full h-full opacity-100">{children}</div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Content to uncover */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isActive ? { opacity: 1 } : { opacity: 0 }}
        transition={{
          duration: 0.05,
          delay: delay + duration * 0.45,
        }}
        className="w-full h-full"
      >
        {children}
      </motion.div>

      {/* Masking Curtain Overlay Div: Expands left-to-right, then shrinks left-to-right */}
      <motion.div
        initial={{ left: "0%", width: "0%" }}
        animate={
          isActive
            ? {
                left: ["0%", "0%", "100%"],
                width: ["0%", "100%", "0%"],
              }
            : { left: "0%", width: "0%" }
        }
        transition={{
          duration,
          times: [0, 0.45, 1],
          ease: [0.77, 0, 0.175, 1],
          delay,
        }}
        style={{ backgroundColor: curtainColor }}
        className="absolute top-0 bottom-0 z-30 pointer-events-none"
      />
    </div>
  );
};
