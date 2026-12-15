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
  metadataBase: new URL("https://costa-tel-aviv.vercel.app"),
  openGraph: {
    type: "website", locale: "es_VE", url: "https://costa-tel-aviv.vercel.app/",
    siteName: "Costa Tel Aviv", title: "Costa Tel Aviv | Comunidad de Luz, Fe y Esperanza",
    description: "Una propuesta humanitaria para 1.000 familias, 5.000 personas estimadas y 20 residencias humanitarias. Muchas voluntades. Un mismo propósito.",
    images: [{url: "/costa-tel-aviv-og.jpg", width: 1200, height: 630, type: "image/jpeg", alt: "Costa Tel Aviv — render conceptual del Faro-Museo y objetivos del proyecto humanitario."}],
  },
  twitter: {card:"summary_large_image", title:"Costa Tel Aviv | Comunidad de Luz, Fe y Esperanza", description:"Muchas voluntades. Un mismo propósito. Propuesta humanitaria en La Guaira, Venezuela.", images:["/costa-tel-aviv-og.jpg"]},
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
