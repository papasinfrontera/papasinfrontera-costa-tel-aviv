import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";
import { InstitutionalNoticeProvider } from "@/components/InstitutionalNotice";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Costa Tel Aviv | Comunidad de Luz, Fe y Esperanza",
  description:
    "Costa Tel Aviv — Comunidad de Luz, Fe y Esperanza. La Guaira, Venezuela.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body className={`${inter.variable} ${montserrat.variable}`}><InstitutionalNoticeProvider>{children}</InstitutionalNoticeProvider></body>
    </html>
  );
}
