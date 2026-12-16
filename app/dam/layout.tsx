import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Formación",
  description: "Formación continua en desarrollo de aplicaciones multiplataforma (DAM).",
  alternates: { canonical: "/dam" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
