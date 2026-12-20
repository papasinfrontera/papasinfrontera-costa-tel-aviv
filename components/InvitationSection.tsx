"use client";

import { useEffect, useMemo, useState } from "react";
import { DetailModal } from "@/components/DetailModal";

type ParticipationMode =
  | "resources"
  | "component"
  | "organization"
  | "company"
  | "technical"
  | "volunteer"
  | null;

const participationModes = [
  {
    id: "resources" as const,
    number: "01",
    title: "APORTAR RECURSOS",
    summary: "Preparado para donaciones futuras, una vez definido el receptor jurídico.",
  },
  {
    id: "component" as const,
    number: "02",
    title: "APOYAR UN COMPONENTE",
    summary: "Vivienda, educación, Faro-Museo, espacios comunitarios o infraestructura.",
  },
  {
    id: "organization" as const,
    number: "03",
    title: "CONECTAR UNA ORGANIZACIÓN",
    summary: "ONG, fundación, universidad, institución o red internacional.",
  },
  {
    id: "company" as const,
    number: "04",
    title: "PARTICIPAR COMO EMPRESA",
    summary: "Tecnología, materiales, servicios, capacidades, patrocinio o cooperación.",
  },
  {
    id: "technical" as const,
    number: "05",
    title: "COOPERACIÓN TÉCNICA",
    summary: "Arquitectura, ingeniería, educación, datos, trazabilidad, salud o formación.",
  },
  {
    id: "volunteer" as const,
    number: "06",
    title: "VOLUNTARIADO",
    summary: "Tiempo, conocimiento y acompañamiento para programas comunitarios.",
  },
];

const modeContent: Record<Exclude<ParticipationMode, null>, { title: string; body: string; note: string }> = {
  resources: {
    title: "Aportar recursos",
    body:
      "El flujo está preparado para recibir aportes en una fase posterior. Antes de activar pagos reales se definirá el receptor jurídico, el proveedor de pagos, la política de privacidad, los mecanismos de cumplimiento y la trazabilidad del recurso.",
    note: "Estado actual: pagos desactivados.",
  },
  component: {
    title: "Apoyar un componente",
    body:
      "La arquitectura permitirá dirigir apoyo a componentes aprobados como vivienda, educación, Faro-Museo, espacios comunitarios, infraestructura o un fondo general Costa Tel Aviv.",
    note: "Los componentes definitivos se activarán únicamente después de validación.",
  },
  organization: {
    title: "Conectar una organización",
    body:
      "La Coalición Humanitaria puede articular organizaciones que aporten experiencia, capacidades, conocimiento, redes, voluntarios o cooperación especializada alrededor de una necesidad concreta.",
    note: "No se presume alianza hasta contar con confirmación expresa.",
  },
  company: {
    title: "Participar como empresa",
    body:
      "Empresas pueden contribuir con tecnología, materiales, servicios, capacidades técnicas, logística, formación, infraestructura o aportes económicos dentro de mecanismos definidos y trazables.",
    note: "La participación puede estructurarse por proyecto, componente o programa.",
  },
  technical: {
    title: "Cooperación técnica",
    body:
      "Arquitectos, ingenieros, universidades, especialistas, equipos tecnológicos y organizaciones pueden colaborar en conocimiento, diseño, formación, monitoreo, trazabilidad y evaluación de impacto.",
    note: "La cooperación técnica puede ser local o internacional.",
  },
  volunteer: {
    title: "Voluntariado",
    body:
      "El voluntariado se plantea para programas de acompañamiento, formación, cultura, educación, comunidad y otras iniciativas que complementen el componente habitacional.",
    note: "Los programas concretos se publicarán cuando estén aprobados.",
  },
};

