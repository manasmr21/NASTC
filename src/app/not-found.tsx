import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#faf5f0] text-[#231618] px-6 text-center">
      <h1 className="text-6xl font-serif text-[#8a1422] font-bold mb-4">404</h1>
      <h2 className="text-2xl font-serif mb-4">Page Not Found</h2>
      <p className="text-[#5c4a47] max-w-md mb-8">
        The requested clinical resource or page does not exist or has been moved.
      </p>
      <Link
        href="/"
        className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-none bg-[#7a0f1b] text-white text-xs tracking-[0.16em] uppercase font-semibold hover:bg-white hover:text-[#7a0f1b] border border-[#7a0f1b] transition-all duration-200 shadow-sm active:scale-[0.98]"
      >
        <span>Return to Home</span>
        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
      </Link>
    </div>
  );
}

