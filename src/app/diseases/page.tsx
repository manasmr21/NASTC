import { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CellExplorer } from "@/components/CellExplorer";

export const metadata: Metadata = {
  title: "Genetic Hemoglobin Disorders – Diseases Overview | NASTC",
  description:
    "Comprehensive medical information on Sickle Cell Disease and Thalassemia, their genetic causes, clinical presentations, and treatment protocols.",
};

export default function DiseasesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#faf5f0] text-[#231618]">
      <Navbar />
      <main className="flex-1 pt-24 sm:pt-28">
        <CellExplorer />
      </main>
      <Footer />
    </div>
  );
}

