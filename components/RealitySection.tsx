"use client";

import { useState } from "react";
import { DetailModal } from "@/components/DetailModal";

const stats = [
  { value: "1.020", label: "Viviendas", icon: "home" },
  { value: "34", label: "Edificios", icon: "building" },
  { value: "5", label: "Etapas", icon: "layers" },
  { value: "13 ha", label: "Terreno aprox.", icon: "map" },
  { value: "52 m²", label: "Vivienda tipo aprox.", icon: "ruler" },
  { value: "510", label: "Estacionamientos estim.", icon: "car" },
] as const;

const modules = [
  { label: "Ubicación", icon: "pin", lead: "La Guaira. Un territorio para permanecer.", body: "Costa Tel Aviv se proyecta sobre la plataforma Costalinda, en Punta Tarma, Litoral Oeste de La Guaira. La conexión con Catia La Mar y Maiquetía permite vincular vivienda, servicios y oportunidades dentro del propio estado.", rows: [["Estado","La Guaira · Venezuela"],["Sector","Punta Tarma · Urb. Costalinda"],["Acceso","Carretera Arrecife–Oricao"],["Aeropuerto Internacional de Maiquetía","22 km aprox."],["Terminal de Catia La Mar","17 km aprox."],["Terreno proyectado","13 ha aprox. · por validar"]], image: "/hero/hero-01-territorio.webp", caption: "Fotografía aérea del territorio Costalinda." },
  { label: "Master Plan", icon: "layers", lead: "Una comunidad que crece por etapas.", body: "El alcance proyectado de Costa Tel Aviv organiza vivienda, infraestructura, vialidad y equipamiento comunitario en un desarrollo progresivo. La experiencia previa de Costalinda constituye su plataforma física.", rows: [["Viviendas proyectadas","1.020"],["Edificios proyectados","34 × 30 viviendas"],["Etapas del programa","5 · distribución por validar"],["Terreno aproximado","13 ha / 130.000 m²"],["Área habitacional indicativa","53.040 m² (1.020 × 52 m²)"],["Estacionamientos estimados","510 · 1 por cada 2 viviendas"],["Vialidad, áreas verdes y equipamiento","Superficies pendientes de implantación"]], image: "/hero/hero-04-voluntades.webp", caption: "Visualización conceptual de la comunidad; no es un plano de implantación aprobado.", note: "Las cinco etapas del programa no equivalen a las etapas históricas de Costalinda. La distribución definitiva de las 1.020 viviendas, las superficies y el plano de implantación requieren validación. El área habitacional indicativa no es área bruta construida." },
  { label: "Geología y suelo", icon: "mountain", lead: "El territorio como punto de partida.", body: "La evaluación geológica y geotécnica debe orientar la implantación, las fundaciones, el manejo de pendientes y el drenaje.", rows: [["Topografía","Validar implantación y cotas"],["Geotecnia","Confirmar vigencia y alcance del estudio"],["Fundaciones","Sujetas a cálculo estructural y geotécnico"]], image: "/hero/hero-01-territorio.webp", caption: "Vista del territorio; no sustituye el estudio geotécnico.", note: "No se atribuyen parámetros de suelo ni conclusiones de seguridad sin el informe técnico validado." },
  { label: "Sistema constructivo", icon: "helmet", lead: "Experiencia constructiva y producción seriada.", body: "La documentación conceptual de Costalinda identifica el sistema túnel de concreto armado como una solución repetitiva para construcción seriada.", rows: [["Sistema","Túnel de concreto armado"],["Antecedente","Costalinda I: 280 viviendas ejecutadas"],["Cálculo estructural","Por validar para el alcance definitivo"]], note: "Las fotografías de obra, detalles de encofrado y especificaciones estructurales se incorporarán cuando estén validados." },
  { label: "Edificios", icon: "building", lead: "Una escala arquitectónica repetible.", body: "La experiencia previa aporta conocimiento constructivo, operación local y una base tangible sobre la cual evolucionar Costa Tel Aviv.", rows: [["Edificios proyectados","34"],["Viviendas por edificio","30"],["Total proyectado","1.020 viviendas"]], image: "/hero/hero-04-voluntades.webp", caption: "Perspectiva conceptual; no representa un corte constructivo certificado.", note: "Cortes, elevaciones y áreas brutas por edificio: pendientes de incorporar desde planos validados." },
  { label: "Viviendas", icon: "home", lead: "Espacios para vivir y permanecer.", body: "Las tipologías de referencia documentadas son de 51,36 m² y 52,44 m². La vivienda tipo se comunica de manera aproximada como 52 m².", rows: [["Tipología referencial A","51,36 m²"],["Tipología referencial B","52,44 m²"],["Vivienda tipo","52 m² aprox."],["Área habitacional indicativa","53.040 m² (1.020 × 52 m²)"]], note: "La superficie indicativa no es área bruta construida ni un cómputo definitivo. Plantas y distribución por tipología pendientes de validación." },
  { label: "Urbanismo", icon: "tree", lead: "Vivienda, servicios y espacios de encuentro.", body: "La propuesta contempla urbanismo básico, servicios y equipamiento comunitario. La documentación reporta infraestructura de agua y obras preliminares de urbanismo.", rows: [["Estacionamientos estimados","510"],["Criterio de cálculo","1 puesto / 2 viviendas"],["Vialidad y equipamiento","Superficies por validar"]], image: "/hero/hero-03-comunidad.webp", caption: "Visualización conceptual de espacios de convivencia." },
  { label: "Galería", icon: "image", lead: "Del territorio a la visión de comunidad.", body: "Una selección de la vista territorial y las visualizaciones conceptuales ya utilizadas en la experiencia Costa Tel Aviv.", rows: [], image: "/hero/hero-01-territorio.webp", caption: "Vista aérea del territorio." },
] as const;

