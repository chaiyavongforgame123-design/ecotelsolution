import type { Metadata, Viewport } from "next";
import { Anuphan, IBM_Plex_Sans_Thai, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

import { Providers } from "@/components/providers/Providers";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { RevealManager } from "@/components/ui/RevealManager";
import { JsonLd } from "@/components/seo/JsonLd";

const anuphan = Anuphan({ subsets: ["thai", "latin"], weight: ["400", "500", "600", "700"], variable: "--font-anuphan", display: "swap" });
const plexThai = IBM_Plex_Sans_Thai({ subsets: ["thai", "latin"], weight: ["300", "400", "500", "600", "700"], variable: "--font-plex-thai", display: "swap" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-plex-mono", display: "swap" });

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Ecotel Solution — งานระบบครบวงจร ฮาร์ดแวร์ถึงซอฟต์แวร์",
    template: "%s · Ecotel Solution",
  },
  description:
    "บริษัท เอโคเทล โซลูชัน จำกัด — ออกแบบ ติดตั้ง และดูแลระบบครบวงจร CCTV ไฟเบอร์ & เครือข่าย โซลาร์เซลล์ + ESS, EV Charger, งานตกแต่งภายใน และซอฟต์แวร์ ไว้วางใจโดยหน่วยงานราชการและองค์กรชั้นนำ",
  applicationName: "Ecotel Solution",
  keywords: ["Ecotel", "เอโคเทล โซลูชัน", "CCTV", "ไฟเบอร์", "โซลาร์เซลล์", "ESS", "EV Charger", "ระบบเครือข่าย", "งานระบบ", "systems integrator", "ปทุมธานี"],
  authors: [{ name: "Ecotel Solution Co., Ltd." }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "th_TH",
    alternateLocale: "en_US",
    siteName: "Ecotel Solution",
    title: "Ecotel Solution — Your Trusted Solution Partner",
    description: "งานระบบครบวงจร ตั้งแต่ฮาร์ดแวร์ถึงซอฟต์แวร์ — CCTV · ไฟเบอร์ · โซลาร์ + ESS · เครือข่าย · EV · ซอฟต์แวร์",
    url: "/",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Ecotel Solution" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ecotel Solution — Your Trusted Solution Partner",
    description: "งานระบบครบวงจร ตั้งแต่ฮาร์ดแวร์ถึงซอฟต์แวร์",
    images: ["/og.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#06122e",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th" className={`${anuphan.variable} ${plexThai.variable} ${plexMono.variable}`} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* display=block prevents the icon ligature words from flashing as text */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,300,0,0&display=block"
        />
      </head>
      <body>
        <Providers>
          <Header />
          {children}
          <Footer />
        </Providers>
        <RevealManager />
        <JsonLd />
      </body>
    </html>
  );
}
