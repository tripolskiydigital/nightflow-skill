import type { Metadata } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import type { ReactNode } from "react";
import { CookieBanner } from "@/components/CookieBanner";
import { DemoBanner } from "@/components/DemoBanner";
import { MobileBar } from "@/components/MobileBar";
import { cookieBanner } from "@/content/legal";
import { site } from "@/content/site";
import "./globals.css";

/* Шрифты подбирай под характер клиента, обязательно с кириллицей. Шапку и подвал добавь сюда. */
const display = Playfair_Display({ subsets: ["latin", "cyrillic"], variable: "--font-display-face", display: "swap" });
const body = Manrope({ subsets: ["latin", "cyrillic"], variable: "--font-body-face", display: "swap" });

export const metadata: Metadata = {
  title: site.name,
  description: site.description,
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru" className={`${display.variable} ${body.variable}`}>
      <body className="pb-[100px] md:pb-0">
        <main>{children}</main>
        <MobileBar phoneHref={site.phoneHref} />
        <CookieBanner {...cookieBanner} />
        <DemoBanner />
      </body>
    </html>
  );
}
