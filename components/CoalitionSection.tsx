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
          <p className="section-index section-index--gold">06 / COALICIÓN HUMANITARIA</p>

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
          <button type="button" className="volunteer-inline-cta" data-volunteer-cta="coalition" aria-haspopup="dialog" aria-controls="volunteer-dialog">SUMAR MI ORGANIZACIÓN <span aria-hidden="true">→</span></button>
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

      <div className="coalition-allies" aria-labelledby="allies-heading">
        <h3 id="allies-heading">ALIADOS</h3>
        <div className="coalition-allies-grid">
          <a href="https://nicolemischel.org/#nexos" target="_blank" rel="noopener noreferrer" className="coalition-ally">
            <div className="coalition-ally-logo"><img src="/hero/ally-nexos.webp" alt="NEXOS" width={180} height={60} loading="lazy"/></div>
            <div className="coalition-ally-copy"><p>Conectando Israel con el mundo hispano.</p><small>nicolemischel.org/#nexos <span aria-hidden="true">↗</span></small></div>
          </a>
          <a href="https://zakaworld.org" target="_blank" rel="noopener noreferrer" className="coalition-ally">
            <div className="coalition-ally-logo"><img src="/hero/ally-zaka.webp" alt="ZAKA — Search and Rescue" width={100} height={100} loading="lazy"/></div>
            <div className="coalition-ally-copy"><p>Rescate y respuesta humanitaria.</p><small>zakaworld.org <span aria-hidden="true">↗</span></small></div>
          </a>
        </div>
        <style>{`
          #coalition .coalition-allies{grid-column:1/-1;width:100%;margin:0;text-align:left;min-width:0}
          #coalition .coalition-allies h3{display:flex;align-items:center;gap:12px;color:#efbb4b;font-size:13px;letter-spacing:.12em;font-weight:800;margin:0 0 8px}
          #coalition .coalition-allies h3:after{content:"";height:1px;flex:1;background:linear-gradient(90deg,#d9ad50,transparent)}
          #coalition .coalition-allies-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;max-width:850px}
          #coalition .coalition-ally{display:flex;align-items:center;gap:12px;padding:8px 12px;border:1px solid #426887;border-radius:9px;background:#0d2c43;text-decoration:none;color:#fff;min-width:0;transition:border-color .18s,background .18s}
          #coalition .coalition-ally:hover,#coalition .coalition-ally:focus-visible{border-color:#efbb4b;background:#163b57;outline:none}
          #coalition .coalition-ally-logo{flex:0 0 34%;min-width:0;display:flex;align-items:center;justify-content:center;min-height:60px}
          #coalition .coalition-ally-logo img{max-width:100%;max-height:60px;object-fit:contain;width:auto;height:auto;border-radius:3px}
          #coalition .coalition-ally-copy{border-left:1px solid #52718b;padding-left:12px;min-width:0;flex:1}
          #coalition .coalition-ally-copy p{font-size:13px;color:#fff;line-height:1.3;margin:0 0 5px}
          #coalition .coalition-ally-copy small{font-size:11px;color:#efbb4b;overflow-wrap:anywhere;text-decoration:underline;text-underline-offset:3px}
          @media(min-width:1041px){
            #coalition .coalition-wrap{min-height:100svh;padding:clamp(78px,10svh,112px) 0 24px;grid-template-rows:minmax(0,1fr) auto;row-gap:clamp(10px,2svh,20px);column-gap:clamp(32px,5vw,72px);align-content:center}
            #coalition .coalition-copy{align-self:center}
            #coalition .coalition-copy .section-index{font-size:clamp(15px,2svh,20px);margin-bottom:clamp(12px,2svh,22px)}
            #coalition .coalition-title{font-size:clamp(28px,min(12cqw,7.2svh),92px)}
            #coalition .coalition-lead{margin-top:clamp(12px,2.4svh,24px);font-size:clamp(15px,2.2svh,21px);line-height:1.4}
            #coalition .coalition-primary{margin-top:clamp(8px,2svh,20px);padding:8px 0}
            #coalition .coalition-network{width:min(100%,max(350px,calc(100svh - 238px)),620px);min-height:0;aspect-ratio:1;align-self:center}
            #coalition .coalition-center{width:36%;padding:10px}
            #coalition .coalition-center small{font-size:clamp(8px,1.25svh,11px);margin-bottom:6px}
            #coalition .coalition-center strong{font-size:clamp(15px,2.7svh,26px)}
            #coalition .coalition-center span{font-size:clamp(9px,1.35svh,12px);margin-top:6px}
            #coalition .coalition-node{width:30%;padding:clamp(6px,1.1svh,12px);border-radius:10px}
            #coalition .coalition-node span{font-size:10px;margin-bottom:3px}
            #coalition .coalition-node strong{font-size:clamp(10px,1.45svh,13px);letter-spacing:.035em}
            #coalition .coalition-node small{font-size:clamp(9px,1.25svh,11px);line-height:1.25;margin-top:3px}
          }
          @media(min-width:1041px) and (min-height:700px){
            #coalition .coalition-wrap{height:100svh;min-height:100svh}
          }
          @media(max-width:1040px){
            #coalition .coalition-wrap{padding-bottom:36px;row-gap:24px}
            #coalition .coalition-allies{grid-row:2}
            #coalition .coalition-network{grid-row:3}
          }
          @media(max-width:640px){
            #coalition .coalition-allies-grid{grid-template-columns:1fr;gap:8px}
            #coalition .coalition-ally-logo{min-height:50px}
            #coalition .coalition-ally-logo img{max-height:50px}
          }
        `}</style>
      </div>
      </div>

      <DetailModal section="06 · COALICIÓN HUMANITARIA" open={open} title="Una coalición abierta de capacidades" onClose={() => setOpen(false)}>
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
