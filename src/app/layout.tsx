import type { Metadata } from "next";
import { Bebas_Neue, DM_Sans } from "next/font/google";
import "./globals.css";
import LayoutClient from "@/components/ui/LayoutClient";
import { Analytics } from "@vercel/analytics/next";

const bebas = Bebas_Neue({
  weight: "400",
  variable: "--font-bebas",
  subsets: ["latin"],
});

const dmsans = DM_Sans({
  variable: "--font-dmsans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "kisthenics — Progressive Calisthenics & Discipline Masterclass",
  description: "The definitive authority on Progressive Calisthenics and Bodyweight Mastery. Join Kadima Irunga’s journey from zero to 919K+ subscribers. Master the Planche, Muscle Up, and Front Lever through pure discipline. Kadima Irunga — Keep Going.",
  keywords: ["Progressive Calisthenics", "Calisthenics Training", "Bodyweight Strength", "Planche Progression", "Muscle Up Tutorial", "Kadima Irunga", "Discipline Mindset"],
  openGraph: {
    title: "kisthenics — Progressive Calisthenics Mastery",
    description: "Master elite calisthenics skills through the philosophy of Kadima Irunga. 919K+ strong.",
    type: "website",
    url: "https://kisthenics.com", // Placeholder
  }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Kadima Irunga",
  "alternateName": "kisthenics",
  "url": "https://www.youtube.com/@kisthenics",
  "description": "Progressive Calisthenics athlete and discipline-focused fitness creator.",
  "knowsAbout": ["Calisthenics", "Bodyweight Strength", "Fitness Philosophy", "Discipline"],
  "sameAs": [
    "https://www.youtube.com/@kisthenics",
    "https://www.instagram.com/kisthenics2024?igsh=MWs4a200bjV2enI2MA=="
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bebas.variable} ${dmsans.variable} antialiased`}
    >
      <body className="bg-cream text-ink font-dmsans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <div className="grain-overlay" />
        <LayoutClient>{children}</LayoutClient>
        <Analytics />
      </body>
    </html>
  );
}
