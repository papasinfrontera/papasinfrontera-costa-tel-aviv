"use client";

import { useEffect, useRef, useState } from "react";
import { ProjectMediaViewer, type ProjectMedia } from "@/components/ProjectMediaViewer";
import { buildingPhotos } from "@/data/project-buildings";
import { galleryDestination } from "@/data/gallery-navigation";
import { DetailModal } from "@/components/DetailModal";

const urbanEquipmentTotal = "10.746 m²";

const stats = [
  { value: "1.020", label: "Viviendas", icon: "home" },
  { value: "34", label: "Edificios", icon: "building" },
  { value: "5", label: "Etapas", icon: "layers" },
  { value: "13,74 ha", label: "Superficie del terreno", icon: "map" },
  { value: "52 m²", label: "Vivienda tipo aprox.", icon: "ruler" },
  { value: urbanEquipmentTotal, label: "Equipamiento urbano proyectado", icon: "tree" },
] as const;

const modules = [
  { label: "Ubicación", icon: "pin", lead: "La Guaira. Un territorio para permanecer.", body: "Costa Tel Aviv se proyecta sobre la plataforma Costalinda, en Punta Tarma, Litoral Oeste de La Guaira. La conexión con Catia La Mar y Maiquetía permite vincular vivienda, servicios y oportunidades dentro del propio estado.", rows: [["Estado","La Guaira · Venezuela"],["Sector","Punta Tarma · Urb. Costalinda"],["Acceso","Carretera Arrecife–Oricao"],["Aeropuerto Internacional de Maiquetía","22 km aprox."],["Terminal de Catia La Mar","17 km aprox."],["Terreno proyectado","13,74 ha · 137.410 m²"]], image: "/hero/hero-01-territorio.webp", caption: "Fotografía aérea del territorio Costalinda." },
  { label: "Master Plan", icon: "layers", lead: "Una comunidad que crece por etapas.", body: "El alcance proyectado de Costa Tel Aviv organiza vivienda, infraestructura, vialidad y equipamiento comunitario en un desarrollo progresivo. La experiencia previa de Costalinda constituye su plataforma física.", rows: [["Viviendas proyectadas","1.020"],["Edificios proyectados","34 × 30 viviendas"],["Etapas del programa","5 · distribución por validar"],["Superficie territorial","13,74 ha / 137.410 m²"],["Área habitacional indicativa","53.040 m² (1.020 × 52 m²)"],["Estacionamientos estimados","510 · 1 por cada 2 viviendas"],["Vialidad, áreas verdes y equipamiento","Superficies pendientes de implantación"]], image: "/hero/hero-04-voluntades.webp", caption: "Visualización conceptual de la comunidad; no es un plano de implantación aprobado.", note: "Estacionamientos previstos según el criterio de un puesto por cada dos viviendas; superficies y anteproyecto sujetos a validación técnica. Las cinco etapas del programa no equivalen a las etapas históricas de Costalinda." },
  { label: "Geología y suelo", icon: "mountain", lead: "Construir sobre bases sólidas.", body: "Los antecedentes geológicos y geotécnicos de 2007 aportan una referencia favorable para las fundaciones directas en los sectores investigados.", rows: [], image: "/hero/hero-01-territorio.webp", caption: "Fotografía aérea del territorio Costalinda; no corresponde a un registro de perforaciones." },
  { label: "Sistema constructivo", icon: "helmet", lead: "Experiencia constructiva y producción seriada.", body: "La documentación conceptual de Costalinda identifica el sistema túnel de concreto armado como una solución repetitiva para construcción seriada.", rows: [["Sistema","Túnel de concreto armado"],["Antecedente","Costalinda I: 280 viviendas ejecutadas"],["Cálculo estructural","Por validar para el alcance definitivo"]], note: "Las fotografías de obra, detalles de encofrado y especificaciones estructurales se incorporarán cuando estén validados." },
  { label: "Edificios", icon: "building", lead: "Una escala arquitectónica repetible.", body: "La experiencia previa aporta conocimiento constructivo, operación local y una base tangible sobre la cual evolucionar Costa Tel Aviv.", rows: [["Dimensiones del edificio","20,62 × 18 m"],["Niveles","5 · PB + 4"],["Apartamentos por planta","6"],["Apartamentos por edificio","30"],["Apartamentos 1, 2, 5 y 6","52,44 m² c/u"],["Apartamentos 3 y 4","51,36 m² c/u"],["Edificios proyectados","34"],["Total proyectado","1.020 viviendas"]], image: "/hero/hero-04-voluntades.webp", caption: "Perspectiva conceptual; no representa un corte constructivo certificado.", note: "Planta tipo y fachada interna aportadas por el promotor. Cálculo definitivo de superficies y validación técnica pendientes." },
  { label: "Viviendas", icon: "home", lead: "Espacios para vivir y permanecer.", body: "Las tipologías de referencia documentadas son de 51,36 m² y 52,44 m². La vivienda tipo se comunica de manera aproximada como 52 m².", rows: [["Tipología referencial A","51,36 m²"],["Tipología referencial B","52,44 m²"],["Vivienda tipo","52 m² aprox."],["Área habitacional indicativa","53.040 m² (1.020 × 52 m²)"]], note: "La superficie indicativa no es área bruta construida ni un cómputo definitivo. Plantas y distribución por tipología pendientes de validación." },
  { label: "Terreno", icon: "map", lead: "La base territorial del proyecto.", body: "", rows: [], image: "/hero/hero-01-territorio.webp", caption: "Vista aérea de los terrenos provenientes de la histórica Hacienda Tarma Abajo, Litoral Oeste de La Guaira." },
  { label: "Galería", icon: "image", lead: "Del territorio a la visión de comunidad.", body: "Fotografías reales de vialidad, playas, entorno residencial, topografía e instalaciones, junto con vistas territoriales y visualizaciones conceptuales del proyecto.", rows: [], image: "/hero/hero-01-territorio.webp", caption: "Vista aérea del territorio." },
  { label: "Equipamiento Urbano", icon: "tree", lead: "Espacios para una comunidad integral.", body: "Propuesta preliminar de superficies estimadas, basada en el anteproyecto urbanístico.", rows: [["Faro","600 m²"],["Plaza Faro","2.448 m²"],["Centro Cívico","2.500 m²"],["Plaza Centro Cívico","450 m²"],["Caminerías recreativas","650 m²"],["Canchas deportivas","2.448 m²"],["Áreas de recreación","1.650 m²"],["Total estimado",urbanEquipmentTotal]], note: "Superficies referenciales sujetas a revisión y validación técnica. No incluidas en el presupuesto habitacional actual. Su eventual ejecución dependerá de la disponibilidad efectiva del fondo remanente final." },
  { label: "Infraestructura y servicios", icon: "layers", lead: "Una plataforma de servicios para el desarrollo.", body: "El proyecto aprovecha infraestructura existente de Costalinda y plantea su ampliación progresiva conforme a las necesidades del anteproyecto.", rows: [["Abastecimiento de agua","Acueducto propio existente, reportado por el promotor"],["Potabilización","Planta existente · capacidad referencial 200.000 L/día"],["Almacenamiento de agua","700.000 L · capacidad referencial"],["Electricidad","Infraestructura de alta tensión existente, sujeta a verificación y ampliación"],["Vialidad","Accesos existentes y vialidad interna propuesta"],["Saneamiento y demás redes","Diseño, capacidad y conexiones definitivas por validar"]], note: "Datos de infraestructura referenciales reportados por el promotor. Operatividad, suficiencia para el conjunto, permisos y ampliaciones sujetos a evaluación técnica y validación de los prestadores correspondientes." },
] as const;

