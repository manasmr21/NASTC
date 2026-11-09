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
  return (
    <>
      <Navbar />
      <SectionTracker />
      <main className="flex-1">
        <Hero />
        <AboutSection />
        <CellExplorer />
        <FocusSection />
        <GallerySection />
        <MembersSection />
        <EnquirySection />
      </main>
      <Footer />
    </>
  );
}

