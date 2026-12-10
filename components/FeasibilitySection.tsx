"use client";

import { useState } from "react";
import { DetailModal } from "@/components/DetailModal";

const traceSteps = [
  {
    id: "aporte",
    number: "01",
    label: "APORTE",
    title: "El recurso nace con un propósito definido.",
    text: "Cada aporte podrá asociarse a un fondo general o a un componente específico aprobado, manteniendo identidad, fecha y destino dentro del sistema.",
  },
  {
    id: "destino",
    number: "02",
    label: "DESTINO",
    title: "El destino debe ser visible desde el inicio.",
    text: "La asignación se vincula al componente, etapa o necesidad correspondiente, evitando que la trazabilidad dependa únicamente de reportes manuales.",
  },
  {
    id: "proveedor",
    number: "03",
    label: "PROVEEDOR",
    title: "Quién ejecuta también forma parte de la historia.",
    text: "Contratistas, proveedores y organizaciones ejecutoras podrán quedar relacionados con la partida y su documentación de soporte.",
  },
  {
    id: "hito",
    number: "04",
    label: "HITO",
    title: "Los desembolsos relevantes se conectan con avances verificables.",
    text: "La lógica propuesta vincula recursos con hitos de ejecución, avance físico y documentación antes de continuar al siguiente nivel.",
  },
  {
    id: "certificacion",
    number: "05",
    label: "CERTIFICACIÓN",
    title: "La evidencia debe poder verificarse.",
    text: "Certificaciones, actas, documentos y responsables pueden asociarse al hito para construir una cadena de confianza auditable.",
  },
  {
    id: "evidencia",
    number: "06",
    label: "EVIDENCIA",
    title: "Fotos, video y documentos convierten el avance en algo visible.",
    text: "El sistema está pensado para soportar fotografías, video, PDFs, planos y otros soportes que documenten el progreso.",
  },
  {
    id: "entrega",
    number: "07",
    label: "ENTREGA",
    title: "La trazabilidad continúa hasta la entrega.",
    text: "Cada componente puede cerrar su ciclo con una entrega registrada y relacionada con el conjunto de hitos que la hicieron posible.",
  },
  {
    id: "impacto",
    number: "08",
    label: "IMPACTO",
    title: "El resultado final debe poder explicarse.",
    text: "La información pública se mostrará de forma agregada; el donante podrá acceder de manera privada al detalle de su aporte cuando el módulo financiero esté activo.",
  },
] as const;

const pillars = [
  { label: "FACTIBLE", text: "Una plataforma real, ejecución progresiva y capacidad de organizar el proyecto por etapas." },
  { label: "ESCALABLE", text: "El modelo permite incorporar nuevos actores y capacidades sin depender de una sola fuente." },
  { label: "TRANSPARENTE", text: "Cada recurso puede vincularse con destino, evidencia, avance e impacto." },
] as const;

