import { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ACHIEVEMENTS_DATA, getAchievementById } from "@/data/achievementsData";
import { AchievementDetailClient } from "./AchievementDetailClient";

interface PageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return ACHIEVEMENTS_DATA.map((item) => ({
    id: item.id,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const achievement = getAchievementById(id);

  if (!achievement) {
    return {
      title: "Achievement Not Found – NASTC",
      description: "The requested milestone could not be found.",
    };
  }

  return {
    title: `${achievement.title} – Achievements | NASTC`,
    description: achievement.shortDesc,
    openGraph: {
      title: `${achievement.title} – NASTC Milestone`,
      description: achievement.shortDesc,
      images: [
        {
          url: achievement.heroImage,
          width: 1200,
          height: 630,
          alt: achievement.title,
        },
      ],
    },
  };
}

export default async function AchievementDetailPage({ params }: PageProps) {
  const { id } = await params;
  const achievement = getAchievementById(id);

  if (!achievement) {
    notFound();
  }

  const allAchievements = ACHIEVEMENTS_DATA;
  const currentIndex = allAchievements.findIndex((a) => a.id === id);
  const prevAchievement = currentIndex > 0 ? allAchievements[currentIndex - 1] : undefined;
  const nextAchievement = currentIndex < allAchievements.length - 1 ? allAchievements[currentIndex + 1] : undefined;

  return (
    <div className="min-h-screen flex flex-col bg-[#faf5f0] text-[#231618]">
      <Navbar />
      <main className="flex-1 pt-24 sm:pt-28">
        <AchievementDetailClient
          achievement={achievement}
          prevAchievement={prevAchievement}
          nextAchievement={nextAchievement}
        />
      </main>
      <Footer />
    </div>
  );
}