const explorerOrder = [-1,6,0,1,8,9,2,3,4,5,7] as const;
const masterEditorial = [["TERRITORIO EXISTENTE","Una plataforma para construir el futuro.","Ubicación estratégica e infraestructura existente.","Costa Tel Aviv se desarrolla sobre la plataforma territorial de Costalinda, en el Litoral Oeste de La Guaira, aprovechando su localización, infraestructura y experiencia constructiva."],["MASTER PLAN GENERAL","Cinco etapas. Una sola visión.","Planificación integral del territorio.","Una propuesta urbanística que integra vivienda, vialidad, servicios, espacios públicos y equipamiento comunitario en cinco etapas de desarrollo."],["ETAPA 1","El comienzo de una nueva comunidad.","6 edificios · 180 viviendas.","Primera implantación residencial, organizada sobre una plataforma que integra accesos, estacionamientos, servicios y áreas verdes."],["ETAPAS 2, 3 Y 4","El corazón de Costa Tel Aviv.","18 edificios · 540 viviendas.","El núcleo central del proyecto integra el desarrollo residencial con el Centro Cívico, la Plaza de los Voluntarios, el Faro, el Museo de la Vida y las áreas deportivas y recreativas."],["ETAPA 5","La consolidación del desarrollo.","10 edificios · 300 viviendas.","Última fase de expansión residencial, que completa el programa habitacional mediante una propuesta de integración urbana, vialidad y paisajismo."],["VISIÓN INTEGRAL","Una comunidad. Un futuro compartido.","5 etapas · 34 edificios · 1.020 viviendas.","Visualización conceptual del desarrollo terminado, donde la vivienda, la naturaleza y los espacios de encuentro convergen en una nueva comunidad."]];
const masterViews = [
 {src:"/hero/hero-01-territorio.webp",label:"Territorio existente",caption:"Fotografía original del territorio.",title:"Territorio existente",subtitle:"Plataforma territorial de Costalinda, Litoral Oeste de La Guaira.",rows:[["Superficie territorial","13,74 ha · 137.410 m²"],["Etapas previstas","5"],["Edificios proyectados","34"],["Viviendas proyectadas","1.020"]]},
 {src:"/hero/master-plan-implantacion-territorial.webp",label:"Master Plan general",caption:"Implantación territorial · anteproyecto urbanístico.",title:"Master Plan general",subtitle:"Distribución territorial de las cinco etapas del desarrollo.",rows:[["Etapas","5"],["Edificios proyectados","34"],["Viviendas proyectadas","1.020"],["Estacionamientos previstos","510"],["Etapa 1","180 viviendas"],["Etapas 2, 3 y 4","540 viviendas"],["Etapa 5","300 viviendas"]]},
 {src:"/hero/originals/etapa-1.png",label:"Etapa 1",caption:"Plano original de implantación.",title:"Etapa 1",subtitle:"Primera fase del desarrollo residencial.",rows:[["Edificios","6 · 01–06"],["Viviendas","180"],["Estacionamientos previstos","90"],["Área del predio según lámina","33.327 m²"],["Área de implantación según lámina","27.117 m²"]]},
 {src:"/hero/originals/etapas-2-3-4.png",label:"Etapas 2, 3 y 4",caption:"Plano original de implantación conjunta.",title:"Etapas 2, 3 y 4",subtitle:"Desarrollo residencial y núcleo cívico comunitario.",rows:[["Edificios","18 · 07–24"],["Viviendas","540"],["Viviendas por etapa","180"],["Estacionamientos previstos","270"],["Equipamiento","Centro Cívico, plaza, Faro y espacios recreativos"]]},
 {src:"/hero/originals/etapa-5.png",label:"Etapa 5",caption:"Plano original de la etapa final.",title:"Etapa 5",subtitle:"Expansión final del desarrollo residencial.",rows:[["Edificios","10 · 25–34"],["Viviendas","300"],["Estacionamientos previstos","150"]]},
 {src:"/hero/hero-04-voluntades.webp",label:"Render · Visión integral",caption:"Render conceptual de comunidad; no constituye un plano integrado de implantación.",title:"Visión integral",subtitle:"Programa completo de desarrollo en cinco etapas.",rows:[["Etapas","5"],["Edificios proyectados","34"],["Viviendas proyectadas","1.020"],["Estacionamientos previstos","510"],["Etapa 1","180 viviendas"],["Etapas 2, 3 y 4","540 viviendas"],["Etapa 5","300 viviendas"]]}
];

const masterMedia: ProjectMedia[] = masterViews.map(view=>({...view,alt:view.label}));

