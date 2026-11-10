"use client";

import { useSiteLoading } from "@/context/LoadingContext";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { AboutSection } from "@/components/AboutSection";
import { CellExplorer } from "@/components/CellExplorer";
import { FocusSection } from "@/components/FocusSection";
import { GallerySection } from "@/components/GallerySection";
import { MembersSection } from "@/components/MembersSection";
import { EnquirySection } from "@/components/EnquirySection";
import { Footer } from "@/components/Footer";
import { SectionTracker } from "@/components/SectionTracker";

export default function Home() {
  const { isLoaded, hasLoadedOnce } = useSiteLoading();

  // If the website was already loaded earlier in this window session,
  // skip the curtain reveals and entrance delays when returning to Home.
  const skipAnimations = hasLoadedOnce;

  return (
    <>
      <Navbar />
      <SectionTracker />
      <main className="flex-1">
        <Hero isLoaded={isLoaded} skipAnimations={skipAnimations} />
        <AboutSection skipAnimations={skipAnimations} />
        <CellExplorer />
        <FocusSection isLoaded={isLoaded} skipAnimations={skipAnimations} />
        <GallerySection />
        <MembersSection isLoaded={isLoaded} skipAnimations={skipAnimations} />
        <EnquirySection />
      </main>
      <Footer />
    </>
  );
}
