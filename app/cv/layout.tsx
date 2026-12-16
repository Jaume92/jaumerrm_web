import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Trayectoria",
  description: "De la fabricación mecánica a la IA aplicada: experiencia, formación y habilidades.",
  alternates: { canonical: "/cv" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
