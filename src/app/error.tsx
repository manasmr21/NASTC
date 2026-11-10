"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, RotateCcw } from "lucide-react";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application error:", error);
  }, [error]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#faf5f0] text-[#231618] px-6 text-center">
      <div className="max-w-md w-full bg-white p-8 border border-[#231618]/10 rounded-none shadow-sm">
        <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#8a1422] block mb-2">
          NOTICE
        </span>
        <h2 className="text-2xl font-serif font-bold text-[#231618] mb-3">
          Something went wrong
        </h2>
        <p className="text-xs sm:text-sm text-[#5c4a47] mb-6 leading-relaxed">
          An unexpected error occurred while loading this section. Please try again or return to the homepage.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={() => reset()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#7a0f1b] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#520911] transition-colors rounded-none shadow-xs cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Try Again</span>
          </button>
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-white border border-[#231618]/20 text-[#231618] text-xs font-semibold uppercase tracking-wider hover:border-[#7a0f1b] hover:text-[#7a0f1b] transition-colors rounded-none"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

