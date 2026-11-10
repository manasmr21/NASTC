"use client";

import React, { useState, useEffect } from "react";
import { ChevronUp, ChevronDown, GripVertical } from "lucide-react";

export const SectionTracker: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          const totalHeight =
            document.documentElement.scrollHeight - window.innerHeight;

          if (totalHeight > 0) {
            const currentProgress = Math.min(
              1,
              Math.max(0, scrollY / totalHeight)
            );
            setScrollProgress(currentProgress);
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle Dragging to scrub page
  useEffect(() => {
    if (!isDragging) return;

    const handleMouseMove = (e: MouseEvent) => {
      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const topOffset = window.innerHeight * 0.12;
      const travelDistance = window.innerHeight * 0.76;
      const clampedY = Math.max(
        0,
        Math.min(travelDistance, e.clientY - topOffset)
      );
      const newProgress = clampedY / travelDistance;

      window.scrollTo({
        top: newProgress * totalHeight,
        behavior: "auto",
      });
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToBottom = () => {
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: "smooth",
    });
  };

  // Vertical position along the right edge: moves smoothly between 12vh and 88vh
  const topY = 12 + scrollProgress * 76;
  const isExpanded = isHovered || isDragging;
  const percentText = `${Math.round(scrollProgress * 100)}%`;

  return (
    <div
      style={{ top: `${topY}vh` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        if (!isDragging) setIsHovered(false);
      }}
      className="fixed right-0 z-50 select-none hidden md:flex items-center will-change-transform"
    >
      {/* Compact Outer Pill Container */}
      <div className="flex items-center rounded-l-full bg-[#faf5f0]/95 backdrop-blur-md border-y border-l border-[#8a1422]/30 shadow-md shadow-[#8a1422]/10 p-0.5 pl-2 py-0.5 transition-all duration-200 ease-out">
        {/* Expanded Controls: Up Arrow */}
        <div
          className={`flex items-center transition-all duration-200 overflow-hidden ${
            isExpanded
              ? "opacity-100 max-w-[26px] mr-0.5 pointer-events-auto"
              : "opacity-0 max-w-0 mr-0 pointer-events-none"
          }`}
        >
          <button
            onClick={scrollToTop}
            title="Scroll to Top"
            aria-label="Scroll to top"
            className="w-5 h-5 rounded-full flex items-center justify-center text-[#8a1422] hover:bg-[#8a1422] hover:text-white transition-colors cursor-pointer active:scale-90"
          >
            <ChevronUp className="w-3 h-3" />
          </button>
        </div>

        {/* Scroll Progress Percentage (Always visible, compact) */}
        <button
          onClick={scrollToTop}
          title="Click to scroll to top"
          className="font-mono text-[10px] font-bold text-[#8a1422] hover:text-[#6e0e1a] transition-colors min-w-[28px] text-center cursor-pointer px-0.5 py-0.5 leading-none"
        >
          {percentText}
        </button>

        {/* Expanded Controls: Down Arrow & Divider */}
        <div
          className={`flex items-center transition-all duration-200 overflow-hidden ${
            isExpanded
              ? "opacity-100 max-w-[34px] ml-0.5 pointer-events-auto"
              : "opacity-0 max-w-0 ml-0 pointer-events-none"
          }`}
        >
          <button
            onClick={scrollToBottom}
            title="Scroll to Bottom"
            aria-label="Scroll to bottom"
            className="w-5 h-5 rounded-full flex items-center justify-center text-[#8a1422] hover:bg-[#8a1422] hover:text-white transition-colors cursor-pointer active:scale-90"
          >
            <ChevronDown className="w-3 h-3" />
          </button>
          <div className="w-[1px] h-3 bg-[#8a1422]/20 mx-0.5" />
        </div>

        {/* Scrubber Drag Handle (Micro grip) */}
        <div
          onMouseDown={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          title={isExpanded ? "Drag to scrub page" : "Scroll Controller"}
          className="flex items-center justify-center w-3.5 h-6 rounded-l-full hover:text-[#8a1422] text-[#8a1422] cursor-ns-resize transition-colors px-0.5"
        >
          {isExpanded ? (
            <GripVertical className="w-3 h-3 opacity-60 hover:opacity-100" />
          ) : (
            <div className="w-[2px] h-3.5 rounded-full bg-[#8a1422]/60 hover:bg-[#8a1422]" />
          )}
        </div>
      </div>
    </div>
  );
};
