"use client";

import { useEffect, useState } from "react";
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

const impactTabs = [
  { label: "Impacto humano", title: "1.020 hogares. 5.100 vidas.", text: "Una comunidad proyectada para familias que necesitan recuperar su vivienda. Cinco personas por hogar como premisa de planificación.", metrics: [["1.020","Viviendas objetivo"],["5.100","Personas estimadas"],["34","Edificios proyectados"]] },
  { label: "Factibilidad", title: "Una ejecución progresiva.", text: "Sistema túnel, organización por etapas y capacidad de producción sujeta a validación técnica.", metrics: [["9","Viviendas por semana · un equipo"],["18","Viviendas por semana · dos equipos"],["5","Etapas previstas"]] },
  { label: "Plan humanitario", title: "De la solidaridad a la realidad.", text: "Modelo de aportes y posible adquisición mediante Venezuela Renace, sujeto a elegibilidad y aprobación. El objetivo es evitar deuda de adquisición para las familias. Los montos detallados permanecen en revisión privada.", metrics: [] },
  { label: "Cronograma", title: "El nacimiento de una comunidad.", text: "La programación proyectada contempla entregas progresivas. El Pasaporte Digital conservará la historia de cada edificio cuando exista información oficial.", metrics: [["60","Viviendas por grupo previsto"],["17","Grupos de entrega"]] },
  { label: "Aportes", title: "Sumar capacidades. Multiplicar solidaridad.", text: "Donaciones monetarias, materiales, servicios y pagos directos podrán vincularse con necesidades verificadas. La Ruta de la Luz explica la trazabilidad.", metrics: [] },
  { label: "Legado social", title: "Mucho más que viviendas.", text: "Educación, deporte y espacios de convivencia forman parte de la visión comunitaria. Las áreas y presupuestos definitivos requieren validación.", metrics: [["6.000 m²","Equipamiento educativo previsto"],["2.500 m²","Deporte y usos múltiples previstos"]] },
] as const;