export function InvitationSection() {
  const [mode, setMode] = useState<ParticipationMode>(null);
  const [contactOpen, setContactOpen] = useState(false);
  useEffect(()=>{const handler=(e:Event)=>{if((e as CustomEvent).detail?.target==="participation"){setMode(null);setContactOpen(true);}};window.addEventListener("cta-footer-navigation",handler);return()=>window.removeEventListener("cta-footer-navigation",handler);},[]);

  const selected = useMemo(() => (mode ? modeContent[mode] : null), [mode]);

  return (
    <section id="invitation" className="invitation-section">
      <div className="invitation-hero">
        <p className="section-index section-index--gold">09 / INVITACIÓN</p>

        <h2 className="invitation-title">
          <span>UNA LUZ PUEDE GUIAR.</span>
          <span>MUCHAS VOLUNTADES</span>
          <span>PUEDEN TRANSFORMAR.</span>
        </h2>

        <p className="invitation-lead">
          Costa Tel Aviv está concebida como una plataforma abierta para personas, organizaciones,
          empresas e instituciones que quieran convertir una causa humana en acción verificable.
        </p>

        <div id="participate" className="invitation-actions">
          <button type="button" data-volunteer-cta="invite" aria-haspopup="dialog" aria-controls="volunteer-dialog" className="invitation-primary">
            CONSTRUYAMOS ESTA VISIÓN JUNTOS <span aria-hidden="true">→</span>
          </button>
          <button type="button" className="invitation-secondary" data-volunteer-cta="support" aria-haspopup="dialog" aria-controls="volunteer-dialog">
            APOYAR ESTA VISIÓN <span aria-hidden="true">+</span>
          </button>
          <button type="button" className="invitation-secondary" onClick={()=>setContactOpen(true)} aria-haspopup="dialog">CONOCER MODALIDADES Y CONDICIONES <span aria-hidden="true">+</span></button>
        </div>
      </div>


      <div className="invitation-final">
        <div className="invitation-final-copy">
          <span>COSTA TEL AVIV</span>
          <h3>LUZ. FE. ESPERANZA.</h3>
          <p>La Guaira · Venezuela</p>
        </div>

        <div className="invitation-final-coalition">
          <span>COALICIÓN HUMANITARIA</span>
          <strong>Gran articulador de voluntades.</strong>
        </div>
      </div>

      <DetailModal section="09 · INVITACIÓN" open={contactOpen} title={selected ? selected.title : "Apoyar esta visión"} onClose={() => {setMode(null);setContactOpen(false);}}>
        {selected ? <div className="community-detail"><span className="detail-kicker">PARTICIPAR</span><h3>{selected.title}</h3><p>{selected.body}</p><div className="participation-detail-note">{selected.note}</div><button type="button" className="story-link story-link--dark" onClick={()=>setMode(null)}>← Volver a las opciones</button></div> : <div className="detail-stack invitation-modal-options">
          <article>
            <span className="detail-kicker">AHORA</span>
            <h3>Primero queremos conocer cómo deseas participar.</h3>
            <p>
              Puedes aportar recursos, apoyar un componente, conectar una organización, participar
              como empresa, sumar cooperación técnica o explorar oportunidades de voluntariado.
            </p>
          </article>

          <div id="participate-options">        <div className="participation-grid">
          {participationModes.map((item) => (
            <button key={item.id} className="participation-card" onClick={() => setMode(item.id)}>
              <span>{item.number}</span>
              <strong>{item.title}</strong>
              <p>{item.summary}</p>
              <i aria-hidden="true">+</i>
            </button>
          ))}
        </div>

</div>
          <article>
            <span className="detail-kicker">PAGOS</span>
            <h3>Los pagos todavía no están habilitados.</h3>
            <p>
              El sistema de pago se activará únicamente cuando estén definidos el receptor jurídico,
              los mecanismos de cumplimiento, el proveedor financiero y la trazabilidad correspondiente.
            </p>
          </article>

          <article>
            <span className="detail-kicker">SIGUIENTE PASO</span>
            <h3>La participación empieza con una conversación.</h3>
            <p>
              En una fase posterior este espacio incorporará un formulario seguro y rutas de contacto
              diferenciadas según el tipo de participante.
            </p>
          </article>
        </div>}
      </DetailModal>
      <style>{` .detail-stack.invitation-modal-options{display:grid;grid-template-columns:minmax(0,1fr);gap:16px;align-items:start}.invitation-modal-options>article,.invitation-modal-options>#participate-options{grid-column:1/-1;min-width:0;max-width:100%;height:auto;align-self:start}.invitation-modal-options>article h3{font-size:clamp(19px,2.1vw,26px);line-height:1.25;overflow-wrap:normal;word-break:normal}.invitation-modal-options>#participate-options .participation-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:0;background:transparent;border:0}.invitation-modal-options .participation-grid .participation-card{min-width:0;min-height:180px;height:auto;padding:16px 16px 48px;justify-content:flex-start;gap:10px;border:1px solid #dbe4ec;border-radius:8px;background:#f4f7fa;overflow-wrap:normal;word-break:normal}.invitation-modal-options .participation-card>span{position:static;display:block}.invitation-modal-options .participation-card strong{display:block;font-size:clamp(17px,1.6vw,22px);line-height:1.2;letter-spacing:-.02em;overflow-wrap:normal;word-break:normal;white-space:normal}.invitation-modal-options .participation-card p{font-size:14px;line-height:1.5;margin:0;overflow-wrap:normal;word-break:normal;white-space:normal}.invitation-modal-options .participation-card i{right:14px;bottom:12px}.invitation-modal-options .participation-card:focus-visible{outline:2px solid #1659a7;outline-offset:2px}@media(max-width:1000px){.invitation-modal-options>#participate-options .participation-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:600px){.invitation-modal-options>#participate-options .participation-grid{grid-template-columns:minmax(0,1fr)}.invitation-modal-options .participation-grid .participation-card{min-height:145px}} `}</style>
    </section>
  );
}