const paths: Record<string, string> = {
  home:"M3 10 12 3l9 7v10H3z M9 20v-7h6v7",
  building:"M4 21V3h16v18 M2 21h20 M8 7h1m6 0h1M8 11h1m6 0h1M8 15h1m6 0h1M10 21v-3h4v3",
  layers:"m12 3 10 5-10 5L2 8z M2 12l10 5 10-5M2 16l10 5 10-5",
  map:"m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2z M9 3v16m6-14v16",
  ruler:"m3 16 13-13 5 5L8 21z M13 6l3 3m-7 1 3 3m-7 1 3 3",
  car:"m5 8 2-5h10l2 5 M3 8h18v10H3z M5 18v3m14-3v3M7 13h1m8 0h1",
  pin:"M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0",
  mountain:"m2 20 8-15 5 9 3-5 4 11z M7 11l3 2 3-2",
  helmet:"M3 17v-3a9 9 0 0 1 18 0v3M2 17h20v4H2z M12 5v7",
  tree:"m12 2-6 8h3l-5 7h16l-5-7h3z M12 17v5",
  image:"M3 3h18v18H3z M3 17l6-6 4 4 3-3 5 5 M15 7h1",
};
function ProjectIcon({name}:{name:string}) {
  return <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]}/></svg>;
}

