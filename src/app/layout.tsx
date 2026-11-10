import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { BloodCellDefs } from "@/components/BloodCellDefs";
import { LoadingProvider } from "@/context/LoadingContext";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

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
      className={`${inter.variable} ${playfair.variable} ${cormorant.variable} ${inter.className}`}
    >
      <head>
        <link rel="icon" href="/images/logo.png" />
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
