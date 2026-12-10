"use client";

import { useState } from "react";
import { IdentityLink } from "@/components/InstitutionalIdentity";
import { DetailModal } from "@/components/DetailModal";

const actors = [
  { id: "humanitarian", label: "ONG Y FUNDACIONES", note: "Acción humanitaria · programas · acompañamiento" },
  { id: "zaka", label: "ZAKA", note: "Rescate · respuesta · experiencia humanitaria" },
  { id: "universities", label: "UNIVERSIDADES", note: "Conocimiento · formación · investigación" },
  { id: "business", label: "EMPRESAS Y DONANTES", note: "Recursos · tecnología · capacidades" },
  { id: "state", label: "INSTITUCIONES", note: "Permisos · articulación · apoyo institucional" },
  { id: "media", label: "MEDIOS", note: "Visibilidad · confianza · convocatoria" },
];

export function CoalitionSection() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  return (
    <section id="coalition" className="coalition-section">
      <div className="coalition-wrap">
        <div className="coalition-copy">
          <p className="section-index section-index--gold">05 / COALICIÓN HUMANITARIA</p>

          <h2 className="coalition-title">
            <span>EL GRAN</span>
            <span>ARTICULADOR</span>
            <span>DE VOLUNTADES.</span>
          </h2>

          <p className="coalition-lead">
            Costa Tel Aviv no depende de una sola organización. La fuerza está en conectar
            capacidades distintas alrededor de una misma causa humana.
          </p>

          <button className="coalition-primary" onClick={() => setOpen(true)}>
            CONOCER LA FILOSOFÍA <span aria-hidden="true">+</span>
          </button>
          <IdentityLink variant="coalition" />
        </div>

        <div className="coalition-network" aria-label="Red de voluntades">
          <div className="coalition-ring coalition-ring--outer" aria-hidden="true" />
          <div className="coalition-ring coalition-ring--inner" aria-hidden="true" />

          <button className="coalition-center" onClick={() => setOpen(true)}>
            <small>PROPÓSITO COMÚN</small>
            <strong>COALICIÓN<br />HUMANITARIA</strong>
            <span>Gran articulador de voluntades</span>
          </button>

          {actors.map((actor, index) => (
            <button
              key={actor.id}
              className={`coalition-node coalition-node--${index + 1} ${active === actor.id ? "is-active" : ""}`}
              onMouseEnter={() => setActive(actor.id)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(actor.id)}
              onBlur={() => setActive(null)}
              onClick={() => setActive(active === actor.id ? null : actor.id)}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{actor.label}</strong>
              <small>{actor.note}</small>
            </button>
          ))}
        </div>
      </div>

      <div className="coalition-manifesto">
        <p className="coalition-manifesto-kicker">UNA IDEA QUE GUÍA LA ACCIÓN</p>
        <blockquote>
          <span>LAS DIFERENCIAS PUEDEN SEPARARNOS.</span>
          <span>UNA CAUSA HUMANA PUEDE UNIRNOS.</span>
        </blockquote>
        <div className="coalition-manifesto-footer">
          <p>
            Filosofía humanitaria que inspira la articulación internacional del proyecto.
          </p>
          <button onClick={() => setOpen(true)}>CÓMO SE CONVIERTE EN ACCIÓN +</button>
        </div>
      </div>

      <div className="coalition-action">
        <div>
          <p className="section-index">PARTICIPAR</p>
          <h3>SUMAR UNA VOLUNTAD.</h3>
        </div>
        <a href="#participate">
          QUIERO PARTICIPAR <span aria-hidden="true">→</span>
        </a>
      </div>

      <DetailModal section="05 · COALICIÓN HUMANITARIA" open={open} title="Una coalición abierta de capacidades" onClose={() => setOpen(false)}>
        <div className="detail-stack">
          <article>
            <span className="detail-kicker">FILOSOFÍA</span>
            <h3>Primero la causa humana.</h3>
            <p>
              La propuesta parte de una filosofía sencilla: cuando existe una necesidad humana real,
              las diferencias políticas, religiosas, empresariales o institucionales no deben impedir
              la cooperación.
            </p>
          </article>

          <article>
            <span className="detail-kicker">ROL</span>
            <h3>Articular, no sustituir.</h3>
            <p>
              Coalición Humanitaria conecta organizaciones, conocimiento, recursos, capacidades y
              voluntarios. Cada actor entra por aquello que sabe hacer mejor y conserva su identidad.
            </p>
          </article>

          <article>
            <span className="detail-kicker">YOSEF GARMON</span>
            <h3>La filosofía antes que la figura.</h3>
            <p>
              La presencia de Yosef Garmon se desarrolla desde su visión humanitaria y su capacidad de
              convocar voluntades. La historia personal y el contenido audiovisual se incorporarán en
              esta misma experiencia sin sobrecargar la página principal.
            </p>
          </article>

          <article>
            <span className="detail-kicker">RED INTERNACIONAL</span>
            <h3>Una arquitectura abierta de cooperación.</h3>
            <p>
              ONG, fundaciones, empresas, universidades, instituciones, medios y equipos especializados
              pueden aportar capacidades distintas dentro de un propósito común y trazable.
            </p>
          </article>
        </div>
      </DetailModal>
    </section>
  );
}
