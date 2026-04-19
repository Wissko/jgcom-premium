import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import JgcomMenu from "@/components/JgcomMenu";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://jgcom.fr"),
  title: {
    default: "JGCOM | Prestataire technique événementiel à Paris et en Île-de-France",
    template: "%s | JGCOM",
  },
  description:
    "JGCOM accompagne entreprises, collectivités et agences avec des prestations techniques événementielles : sonorisation, éclairage, vidéo, structures, scènes, tentes, décoration et mobilier à Paris et en Île-de-France.",
  keywords: [
    "prestataire technique événementiel",
    "prestataire événementiel Paris",
    "prestataire événementiel Île-de-France",
    "sonorisation événementielle",
    "éclairage événementiel",
    "vidéo événementielle",
    "structures événementielles",
    "scène événementielle",
    "tente événementielle",
    "mobilier événementiel",
    "prestation technique pour événement d'entreprise",
    "prestataire technique pour collectivités",
  ],
  openGraph: {
    title: "JGCOM | Prestataire technique événementiel à Paris et en Île-de-France",
    description:
      "Sonorisation, éclairage, vidéo, structures, scènes, tentes, décoration et mobilier pour entreprises, collectivités et agences.",
    url: "https://jgcom.fr",
    siteName: "JGCOM",
    images: [
      {
        url: "/IMG_6016.jpeg",
        width: 1200,
        height: 630,
        alt: "Installation événementielle JGCOM",
      },
    ],
    locale: "fr_FR",
    type: "website",
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "JGCOM",
  url: "https://jgcom.fr",
  logo: "https://jgcom.fr/JGCOM.svg",
  description:
    "Prestataire technique événementiel pour entreprises, collectivités et agences : sonorisation, éclairage, vidéo, structures, scènes, tentes, décoration et mobilier.",
  areaServed: ["Paris", "Île-de-France"],
  knowsAbout: [
    "sonorisation événementielle",
    "éclairage événementiel",
    "vidéo événementielle",
    "structures événementielles",
    "scènes et couvertures",
    "mobilier événementiel",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${inter.variable} ${manrope.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <JgcomMenu />
        {children}
      </body>
    </html>
  );
}
