import "./globals.css";
import type { Metadata } from "next";
import SiteNav from "@/components/SiteNav";
import CookieConsent from "@/components/CookieConsent";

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
    <html lang="es">
      <body>
        <SiteNav />
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}
