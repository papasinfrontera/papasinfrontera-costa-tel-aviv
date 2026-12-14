"use client";

import { useState } from "react";
import { DetailModal } from "@/components/DetailModal";

type Focus = "lighthouse" | "plaza" | "education" | "community" | null;

const detail = {
  lighthouse: {
    title: "Faro-Museo de Tel Aviv",
    kicker: "LUZ · MEMORIA · FUTURO",
    headline: "Un símbolo visible de orientación, esperanza y encuentro.",
    body:
      "El Faro-Museo funciona como hito central del proyecto y como espacio cultural y educativo. Su presencia conecta simbólicamente Costa Tel Aviv con Tel Aviv y convierte la luz en un elemento arquitectónico del propósito.",
  },
  plaza: {
    title: "Plaza de las Naciones",
    kicker: "ENCUENTRO · COOPERACIÓN",
    headline: "Un lugar para representar a quienes deciden sumar su voluntad.",
    body:
      "La plaza se concibe como un espacio abierto de convivencia y reconocimiento a países, organizaciones, voluntarios e instituciones que participen en la iniciativa.",
  },
  education: {
    title: "Educación y conocimiento",
    kicker: "APRENDER · CRECER",
    headline: "La comunidad no termina en la vivienda.",
    body:
      "El núcleo comunitario incorpora espacios educativos, culturales y de formación para que vivienda, aprendizaje y oportunidades formen parte de una misma experiencia de permanencia.",
  },
  community: {
    title: "Centro Cívico y áreas deportivas",
    kicker: "CONVIVIR · ACOMPAÑAR",
    headline: "Espacios pensados para permanecer, relacionarse y construir comunidad.",
    body:
      "Áreas sociales, culturales, deportivas y de encuentro complementan el componente residencial y permiten desarrollar programas de acompañamiento, formación y cooperación.",
  },
} as const;

