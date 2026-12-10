"use client";

import { useState } from "react";
import { DetailModal } from "@/components/DetailModal";

const journey = [
  ["01", "PROYECTO", "Costa Tel Aviv"],
  ["02", "CONSTRUCCIÓN", "Ejecución por etapas"],
  ["03", "VIVIENDA TERMINADA", "Unidad lista para adquisición"],
  ["04", "FAMILIA ELEGIBLE", "Sujeto a requisitos del programa"],
  ["05", "VENEZUELA RENACE", "Subsidio + financiamiento aplicable"],
  ["06", "BANCA", "Evaluación y crédito complementario"],
  ["07", "HOGAR", "Adquisición y restitución de vivienda"],
] as const;

export function VenezuelaRenaceSection() {
  const [open, setOpen] = useState(false);

  return (
    <section id="venezuela-renace" className="renace-section">
      <div className="renace-hero">
        <p className="section-index section-index--dark">07 / VENEZUELA RENACE</p>

        <h2 className="renace-title">
          <span>DE LA OBRA</span>
          <span>AL HOGAR.</span>
        </h2>

        <p className="renace-lead">
          Un programa vigente de referencia que puede facilitar el acceso de familias elegibles a
          una vivienda terminada, sujeto a sus requisitos, evaluación y condiciones.
        </p>

        <button className="story-link story-link--dark" onClick={() => setOpen(true)}>
          CONOCER CÓMO FUNCIONA <span aria-hidden="true">+</span>
        </button>
      </div>

      <div className="renace-journey" aria-label="Ruta conceptual de la obra al hogar">
        {journey.map(([number, label, detail], index) => (
          <div className="renace-step" key={label}>
            <div className="renace-step-number">{number}</div>
            <div className="renace-step-copy">
              <strong>{label}</strong>
              <span>{detail}</span>
            </div>
            {index < journey.length - 1 && <div className="renace-connector" aria-hidden="true">→</div>}
          </div>
        ))}
      </div>

      <div className="renace-note">
        <div>
          <span>MARCO ACTUAL</span>
          <h3>Venezuela Renace no se presenta aquí como financiador de la construcción.</h3>
        </div>
        <p>
          Su relevancia está en la fase posterior: la posible adquisición de viviendas terminadas
          por familias elegibles dentro de las condiciones vigentes del programa.
        </p>
      </div>

      <div className="renace-facts">
        <article>
          <span>HASTA</span>
          <strong>80%</strong>
          <p>de subsidio directo para viviendas de hasta el equivalente a USD 70.000, según las condiciones vigentes.</p>
        </article>

        <article>
          <span>PLAZO</span>
          <strong>25 AÑOS</strong>
          <p>con período de gracia de 12 meses, sujeto a evaluación bancaria y requisitos.</p>
        </article>

        <article>
          <span>TASA</span>
          <strong>5%</strong>
          <p>anual preferencial bajo el esquema publicado para el crédito social.</p>
        </article>
      </div>

      <div className="renace-eligibility">
        <div>
          <p className="section-index">IMPORTANTE</p>
          <h3>NO ES AUTOMÁTICO.<br />ES UN MECANISMO SUJETO A ELEGIBILIDAD.</h3>
        </div>
        <p>
          La versión pública de Costa Tel Aviv debe dejar claro que cualquier acceso al programa
          depende de requisitos oficiales, documentación, evaluación bancaria y aprobación de las
          autoridades competentes.
        </p>
      </div>

      <DetailModal section="07 · VENEZUELA RENACE" open={open} title="Venezuela Renace — referencia de programa vigente" onClose={() => setOpen(false)}>
        <div className="detail-stack">
          <article>
            <span className="detail-kicker">OBJETIVO</span>
            <h3>Facilitar la restitución de vivienda principal.</h3>
            <p>
              El programa vigente está dirigido a familias afectadas por los eventos sísmicos y combina
              subsidio directo con financiamiento para la adquisición de una vivienda principal.
            </p>
          </article>

          <article>
            <span className="detail-kicker">CONDICIONES PUBLICADAS</span>
            <h3>Subsidio + crédito social.</h3>
            <p>
              Para viviendas de hasta el equivalente a USD 70.000, el esquema publicado contempla
              subsidio directo del 80 % y financiamiento del 20 % restante. Para viviendas entre USD
              70.001 y USD 100.000, contempla 50 % de subsidio y 50 % de financiamiento.
            </p>
          </article>

          <article>
            <span className="detail-kicker">FINANCIAMIENTO</span>
            <h3>Hasta 25 años, 12 meses de gracia y tasa anual preferencial.</h3>
            <p>
              Las condiciones publicadas incluyen hasta 25 años de plazo, 12 meses de gracia y una tasa
              de interés anual del 5 %, siempre sujeto a evaluación y aprobación del banco participante.
            </p>
          </article>

          <article>
            <span className="detail-kicker">RELACIÓN CON COSTA TEL AVIV</span>
            <h3>Referencia institucional, no alianza formal.</h3>
            <p>
              En esta etapa, Costa Tel Aviv únicamente presenta Venezuela Renace como programa vigente
              de referencia. No se afirma convenio, alianza, aprobación de unidades ni compromiso de
              financiamiento para el proyecto.
            </p>
          </article>
        </div>
      </DetailModal>
    </section>
  );
}