const mediaByModule: Partial<Record<number, readonly ProjectMedia[]>> = {
 0:[{src:"/hero/croquis-ubicacion.svg",label:"Croquis de ubicación",caption:"Croquis original aportado por el promotor · ruta referencial."},{src:"/hero/originals/mapa-regional.png",label:"Mapa regional",caption:"Imagen satelital regional de referencia, presentada sin alteraciones."},{src:"/hero/hero-01-territorio.webp",label:"Vista aérea",caption:"Fotografía original del territorio · Litoral Oeste."}],
 1:masterViews,
 3:[{src:"/hero/originals/tunel-obra.png",label:"Equipos y encofrados",caption:"Fotografía de obra y encofrados tipo túnel"},{src:"/hero/originals/tunel-tecnico.png",label:"Sistema túnel",caption:"Sistema constructivo tipo túnel · fortalezas y ventajas estructurales"}],
 4:[{src:"/hero/originals/planta-edificio.png",label:"Planta tipo",caption:"Plano de planta tipo · seis apartamentos por nivel."},{src:"/hero/originals/fachada-interna.png",label:"Fachada interna",caption:"Plano de fachada interna · escala indicada 1:50."},{src:"/hero/originals/edificios-perspectiva.png",label:"Render · Perspectiva",caption:"Render arquitectónico conceptual."},{src:"/hero/hero-04-voluntades.webp",label:"Render · Conjunto",caption:"Render conceptual del conjunto residencial."}],
 7:[{src:"/hero/hero-01-territorio.webp",label:"Territorio",caption:"Vista aérea del territorio"},{src:"/hero/hero-02-faro.webp",label:"Render · Faro-Museo",caption:"Render conceptual del Faro-Museo."},{src:"/hero/hero-03-comunidad.webp",label:"Render · Comunidad",caption:"Render conceptual de vida comunitaria."},{src:"/hero/hero-04-voluntades.webp",label:"Render · Encuentro",caption:"Render conceptual de espacios de encuentro."}]
};

const vialidadMedia: ProjectMedia[] = ["01","04","05","07","08","13","14","17","18","21","27","31"].map(n=>({src:`/hero/galeria/01-vialidad/vialidad_y_accesos_foto_${n}.webp`,label:`Vialidad y accesos · ${n}`,caption:"Fotografía real aportada por el promotor."}));

const playasMedia: ProjectMedia[] = ["02","10","12","33","35","42","43","44"].map(n=>({src:`/hero/galeria/02-playas/playas_y_litoral_foto_${n}.webp`,label:`Playas y litoral · ${n}`,caption:"Fotografía real aportada por el promotor."}));

const entornoMedia: ProjectMedia[] = ["03","11","16","23","24","28","29","39","40"].map(n=>({src:`/hero/galeria/04-entorno/entorno_residencial_y_vistas_foto_${n}.webp`,label:`Entorno residencial y vistas · ${n}`,caption:"Fotografía real aportada por el promotor."}));
const topografiaMedia: ProjectMedia[] = ["09","30"].map(n=>({src:`/hero/galeria/05-topografia/topografia_y_terrenos_foto_${n}.webp`,label:`Topografía y terrenos · ${n}`,caption:"Fotografía real aportada por el promotor."}));
const instalacionesMedia: ProjectMedia[] = ["41","45"].map(n=>({src:`/hero/galeria/06-instalaciones/instalaciones_y_accesos_foto_${n}.webp`,label:`Instalaciones y accesos · ${n}`,caption:"Fotografía real aportada por el promotor."}));

