import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Loliton Awards 2026",
  description: "Los premios oficiales de la comunidad de Loliton."
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es"><body>{children}</body></html>;
}
