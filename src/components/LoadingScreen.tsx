"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Activity, Heart } from "lucide-react";

interface LoadingScreenProps {
  onComplete?: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [isMounted, setIsMounted] = useState(true);

  useEffect(() => {
    // Smooth progress increment from 0 to 100 over ~3.8 seconds
    const startTime = performance.now();
    const duration = 3800; // 3.8s (a little slower for smooth blood flow)

    let animationFrameId: number;

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const t = Math.min(elapsed / duration, 1);

      // Natural cubic bezier acceleration curve
      // Starts gentle, moves swiftly through middle, decelerates at finish
      const eased =
        t < 0.5
          ? 4 * t * t * t
          : 1 - Math.pow(-2 * t + 2, 3) / 2;

      const currentProgress = Math.min(Math.round(eased * 100), 100);
      setProgress(currentProgress);

      if (t < 1) {
        animationFrameId = requestAnimationFrame(animate);
      } else {
        setProgress(100);
        // Hold at 100% briefly before smooth exit
        setTimeout(() => {
          setIsComplete(true);
          onComplete?.();
          setTimeout(() => {
            setIsMounted(false);
          }, 650);
        }, 350);
      }
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  if (!isMounted) return null;

  // Fluid wave fill level: Y translates from 200 (empty) down to 0 (full)
  // When progress = 0: fillY = 205 (below circle)
  // When progress = 100: fillY = -10 (completely filled)
  const fillY = 205 - (progress / 100) * 215;

  return (
    <AnimatePresence>
      {!isComplete && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[99999] bg-[#faf5f0] flex flex-col justify-between items-center py-10 sm:py-14 px-4 select-none overflow-hidden"
          style={{ willChange: "opacity, transform" }}
        >
          {/* Subtle warm grain / silk wave ambient texture */}
          <div
            className="absolute inset-0 pointer-events-none opacity-[0.025]"
            style={{
              backgroundImage: `radial-gradient(#8a1422 1px, transparent 1px)`,
              backgroundSize: "24px 24px",
            }}
          />

          {/* Top Header: Brand Emblem & Society Identity */}
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex items-center gap-3.5 sm:gap-4 select-none"
          >
            {/* Concentric Crimson Rings Emblem */}
            <div className="relative w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center flex-shrink-0">
              <svg viewBox="0 0 100 100" className="w-full h-full" fill="none">
                <circle cx="50" cy="50" r="46" stroke="#8a1422" strokeWidth="1.2" strokeOpacity="0.35" />
                <circle cx="50" cy="50" r="39" stroke="#8a1422" strokeWidth="1.4" strokeOpacity="0.5" />
                <circle cx="50" cy="50" r="32" stroke="#8a1422" strokeWidth="1.6" strokeOpacity="0.7" />
                <circle cx="50" cy="50" r="25" stroke="#8a1422" strokeWidth="1.8" strokeOpacity="0.85" />
                <circle cx="50" cy="50" r="18" fill="url(#loaderCoreMedallion)" />
                <defs>
                  <radialGradient id="loaderCoreMedallion" cx="45%" cy="45%" r="55%">
                    <stop offset="0%" stopColor="#c4162a" />
                    <stop offset="60%" stopColor="#8a1422" />
                    <stop offset="100%" stopColor="#540812" />
                  </radialGradient>
                </defs>
              </svg>
            </div>

            {/* Typography */}
            <div className="flex flex-col">
              <span className="font-serif font-bold text-2xl sm:text-3xl tracking-wider text-[#231618] leading-none mb-1">
                NASTC
              </span>
              <span className="text-[11px] sm:text-xs text-[#5c4a47] font-sans font-medium leading-tight max-w-[240px] sm:max-w-[270px]">
                National Alliance for Sickle Cell and Thalassemia Control
              </span>
            </div>
          </motion.div>

          {/* Center Graphic: Liquid Blood Filling Vessel Circle with Flowing Waves */}
          <div className="relative z-10 flex flex-col items-center justify-center my-auto">
            {/* The Outer Vessel Circle */}
            <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-full flex items-center justify-center shadow-lg shadow-[#8a1422]/[0.08]">
              {/* SVG Vessel Container */}
              <svg
                viewBox="0 0 200 200"
                className="w-full h-full overflow-hidden rounded-full"
              >
                <defs>
                  {/* Circular Mask Boundary */}
                  <clipPath id="bloodVesselCircle">
                    <circle cx="100" cy="100" r="97" />
                  </clipPath>

                  {/* Gradient for Front Wave (Lustrous Oxygenated Arterial Blood) */}
                  <linearGradient id="frontBloodGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#b31224" />
                    <stop offset="35%" stopColor="#8a1422" />
                    <stop offset="100%" stopColor="#540812" />
                  </linearGradient>

                  {/* Gradient for Secondary Back Wave (Deep Venous Shadow) */}
                  <linearGradient id="backBloodGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#7a0a16" />
                    <stop offset="100%" stopColor="#3d040a" />
                  </linearGradient>
                </defs>

                {/* Background Ivory Interior of Vessel */}
                <circle cx="100" cy="100" r="97" fill="#faf5f0" />

                {/* Submerged Liquid Waves (Clipped inside Circle) */}
                <g clipPath="url(#bloodVesselCircle)">
                  {/* Liquid Fill Group: Translates vertically as progress increments */}
                  <g
                    style={{
                      transform: `translateY(${fillY}px)`,
                      transition: "transform 0.08s linear",
                    }}
                  >
                    {/* Secondary Wave in Background (Deep Blood Crimson, slower undulating flow) */}
                    <path
                      d="M 0 0 C 40 -9, 80 9, 120 0 C 160 -9, 200 9, 240 0 C 280 -9, 320 9, 360 0 C 400 -9, 440 9, 480 0 V 260 H 0 Z"
                      fill="url(#backBloodGrad)"
                      opacity="0.65"
                      className="animate-wave-reverse"
                    />

                    {/* Primary Wave in Foreground (Vibrant Oxygenated Ruby Blood, flowing left to right) */}
                    <path
                      d="M 0 0 C 40 10, 80 -10, 120 0 C 160 10, 200 -10, 240 0 C 280 10, 320 -10, 360 0 C 400 10, 440 -10, 480 0 V 260 H 0 Z"
                      fill="url(#frontBloodGrad)"
                      className="animate-wave-flow"
                    />
                  </g>
                </g>

                {/* Outer Vessel Perimeter Ring (Crisp 2px Dark Red Border) */}
                <circle
                  cx="100"
                  cy="100"
                  r="97"
                  fill="none"
                  stroke="#7a0f1b"
                  strokeWidth="2.5"
                  className="pointer-events-none"
                />

                {/* Delicate Inner Specular Glass Arc Highlight */}
                <path
                  d="M 40 28 A 95 95 0 0 1 160 28"
                  fill="none"
                  stroke="white"
                  strokeWidth="2"
                  strokeOpacity="0.4"
                  strokeLinecap="round"
                  className="pointer-events-none"
                />
              </svg>

              {/* Centered Percentage Typography: Dynamically shifts to bright white as the red blood fills up */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-20">
                <span
                  className="font-serif italic font-normal text-[36px] sm:text-[44px] tracking-tight leading-none transition-colors duration-200 drop-shadow-[0_2px_6px_rgba(0,0,0,0.5)]"
                  style={{
                    color: progress >= 40 ? "#ffffff" : "#8a1422",
                  }}
                >
                  {progress}%
                </span>
              </div>
            </div>

            {/* Subtext Below Circle: "Loading..." */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="mt-6 flex items-center justify-center"
            >
              <span className="font-sans text-xs sm:text-[13px] tracking-[0.3em] uppercase text-[#5c4a47] font-semibold animate-pulse">
                Loading...
              </span>
            </motion.div>
          </div>

          {/* Bottom Area: Clinical Heartbeat EKG / ECG Indicator */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-sm sm:max-w-md flex flex-col items-center gap-2"
          >
            {/* ECG Monitor Screen Container */}
            <div className="w-full relative h-10 flex items-center justify-center overflow-hidden">
              {/* Ghost Grid Line */}
              <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1px] bg-[#8a1422]/15" />

              {/* Responsive SVG EKG Waveform */}
              <svg
                viewBox="0 0 360 40"
                className="w-full h-full overflow-visible"
                fill="none"
              >
                {/* Background Faint Track */}
                <path
                  d="M 0 20 L 90 20 Q 98 16 106 20 L 120 20 L 128 25 L 138 2 L 148 38 L 156 14 L 164 22 L 170 20 Q 182 12 194 20 L 360 20"
                  stroke="#8a1422"
                  strokeWidth="1.2"
                  strokeOpacity="0.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Animated Glowing ECG Pulse Line */}
                <path
                  d="M 0 20 L 90 20 Q 98 16 106 20 L 120 20 L 128 25 L 138 2 L 148 38 L 156 14 L 164 22 L 170 20 Q 182 12 194 20 L 360 20"
                  stroke="#b31224"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="animate-ecg-trace"
                />
              </svg>
            </div>

            {/* Heartbeat Status Bar */}
            <div className="flex items-center gap-2 text-[#5c4a47]">
              {/* Beating Heart Icon with Double Thump Cadence */}
              <div className="animate-heartbeat text-[#8a1422]">
                <Heart className="w-3.5 h-3.5 fill-[#8a1422] text-[#8a1422]" />
              </div>
              <span className="font-mono text-[10.5px] sm:text-[11.5px] tracking-wider uppercase text-[#5c4a47]">
                CARDIAC RHYTHM · <span className="font-semibold text-[#8a1422]">72 BPM</span> · ACTIVE
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

