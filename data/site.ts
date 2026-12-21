export type HeroSlide = {
  eyebrow: string;
  title: string[];
  body?: string[];
  cta: string;
  tone: "vision" | "purpose" | "philosophy" | "coalition" | "model" | "lab";
  image: string;
  position: string;
};

export const heroSlides: HeroSlide[] = [
  {
    eyebrow: "La Guaira · Venezuela",
    title: ["COSTA TEL AVIV"],
    body: ["Comunidad de Luz, Fe y Esperanza."],
    cta: "DESCUBRIR LA VISIÓN",
    tone: "vision",
    image: "/hero/hero-01-territorio.webp",
    position: "50% 52%",
  },
  {
    eyebrow: "02 / FILOSOFÍA",
    title: [
      "CUANDO NOS UNIMOS",
      "POR UNA CAUSA HUMANITARIA,",
      "LO EXTRAORDINARIO ES POSIBLE.",
    ],
    body: ["Una visión de luz, memoria y esperanza para La Guaira."],
    cta: "CONOCER NUESTRA RAZÓN DE SER",
    tone: "philosophy",
    image: "/hero/hero-02-faro.webp",
    position: "50% 50%",
  },
  {
    eyebrow: "03 / PROPÓSITO",
    title: ["NO CONSTRUIMOS SOLO HOGARES.", "CONSTRUIMOS FUTURO."],
    body: ["Una comunidad para vivir, crecer y permanecer en La Guaira."],
    cta: "CONOCER EL PROPÓSITO",
    tone: "purpose",
    image: "/hero/hero-03-comunidad.webp",
    position: "50% 52%",
  },
  {
    eyebrow: "04 / LAS VOLUNTADES",
    title: ["MUCHAS VOLUNTADES.", "UN MISMO PROPÓSITO."],
    body: ["Coalición Humanitaria, gran articulador de voluntades."],
    cta: "EXPLORAR COSTA TEL AVIV",
    tone: "coalition",
    image: "/hero/hero-04-voluntades.webp",
    position: "50% 50%",
  },
  { eyebrow: "05 / MODELO OPERATIVO", title: ["MODELO OPERATIVO HUMANITARIO"], cta: "Explorar el Lab", tone: "model", image: "/hero/hero-05-modelo.webp", position: "center" },
  { eyebrow: "06 / INNOVACIÓN", title: ["HUMANITARIAN TECHNOLOGY LAB"], cta: "Explorar capacidades", tone: "lab", image: "/hero/hero-06-lab.webp", position: "center" },
];

export const menuItems = [
  ["01", "VISIÓN", "vision"],
  ["02", "PROPÓSITO", "purpose"],
  ["03", "TRAZABILIDAD Y TECNOLOGÍA", "technology-lab"],
  ["04", "PROYECTO", "reality"],
  ["05", "COMUNIDAD", "community"],
  ["06", "COALICIÓN", "coalition"],
  ["07", "ARTICULACIÓN INSTITUCIONAL", "venezuela-renace"],
  ["08", "FACTIBILIDAD FINANCIERA", "feasibility"],
  ["09", "INVITACIÓN", "invitation"],
  ["10", "CIERRE", "closing"],
] as const;
