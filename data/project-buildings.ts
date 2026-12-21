import type { ProjectMedia } from "@/components/ProjectMediaViewer";

const photos = [
  ["Acceso al conjunto", "Vía de concreto frente a los edificios residenciales."],
  ["Edificio y montaña", "Edificio de ladrillo visto junto a la montaña."],
  ["Fachadas residenciales", "Fachadas de cinco niveles con palmeras."],
  ["Vialidad interior", "Vía interna y fachadas residenciales con palmeras."],
  ["Conjunto residencial", "Edificios y áreas exteriores pavimentadas."],
  ["Entorno del conjunto", "Piscina y área recreativa con vista al mar."],
] as const;

/** Original WebP photographs provided by the promoter; reused, not duplicated. */
export const buildingPhotos: readonly ProjectMedia[] = photos.map(([label, alt], i) => ({
  src: `/hero/galeria/07-edificios/edificio-${String(i + 1).padStart(2, "0")}.webp`,
  label,
  alt,
  caption: "Fotografía real aportada por el promotor · conjunto existente.",
}));
