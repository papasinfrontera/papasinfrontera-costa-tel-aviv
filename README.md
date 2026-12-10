# Costa Tel Aviv

**Comunidad de Luz, Fe y Esperanza.**  
La Guaira · Venezuela

Sitio web oficial en desarrollo para la iniciativa Costa Tel Aviv.

## Estado
- Master V1.0: integración para revisión, sin publicación en producción.
- Idioma maestro: Español.
- Stack: Next.js 16 + React 19 + TypeScript + Tailwind CSS 4.
- GitHub = fuente única de verdad.
- Vercel = revisión y publicación.
- Producción = versión acumulativa de todos los bloques ya aprobados.

## Regla oficial de construcción
1. Se trabaja cada bloque en su branch de desarrollo.
2. Se genera Preview en Vercel.
3. Se revisa desktop + mobile.
4. Se corrige únicamente dentro del repositorio.
5. Al aprobarse el bloque, se integra a `main`.
6. `main` se publica en producción.
7. El siguiente bloque parte de esa producción aprobada.

**No usar HTML locales, archivos paralelos ni prototipos desconectados del repositorio como versión de validación.**

## Reglas rectoras
- La página emociona.
- El pop-up explica.
- La IA guiará después del Content Freeze.
- Coalición Humanitaria actúa como gran articulador de voluntades.
- Mobile y desktop se diseñan simultáneamente.
- Ningún cambio aprobado se pierde: la producción avanza de forma acumulativa.
- Un cambio no aprobado permanece en Preview y nunca reemplaza producción.

## Branches
- `main`: versión estable y publicada.
- `sprint-01`: Hero aprobado, preservado.
- `sprint-07-invitation`: ocho bloques previos, preservados.
- `master-v1-integration`: integración de ocho bloques + Hero aprobado, solo Preview.
- Cada nuevo bloque debe tener su branch de trabajo antes de integrarse a `main`.

## Design engineering
- Skill incorporada: `emil-design-eng` de Emil Kowalski.
- Ubicación: `.agents/skills/emil-design-eng/SKILL.md`.
- Uso: revisión de motion, microinteracciones, drawers, pop-ups, hover/press states y gestos móviles.
- El Master Brief de Costa Tel Aviv tiene prioridad sobre cualquier recomendación de la skill.
- Gate: responsive → accesibilidad → design review → performance → Preview → aprobación → producción.

## Regla de validación
Toda revisión se entrega mediante una URL de Vercel accesible en desktop y mobile.

No se entregarán archivos HTML locales como sustituto de Preview.