export function RealitySection() {
  const [active, setActive] = useState<number | null>(null);
  const [gallery, setGallery] = useState(0);
  const [territoryView, setTerritoryView] = useState<"aerial" | "map" | "croquis">("croquis");
  const [planView, setPlanView] = useState<"territory" | "vision">("territory");
  const item = active !== null && active >= 0 ? modules[active] : null;
  const pictures = [
    ["/hero/hero-01-territorio.webp","Vista aérea del territorio"],
    ["/hero/hero-02-faro.webp","Faro-Museo · visualización conceptual"],
    ["/hero/hero-03-comunidad.webp","Vida comunitaria · visualización conceptual"],
    ["/hero/hero-04-voluntades.webp","Espacios de encuentro · visualización conceptual"],
  ];
  function select(index:number) { setGallery(0); setTerritoryView("croquis"); setPlanView("territory"); setActive(index); }
  const previous = () => select(Math.max(-1,(active??-1)-1));
  const next = () => select(Math.min(7,(active??-1)+1));
  const navButtons = (top:boolean) => <nav className={top?"pe-nav-top":"pe-nav-bottom"} aria-label={top?"Navegación superior":"Navegación inferior"}><button type="button" aria-label="Ficha anterior" disabled={active===-1} onClick={previous}>←{!top&&<span> Anterior</span>}</button>{!top&&<div className="pe-progress"><strong aria-live="polite">{(active??-1)+2} / 9</strong><div aria-label="Seleccionar ficha">{Array.from({length:9},(_,i)=><button key={i} type="button" aria-label={i===0?"Resumen":modules[i-1].label} aria-current={active===i-1?"step":undefined} onClick={()=>select(i-1)}><span/></button>)}</div></div>}<button type="button" aria-label="Ficha siguiente" disabled={active===7} onClick={next}>{!top&&<span>Siguiente </span>}→</button></nav>;
  return (
    <section id="reality" className="reality-section pe-section">
      <div className="reality-grid pe-grid">
        <div className="reality-copy pe-copy">
          <p className="section-index section-index--dark">03 / PROYECTO</p>
          <h2 className="reality-title pe-title">
            <span>BASES SÓLIDAS.</span>
            <span>UNA GRAN VISIÓN.</span>
            <span>UN FUTURO POSIBLE.</span>
          </h2>
          <p className="reality-lead">Experiencia constructiva, infraestructura existente y planificación técnica al servicio de una nueva comunidad en La Guaira.</p>
          <button type="button" className="story-link story-link--dark" onClick={() => select(-1)} aria-haspopup="dialog">EXPLORAR EL PROYECTO <span aria-hidden="true">+</span></button>
        </div>
        <div className="pe-stats" aria-label="Indicadores del proyecto">
          {stats.map(stat => <article className="pe-stat" key={stat.label}><ProjectIcon name={stat.icon}/><strong>{stat.value}</strong><span>{stat.label}</span></article>)}
          <p className="pe-note">Alcance proyectado · cifras referenciales sujetas a validación técnica.</p>
        </div>
        <nav className="pe-explorer" aria-label="Dimensiones del proyecto">
          <p>DESCUBRE CADA DIMENSIÓN DEL PROYECTO</p>
          <div className="pe-modules">
            {modules.map((module,index)=><button type="button" key={module.label} onClick={()=>select(index)} aria-haspopup="dialog"><ProjectIcon name={module.icon}/><span>{module.label}</span><span aria-hidden="true">↗</span></button>)}
          </div>
        </nav>
      </div>
      <div className="reality-landscape" aria-hidden="true">
        <div className="reality-sun"/><div className="reality-ridge reality-ridge--back"/><div className="reality-ridge reality-ridge--front"/><div className="reality-water"/>
      </div>
      <DetailModal section="03 · PROYECTO" open={active!==null} title={item?.label ?? "El proyecto: una plataforma real"} onClose={()=>setActive(null)} headerActions={navButtons(true)} footer={navButtons(false)}>
        <div className="pe-modal">
          <nav className="pe-tabs" aria-label="Módulos del proyecto">
            <button type="button" aria-pressed={active===-1} onClick={()=>select(-1)}>Resumen</button>
            {modules.map((module,index)=><button type="button" key={module.label} aria-pressed={active===index} onClick={()=>select(index)}>{module.label}</button>)}
          </nav>
          {item ? <>
            <h3>{item.lead}</h3><p>{item.body}</p>
            <div className={"pe-content-grid"+(item.rows.length===0?" pe-content-full":"")}>
            <div className="pe-media-slot">{active===0 ? <div className="pe-sprint02">
              <div className="pe-view-switch" aria-label="Vistas de ubicación">
                <button type="button" aria-pressed={territoryView==="aerial"} onClick={()=>setTerritoryView("aerial")}>Vista aérea</button>
                <button type="button" aria-pressed={territoryView==="croquis"} onClick={()=>setTerritoryView("croquis")}>Croquis de ubicación</button>
                <button type="button" aria-pressed={territoryView==="map"} onClick={()=>setTerritoryView("map")}>Mapa regional</button>
              </div>
              {territoryView==="aerial" ? <figure><img src="/hero/hero-01-territorio.webp" alt="Fotografía aérea del Litoral Oeste y el desarrollo Costalinda"/><figcaption>Fotografía original del territorio · Litoral Oeste.</figcaption></figure> : territoryView==="croquis" ? <figure><a href="/hero/croquis-ubicacion.svg" target="_blank" rel="noopener noreferrer" aria-label="Ampliar croquis original"><img src="/hero/croquis-ubicacion.svg" alt="Croquis de ubicación original: ruta costera desde el aeropuerto de Maiquetía hasta Costalinda II, 22 km aproximadamente"/></a><figcaption>Croquis original aportado por el promotor · ruta referencial. <a href="/hero/croquis-ubicacion.svg" target="_blank" rel="noopener noreferrer">Ampliar croquis ↗</a></figcaption></figure> : <figure><a href="/api/mapa-regional" target="_blank" rel="noopener noreferrer" aria-label="Ampliar mapa regional original"><img src="/api/mapa-regional" alt="Vista satelital regional de La Guaira, Catia La Mar, Maiquetía y Caracas"/></a><figcaption>Imagen satelital regional de referencia, aportada por el promotor y presentada sin alteraciones. <a href="/api/mapa-regional" target="_blank" rel="noopener noreferrer">Ampliar mapa ↗</a></figcaption></figure>}
              <div className="pe-sprint-metrics">
                <div><strong>22 km</strong><span>Aeropuerto de Maiquetía</span></div>
                <div><strong>17 km</strong><span>Terminal de Catia La Mar</span></div>
              </div>
              <p className="pe-note">Distancias aproximadas según presentación institucional de Costalinda II, lámina 03; no son mediciones de ruta en tiempo real.</p>
              <a className="pe-map-link" href="https://www.google.com/maps/search/?api=1&query=Punta%20Tarma%2C%20La%20Guaira%2C%20Venezuela" target="_blank" rel="noopener noreferrer">Explorar el entorno en Google Maps ↗</a>
            </div> : active===1 ? <div className="pe-sprint02">
              <div className="pe-view-switch" aria-label="Vistas del Master Plan">
                <button type="button" aria-pressed={planView==="territory"} onClick={()=>setPlanView("territory")}>Territorio existente</button>
                <button type="button" aria-pressed={planView==="vision"} onClick={()=>setPlanView("vision")}>Visión conceptual</button>
              </div>
              <figure><img src={planView==="territory"?"/hero/hero-01-territorio.webp":"/hero/hero-04-voluntades.webp"} alt={planView==="territory"?"Fotografía aérea del territorio Costalinda":"Visualización conceptual de edificios y espacios comunitarios"}/><figcaption>{planView==="territory"?"Fotografía original · plataforma territorial de Costalinda.":"Render conceptual · visión de comunidad, no implantación definitiva."}</figcaption></figure>
              <h4>Desarrollo progresivo</h4>
              <ol className="pe-phase-track" aria-label="Cinco etapas previstas del programa">{[1,2,3,4,5].map(n=><li key={n}><strong>{String(n).padStart(2,"0")}</strong><span>Etapa {n}</span></li>)}</ol>
              <p className="pe-note">Esquema de secuencia del programa; no representa ubicación, plazos ni asignación de viviendas por etapa.</p>
              <div className="pe-plan-pillars"><div><ProjectIcon name="home"/><strong>Vivienda</strong><span>Edificios y tipologías</span></div><div><ProjectIcon name="map"/><strong>Infraestructura</strong><span>Vialidad y servicios</span></div><div><ProjectIcon name="tree"/><strong>Comunidad</strong><span>Equipamiento y áreas verdes</span></div></div>
            </div> : active===3 ? <div className="pe-tunnel-images">{[["/api/tunel-obra","Fotografía de obra y encofrados tipo túnel"],["/api/tunel-tecnico","Sistema constructivo tipo túnel · fortalezas y ventajas estructurales"]].map(([src,caption])=><figure key={src}><a href={src} target="_blank" rel="noopener noreferrer" aria-label={"Ampliar "+caption}><img src={src} alt={caption}/></a><figcaption>{caption} · <a href={src} target="_blank" rel="noopener noreferrer">Ampliar imagen ↗</a></figcaption></figure>)}</div> : active===7 ? <figure><img src={pictures[gallery][0]} alt={pictures[gallery][1]}/><figcaption>{pictures[gallery][1]}</figcaption><div className="pe-gallery-controls"><button type="button" onClick={()=>setGallery((gallery+3)%4)}>← Anterior</button><span aria-live="polite">{gallery+1} / 4</span><button type="button" onClick={()=>setGallery((gallery+1)%4)}>Siguiente →</button></div></figure> : "image" in item ? <figure><img src={item.image} alt={item.caption}/><figcaption>{item.caption}</figcaption></figure> : <div className="pe-media-placeholder">Material gráfico pendiente de incorporar.</div>}
            </div>
            {item.rows.length>0 && <div className="pe-data-slot"><table><caption>Indicadores y superficies</caption><tbody>{item.rows.map(([label,value])=><tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table></div>}
            </div>
            {active===3 && <section className="pe-tunnel-details"><h3>Ingeniería y Sistema Constructivo</h3><h4>Confiabilidad estructural, industrialización y control de ejecución</h4><p>El <strong>sistema tipo túnel</strong> integra muros y losas de concreto en una estructura monolítica, favoreciendo rigidez, repetitividad y control constructivo.</p><p>Las edificaciones de <strong>Costalinda I</strong> presentaron un <strong>comportamiento favorable durante los eventos sísmicos de 2026</strong>, antecedente que será complementado con evaluaciones geotécnicas y sismorresistentes para la nueva etapa.</p><p className="pe-note">Antecedente reportado por el promotor; no sustituye una evaluación estructural independiente.</p></section>}
            {"note" in item && active!==3 && <p className="pe-note">{item.note}</p>}
          </> : <div className="detail-stack">
            <article><span className="detail-kicker">EXPERIENCIA</span><h3>Costalinda I demostró capacidad de ejecución.</h3><p>La experiencia previa aporta conocimiento constructivo, operación local y una base tangible sobre la cual evolucionar Costa Tel Aviv.</p></article>
            <article><span className="detail-kicker">TERRITORIO</span><h3>La Guaira y el Litoral Oeste son parte de la propuesta.</h3><p>El proyecto busca que las familias puedan reconstruir su vida sin abandonar sus vínculos, identidad y redes dentro del estado.</p></article>
            <article><span className="detail-kicker">PLATAFORMA</span><h3>Terrenos, infraestructura y desarrollo por etapas.</h3><p>La escala se plantea de manera progresiva, con una plataforma física existente y capacidad para organizar construcción, servicios y comunidad.</p></article>
          </div>}
        </div>
      </DetailModal>
      <style>{`
        .pe-section .pe-grid{width:min(1180px,calc(100% - 64px));grid-template-columns:minmax(0,1.08fr) minmax(0,.92fr);gap:32px clamp(32px,5vw,76px);align-items:center;padding-bottom:clamp(160px,25vh,270px)}
        .pe-section .pe-copy{min-width:0;container-type:inline-size}
        .pe-section .pe-title{font-size:clamp(25px,9.3cqw,64px);line-height:1;letter-spacing:-.06em}
        .pe-section .pe-title span{white-space:nowrap}
        .pe-section .pe-title span:last-child{color:#1659a7}
        .pe-stats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;min-width:0}
        .pe-stat{min-width:0;display:flex;flex-direction:column;align-items:flex-start;gap:9px;padding:clamp(13px,1.6vw,22px);background:rgb(255 255 255 / 86%);border:1px solid #d5dbe1;color:#082b4c}
        .pe-stat svg,.pe-modules svg{color:#1659a7;flex-shrink:0}
        .pe-stat strong{font-family:var(--font-display);font-size:clamp(32px,3.8vw,54px);font-weight:900;line-height:1;letter-spacing:-.045em;white-space:nowrap}
        .pe-stat span{font-size:14px;font-weight:650;line-height:1.3;color:#49647d}
        .pe-note{font-size:13px;line-height:1.5;color:#49647d;margin:8px 0 0}
        .pe-stats>.pe-note{grid-column:1/-1}
        .pe-explorer{grid-column:1/-1;border-top:1px solid #d1d9df;padding-top:22px;min-width:0}
        .pe-explorer>p{font-size:13px;font-weight:800;letter-spacing:.06em;margin:0 0 14px}
        .pe-modules{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
        .pe-modules button{display:flex;align-items:center;justify-content:flex-start;gap:10px;min-width:0;min-height:64px;padding:12px;border:1px solid #d5dbe1;background:#fff;color:#082b4c;text-align:left;font-size:14px;font-weight:700;cursor:pointer}
        .pe-modules button span:last-child{margin-left:auto;color:#1659a7}
        .pe-modules button:hover,.pe-modules button:focus-visible,.pe-tabs button:focus-visible,.pe-gallery-controls button:focus-visible{outline:2px solid #1659a7;outline-offset:-2px}
        .pe-modal{min-width:0;color:#344659}
        .pe-tunnel-images{display:grid;gap:18px}.pe-tunnel-images figure{margin:0}.pe-tunnel-images img{max-height:none!important;object-fit:contain}
        .pe-tunnel-details{margin:24px 0;color:#344659}.pe-tunnel-details h3{font-size:clamp(22px,3vw,32px);color:#082b4c;font-weight:800}.pe-tunnel-details h4{font-size:18px;color:#1659a7;margin:8px 0}.pe-tunnel-details p{margin:12px 0;line-height:1.6}

        .pe-content-grid{display:grid;grid-template-columns:minmax(0,1.45fr) minmax(0,1fr);gap:20px;align-items:start;margin-top:20px}
        .pe-content-full{grid-template-columns:minmax(0,1fr)}
        .pe-media-slot{min-width:0}.pe-media-slot figure,.pe-media-slot .pe-sprint02{margin-top:0}
        .pe-media-slot figure img{border-radius:8px}
        .pe-data-slot{min-width:0;background:#f2f6fa;border-radius:8px;padding:16px}
        .pe-data-slot table{margin:0;font-size:14px}
        .pe-media-placeholder{min-height:220px;display:grid;place-items:center;padding:24px;background:#f2f6fa;border:1px dashed #b9c9d8;border-radius:8px;color:#49647d;text-align:center}
        .pe-nav-top{display:flex;gap:8px;align-items:center}
        .pe-nav-top>button,.pe-nav-bottom>button{border:1px solid #1659a7;background:white;color:#082b4c;font-weight:800;cursor:pointer;min-height:44px}
        .pe-nav-top>button{border-radius:50%;width:44px;font-size:25px;line-height:1}
        .pe-nav-top>button:last-child,.pe-nav-bottom>button:last-child{background:#082b4c;color:white}
        .pe-nav-top>button:disabled,.pe-nav-bottom>button:disabled{opacity:.35;cursor:default}
        .pe-nav-bottom{flex:0 0 auto;display:flex;align-items:center;justify-content:space-between;gap:12px;margin:8px 20px 16px;padding:12px 16px;background:white;border:1px solid #d5dbe1;border-radius:12px;box-shadow:0 -4px 22px #082b4c18,0 7px 18px #082b4c20;z-index:2}
        .pe-nav-bottom>button{border-radius:8px;padding:9px 16px;font-size:18px}
        .pe-progress{text-align:center;color:#082b4c;font-size:14px}.pe-progress>div{display:flex;justify-content:center}
        .pe-progress button{display:grid;place-items:center;border:0;background:transparent;padding:0;width:18px;height:24px;cursor:pointer}
        .pe-progress button span{width:8px;height:8px;border-radius:50%;background:#aab8c5}.pe-progress button[aria-current=step] span{background:#1659a7;width:11px;height:11px}
        @media(max-width:767px){.pe-content-grid{grid-template-columns:1fr}.pe-nav-bottom{margin:4px 8px max(8px,env(safe-area-inset-bottom));padding:8px;gap:4px}.pe-nav-bottom>button{font-size:13px;padding:8px}.pe-progress button{width:12px}.pe-nav-top>button{width:36px;min-height:36px;font-size:20px}.pe-nav-top{gap:4px}}

        .pe-modal>h3{font-size:clamp(24px,3vw,38px);font-weight:800;line-height:1.15;color:#082b4c;margin:24px 0 12px}
        .pe-modal>p{margin:12px 0;line-height:1.55}
        .pe-tabs{display:flex;flex-wrap:wrap;gap:7px;margin-bottom:24px}
        .pe-tabs button,.pe-gallery-controls button{min-height:44px;border:1px solid #d5dbe1;padding:8px 12px;background:#fff;color:#082b4c;font-size:14px;font-weight:700;cursor:pointer}
        .pe-tabs button[aria-pressed=true]{background:#082b4c;color:#fff;border-color:#082b4c}
        .pe-modal figure{margin:24px 0}
        .pe-modal figure img{display:block;width:100%;height:auto;max-height:480px;object-fit:contain;background:#f2f6fa}
        .pe-modal figcaption{font-size:13px;color:#49647d;margin-top:8px}
        .pe-modal table{width:100%;table-layout:fixed;border-collapse:collapse;margin:24px 0;font-size:16px}
        .pe-modal caption{text-align:left;font-weight:800;color:#082b4c;padding-bottom:10px}
        .pe-modal th,.pe-modal td{text-align:left;vertical-align:top;padding:12px 8px;border-bottom:1px solid #d5dbe1;overflow-wrap:anywhere}
        .pe-modal th{width:44%;font-weight:700;color:#082b4c}
        .pe-gallery-controls{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:24px;padding-top:12px;border-top:1px solid #d5dbe1;font-size:13px}
        .pe-gallery-controls button:disabled{opacity:.45;cursor:default}
        .pe-sprint02{min-width:0;margin-top:20px}
        .pe-sprint02 .pe-view-switch{display:flex;flex-wrap:wrap;gap:8px}
        .pe-sprint02 .pe-view-switch button{min-height:44px;padding:9px 14px;border:1px solid #d5dbe1;background:#fff;color:#082b4c;font-weight:700;font-size:14px;cursor:pointer}
        .pe-sprint02 .pe-view-switch button[aria-pressed=true]{background:#082b4c;color:#fff;border-color:#082b4c}
        .pe-sprint02 button:focus-visible,.pe-sprint02 a:focus-visible{outline:2px solid #1659a7;outline-offset:3px}
        .pe-sprint02 figure{margin:12px 0 20px}
        .pe-sprint02 figure iframe{display:block;width:100%;height:clamp(260px,45vh,420px);border:1px solid #d5dbe1}
        .pe-sprint-metrics{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
        .pe-sprint-metrics>div,.pe-plan-pillars>div{display:flex;flex-direction:column;gap:6px;min-width:0;padding:14px;background:#f2f6fa;border:1px solid #d5dbe1}
        .pe-sprint-metrics strong{font-size:clamp(28px,5vw,44px);line-height:1;color:#082b4c}
        .pe-sprint-metrics span,.pe-plan-pillars span{font-size:13px;color:#49647d;line-height:1.4}
        .pe-map-link{display:inline-flex;align-items:center;min-height:44px;margin-top:10px;color:#1659a7;font-size:14px;font-weight:800;text-decoration:underline;text-underline-offset:4px}
        .pe-sprint02 h4{font-size:20px;color:#082b4c;margin:20px 0 12px}
        .pe-phase-track{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;list-style:none;padding:0;margin:0}
        .pe-phase-track li{display:flex;flex-direction:column;gap:4px;padding:10px 6px;border-top:3px solid #1659a7;background:#f2f6fa;text-align:center;color:#082b4c}
        .pe-phase-track strong{font-size:clamp(20px,3vw,32px);line-height:1}
        .pe-phase-track span{font-size:12px;line-height:1.3}
        .pe-plan-pillars{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:18px}
        .pe-plan-pillars strong{color:#082b4c;font-size:14px;overflow-wrap:anywhere}
        .pe-plan-pillars svg{color:#1659a7}
        @media(max-width:480px){.pe-plan-pillars{grid-template-columns:1fr}.pe-sprint02 .pe-view-switch button{flex:1 1 120px}.pe-phase-track li{padding:8px 2px}.pe-phase-track span{font-size:11px}}
        @media(max-width:1000px){.pe-section .pe-grid{grid-template-columns:minmax(0,1fr);width:calc(100% - 40px);gap:24px}.pe-section .pe-copy{max-width:none}.pe-section .pe-title{font-size:clamp(28px,9.3cqw,76px)}.pe-stat strong{font-size:clamp(34px,6vw,54px)}}
        @media(max-width:767px){.pe-section .pe-grid{width:calc(100% - 36px);padding-top:112px;padding-bottom:180px;gap:24px}.pe-section .pe-title{font-size:clamp(25px,9.3cqw,54px)}.pe-stat{padding:14px 12px;gap:7px}.pe-stat strong{font-size:clamp(28px,8vw,42px)}.pe-stat span{font-size:13px}.pe-modules{grid-template-columns:repeat(2,minmax(0,1fr))}.pe-modules button{min-height:64px;font-size:13px;padding:10px;gap:7px}.pe-modules svg{width:22px;height:22px}.pe-modal table{font-size:14px}.pe-tabs button{font-size:13px;padding:7px 9px}.pe-modal .pe-note{font-size:13px}}
      `}</style>
    </section>
  );
}
