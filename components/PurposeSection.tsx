"use client";

import { useState } from "react";
import { DetailDrawer } from "@/components/DetailDrawer";

export function PurposeSection() {
  const [open, setOpen] = useState(false);

  return (
    <section id="purpose" className="story-section story-section--purpose">
      <div className="story-visual story-visual--purpose" aria-hidden="true">
        <div className="story-visual-glow" />
        <div className="story-landform" />
      </div>
      <div className="story-scrim" />

      <div className="story-content">
        <p className="section-index">02 / PROPÓSITO</p>

        <h2 className="story-title">
          <span>RECONSTRUIR</span>
          <span>SIN PERDER</span>
          <span>LAS RAÍCES.</span>
        </h2>

        <p className="story-lead">
          Un nuevo hogar. La misma tierra. La misma comunidad.
        </p>

        <button className="story-link" onClick={() => setOpen(true)}>
          NUESTRA RAZÓN DE SER <span aria-hidden="true">+</span>
        </button>
      </div>

      <DetailDrawer open={open} title="Misión · Filosofía · Propósito" onClose={() => setOpen(false)}>
        <div className="detail-stack">
          <article>
            <span className="detail-kicker">MISIÓN</span>
            <h3>Reconstruir hogares sin romper el arraigo.</h3>
            <p>
              Transformar una plataforma habitacional real en una comunidad capaz de recuperar
              vivienda, vínculos y futuro dentro de La Guaira.
            </p>
          </article>

          <article>
            <span className="detail-kicker">FILOSOFÍA</span>
            <h3>Una causa humana puede unir voluntades distintas.</h3>
            <p>
              La acción humanitaria parte de poner la necesidad humana por encima de las
              diferencias y convertir cooperación, conocimiento y compromiso en resultados.
            </p>
          </article>

          <article>
            <span className="detail-kicker">PROPÓSITO</span>
            <h3>Crear una comunidad que permanezca y multiplique impacto.</h3>
            <p>
              Vivienda, educación, acompañamiento, cooperación internacional, tecnología y
              transparencia forman parte de una misma visión.
            </p>
          </article>
        </div>
      </DetailDrawer>
    </section>
  );
}
