"use client";

import { useState } from "react";
import { DetailModal } from "@/components/DetailModal";

const stats = [
  { value: "1.020", label: "VIVIENDAS" },
  { value: "34", label: "EDIFICIOS" },
  { value: "5", label: "ETAPAS" },
];

export function RealitySection() {
  const [open, setOpen] = useState(false);

  return (
    <section id="reality" className="reality-section">
      <div className="reality-grid">
        <div className="reality-copy">
          <p className="section-index section-index--dark">03 / PROYECTO</p>

          <h2 className="reality-title">
            <span>NO PARTIMOS</span>
            <span>DE CERO.</span>
          </h2>

          <p className="reality-lead">
            Costa Tel Aviv se apoya en experiencia ejecutada, una plataforma física e infraestructura
            existente para desarrollar una comunidad por etapas.
          </p>

          <button className="story-link story-link--dark" onClick={() => setOpen(true)}>
            CONOCER EL PROYECTO <span aria-hidden="true">+</span>
          </button>
        </div>

        <div className="reality-stats" aria-label="Escala del proyecto">
          {stats.map((stat) => (
            <article className="stat-card" key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </article>
          ))}
        </div>
      </div>

      <div className="reality-landscape" aria-hidden="true">
        <div className="reality-sun" />
        <div className="reality-ridge reality-ridge--back" />
        <div className="reality-ridge reality-ridge--front" />
        <div className="reality-water" />
      </div>

      <DetailModal section="03 · PROYECTO" open={open} title="El proyecto: una plataforma real" onClose={() => setOpen(false)}>
        <div className="detail-stack">
          <article>
            <span className="detail-kicker">EXPERIENCIA</span>
            <h3>Costalinda I demostró capacidad de ejecución.</h3>
            <p>
              La experiencia previa aporta conocimiento constructivo, operación local y una base
              tangible sobre la cual evolucionar Costa Tel Aviv.
            </p>
          </article>

          <article>
            <span className="detail-kicker">TERRITORIO</span>
            <h3>La Guaira y el Litoral Oeste son parte de la propuesta.</h3>
            <p>
              El proyecto busca que las familias puedan reconstruir su vida sin abandonar sus
              vínculos, identidad y redes dentro del estado.
            </p>
          </article>

          <article>
            <span className="detail-kicker">PLATAFORMA</span>
            <h3>Terrenos, infraestructura y desarrollo por etapas.</h3>
            <p>
              La escala se plantea de manera progresiva, con una plataforma física existente y
              capacidad para organizar construcción, servicios y comunidad.
            </p>
          </article>
        </div>
      </DetailModal>
    </section>
  );
}
