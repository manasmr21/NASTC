import type { Metadata, Viewport } from "next";
import "./globals.css";
import { BloodCellDefs } from "@/components/BloodCellDefs";
import { LoadingProvider } from "@/context/LoadingContext";

export const metadata: Metadata = {
  title: "NASTC – National Alliance for Sickle Cell and Thalassemia Control",
  description:
    "Registered Society in Bhubaneswar, Odisha, India. Working together for awareness, early detection, screening, and community support for sickle cell disease and thalassemia.",
  keywords: [
    "NASTC",
    "Sickle Cell Disease",
    "Thalassemia",
    "Odisha",
    "Bhubaneswar",
    "Carrier Screening",
    "Blood Disorders",
    "Hemoglobinopathy",
  ],
  authors: [{ name: "National Alliance for Sickle Cell and Thalassemia Control" }],
  icons: {
    icon: "/images/logo.png",
    apple: "/images/logo.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#b31224",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className="font-sans"
    >
      <head>
        <link rel="icon" href="/images/logo.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&family=Inter:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,500;1,600;1,700;1,800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased min-h-screen relative bg-white dark:bg-[#140d0f] selection:bg-[#b31224] selection:text-white dark:selection:bg-[#e11d48] dark:selection:text-[#140d0f]">
        {/* Master SVG Definitions (Shaders, Gradients & Cellular Morphologies) */}
        <BloodCellDefs />

        {/* Global Loading Screen & Initial State Provider */}
        <LoadingProvider>
          {/* App Content */}
          <div className="relative z-10 flex flex-col min-h-screen">
            {children}
          </div>
        </LoadingProvider>
      </body>
    </html>
  );
}
