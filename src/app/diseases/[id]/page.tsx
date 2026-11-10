import { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { DISEASES_DATA, getDiseaseById } from "@/constants/diseases";
import {
  ArrowLeft,
  ArrowRight,
  Dna,
  Activity,
  ShieldCheck,
  AlertTriangle,
  Stethoscope,
  HeartPulse,
  FileCheck2,
  CheckCircle2,
} from "lucide-react";

interface PageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return DISEASES_DATA.map((d) => ({
    id: d.id,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const disease = getDiseaseById(id);

  if (!disease) {
    return {
      title: "Disease Profile Not Found – NASTC",
    };
  }

  return {
    title: `${disease.name} – Clinical Guide & Disease Profile | NASTC`,
    description: disease.shortDefinition,
  };
}

export default async function DiseaseDetailPage({ params }: PageProps) {
  const { id } = await params;
  const disease = getDiseaseById(id);

  if (!disease) {
    notFound();
  }

  const otherDisease = DISEASES_DATA.find((d) => d.id !== id);

  return (
    <div className="min-h-screen flex flex-col bg-[#faf5f0] text-[#231618]">
      <Navbar />

      <main className="flex-1 pt-28 sm:pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 xl:px-16">
          {/* Top Seamless Navigation Bar */}
          <div className="flex items-center justify-between pb-6 mb-6 border-b border-[#231618]/10">
            <Link
              href="/#diseases"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#7a0f1b] hover:text-[#520911] transition-colors group"
            >
              <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-1" />
              <span>Back to Overview</span>
            </Link>

            {otherDisease && (
              <Link
                href={`/diseases/${otherDisease.id}`}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5c4a47] hover:text-[#8a1422] transition-colors"
              >
                <span>View {otherDisease.name}</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            )}
          </div>

          {/* Header Hero Section */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-12 sm:mb-16">
            <div className="lg:col-span-8">
              {/* Badges */}
              <div className="flex flex-wrap items-center gap-2.5 mb-4">
                <span className="px-3 py-1 bg-[#7a0f1b] text-white text-[11px] font-bold tracking-wider uppercase rounded-none">
                  {disease.category}
                </span>
                <span className="flex items-center gap-1.5 text-xs text-[#5c4a47] font-medium bg-white px-3 py-1 border border-[#231618]/10">
                  <Dna className="w-3.5 h-3.5 text-[#8a1422]" />
                  {disease.inheritance}
                </span>
              </div>

              {/* Title */}
              <h1 className="font-serif text-3xl sm:text-5xl lg:text-[52px] font-bold text-[#231618] tracking-tight leading-[1.15] mb-2">
                {disease.name}
              </h1>

              {/* Scientific Nomenclature */}
              <p className="italic font-serif text-base sm:text-xl text-[#7a0f1b] mb-6">
                {disease.scientificName}
              </p>

              {/* Primary Defect Pill */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#8a1422]/[0.06] border-l-3 border-[#8a1422] text-xs font-mono font-medium text-[#231618]">
                <strong>Molecular Pathology:</strong> {disease.primaryDefect}
              </div>
            </div>

            {/* 3D Cell Visual */}
            <div className="lg:col-span-4 flex justify-center">
              <div className="relative w-56 sm:w-64 h-56 sm:h-64 bg-white border border-[#8a1422]/20 p-4 rounded-none shadow-md flex items-center justify-center">
                <Image
                  src={disease.image}
                  alt={disease.name}
                  width={240}
                  height={240}
                  className="w-full h-auto max-h-full object-contain drop-shadow-[0_16px_28px_rgba(138,20,34,0.25)]"
                  priority
                />
              </div>
            </div>
          </div>

          {/* 2-Column Content Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            
            {/* Main Narrative Column (8 Cols) */}
            <div className="lg:col-span-8 space-y-10">
              
              {/* Comprehensive Medical Definition */}
              <div className="bg-white p-6 sm:p-8 border border-[#231618]/10 shadow-xs rounded-none">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-6 h-[2px] bg-[#8a1422]" />
                  <h2 className="font-serif text-2xl font-bold text-[#231618] tracking-tight">
                    Comprehensive Medical Definition
                  </h2>
                </div>
                <p className="text-sm sm:text-base text-[#3d2f2d] font-sans leading-relaxed">
                  {disease.fullDefinition}
                </p>
              </div>

              {/* Clinical Presentation & Key Symptoms */}
              <div className="bg-white p-6 sm:p-8 border border-[#231618]/10 shadow-xs rounded-none">
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#231618] mb-6 flex items-center gap-2.5">
                  <HeartPulse className="w-5 h-5 text-[#8a1422]" />
                  <span>Clinical Presentation & Primary Symptoms</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {disease.keySymptoms.map((symptom, sIdx) => (
                    <div key={sIdx} className="flex items-start gap-3 p-3 bg-[#faf5f0] border border-[#231618]/[0.08]">
                      <CheckCircle2 className="w-4 h-4 text-[#8a1422] flex-shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm text-[#3d2f2d] font-sans leading-snug">
                        {symptom}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Protocol-Driven Management & Clinical Therapies */}
              <div className="bg-white p-6 sm:p-8 border border-[#231618]/10 shadow-xs rounded-none">
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#231618] mb-6 flex items-center gap-2.5">
                  <Stethoscope className="w-5 h-5 text-[#8a1422]" />
                  <span>Treatment Protocols & Clinical Management</span>
                </h3>
                <ul className="space-y-3 font-sans text-xs sm:text-sm text-[#4a3a38]">
                  {disease.clinicalManagement.map((protocol, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-3">
                      <span className="w-2 h-2 rounded-full bg-[#8a1422] mt-1.5 flex-shrink-0" />
                      <span className="leading-relaxed">{protocol}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Potential Complications */}
              <div className="bg-[#fcfaf7] p-6 sm:p-8 border-l-4 border-[#8a1422] border-y border-r border-[#8a1422]/20 rounded-none">
                <h3 className="font-serif text-lg sm:text-xl font-bold text-[#231618] mb-4 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-[#8a1422]" />
                  <span>Potential Complications Requiring Vigilance</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {disease.complications.map((comp, cIdx) => (
                    <div key={cIdx} className="flex items-center gap-2 text-xs text-[#5c4a47]">
                      <span className="w-1.5 h-1.5 bg-[#8a1422]/70 flex-shrink-0" />
                      <span>{comp}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar Column (4 Cols) */}
            <div className="lg:col-span-4 space-y-6">
              
              {/* Diagnostic Gold Standard */}
              <div className="bg-white p-6 border border-[#231618]/10 shadow-xs rounded-none">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#8a1422] block mb-2">
                  DIAGNOSTIC PROTOCOL
                </span>
                <h3 className="font-serif text-base font-bold text-[#231618] mb-2">
                  Gold Standard Screening
                </h3>
                <p className="text-xs text-[#5c4a47] font-sans leading-relaxed mb-4">
                  {disease.diagnosticStandard}
                </p>
                <div className="p-3 bg-[#faf5f0] border border-[#231618]/10 text-[11px] text-[#231618]">
                  NASTC facilitates mobile HPLC diagnostic camps across all 30 districts of Odisha.
                </div>
              </div>

              {/* Disability Rights & UDID Card Box */}
              <div className="bg-white p-6 border-2 border-[#8a1422]/20 shadow-xs rounded-none">
                <div className="flex items-center gap-2 text-[#7a0f1b] font-semibold mb-2">
                  <FileCheck2 className="w-5 h-5 text-[#8a1422]" />
                  <span className="text-xs uppercase tracking-wider font-mono font-bold">
                    UDID Card & Rights
                  </span>
                </div>
                <h4 className="font-serif text-base font-bold text-[#231618] mb-2">
                  Government Welfare Entitlement
                </h4>
                <p className="text-xs text-[#5c4a47] font-sans leading-relaxed mb-4">
                  {disease.udidEntitlement}
                </p>
                <Link
                  href="/achievements/empowering-patients-udid-milestone"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#7a0f1b] hover:text-[#520911] underline underline-offset-4"
                >
                  <span>Read About Our UDID Card Milestone</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* Prevention Advisory */}
              <div className="bg-[#faf3ee] p-6 border border-[#8a1422]/20 rounded-none">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#8a1422] block mb-1">
                  PREVENTION STRATEGY
                </span>
                <h4 className="font-serif text-base font-bold text-[#231618] mb-2">
                  Premarital Carrier Screening
                </h4>
                <p className="text-xs text-[#5c4a47] font-sans leading-relaxed mb-4">
                  {disease.preventionAdvisory}
                </p>
                <Link
                  href="/#enquiry"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#7a0f1b] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#520911] transition-colors rounded-none shadow-xs"
                >
                  <span>Request Genetic Consultation</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