export function CommunitySection() {
  const [focus, setFocus] = useState<Focus>(null);
  const selected = focus ? detail[focus] : null;

  return (
    <section id="community" className="community-section">
      <div className="community-stage">
        <div className="community-stage-image" aria-hidden="true" />
        <div className="community-stage-overlay" />

        <div className="community-intro">
          <p className="section-index">04 / COMUNIDAD</p>
          <h2>
            <span>UNA COMUNIDAD</span>
            <span>CON UN CORAZÓN.</span>
          </h2>
          <p>
            Vivienda, educación, cultura y encuentro alrededor de un núcleo capaz de dar identidad
            a Costa Tel Aviv.
          </p>
        </div>

        <div className="community-hotspots" aria-label="Explorar comunidad">
          <button
            className="community-hotspot hotspot--lighthouse"
            onClick={() => setFocus("lighthouse")}
          >
            <span className="hotspot-dot" />
            <span className="hotspot-label">
              <small>01</small>
              <strong>FARO-MUSEO</strong>
            </span>
          </button>

          <button className="community-hotspot hotspot--plaza" onClick={() => setFocus("plaza")}>
            <span className="hotspot-dot" />
            <span className="hotspot-label">
              <small>02</small>
              <strong>PLAZA DE LAS NACIONES</strong>
            </span>
          </button>

          <button
            className="community-hotspot hotspot--education"
            onClick={() => setFocus("education")}
          >
            <span className="hotspot-dot" />
            <span className="hotspot-label">
              <small>03</small>
              <strong>EDUCACIÓN</strong>
            </span>
          </button>

          <button
            className="community-hotspot hotspot--community"
            onClick={() => setFocus("community")}
          >
            <span className="hotspot-dot" />
            <span className="hotspot-label">
              <small>04</small>
              <strong>CENTRO CÍVICO Y DEPORTE</strong>
            </span>
          </button>
        </div>

        <a className="community-participate" href="#participate">
          QUIERO SER PARTE <span aria-hidden="true">+</span>
        </a>
      </div>

      <nav className="community-mobile-details" aria-label="Explorar componentes de la comunidad">
        <p className="section-index section-index--gold">EXPLORAR COMUNIDAD</p>
        <div>
          {([
            ["lighthouse", "01", "Faro-Museo"],
            ["plaza", "02", "Plaza de las Naciones"],
            ["education", "03", "Educación"],
            ["community", "04", "Centro Cívico y deporte"],
          ] as const).map(([id, number, label]) => (
            <button type="button" key={id} onClick={() => setFocus(id)}>
              <small>{number}</small><strong>{label}</strong><span aria-hidden="true">+</span>
            </button>
          ))}
        </div>
      </nav>

      {selected && (
        <DetailModal section="04 · COMUNIDAD" open title={selected.title} onClose={() => setFocus(null)}>
          <div className="community-detail">
            <span className="detail-kicker">{selected.kicker}</span>
            <h3>{selected.headline}</h3>
            <p>{selected.body}</p>{focus==="lighthouse"&&<section aria-labelledby="library-heading" style={{marginTop:24,borderTop:"1px solid #d5dbe1",paddingTop:20}}><span className="detail-kicker">PROPUESTA PRELIMINAR · ANTEPROYECTO</span><h3 id="library-heading">Faro-Museo y Biblioteca Comunitaria</h3><p style={{fontSize:32,fontWeight:800,lineHeight:1.2,margin:"12px 0"}}>600 m² <span style={{fontSize:16,fontWeight:500}}>estimados para el Faro</span></p><p>Se propone integrar el Museo de la Vida, la memoria humanitaria y una biblioteca comunitaria con espacios de lectura, estudio, actividades culturales, educativas y exposiciones.</p><p>La biblioteca toma como referencia conceptual la tradición universitaria de la Universidad Central de Venezuela (UCV), sin implicar vinculación institucional.</p><p style={{fontSize:14,opacity:.85}}>Programa funcional y distribución interna sujetos a desarrollo arquitectónico y validación técnica. No incluido en el presupuesto habitacional actual; su eventual ejecución dependerá del fondo remanente final disponible.</p></section>}{focus==="community"&&<section aria-labelledby="civic-heading" style={{marginTop:24,borderTop:"1px solid #d5dbe1",paddingTop:20}}><span className="detail-kicker">PROPUESTA PRELIMINAR · ANTEPROYECTO</span><h3 id="civic-heading">Centro Cívico</h3><p style={{fontSize:32,fontWeight:800,lineHeight:1.2,margin:"12px 0"}}>2.500 m² <span style={{fontSize:16,fontWeight:500}}>estimados</span></p><p>Se propone como el núcleo de encuentro y articulación de la comunidad: un espacio flexible para actividades culturales, formación, reuniones vecinales, programas de acompañamiento y coordinación de iniciativas humanitarias.</p><p>Su conexión con la Plaza del Centro Cívico (450 m² estimados), los recorridos peatonales y el Faro-Museo busca integrar los espacios de convivencia del conjunto.</p><h3>Áreas deportivas y recreativas</h3><p>El anteproyecto propone espacios para la actividad física, el deporte, la recreación familiar y la convivencia intergeneracional, integrados con el Centro Cívico mediante recorridos peatonales.</p><dl style={{display:"grid",gridTemplateColumns:"minmax(0,1fr) auto",gap:"10px 16px",margin:"16px 0",fontSize:16}}>{[["Canchas deportivas","2.448 m²"],["Áreas de recreación","1.650 m²"],["Caminerías recreativas","650 m²"]].map(([label,value])=><div key={label} style={{display:"contents"}}><dt>{label}</dt><dd style={{margin:0,fontWeight:800}}>{value}</dd></div>)}</dl><p style={{fontSize:14}}>Superficies estimadas del cuadro de equipamiento urbano, sin duplicarlas ni añadirlas al total general de 10.746 m².</p><p style={{fontSize:14,opacity:.85}}>Programa funcional y superficies sujetos a validación técnica. No incluido en el presupuesto habitacional actual; su eventual ejecución dependerá del fondo remanente final disponible.</p></section>}
          </div>
        </DetailModal>
      )}
    </section>
  );
}
