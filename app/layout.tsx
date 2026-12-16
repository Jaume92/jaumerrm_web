import "./globals.css";
import { Inter, Fraunces, JetBrains_Mono } from "next/font/google";
import type { Metadata } from "next";
import SiteNav from "@/components/SiteNav";
import CookieConsent from "@/components/CookieConsent";

const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const serif = Fraunces({ subsets: ["latin"], variable: "--font-serif", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

const description = "Desarrollador Fullstack, Automatización e IA aplicada";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.jaumerrm.dev"),
  title: { default: "Jaume Ruiz — Portfolio", template: "%s · Jaume Ruiz" },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "/",
    siteName: "Jaume Ruiz",
    title: "Jaume Ruiz — Portfolio",
    description,
    images: [{ url: "/portada.png", alt: "Jaume Ruiz" }],
  },
  twitter: { card: "summary_large_image", title: "Jaume Ruiz — Portfolio", description, images: ["/portada.png"] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${body.variable} ${serif.variable} ${mono.variable}`}>
      <body>
        <SiteNav />
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}
