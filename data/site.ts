export type HeroSlide = {
  eyebrow: string;
  title: string[];
  body?: string[];
  cta: string;
  tone: "vision" | "purpose" | "philosophy" | "coalition";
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
    position: "50% 42%",
  },
  {
    eyebrow: "02 / PROPÓSITO",
    title: ["NO CONSTRUIMOS SOLO HOGARES.", "CONSTRUIMOS FUTURO."],
    body: ["Una comunidad para vivir, crecer y permanecer en La Guaira."],
    cta: "CONOCER EL PROPÓSITO",
    tone: "purpose",
    image: "/hero/hero-02-faro.webp",
    position: "50% 50%",
  },
  {
    eyebrow: "03 / FILOSOFÍA",
    title: [
      "CUANDO NOS UNIMOS",
      "POR UNA CAUSA HUMANITARIA,",
      "LO EXTRAORDINARIO ES POSIBLE.",
    ],
    body: [
      "Las diferencias pueden separarnos.",
      "Una causa humana puede unirnos.",
    ],
    cta: "CONOCER NUESTRA RAZÓN DE SER",
    tone: "philosophy",
    image: "/hero/hero-03-comunidad.webp",
    position: "50% 50%",
  },
  {
    eyebrow: "04 / LAS VOLUNTADES",
    title: ["MUCHAS VOLUNTADES.", "UN MISMO PROPÓSITO."],
    body: [
      "Una plataforma para conectar cooperación, conocimiento y acción humanitaria.",
      "COALICIÓN HUMANITARIA · Gran articulador de voluntades.",
    ],
    cta: "EXPLORAR COSTA TEL AVIV",
    tone: "coalition",
    image: "/hero/hero-04-voluntades.webp",
    position: "50% 50%",
  },
];

export const menuItems = [
  ["01", "VISIÓN", "vision"],
  ["02", "PROPÓSITO", "purpose"],
  ["03", "REALIDAD", "reality"],
  ["04", "COMUNIDAD", "community"],
  ["05", "COALICIÓN", "coalition"],
  ["06", "FACTIBILIDAD", "feasibility"],
  ["07", "VENEZUELA RENACE", "venezuela-renace"],
  ["08", "INVITACIÓN", "invitation"],
] as const;
