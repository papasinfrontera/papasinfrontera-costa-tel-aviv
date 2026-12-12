# PE-DESIGN-02 — Permanent Project Explorer design rule

- Use ProjectMediaViewer and mediaByModule for original images. One image is displayed at a time; when multiple are supplied, generate named selector buttons automatically. Selected button uses institutional navy.
- Keep original aspect ratio and pixels; no cropping, retouching or redrawing. Every image can be opened at full size.
- Desktop: images on the left, technical data and details on the right. Mobile: images first, data below. Gallery may occupy full width when there are no technical data.
- Keep persistent top and bottom modal navigation and existing approved content. Label photos, plans and conceptual renders accurately.
- Add new media by editing the media configuration; no redesign or new modal required. Validate preview before production.

- Order images by the approved technical sequence; for Edificios show the internal elevation before renders. Label conceptual perspectives explicitly as Render. Use concise captions and omit redundant image counters (Imagen 1 de 2, etc.).

## PE-DESIGN-03 — Dynamic contextual content

- Maintain fixed modal title and navigation. For each selected stage or distinct view, update the stage identifier, editorial headline, subtitle, description, original image and corresponding technical data together.
- Stage identifier: prominent uppercase institutional blue; headline: large navy; subtitle: concise key indicators; description: short and contextual.
- Place the view selector across the full modal width above dynamic content. Preserve left image/right data layout and responsive stacking. No duplicate headings or image counters.
- Master Plan order: Territorio existente, Master Plan general, Etapa 1, Etapas 2, 3 y 4, Etapa 5, Render · Visión integral. General plan artwork intentionally pending.

## PE-PERF-01 — Media performance

Prioritize the first Hero scene; use responsive WebP and defer the next scene until the initial one loads. Keep the previous photo visible until its replacement is ready. Build original PNGs from stored source bytes as static files, preserving the originals. Warm the next view and hovered/focused selectors, display loading and retry states, and do not fetch all full-resolution plans at initial page load. Validate deployment and measure real-device performance before declaring speed improvements.