const galleryGroups = [
  { id:"vialidad", label:"Vialidad", images:vialidadMedia },
  { id:"playas", label:"Playas", images:playasMedia },
  { id:"entorno", label:"Entorno", images:entornoMedia },
  { id:"topografia", label:"Topografía", images:topografiaMedia },
  { id:"instalaciones", label:"Instalaciones", images:instalacionesMedia },
  { id:"conceptual", label:"Renders", images:mediaByModule[7]! },
  { id:"edificios", label:"Edificios", images:buildingPhotos },
] as const;
type GalleryGroup = (typeof galleryGroups)[number]["id"];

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
  const [masterIndex,setMasterIndex]=useState(0);
  const [galleryGroup,setGalleryGroup]=useState<GalleryGroup>("vialidad");
  const [galleryIndex,setGalleryIndex]=useState(0);
  const categoryStrip=useRef<HTMLDivElement>(null);
  const [buildingGroup,setBuildingGroup]=useState<"photos"|"technical">("photos");
  const galleryPosition=galleryGroups.findIndex(group=>group.id===galleryGroup);
  const currentGallery=galleryGroups[galleryPosition];
  const gallerySizes=galleryGroups.map(group=>group.images.length);
  const backPhoto=galleryDestination(gallerySizes,galleryPosition,galleryIndex,-1);
  const forwardPhoto=galleryDestination(gallerySizes,galleryPosition,galleryIndex,1);
  function chooseGallery(group:GalleryGroup,index=0){setGalleryGroup(group);setGalleryIndex(index);}
  function stepGallery(delta:-1|1){const destination=galleryDestination(gallerySizes,galleryPosition,galleryIndex,delta);if(destination)chooseGallery(galleryGroups[destination.group].id,destination.index);}
  const masterView=masterViews[masterIndex];
  useEffect(()=>{
    const strip=categoryStrip.current,selected=strip?.querySelector<HTMLButtonElement>('[aria-pressed="true"]');
    if(!strip||!selected)return;
    const bounds=strip.getBoundingClientRect(),item=selected.getBoundingClientRect();
    if(item.left<bounds.left||item.right>bounds.right)
      strip.scrollLeft+=item.left-bounds.left-(bounds.width-item.width)/2;
  },[active,galleryGroup]);
  const item = active !== null && active >= 0 ? modules[active] : null;
  function select(index:number) { setMasterIndex(0); chooseGallery("vialidad"); setBuildingGroup("photos"); setActive(index); }
  useEffect(()=>{const handler=(e:Event)=>{const d=(e as CustomEvent).detail;if(d?.target!=="project"||!explorerOrder.some(i=>i===d.index))return;setMasterIndex(d.index===1&&Number.isInteger(d.view)&&d.view>=0&&d.view<masterViews.length?d.view:0);chooseGallery("vialidad");setBuildingGroup("photos");setActive(d.index);};window.addEventListener("cta-footer-navigation",handler);return()=>window.removeEventListener("cta-footer-navigation",handler);},[]);
  const position = explorerOrder.findIndex(index=>index===(active??-1));
  const previous = () => select(explorerOrder[Math.max(0,position-1)]);
  const next = () => select(explorerOrder[Math.min(explorerOrder.length-1,position+1)]);
  const navButtons = (top:boolean) => <nav className={top?"pe-nav-top":"pe-nav-bottom"} aria-label={top?"Navegación superior":"Navegación inferior"}><button type="button" aria-label="Sección anterior" disabled={active===-1} onClick={previous}>←{!top&&<span> Anterior</span>}</button>{!top&&<div className="pe-progress"><strong aria-live="polite">Sección {position+1} / {explorerOrder.length}</strong><div aria-label="Seleccionar ficha">{explorerOrder.map(index=><button key={index} type="button" aria-label={index===-1?"Promotores y trayectoria":modules[index].label} aria-current={active===index?"step":undefined} onClick={()=>select(index)}><span/></button>)}</div></div>}<button type="button" aria-label="Sección siguiente" disabled={position===explorerOrder.length-1} onClick={next}>{!top&&<span>Siguiente </span>}→</button></nav>;
  return (
    <section id="reality" className="reality-section pe-section">
      <div className="reality-grid pe-grid">
        <div className="reality-copy pe-copy">
          <p className="section-index section-index--dark">04 / PROYECTO Y EXPERIENCIA</p>
          <h2 className="reality-title pe-title">
            <span>BASES SÓLIDAS.</span>
            <span>UNA GRAN VISIÓN.</span>
            <span>UN FUTURO POSIBLE.</span>
          </h2>
          <p className="reality-lead">Trayectoria empresarial, experiencia constructiva, infraestructura existente y planificación técnica al servicio de una nueva comunidad en La Guaira.</p>
          <button type="button" className="story-link story-link--dark" onClick={() => select(-1)} aria-haspopup="dialog">EXPLORAR EL PROYECTO <span aria-hidden="true">+</span></button>
          <button type="button" className="volunteer-inline-cta" data-volunteer-cta="project" aria-haspopup="dialog" aria-controls="volunteer-dialog">APORTAR CAPACIDADES AL PROYECTO <span aria-hidden="true">→</span></button>
          <button type="button" className="pe-promoter-link" onClick={()=>select(-1)} aria-haspopup="dialog"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V4h8v3M3 13h18M10 13v3h4v-3"/></svg><span><strong>PROMOTORES Y TRAYECTORIA</strong><small>Más de seis décadas. Dos generaciones.</small></span><span aria-hidden="true">↗</span></button>
        </div>
        <div className="pe-stats" aria-label="Indicadores del proyecto">
          {stats.map(stat => <article className={"pe-stat"+(stat.icon==="tree"?" pe-stat--equipment":"")} key={stat.label}><ProjectIcon name={stat.icon}/><strong>{stat.value}</strong><span>{stat.label}</span></article>)}
          <p className="pe-note">Alcance proyectado · cifras referenciales sujetas a validación técnica.</p>
        </div>
        <nav className="pe-explorer" aria-label="Dimensiones del proyecto">
          <p>DESCUBRE CADA DIMENSIÓN DEL PROYECTO</p>
          <div className="pe-modules">
            {explorerOrder.filter(index=>index!==-1).map(index=>{const module=modules[index];return <button type="button" key={module.label} onClick={()=>select(index)} aria-haspopup="dialog"><ProjectIcon name={module.icon}/><span>{module.label}</span><span aria-hidden="true">↗</span></button>})}
          </div>
        </nav>
      </div>
      <div className="reality-landscape" aria-hidden="true">
        <div className="reality-sun"/><div className="reality-ridge reality-ridge--back"/><div className="reality-ridge reality-ridge--front"/><div className="reality-water"/>
      </div>
      <DetailModal id="project-explorer" compact section="04 · PROYECTO Y EXPERIENCIA" open={active!==null} title={item?.label ?? "Promotores y trayectoria"} onClose={()=>setActive(null)} footer={navButtons(false)} titleActions={<nav className="pe-section-picker" aria-label="Módulos del proyecto">
            <label htmlFor="pe-section-select">Secciones</label>
            <select id="pe-section-select" value={active??-1} onChange={e=>select(Number(e.target.value))}>
              {explorerOrder.map(index=><option key={index} value={index}>{index===-1?"Promotores y trayectoria":modules[index].label}</option>)}
            </select>
          </nav>}>
        <div className={"pe-modal"+(active===7?" pe-gallery":active===4?" pe-buildings":active===5?" pe-housing":active===1?" pe-master-plan":"")}>

          {item ? <>
            {active===1 ? <div className="pe-master-selector"><label htmlFor="pe-master-select">Vista del plan</label><select id="pe-master-select" value={masterIndex} onChange={e=>setMasterIndex(Number(e.target.value))}>{masterViews.map((view,i)=><option key={view.label} value={i}>{String(i+1).padStart(2,"0")} · {view.label}</option>)}</select></div> : active===7 ? <p className="pe-gallery-description">Fotografías reales del entorno y los edificios, vistas territoriales y renders conceptuales.</p> : <><h3>{item.lead}</h3>{active!==6&&<p>{item.body}</p>}</>}
            <div className={"pe-content-grid"+(item.rows.length===0||active===8||active===9?" pe-content-full":"")}>
            {active!==8&&active!==9&&<div className="pe-media-slot">{active===0 ? <div className="pe-sprint02">
              <ProjectMediaViewer key="location" images={mediaByModule[0]!} quickNavigation technical/>
              <div className="pe-sprint-metrics">
                <div><strong>22 km</strong><span>Aeropuerto de Maiquetía</span></div>
                <div><strong>17 km</strong><span>Terminal de Catia La Mar</span></div>
              </div>
              <p className="pe-note">Distancias aproximadas según presentación institucional de Costalinda II, lámina 03; no son mediciones de ruta en tiempo real.</p>
              <a className="pe-map-link" href="https://www.google.com/maps/search/?api=1&query=Punta%20Tarma%2C%20La%20Guaira%2C%20Venezuela" target="_blank" rel="noopener noreferrer">Explorar el entorno en Google Maps ↗</a>
            </div> : active===1 ? <div className="pe-sprint02">
              
              
              <ProjectMediaViewer images={masterMedia} category={masterView.label} numeric quickNavigation technical navigation={{
                index:masterIndex,choose:setMasterIndex,step:delta=>setMasterIndex(i=>Math.max(0,Math.min(masterViews.length-1,i+delta))),
                canPrevious:masterIndex>0,canNext:masterIndex<masterViews.length-1,
                previousLabel:"Vista anterior",nextLabel:"Vista siguiente"
              }}/>
              <div className="pe-master-editorial" aria-live="polite"><h3>{masterEditorial[masterIndex][1]}</h3><h4>{masterEditorial[masterIndex][2]}</h4><p>{masterEditorial[masterIndex][3]}</p></div>
            </div> : active===7 ? <div className="pe-gallery-content">
              <div ref={categoryStrip} className="pe-category-strip" aria-label="Categorías de galería">
                {galleryGroups.map(group=><button type="button" key={group.id} aria-pressed={galleryGroup===group.id} onClick={()=>chooseGallery(group.id)}>{group.label} ({group.images.length})</button>)}
              </div>
              <ProjectMediaViewer key="gallery" images={currentGallery.images} category={currentGallery.label} numeric quickNavigation navigation={{
                index:galleryIndex,choose:setGalleryIndex,step:stepGallery,canPrevious:!!backPhoto,canNext:!!forwardPhoto,
                previousLabel:backPhoto&&backPhoto.group!==galleryPosition?"Anterior · "+galleryGroups[backPhoto.group].label:undefined,
                nextLabel:forwardPhoto&&forwardPhoto.group!==galleryPosition?"Siguiente · "+galleryGroups[forwardPhoto.group].label:undefined
              }}/>
            </div> : active===4 ? <div className="pe-building-media">
              <div className="pe-category-strip" aria-label="Material de edificios">
                <button type="button" aria-pressed={buildingGroup==="photos"} onClick={()=>setBuildingGroup("photos")}>Fotografías ({buildingPhotos.length})</button>
                <button type="button" aria-pressed={buildingGroup==="technical"} onClick={()=>setBuildingGroup("technical")}>Planos y renders ({mediaByModule[4]!.length})</button>
              </div>
              {buildingGroup==="photos" ? <ProjectMediaViewer key="buildings-photos" images={buildingPhotos} category="Edificios" numeric quickNavigation/> : <ProjectMediaViewer key="buildings-technical" images={mediaByModule[4]!} quickNavigation technical/>}
            </div> : active===5 ? <ProjectMediaViewer key="housing-photos" images={buildingPhotos} category="Viviendas" numeric quickNavigation/> : <ProjectMediaViewer key={active} quickNavigation technical images={mediaByModule[active??-1]??("image" in item?[{src:item.image,label:item.label,caption:item.caption}]:[])}/>}

            </div>}
            {item.rows.length>0 && <div className="pe-data-slot"><table><caption>{active===1?"Datos de la etapa / vista":active===8?"Cuadro de superficies · Propuesta preliminar":"Indicadores y superficies"}</caption><tbody>{(active===1?masterView.rows:item.rows).map(([label,value])=><tr key={label} style={active===8&&label==="Total estimado"?{fontWeight:800,color:"#082b4c"}:undefined}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table>{active===3 && <section className="pe-tunnel-details"><h3>Ingeniería y Sistema Constructivo</h3><h4>Confiabilidad estructural, industrialización y control de ejecución</h4><p>El <strong>sistema tipo túnel</strong> integra muros y losas de concreto en una estructura monolítica, favoreciendo rigidez, repetitividad y control constructivo.</p><p>Las edificaciones de <strong>Costalinda I</strong> presentaron un <strong>comportamiento favorable durante los eventos sísmicos de 2026</strong>, antecedente que será complementado con evaluaciones geotécnicas y sismorresistentes para la nueva etapa.</p><p className="pe-note">Antecedente reportado por el promotor; no sustituye una evaluación estructural independiente.</p></section>}</div>}
            </div>
            {active===2 && <section className="pe-land-editorial" lang="es">
              <div className="pe-geotech-metrics">{[["15","Perforaciones exploratorias"],["96 m","Perforación acumulada"],["10 m","Profundidad máxima"],["10,7–18 kg/cm²","Capacidad portante calculada según condiciones de fundación"],["3,0","Factor de seguridad del estudio"],["2007","Año de investigación geotécnica"]].map(([value,label])=><div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>
              <article className="pe-promoter-document"><span className="detail-kicker">GEOLOGÍA · GEOTECNIA · FUNDACIONES</span><h3>Solidez geológica y respaldo técnico</h3>
              <p>Según los antecedentes del estudio geotécnico suministrados por la promotora, la investigación identificó materiales de origen rocoso de la Formación Las Brisas, predominantemente esquistos micáceo-sericíticos meteorizados y fracturados, con compacidad media a muy densa y condiciones calificadas de buenas a excelentes para fundaciones directas en los sectores estudiados.</p>
              <p>Las perforaciones exploratorias, ensayos de penetración estándar (SPT) y análisis de laboratorio sustentaron recomendaciones de losas de fundación directa para edificaciones residenciales de cinco niveles. Estos resultados históricos deberán complementarse y validarse para cada nueva etapa.</p>
              <h4>Comportamiento sísmico observado</h4><p>Según las observaciones reportadas por la promotora tras los eventos sísmicos del 24 de junio de 2026, no se reportaron daños visibles en las edificaciones existentes de Costalinda ni en la infraestructura del entorno inmediato observado. Este antecedente no sustituye una inspección estructural especializada ni certifica el comportamiento futuro de las edificaciones.</p>
              <p className="pe-promoter-conclusion"><strong>Referencia técnica:</strong> Estudio geotécnico del Complejo Habitacional Costalinda 2007, Ing. Geólogo Oduardo Rojas Carrillo, C.I.V. 44.644, 22 de junio de 2007. Datos suministrados por la promotora, pendientes de cotejo con el informe original.</p></article>
            </section>}
            {active===6 && <section className="pe-land-editorial" lang="es">
              <div className="pe-land-metrics"><div><strong>137.410 m²</strong><span>Superficie territorial</span></div><div><strong>13,74 ha</strong><span>Extensión total</span></div></div>
              <article className="pe-promoter-document"><span className="detail-kicker">PATRIMONIO · TERRITORIO · DESARROLLO</span><h3>Una base territorial sólida para construir el futuro.</h3>
              <p>El proyecto Costa Tel Aviv se desarrolla sobre una superficie total de 137.410 m², equivalentes a 13,74 hectáreas, conformada por terrenos provenientes de la histórica Hacienda Tarma Abajo, ubicada en el Litoral Oeste del estado La Guaira.</p>
              <p>Estos terrenos cuentan con antecedentes de propiedad, tradición jurídica y posesión que se remontan a la década de 1960, constituyendo la base patrimonial sobre la cual se plantea el desarrollo habitacional y urbanístico.</p>
              <p>El territorio presenta antecedentes de estudios topográficos, geológicos y geotécnicos que constituyen una referencia técnica para la planificación del desarrollo, la evaluación de la estabilidad del terreno y la definición de los sistemas de cimentación, sujetos a su correspondiente actualización y validación.</p>
              <p>La experiencia constructiva del desarrollo habitacional Costalinda I, ejecutado en el mismo entorno territorial, constituye un antecedente relevante para la planificación y evaluación de las nuevas etapas del proyecto.</p>
              <p>Una de las fortalezas de esta plataforma territorial es la existencia de infraestructura previamente desarrollada, incluyendo obras de urbanismo, accesos viales, sistemas de abastecimiento de agua, almacenamiento y potabilización, que representan una base para la ampliación progresiva de los servicios de la futura comunidad.</p>
              <p>La extensión territorial permite proyectar una comunidad residencial integral, organizada en cinco etapas de desarrollo, incorporando viviendas, infraestructura de servicios, vialidad, equipamiento urbano, espacios educativos, deportivos, culturales y recreativos, bajo criterios de aprovechamiento racional del terreno, adaptación topográfica y respeto por su entorno natural.</p>
              <p>La titularidad de los terrenos se encuentra debidamente inscrita en los registros públicos correspondientes del estado La Guaira. Este respaldo jurídico, junto con los antecedentes documentales de la propiedad, la experiencia constructiva previa y la infraestructura existente, constituye una base patrimonial y técnica fundamental para el desarrollo del proyecto Costa Tel Aviv.</p>
              <p className="pe-promoter-conclusion"><strong>Un patrimonio territorial con historia, experiencia constructiva y vocación de futuro, puesto al servicio de una misión humanitaria.</strong></p></article>
            </section>}
            {"note" in item && active!==3 && <p className="pe-note">{item.note}</p>}
          </> : <div className="pe-promoter-wrap">
            <article className="pe-promoter-document" lang="es">
<span className="detail-kicker">PROMOTORES Y TRAYECTORIA</span>
<h3>Experiencia que respalda una gran visión</h3>
<h4>Primera etapa — Un legado empresarial iniciado en los años sesenta</h4>
<p>La trayectoria empresarial que respalda el proyecto Costa Tel Aviv tiene sus raíces en una tradición familiar iniciada en la década de 1960, vinculada a la promoción inmobiliaria, el urbanismo y la construcción en Venezuela.</p>
<p>Este legado, iniciado por el padre de Rafael Domingo Fonseca Idler, empresario y urbanista, fue continuado posteriormente por su hijo, representante de la segunda generación empresarial.</p>
<p>Durante esta primera etapa se participó en la promoción y el desarrollo de importantes proyectos residenciales y turísticos, entre los que destacan Junkolandia, Hotel Casa de Campo, Villa de Izcaragua, Hacienda Mirador de La Lagunita y Coco Mar, entre otros.</p>
<p>Estas experiencias permitieron consolidar amplias capacidades en planificación urbanística, movimiento de tierras, acondicionamiento de terrenos, construcción de carreteras, vialidad, infraestructura y redes de servicios, desarrollando una visión integral de la transformación del territorio y la creación de comunidades.</p>
<h4>Segunda etapa — Evolución y especialización constructiva desde 2007</h4>
<p>A partir de 2007, bajo el liderazgo de Rafael Domingo Fonseca Idler y a través del Complejo Habitacional Costa Linda 2007, C.A., se inició una nueva etapa empresarial orientada al desarrollo habitacional de gran escala y a la incorporación de sistemas industrializados de construcción, particularmente el sistema tipo túnel de concreto armado.</p>
<p>Esta segunda generación dio continuidad al conocimiento acumulado en urbanismo, infraestructura y promoción inmobiliaria, incorporando nuevas tecnologías, metodologías constructivas y capacidades de gestión orientadas a la producción seriada de viviendas y a la eficiencia de los procesos de ejecución.</p>
<p>Entre los antecedentes de esta etapa destaca el desarrollo habitacional Costalinda I, con 280 apartamentos en el Litoral Oeste del estado La Guaira. Asimismo, se cuenta con experiencia especializada en la ejecución de estructuras mediante sistema túnel en los desarrollos habitacionales Mare Abajo, con 1.200 unidades, y Maca Socialista, con 280 unidades.</p>
<p>En conjunto, estas experiencias representan una participación en la ejecución de estructuras correspondientes a 1.760 unidades habitacionales, equivalentes a una superficie habitacional referencial de 133.760 m², en proyectos vinculados tanto al sector público como al privado.</p>
<h4>Capacidad empresarial y articulación de grandes proyectos</h4>
<p>Una de las principales fortalezas consolidadas a lo largo de esta trayectoria generacional es la experiencia y capacidad para estructurar consorcios empresariales destinados a la ejecución de proyectos de gran escala.</p>
<p>Esta capacidad comprende la integración de empresas constructoras, profesionales especializados, equipos multidisciplinarios de ingeniería y arquitectura, maquinaria, tecnologías constructivas, proveedores de materiales, servicios técnicos y capacidades financieras, bajo una estrategia coordinada de planificación, administración y ejecución.</p>
<p>La combinación de experiencia urbanística, promoción inmobiliaria, construcción industrializada y articulación empresarial constituye una plataforma de capacidades para abordar desarrollos habitacionales e infraestructuras de gran dimensión.</p>
<h4>Costa Tel Aviv — La evolución de un legado empresarial</h4>
<p>Costa Tel Aviv representa la evolución de más de seis décadas de tradición empresarial, poniendo la experiencia acumulada durante dos generaciones, el conocimiento técnico y la capacidad de organización al servicio de una nueva comunidad y de una misión humanitaria.</p>
<p>El proyecto no nace de una idea aislada, sino de un legado familiar, una plataforma territorial existente y una trayectoria empresarial que encuentra un nuevo propósito en la transformación social.</p>
<p className="pe-promoter-conclusion"><strong>Más de seis décadas de experiencia. Dos generaciones empresariales. Una nueva visión de futuro.</strong></p>
</article>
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
        .pe-stat--equipment{container-type:inline-size}
        .pe-stat svg,.pe-modules svg{color:#1659a7;flex-shrink:0}
        .pe-stat strong{font-family:var(--font-display);font-size:clamp(32px,3.8vw,54px);font-weight:900;line-height:1;letter-spacing:-.045em;white-space:nowrap}
        .pe-stat.pe-stat--equipment strong{font-size:min(54px,21cqw)}
        .pe-stat span{font-size:14px;font-weight:650;line-height:1.3;color:#49647d}
        .pe-note{font-size:13px;line-height:1.5;color:#49647d;margin:8px 0 0}
        .pe-stats>.pe-note{grid-column:1/-1}
        .pe-explorer{grid-column:1/-1;border-top:1px solid #d1d9df;padding-top:22px;min-width:0}
        .pe-explorer>p{font-size:13px;font-weight:800;letter-spacing:.06em;margin:0 0 14px}
        .pe-modules{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px}
        .pe-modules button{display:flex;align-items:center;justify-content:flex-start;gap:8px;min-width:0;min-height:58px;padding:10px;border:1px solid #d5dbe1;background:#fff;color:#082b4c;text-align:left;font-size:14px;font-weight:700;cursor:pointer}
        .pe-modules button span:nth-child(2){min-width:0;overflow-wrap:anywhere}.pe-modules button span:last-child{margin-left:auto;color:#1659a7}
        .pe-modules button:hover,.pe-modules button:focus-visible,.pe-tabs button:focus-visible,.pe-gallery-controls button:focus-visible{outline:2px solid #1659a7;outline-offset:-2px}
        .pe-modal{min-width:0;color:#344659}
        .pe-section-picker{display:flex;align-items:center;gap:10px;margin:0 0 10px;font-size:13px;color:#49647d}
        .pe-section-picker label{font-weight:800;color:#082b4c}
        .pe-section-picker select{min-width:0;max-width:100%;border:1px solid #c5d1dc;padding:10px 32px 10px 12px;min-height:44px;background:#fff;color:#082b4c;font:inherit;font-weight:700;cursor:pointer;border-radius:4px}
        .pe-section-picker select:focus-visible,.pe-category-strip button:focus-visible{outline:2px solid #1659a7;outline-offset:2px}
        .pe-category-strip{display:flex;gap:6px;align-items:center;overflow-x:auto;scrollbar-width:thin;scrollbar-color:#aab8c5 transparent;padding:2px 2px 4px;white-space:nowrap}
        .pe-category-strip button{flex:0 0 auto;min-height:44px;padding:8px 12px;border:1px solid #d5dbe1;border-radius:4px;background:#fff;color:#082b4c;font-weight:700;font-size:13px;cursor:pointer}
        .pe-category-strip button:hover{border-color:#1659a7}
        .pe-category-strip button[aria-pressed=true]{background:#082b4c;color:#fff;border-color:#082b4c}
        .pe-gallery .pe-gallery-description{font-size:14px;line-height:1.35;margin:0 0 8px;color:#49647d}
        .pe-gallery .pe-content-grid{margin-top:4px}
        .pe-buildings>h3{font-size:clamp(20px,2vw,28px);margin:12px 0 6px}
        .pe-buildings>p{font-size:15px;line-height:1.4;margin:6px 0 10px}
        .pe-buildings .pe-content-grid{margin-top:10px}
        .pe-buildings .pe-data-slot table th,.pe-buildings .pe-data-slot table td{padding:8px 6px}
        .pe-buildings .pe-data-slot{padding:12px}
        .pe-buildings .pe-media-viewer figcaption{line-height:1.2}
        
        .pe-gallery .pe-media-viewer,.pe-building-media .pe-media-viewer{margin-top:4px}
        .pe-gallery .pe-media-slot figure,.pe-building-media .pe-media-slot figure{margin:0}
        .pe-gallery .pe-gallery-content{min-width:0}
        .pe-housing>h3{font-size:clamp(22px,2.4vw,30px);margin:12px 0 6px}
        .pe-housing>p{font-size:15px;line-height:1.4;margin:6px 0 10px}
        .pe-housing .pe-content-grid{margin-top:12px}
        .pe-housing .pe-data-slot{padding:16px}
        .pe-housing .pe-data-slot caption{padding-top:0}
        .pe-housing .pe-data-slot th,.pe-housing .pe-data-slot td{padding:10px 8px}
        @media(max-width:767px){.pe-section-picker select{flex:1}.pe-section-picker{gap:6px}.pe-category-strip{margin-right:0}.pe-gallery .pe-gallery-description{font-size:13px;line-height:1.3}}

        .pe-image-frame{position:relative;min-height:180px;background:#f2f6fa;border-radius:8px;overflow:hidden}.pe-image-status{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:8px;color:#49647d;font-size:14px}.pe-image-status button{border:1px solid #1659a7;background:white;color:#082b4c;padding:8px;cursor:pointer}.pe-media-viewer figure{margin:12px 0}.pe-media-viewer img{object-fit:contain}.pe-media-count{font-size:13px;color:#49647d;text-align:center;margin:8px 0}.pe-media-viewer .pe-view-switch{margin-bottom:12px}
        .pe-tunnel-details{margin:24px 0;color:#344659}.pe-tunnel-details h3{font-size:clamp(22px,3vw,32px);color:#082b4c;font-weight:800}.pe-tunnel-details h4{font-size:18px;color:#1659a7;margin:8px 0}.pe-tunnel-details p{margin:12px 0;line-height:1.6}

        .pe-master-selector{margin:16px 0 22px}.pe-master-selector .pe-view-switch{display:flex;flex-wrap:wrap;gap:6px}.pe-master-selector .pe-view-switch button{flex:1 1 auto;min-height:42px;padding:8px 10px;font-size:13px;white-space:normal}.pe-master-editorial .pe-stage-label{font-size:clamp(22px,3vw,30px);font-weight:900;letter-spacing:.035em;color:#1659a7;margin-bottom:8px}.pe-master-editorial h3{margin:0 0 8px}.pe-master-editorial h4{font-size:18px;font-weight:700;color:#1659a7;margin:0 0 8px}.pe-master-editorial p{margin:0;line-height:1.55}.pe-master-editorial+.pe-content-grid{margin-top:16px}.pe-media-viewer figure img{max-height:none;height:auto;object-fit:contain}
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
        .pe-nav-bottom{flex:0 0 auto;display:flex;align-items:center;justify-content:space-between;gap:12px;margin:4px 20px 10px;padding:6px 12px;background:white;border:1px solid #d5dbe1;border-radius:12px;box-shadow:0 -4px 22px #082b4c18,0 7px 18px #082b4c20;z-index:2}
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
        @media(max-width:1000px){.pe-modules{grid-template-columns:repeat(3,minmax(0,1fr))}.pe-section .pe-grid{grid-template-columns:minmax(0,1fr);width:calc(100% - 40px);gap:24px}.pe-section .pe-copy{max-width:none}.pe-section .pe-title{font-size:clamp(28px,9.3cqw,76px)}.pe-stat strong{font-size:clamp(34px,6vw,54px)}}
        @media(max-width:767px){.pe-section .pe-grid{width:calc(100% - 36px);padding-top:112px;padding-bottom:180px;gap:24px}.pe-section .pe-title{font-size:clamp(25px,9.3cqw,54px)}.pe-stat{padding:14px 12px;gap:7px}.pe-stat strong{font-size:clamp(28px,8vw,42px)}.pe-stat span{font-size:13px}.pe-modules{grid-template-columns:repeat(2,minmax(0,1fr))}.pe-modules button{min-height:64px;font-size:13px;padding:10px;gap:7px}.pe-modules svg{width:22px;height:22px}.pe-modal table{font-size:14px}.pe-tabs button{font-size:13px;padding:7px 9px}.pe-modal .pe-note{font-size:13px}}

        /* V1.23.4: mobile-first explorer, fixed section selection and compact phase viewer. */
        .pe-master-selector{display:flex;align-items:center;gap:10px;margin:0 0 8px}
        .pe-master-selector label{font-size:13px;font-weight:800;color:#082b4c;flex:0 0 auto}
        .pe-master-selector select{font:inherit;font-weight:700;font-size:14px;color:#082b4c;border:1px solid #c5d1dc;border-radius:4px;background:white;min-height:44px;min-width:0;padding:8px 12px;flex:1 1 auto;max-width:100%}
        .pe-master-selector select:focus-visible{outline:2px solid #1659a7;outline-offset:2px}
        .pe-master-plan .pe-content-grid{margin-top:8px}
        .pe-master-editorial{margin-top:14px;padding-top:10px;border-top:1px solid #dbe4ec}
        .pe-master-editorial h3{font-size:clamp(18px,2vw,26px);line-height:1.2;color:#082b4c;font-weight:800;margin:0 0 5px}
        .pe-master-editorial h4{font-size:15px;line-height:1.35;margin:0 0 5px}
        .pe-master-editorial p{font-size:15px;line-height:1.45}
        @media(max-width:767px){
          .pe-modal>h3,.pe-buildings>h3,.pe-housing>h3{font-size:clamp(20px,5.7vw,24px);line-height:1.17;margin:4px 0 6px}
          .pe-modal>p,.pe-buildings>p,.pe-housing>p{font-size:15px;line-height:1.42;margin:6px 0 9px}
          .pe-content-grid,.pe-gallery .pe-content-grid,.pe-housing .pe-content-grid,.pe-buildings .pe-content-grid{gap:12px;margin-top:8px}
          .pe-data-slot,.pe-housing .pe-data-slot{padding:12px}
          .pe-data-slot table{margin:0;font-size:14px}
          .pe-data-slot th,.pe-data-slot td,.pe-housing .pe-data-slot th,.pe-housing .pe-data-slot td{padding:8px 4px}
          .pe-sprint02 .pe-view-switch{flex-wrap:nowrap;overflow-x:auto;gap:6px;scrollbar-width:thin;padding:2px 2px 4px}
          .pe-sprint02 .pe-view-switch button{flex:1 0 auto;padding:6px 10px;font-size:13px}
          .pe-media-viewer .pe-view-switch{margin-bottom:6px}
          .pe-master-selector{gap:6px;margin:0 0 6px}
          .pe-master-selector label{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
          .pe-master-plan .pe-content-grid{margin-top:4px}
          .pe-master-editorial{margin-top:8px;padding-top:8px}
          .pe-master-editorial h3{font-size:18px}
          .pe-nav-bottom{margin:0 0 env(safe-area-inset-bottom,0px);padding:5px 10px;gap:6px;border-radius:0;border-width:1px 0 0;box-shadow:0 -3px 12px #082b4c10}
          .pe-nav-bottom>button{min-height:44px;font-size:13px;padding:6px 9px;white-space:nowrap}
          .pe-progress{font-size:12px;line-height:1.15;white-space:nowrap}
          .pe-progress>div{display:none}
        }
        @media(min-width:768px) and (max-width:1000px){
          .pe-content-grid{grid-template-columns:minmax(0,1fr);gap:14px}
          .pe-data-slot table{font-size:15px}
          .pe-data-slot th{width:45%}
          .pe-data-slot th,.pe-data-slot td{padding:10px 8px}
        }
        @media(max-width:350px){.pe-nav-bottom>button{font-size:12px;padding:6px}.pe-progress{font-size:11px}}
        .pe-promoter-link{display:flex;align-items:center;gap:12px;width:min(100%,430px);margin-top:18px;padding:12px 14px;min-height:64px;background:#fff;color:#082b4c;border:1px solid #b4c5d5;text-align:left;cursor:pointer}
        .pe-promoter-link>svg{flex-shrink:0;color:#1659a7}.pe-promoter-link>span:nth-child(2){display:grid;gap:4px;min-width:0;flex:1}.pe-promoter-link strong{font-size:13px;font-weight:800;letter-spacing:.025em}.pe-promoter-link small{font-size:12px;color:#49647d;font-weight:500;line-height:1.4}.pe-promoter-link>span:last-child{color:#1659a7;font-weight:800}.pe-promoter-link:hover,.pe-promoter-link:focus-visible{outline:2px solid #1659a7;outline-offset:-2px}
        .pe-promoter-wrap{width:100%;min-width:0}.pe-promoter-document{max-width:780px;margin:0 auto;padding:clamp(8px,2vw,24px) clamp(8px,2vw,24px) 28px;color:#344659;line-height:1.75}.pe-promoter-document h3{font-size:clamp(25px,3vw,36px);color:#082b4c;line-height:1.15;font-weight:800;margin:10px 0 24px}.pe-promoter-document h4{font-size:clamp(18px,2.2vw,23px);color:#082b4c;font-weight:750;line-height:1.35;margin:26px 0 12px}.pe-promoter-document p{font-size:16px;line-height:1.75;margin:0 0 15px;text-align:justify;hyphens:auto;overflow-wrap:break-word}.pe-promoter-document .pe-promoter-conclusion{border-top:1px solid #d5dbe1;padding-top:18px;margin-top:24px;color:#1659a7;text-align:left}
        @media(max-width:640px){.pe-promoter-document{padding:8px 2px 20px}.pe-promoter-document p{text-align:left;font-size:15px}.pe-promoter-link{width:100%}}
        .pe-land-editorial{width:100%;min-width:0;margin-top:20px}.pe-land-metrics{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;max-width:780px;margin:0 auto 20px;padding:0 clamp(8px,2vw,24px)}.pe-land-metrics>div{display:flex;flex-direction:column;gap:6px;background:#f2f6fa;border:1px solid #d5dbe1;padding:16px;color:#082b4c}.pe-land-metrics strong{font-size:clamp(22px,4vw,38px);line-height:1.15;letter-spacing:-.03em}.pe-land-metrics span{font-size:13px;color:#49647d}
        .pe-geotech-metrics{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;max-width:900px;margin:0 auto 16px}.pe-geotech-metrics>div{display:flex;flex-direction:column;gap:6px;border:1px solid #d5dbe1;background:#f2f6fa;padding:14px;color:#082b4c}.pe-geotech-metrics strong{font-size:clamp(20px,3vw,32px);line-height:1.15;overflow-wrap:anywhere}.pe-geotech-metrics span{font-size:13px;color:#49647d;line-height:1.4}@media(max-width:640px){.pe-geotech-metrics{grid-template-columns:repeat(2,minmax(0,1fr))}}
      `}</style>
    </section>
  );
}
