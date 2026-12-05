import type { Metadata, Viewport } from "next";
import { Host_Grotesk, Martian_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import { LOCALES, SITE_URL, UI, isLocale } from "@/lib/content";
import "../globals.css";

const host = Host_Grotesk({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-host", display: "swap" });
const martian = Martian_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-martian", display: "swap" });

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = UI[lang];
  return {
    metadataBase: new URL(SITE_URL),
    title: t.title,
    description: t.description,
    alternates: { canonical: `/${lang}`, languages: { fr: "/fr", en: "/en" } },
    openGraph: { title: t.title, description: t.description, type: "website", locale: lang === "fr" ? "fr_FR" : "en_GB" },
    twitter: { card: "summary_large_image", title: t.title, description: t.description },
  };
}

export const viewport: Viewport = { themeColor: "#0A0A0B", colorScheme: "dark", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <html lang={lang} className={`${host.variable} ${martian.variable}`} suppressHydrationWarning>
      <head>
        {/* Masque le verre avant le premier rendu quand l'animation de lancement va se jouer (évite un flash). */}
        <script dangerouslySetInnerHTML={{ __html: `try{if(!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("intro-pending")}catch(e){}` }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