export function FeasibilitySection() {
  const [activeStep, setActiveStep] = useState<(typeof traceSteps)[number] | null>(null);
  const [overviewOpen, setOverviewOpen] = useState(false);

  return (
    <section id="feasibility" className="feasibility-section">
      <div className="feasibility-hero">
        <div className="feasibility-copy">
          <p className="section-index section-index--dark">06 / TRAZABILIDAD</p>
          <h2 className="feasibility-title">
            <span>FACTIBLE.</span>
            <span>ESCALABLE.</span>
            <span>TRANSPARENTE.</span>
          </h2>
          <p className="feasibility-lead">
            La confianza no se declara. Se diseña conectando cada aporte con su destino, sus hitos y su impacto.
          </p>
          <button className="story-link story-link--dark" onClick={() => setOverviewOpen(true)}>
            CONOCER LA TRAZABILIDAD <span aria-hidden="true">+</span>
          </button>
        </div>

        <div className="feasibility-pillars">
          {pillars.map((pillar, index) => (
            <article key={pillar.label} className="feasibility-pillar">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{pillar.label}</strong>
              <p>{pillar.text}</p>
            </article>
          ))}
        </div>
      </div>

      <div id="traceability" className="traceability-section">
        <div className="traceability-heading">
          <div>
            <p className="section-index section-index--gold">TRANSPARENCIA DIGITAL</p>
            <h3>LA RUTA DE LA LUZ.</h3>
          </div>
          <p>
            Un recorrido visual para entender cómo un recurso puede convertirse en un resultado
            documentado y verificable.
          </p>
        </div>

        <div className="traceability-rail" role="list" aria-label="Ruta de la Luz">
          {traceSteps.map((step, index) => (
            <button
              key={step.id}
              role="listitem"
              className="traceability-step"
              onClick={() => setActiveStep(step)}
              aria-label={`${step.number} ${step.label}: abrir detalle`}
            >
              <span className="traceability-node">
                <small>{step.number}</small>
                <i aria-hidden="true" />
              </span>
              <strong>{step.label}</strong>
              {index < traceSteps.length - 1 && <span className="traceability-line" aria-hidden="true" />}
            </button>
          ))}
        </div>

        <div className="traceability-callout">
          <div>
            <span>PRINCIPIO</span>
            <h4>LA TRANSPARENCIA TAMBIÉN ES LUZ.</h4>
          </div>
          <p>
            Público: impacto agregado. Privado: detalle del aporte. Interno: control, documentación y auditoría.
          </p>
        </div>
      </div>

      <div className="digital-passport">
        <div className="digital-passport-copy">
          <p className="section-index">EVOLUCIÓN DEL SISTEMA</p>
          <h3>PASAPORTE DIGITAL DEL EDIFICIO.</h3>
          <p>
            Cada edificio podrá concentrar avances, hitos, documentos, fotografías, certificaciones
            y resultados dentro de una identidad digital única.
          </p>
        </div>

        <div className="passport-card" aria-label="Ejemplo conceptual de pasaporte digital">
          <div className="passport-top">
            <span>COSTA TEL AVIV</span>
            <small>MODELO CONCEPTUAL</small>
          </div>
          <strong>EDIFICIO</strong>
          <div className="passport-id">CTA / BUILDING / ID</div>
          <div className="passport-grid">
            <span>AVANCE</span><b>—</b>
            <span>HITOS</span><b>—</b>
            <span>EVIDENCIA</span><b>—</b>
            <span>ESTADO</span><b>PENDIENTE</b>
          </div>
          <small className="passport-note">
            Los datos reales se conectarán únicamente cuando exista una fuente oficial aprobada.
          </small>
        </div>
      </div>

      <DetailModal section="06 · TRAZABILIDAD" open={overviewOpen} title="Modelo de trazabilidad" onClose={() => setOverviewOpen(false)}>
        <div className="detail-stack">
          <article>
            <span className="detail-kicker">TRAZABILIDAD</span>
            <h3>La transparencia se diseña desde la arquitectura tecnológica.</h3>
            <p>
              Supabase, documentos, evidencias y una futura capa de identidad digital permitirán conectar
              información operativa con una experiencia pública y privada de seguimiento.
            </p>
          </article>
          <article>
            <span className="detail-kicker">FACTIBILIDAD</span>
            <h3>El proyecto se estructura para ejecutarse progresivamente.</h3>
            <p>
              La combinación de plataforma existente, desarrollo por etapas y articulación de capacidades
              reduce la dependencia de una sola fuente o de una sola decisión.
            </p>
          </article>
          <article>
            <span className="detail-kicker">FINANCIAMIENTO</span>
            <h3>El modelo económico definitivo permanece sujeto a validación.</h3>
            <p>
              Esta versión no publica costos de obra, márgenes ni compromisos financieros no aprobados.
              La web quedará preparada para incorporar la información cuando sea oficialmente validada.
            </p>
          </article>
        </div>
      </DetailModal>

      {activeStep && (
        <DetailModal section="06 · TRAZABILIDAD" open title={`${activeStep.number} · ${activeStep.label}`} onClose={() => setActiveStep(null)}>
          <div className="community-detail">
            <span className="detail-kicker">RUTA DE LA LUZ</span>
            <h3>{activeStep.title}</h3>
            <p>{activeStep.text}</p>
          </div>
        </DetailModal>
      )}
    </section>
  );
}