export function FeasibilitySection() {
  const [month, setMonth] = useState(20);
  const [playing, setPlaying] = useState(false);
  const [view, setView] = useState<"homes" | "buildings">("homes");
  const [expanded, setExpanded] = useState(false);
  const dates = [7,8,9,9,10,12,17,18,19,20,22,27,28,29,30,37,38];
  const groups = dates.filter(d => d <= month).length;
  const homes = groups * 60;
  const percent = homes / 1020 * 100;
  const fmt = (n: number) => new Intl.NumberFormat("es-ES", {useGrouping:"always"}).format(n);
  const selectMonth = (m: number) => { setPlaying(false); setMonth(Math.max(0,Math.min(38,m))); };
  useEffect(() => {
    if (!playing) return;
    if (month >= 38) { setPlaying(false); return; }
    const timer = window.setTimeout(() => setMonth(m => Math.min(38,m+1)), 650);
    return () => window.clearTimeout(timer);
  }, [playing, month]);
  useEffect(() => { if(!expanded) return; const close = (e: KeyboardEvent) => {if(e.key==="Escape")setExpanded(false);}; window.addEventListener("keydown",close); return ()=>window.removeEventListener("keydown",close); },[expanded]);
  const [tab, setTab] = useState(0);
  const selected = impactTabs[tab];
  const [activeStep, setActiveStep] = useState<(typeof traceSteps)[number] | null>(null);
  const [overviewOpen, setOverviewOpen] = useState(false);

  return (
    <section id="feasibility" className="feasibility-section">
      <div style={{background:"#fff",color:"#0b2d4e",padding:"clamp(32px,6vw,88px) clamp(16px,5vw,72px)"}}>
        <div style={{maxWidth:1440,margin:"0 auto"}}>
          <p className="section-index">06 / IMPACTO SOCIAL &amp; FACTIBILIDAD</p>
          <h2 style={{fontFamily:"var(--font-montserrat),sans-serif",fontSize:"clamp(38px,7vw,108px)",lineHeight:.96,fontWeight:900,letterSpacing:"-.065em",margin:"24px 0"}}><span style={{display:"block"}}>1.020 HOGARES.</span><span style={{display:"block"}}>5.100 VIDAS.</span><span style={{display:"block",color:"#23865b"}}>UN NUEVO FUTURO.</span></h2>
          <p style={{maxWidth:800,fontSize:"clamp(17px,2vw,24px)",lineHeight:1.5,marginBottom:36}}>Descubre cómo la solidaridad puede transformar el futuro de una comunidad, mes a mes.</p>
          <div style={expanded?{position:"fixed",inset:0,zIndex:10000,overflowY:"auto",background:"#fff",padding:"clamp(16px,4vw,64px)",color:"#0b2d4e"}:{border:"1px solid #dbe3ec",borderRadius:16,padding:"clamp(16px,4vw,48px)",background:"#fff"}}>
            <div style={{maxWidth:1200,margin:"0 auto"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12}}>
                <p className="section-index">SIMULADOR DE IMPACTO HUMANITARIO</p>
                <button type="button" onClick={()=>setExpanded(v=>!v)} aria-expanded={expanded} style={{border:"1px solid #cbd5e1",padding:"10px 14px",borderRadius:6,minHeight:44,fontWeight:700}}>{expanded?"Cerrar presentación ×":"Modo presentación ↗"}</button>
              </div>
              <h3 style={{fontSize:"clamp(24px,3.5vw,48px)",fontWeight:800,lineHeight:1.1,margin:"16px 0 24px"}}>El futuro se construye mes a mes.</h3>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:12,flexWrap:"wrap"}}>
                <strong style={{fontSize:"clamp(30px,4vw,54px)",fontWeight:800}}>MES {String(month).padStart(2,"0")}</strong>
                <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
                  <button type="button" onClick={()=>selectMonth(month-1)} disabled={month===0} aria-label="Mes anterior" style={{border:"1px solid #cbd5e1",minWidth:44,minHeight:44,borderRadius:6}}>←</button>
                  <button type="button" onClick={()=>{if(playing)setPlaying(false);else{if(month===38)setMonth(0);setPlaying(true);}}} style={{background:"#0b2d4e",color:"#fff",padding:"10px 18px",minHeight:44,borderRadius:6,fontWeight:700}}>{playing?"Ⅱ Pausar":"▶ Reproducir"}</button>
                  <button type="button" onClick={()=>selectMonth(month+1)} disabled={month===38} aria-label="Mes siguiente" style={{border:"1px solid #cbd5e1",minWidth:44,minHeight:44,borderRadius:6}}>→</button>
                </div>
              </div>
              <input type="range" min={0} max={38} value={month} onChange={e=>selectMonth(Number(e.target.value))} aria-label="Mes de ejecución proyectado" style={{width:"100%",accentColor:"#23865b",height:44,marginTop:12}}/>
              <div style={{display:"flex",justifyContent:"space-between",fontSize:12,color:"#52677a"}}>{["Inicio","M10","M20","M30","M38"].map(v=><span key={v}>{v}</span>)}</div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(2,minmax(0,1fr))",gap:16,margin:"28px 0"}}>
                {[["Familias con vivienda",fmt(homes),"De 1.020 familias proyectadas"],["Vidas beneficiadas",fmt(homes*5),"De 5.100 personas estimadas"]].map(([label,value,note],i)=><div key={label}><p style={{fontSize:"clamp(12px,1.5vw,18px)",color:"#52677a"}}>{label}</p><strong style={{display:"block",fontSize:"clamp(30px,6vw,84px)",lineHeight:1.15,fontWeight:850,color:i?"#23865b":"#0b2d4e",fontVariantNumeric:"tabular-nums"}}>{value}</strong><small>{note}</small></div>)}
              </div>
              <div style={{display:"flex",gap:8,marginBottom:16,flexWrap:"wrap"}}>{(["homes","buildings"] as const).map(v=><button key={v} type="button" aria-pressed={view===v} onClick={()=>setView(v)} style={{padding:"10px 14px",minHeight:44,border:"1px solid #cbd5e1",background:view===v?"#0b2d4e":"#fff",color:view===v?"#fff":"#0b2d4e",fontWeight:700}}>{v==="homes"?"Hogares":"Edificios"}</button>)}</div>
              <svg viewBox={view==="homes"?"0 0 340 96":"0 0 340 66"} role="img" aria-label={view==="homes"?fmt(homes)+" hogares proyectados":"Edificios entregados proyectados: "+homes/30} style={{width:"100%",display:"block",maxHeight:290}}>
                {Array.from({length:view==="homes"?102:34},(_,i)=>{const col=view==="homes"?34:17; const active=i<(view==="homes"?homes/10:homes/30);return <g key={i} transform={view==="homes"? "translate("+(5+(i%col)*9.75)+","+(4+Math.floor(i/col)*30)+")":"translate("+(6+(i%col)*19.5)+","+(3+Math.floor(i/col)*31)+")"} fill={active?"#23865b":"#cbd5e1"}>{view==="homes"?<><path d="M0 7 L4 1 L8 7 V18 H0Z"/><rect x="3" y="11" width="2" height="7" fill="white"/></>:<><rect x="1" y="2" width="14" height="24" rx="1"/>{Array.from({length:5},(_,r)=><g key={r} fill="#fff"><rect x="3" y={4+r*4} width="4" height="2"/><rect x="9" y={4+r*4} width="4" height="2"/></g>)}</>}</g>})}
              </svg>
              <p style={{fontSize:13,color:"#52677a",margin:"12px 0"}}>{view==="homes"?"Cada símbolo representa 10 hogares y 50 personas estimadas.":"Cada símbolo representa un edificio de 30 viviendas; no indica su implantación real."}</p>
              <div role="progressbar" aria-label="Impacto humanitario acumulado proyectado" aria-valuenow={Number(percent.toFixed(1))} aria-valuemin={0} aria-valuemax={100} style={{height:16,background:"#e5eaf0",borderRadius:5,overflow:"hidden"}}><div style={{height:"100%",width:percent+"%",background:"#23865b"}}/></div>
              <div style={{display:"flex",justifyContent:"space-between",gap:12,marginTop:10,fontWeight:700}}><span>Impacto humanitario acumulado</span><strong style={{color:"#23865b"}}>{percent.toFixed(1)}%</strong></div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(3,minmax(0,1fr))",gap:10,margin:"24px 0"}}>
              {[[homes/30+"/34","Edificios entregados"],[groups+"/17","Entregas parciales"],[fmt(1020-homes),"Hogares pendientes"]].map(([v,l])=><div key={l} style={{borderTop:"1px solid #dbe3ec",paddingTop:14}}><strong style={{fontSize:"clamp(20px,3vw,36px)",display:"block"}}>{v}</strong><small>{l}</small></div>)}</div>
              <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>{[[0,"Reiniciar"],[7,"Primera entrega"],[38,"Impacto total"]].map(([m,l])=><button key={m} type="button" onClick={()=>selectMonth(Number(m))} style={{border:"1px solid #cbd5e1",padding:"10px 14px",minHeight:44,borderRadius:6,fontWeight:700}}>{l}</button>)}</div>
              <p style={{fontSize:12,color:"#52677a",marginTop:22}}>Proyección basada en el escenario humanitario V2.1. Cinco personas por hogar. No representa entregas realizadas; fechas sujetas a validación técnica y disponibilidad de recursos.</p>
            </div>
          </div>
          <a href="#impact-explorer" onClick={()=>setTab(1)} style={{display:"inline-block",fontWeight:800,marginTop:24,textDecoration:"underline"}}>EXPLORAR LA FACTIBILIDAD DEL PROYECTO →</a>
        </div>
      </div>

      <div id="impact-explorer" className="impact-explorer" style={{maxWidth: 1280, margin: "0 auto", padding: "clamp(24px, 5vw, 64px) clamp(16px, 4vw, 48px)", color: "#0b2d4e", background: "#fff"}}>
        <p className="section-index">EXPLORAR EL IMPACTO</p>
        <h3 style={{fontSize: "clamp(28px, 4vw, 56px)", fontWeight: 800, lineHeight: 1.1, marginBottom: 24}}>Construir hogares. Transformar vidas.</h3>
        <div role="tablist" aria-label="Impacto social y factibilidad" style={{display:"flex", gap:8, overflowX:"auto", padding:"4px 4px 12px"}}
          onKeyDown={e=>{let next=tab; if(e.key==="ArrowRight") next=(tab+1)%impactTabs.length; else if(e.key==="ArrowLeft") next=(tab+impactTabs.length-1)%impactTabs.length; else if(e.key==="Home") next=0; else if(e.key==="End") next=impactTabs.length-1; else return; e.preventDefault();setTab(next);document.getElementById("impact-tab-"+next)?.focus();}}>
          {impactTabs.map((item,index)=><button key={item.label} id={"impact-tab-"+index} type="button" role="tab" aria-selected={tab===index} aria-controls={"impact-panel-"+index} tabIndex={tab===index?0:-1} onClick={()=>setTab(index)} style={{flex:"0 0 auto",minHeight:44,padding:"12px 18px",fontWeight:700,border:"1px solid #cbd5e1",background:tab===index?"#0b2d4e":"#fff",color:tab===index?"#fff":"#0b2d4e",cursor:"pointer"}}>{item.label}</button>)}
        </div>
        <div id={"impact-panel-"+tab} role="tabpanel" aria-labelledby={"impact-tab-"+tab} tabIndex={0} style={{borderTop:"1px solid #dbe3ec",padding:"28px 0"}}>
          <p style={{fontSize:12,fontWeight:700,letterSpacing:".12em",marginBottom:12}}>0{tab+1} / {selected.label.toUpperCase()}</p>
          <h4 style={{fontSize:"clamp(24px,3vw,40px)",fontWeight:800,lineHeight:1.15,marginBottom:12}}>{selected.title}</h4>
          <p style={{maxWidth:850,lineHeight:1.6,marginBottom:24}}>{selected.text}</p>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,190px),1fr))",gap:12}}>
            {selected.metrics.map(([value,label])=><article key={label} style={{background:"#f0f5f9",padding:20,borderRadius:6}}><strong style={{display:"block",fontSize:"clamp(26px,4vw,48px)",fontWeight:800,lineHeight:1.1}}>{value}</strong><p style={{marginTop:8}}>{label}</p></article>)}
          </div>
          {tab===1 && <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,210px),1fr))",gap:12,margin:"24px 0"}}>{pillars.map(p=><article key={p.label} style={{border:"1px solid #dbe3ec",padding:18}}><strong>{p.label}.</strong><p>{p.text}</p></article>)}</div>}
          {tab===1 && <button className="story-link" type="button" onClick={()=>setOverviewOpen(true)}>CONOCER LA TRAZABILIDAD +</button>}
          {tab===3 && <a href="#impact-passport" style={{display:"inline-block",marginTop:20,textDecoration:"underline"}}>Explorar el Pasaporte Digital ↓</a>}
          {tab===4 && <a href="#traceability" style={{display:"inline-block",marginTop:20,textDecoration:"underline"}}>Explorar la Ruta de la Luz ↓</a>}
          <p style={{fontSize:12,marginTop:20,color:"#52677a"}}>Propuesta en revisión · indicadores de planificación, no resultados ejecutados.</p>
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

      <div id="impact-passport" className="digital-passport">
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
