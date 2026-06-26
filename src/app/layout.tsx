import type { Metadata } from "next";
import { Archivo, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Blackridge Energy Services — Powering Safe Operations",
  description:
    "A specialized Ghanaian technical services firm delivering asset integrity management, corrosion control, ESG compliance, and energy transition support across West Africa's energy sector.",
  keywords: ["energy services", "Ghana", "asset integrity", "corrosion management", "ESG", "BOST", "engineering"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${ibmPlexMono.variable}`}>
      <body className="min-h-screen flex flex-col" style={{ fontFamily: "var(--font-archivo, Arial, sans-serif)" }}>
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
