"use client";

import { useEffect, useState } from "react";
import { reference, deliveries, homesAt, horizon, coalition, contract, renace, complement, resources, reserve, social, usd, mill } from "@/lib/humanitarian-master";
import { HumanitarianSchedule } from "@/components/HumanitarianSchedule";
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

const impactTabs = [
  { label: "Dashboard Ejecutivo", title: "1.000 familias. Una comunidad abierta al mundo.", text: "1.020 unidades: 1.000 viviendas familiares de La Guaira y 20 residencias de cooperación internacional. Cinco personas por vivienda familiar como premisa de planificación.", metrics: [["1.000","Familias objetivo"],["5.000","Personas estimadas"],["20","Residencias internacionales"],["1.020","Unidades totales"],["34","Edificios"],["46","Meses de ejecución"],["510","Estacionamientos"],["6","Entregas proyectadas"]] },
  { label: "Factibilidad técnica", title: "Capacidad de ejecución. Impacto a escala.", text: "La producción seriada permite planificar una ampliación progresiva de la capacidad constructiva. Los rendimientos son premisas del escenario, no avances realizados.", metrics: [] },
  { label: "Modelo humanitario", title: "De la solidaridad a la realidad.", text: "Modelo de aportes y posible adquisición mediante Venezuela Renace, sujeto a elegibilidad y aprobación. El objetivo es evitar deuda de adquisición para las familias. La distribución propuesta distingue vivienda y equipamiento social.", metrics: [] },
  { label: "Factibilidad financiera", title: "Recursos con propósito.", text: "La viabilidad depende de coordinar los aportes, las obligaciones de obra y los cobros efectivos, manteniendo una reserva de liquidez. La evaluación se realiza mediante un modelo financiero maestro.", metrics: [] },
  { label: "Cronograma y entregas", title: "Una ejecución por etapas.", text: "Cronograma maestro de urbanismo, estructura, acabados, entregas y liquidaciones proyectadas.", metrics: [] },
  { label: "Aportes humanitarios", title: "Sumar capacidades. Multiplicar solidaridad.", text: "Donaciones monetarias, materiales, servicios y pagos directos podrán vincularse con necesidades verificadas. La Ruta de la Luz explica la trazabilidad.", metrics: [] },
  { label: "Trazabilidad", title: "La Ruta de la Luz.", text: "Cada aporte podrá vincularse con su destino, los hitos de ejecución, las evidencias y el impacto. Modelo conceptual sujeto a implementación y validación.", metrics: [] },
  { label: "Legado social", title: "Mucho más que viviendas.", text: "Educación, deporte y espacios de convivencia forman parte de la visión comunitaria. Las áreas y presupuestos definitivos requieren validación.", metrics: [["6.000 m²","Equipamiento educativo previsto"],["10.746 m²","Equipamiento complementario estimado"]] },
] as const;

export function FeasibilitySection() {
  const [month, setMonth] = useState(horizon);
  const [playing, setPlaying] = useState(false);
  const [view, setView] = useState<"homes" | "buildings">("homes");
  const [expanded, setExpanded] = useState(false);
  const [explorerOpen, setExplorerOpen] = useState(false);
  const dates = deliveries;
  const groups = dates.filter(d => d <= month).length;
  const homes = homesAt(month);
  const families = Math.min(homes, 1000);
  const residences = Math.max(0, homes - 1000);
  const percent = homes / 1020 * 100;
  const symbolColor = (i:number) => i < homes/10 ? (i >= 100 ? '#d5a52c' : '#23865b') : '#cbd5e1';
  const fmt = (n: number) => new Intl.NumberFormat("es-ES", {useGrouping:"always"}).format(n);
  const selectMonth = (m: number) => { setPlaying(false); setMonth(Math.max(0,Math.min(horizon,m))); };
  useEffect(() => {
    if (!playing) return;
    if (month >= horizon) { setPlaying(false); return; }
    const timer = window.setTimeout(() => setMonth(m => Math.min(horizon,m+1)), 650);
    return () => window.clearTimeout(timer);
  }, [playing, month]);
  const [tab, setTab] = useState(0);
  useEffect(()=>{const handler=(e:Event)=>{const d=(e as CustomEvent).detail;if(d?.target!=="finance"||!Number.isInteger(d.index)||d.index<0||d.index>=impactTabs.length)return;setTab(d.index);setActiveStep(null);setExplorerOpen(true);};window.addEventListener("cta-footer-navigation",handler);return()=>window.removeEventListener("cta-footer-navigation",handler);},[]);
  const [modelStep,setModelStep]=useState(0);
  const selected = impactTabs[tab];
  const goTo = (index: number) => {setTab(Math.max(0, Math.min(impactTabs.length-1,index)));setActiveStep(null);};
  const [activeStep, setActiveStep] = useState<(typeof traceSteps)[number] | null>(null);
  

  return (
    <section id="feasibility" className="feasibility-section">
      <div className="impact-compact">
        <div className="impact-main">
          <div className="impact-copy">
            <p className="section-index section-index--dark">07 / IMPACTO SOCIAL · FACTIBILIDAD · TRAZABILIDAD</p>
            <h2 className="impact-title"><span>1.000 VIVIENDAS FAMILIARES.</span><span>5.000 VIDAS.</span><span>20 RESIDENCIAS PARA ACTIVISTAS HUMANITARIOS.</span></h2>
            <p className="impact-lead impact-residence-copy">Una propuesta humanitaria con 1.000 viviendas familiares para La Guaira y 20 residencias para activistas humanitarios destinadas a capacitación, cooperación internacional y apoyo operativo.</p><p className="impact-reference-label">ESCENARIO DE REFERENCIA</p><p className="impact-lead">Una propuesta respaldada por estudios técnicos, planificación constructiva y análisis financiero, abierta a la evaluación y adaptación conjunta con las instituciones participantes.</p>
            <div className="impact-principles"><span>FACTIBLE.</span><span>ADAPTABLE.</span><span>TRANSPARENTE.</span></div>
            <button type="button" className="impact-link" onClick={()=>{setTab(0);setExplorerOpen(true);}}>EXPLORAR ESCENARIO DE REFERENCIA →</button>
          </div>
          <article className="impact-mini" aria-label="Proyección de impacto humanitario">
            <div className="impact-mini-top"><p>PROYECCIÓN DE IMPACTO HUMANITARIO</p><button type="button" className="impact-open" onClick={()=>setExpanded(true)}>Ampliar ↗</button></div>
            <div className="impact-month"><strong>{month===0?"Inicio":"Mes "+month}</strong><div className="impact-controls"><button type="button" disabled={month===0} onClick={()=>selectMonth(month-1)} aria-label="Mes anterior">←</button><button type="button" className="impact-play" onClick={()=>{if(playing)setPlaying(false);else{if(month===horizon)setMonth(0);setPlaying(true);}}}>{playing?"Ⅱ Pausar":"▶ Reproducir"}</button><button type="button" disabled={month===horizon} onClick={()=>selectMonth(month+1)} aria-label="Mes siguiente">→</button></div></div>
            <input type="range" min={0} max={horizon} value={month} onChange={e=>selectMonth(Number(e.target.value))} aria-label="Mes proyectado" />
            <div className="impact-ticks"><span>Inicio</span><span>Mes 10</span><span>Mes 20</span><span>Mes 30</span><span>Mes 40</span><span>Mes 46</span></div>
            <div className="impact-metrics"><div><small>Familias con vivienda (proyección)</small><strong>{fmt(families)}</strong></div><div><small>Vidas beneficiadas (estimadas)</small><strong>{fmt(families*5)}</strong></div><div><small>Residencias humanitarias</small><strong>{fmt(residences)}</strong></div></div>
            <svg viewBox="0 0 340 66" role="img" aria-label={fmt(homes)+" unidades proyectadas"}>{Array.from({length:102},(_,i)=><g key={i} transform={"translate("+(5+(i%34)*9.75)+","+(2+Math.floor(i/34)*21)+")"} fill={symbolColor(i)}><path d="M0 7 L4 1 L8 7 V18 H0Z"/><rect x="3" y="11" width="2" height="7" fill="white"/></g>)}</svg>
            <div className="impact-house-legend"><span><i style={{background:"#23865b"}}/>Viviendas familiares</span><span><i style={{background:"#d5a52c"}}/>Residencias humanitarias</span><span><i style={{background:"#cbd5e1"}}/>Pendientes</span></div>
            <div role="progressbar" aria-label="Impacto proyectado" aria-valuenow={Number(percent.toFixed(1))} aria-valuemin={0} aria-valuemax={100} className="impact-progress"><div style={{width:percent+"%"}}/></div>
            <div className="impact-progress-label"><span>Impacto acumulado proyectado</span><b>{percent.toFixed(1)}%</b></div>
            <p className="impact-note">Cada símbolo: 10 unidades. Las 20 residencias no se contabilizan como familias. Para esta proyección ilustrativa se muestran al final (Mes 46); su ubicación por etapa queda por definir. No son entregas realizadas.</p>
          </article>
        </div>
        <div className="impact-discover" id="traceability"><p>EXPLORAR LA PROPUESTA HUMANITARIA</p><div className="impact-links">{impactTabs.map((item,i)=><button type="button" key={item.label} onClick={()=>{setTab(i);setActiveStep(null);setExplorerOpen(true);}}><span>{String(i+1).padStart(2,"0")}</span><strong>{item.label}</strong><span aria-hidden="true">↗</span></button>)}</div></div>
      </div>
      <DetailModal section="07 · IMPACTO SOCIAL / FACTIBILIDAD / TRAZABILIDAD" open={expanded} title="Proyección de impacto humanitario" onClose={()=>setExpanded(false)}>
                    <div style={{maxWidth:1200,margin:"0 auto"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12}}>
                <p className="section-index">PROYECCIÓN HUMANITARIA</p>
                
              </div>
              <h3 style={{fontSize:"clamp(24px,3.5vw,48px)",fontWeight:800,lineHeight:1.1,margin:"16px 0 24px"}}>El futuro se construye mes a mes.</h3>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:12,flexWrap:"wrap"}}>
                <strong style={{fontSize:"clamp(30px,4vw,54px)",fontWeight:800}}>{month===0?"Inicio":"Mes "+month}</strong>
                <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
                  <button type="button" onClick={()=>selectMonth(month-1)} disabled={month===0} aria-label="Mes anterior" style={{border:"1px solid #cbd5e1",minWidth:44,minHeight:44,borderRadius:6}}>←</button>
                  <button type="button" onClick={()=>{if(playing)setPlaying(false);else{if(month===horizon)setMonth(0);setPlaying(true);}}} style={{background:"#0b2d4e",color:"#fff",padding:"10px 18px",minHeight:44,borderRadius:6,fontWeight:700}}>{playing?"Ⅱ Pausar":"▶ Reproducir"}</button>
                  <button type="button" onClick={()=>selectMonth(month+1)} disabled={month===horizon} aria-label="Mes siguiente" style={{border:"1px solid #cbd5e1",minWidth:44,minHeight:44,borderRadius:6}}>→</button>
                </div>
              </div>
              <input type="range" min={0} max={horizon} value={month} onChange={e=>selectMonth(Number(e.target.value))} aria-label="Mes de ejecución proyectado" style={{width:"100%",accentColor:"#23865b",height:44,marginTop:12}}/>
              <div style={{display:"flex",justifyContent:"space-between",fontSize:12,color:"#52677a"}}>{["Inicio","Mes 10","Mes 20","Mes 30","Mes 40","Mes 46"].map(v=><span key={v}>{v}</span>)}</div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(3,minmax(0,1fr))",gap:16,margin:"28px 0"}}>
                {[["Familias proyectadas",fmt(families),"De 1.000 familias"],["Personas estimadas",fmt(families*5),"De 5.000 personas"],["Residencias humanitarias",fmt(residences),"De 20 residencias"]].map(([label,value,note],i)=><div key={label}><p style={{fontSize:"clamp(12px,1.5vw,18px)",color:"#52677a"}}>{label}</p><strong style={{display:"block",fontSize:"clamp(30px,6vw,84px)",lineHeight:1.15,fontWeight:850,color:i===2?"#b58412":i===1?"#23865b":"#0b2d4e",fontVariantNumeric:"tabular-nums"}}>{value}</strong><small>{note}</small></div>)}
              </div>
              <div style={{display:"flex",gap:8,marginBottom:16,flexWrap:"wrap"}}>{(["homes","buildings"] as const).map(v=><button key={v} type="button" aria-pressed={view===v} onClick={()=>setView(v)} style={{padding:"10px 14px",minHeight:44,border:"1px solid #cbd5e1",background:view===v?"#0b2d4e":"#fff",color:view===v?"#fff":"#0b2d4e",fontWeight:700}}>{v==="homes"?"Unidades":"Edificios"}</button>)}</div>
              <svg viewBox={view==="homes"?"0 0 340 96":"0 0 340 66"} role="img" aria-label={view==="homes"?fmt(homes)+" unidades proyectadas":"Edificios entregados proyectados: "+homes/30} style={{width:"100%",display:"block",maxHeight:290}}>
                {Array.from({length:view==="homes"?102:34},(_,i)=>{const col=view==="homes"?34:17; const active=i<(view==="homes"?homes/10:homes/30);return <g key={i} transform={view==="homes"? "translate("+(5+(i%col)*9.75)+","+(4+Math.floor(i/col)*30)+")":"translate("+(6+(i%col)*19.5)+","+(3+Math.floor(i/col)*31)+")"} fill={view==="homes"?symbolColor(i):active?"#23865b":"#cbd5e1"}>{view==="homes"?<><path d="M0 7 L4 1 L8 7 V18 H0Z"/><rect x="3" y="11" width="2" height="7" fill="white"/></>:<><rect x="1" y="2" width="14" height="24" rx="1"/>{Array.from({length:5},(_,r)=><g key={r} fill="#fff"><rect x="3" y={4+r*4} width="4" height="2"/><rect x="9" y={4+r*4} width="4" height="2"/></g>)}</>}</g>})}
              </svg>
              {view==="homes"&&<div className="impact-house-legend"><span><i style={{background:"#23865b"}}/>Viviendas familiares</span><span><i style={{background:"#d5a52c"}}/>Residencias humanitarias</span><span><i style={{background:"#cbd5e1"}}/>Pendientes</span></div>}
              <p style={{fontSize:13,color:"#52677a",margin:"12px 0"}}>{view==="homes"?"Cada símbolo representa 10 unidades. Las residencias se muestran al final como hipótesis visual, sin asignación física definitiva.":"Cada símbolo representa un edificio de 30 viviendas; no indica su implantación real."}</p>
              <div role="progressbar" aria-label="Impacto humanitario acumulado proyectado" aria-valuenow={Number(percent.toFixed(1))} aria-valuemin={0} aria-valuemax={100} style={{height:16,background:"#e5eaf0",borderRadius:5,overflow:"hidden"}}><div style={{height:"100%",width:percent+"%",background:"#23865b"}}/></div>
              <div style={{display:"flex",justifyContent:"space-between",gap:12,marginTop:10,fontWeight:700}}><span>Impacto humanitario acumulado</span><strong style={{color:"#23865b"}}>{percent.toFixed(1)}%</strong></div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(3,minmax(0,1fr))",gap:10,margin:"24px 0"}}>
              {[[homes/30+"/34","Edificios entregados"],[groups+"/6","Entregas programadas"],[fmt(1020-homes),"Unidades pendientes"]].map(([v,l])=><div key={l} style={{borderTop:"1px solid #dbe3ec",paddingTop:14}}><strong style={{fontSize:"clamp(20px,3vw,36px)",display:"block"}}>{v}</strong><small>{l}</small></div>)}</div>
              <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>{[[0,"Reiniciar"],[10,"Primera entrega"],[46,"Impacto total"]].map(([m,l])=><button key={m} type="button" onClick={()=>selectMonth(Number(m))} style={{border:"1px solid #cbd5e1",padding:"10px 14px",minHeight:44,borderRadius:6,fontWeight:700}}>{l}</button>)}</div>
              <p style={{fontSize:12,color:"#52677a",marginTop:22}}>Proyección ilustrativa de uno de los escenarios de ejecución evaluados (V2.3). La asignación de las 20 residencias a etapas está por definir. No representa entregas realizadas; fechas adaptables a los acuerdos institucionales y sujetas a validación técnica y disponibilidad de recursos.</p>
            </div>

      </DetailModal>
      <DetailModal section="07 · IMPACTO SOCIAL · FACTIBILIDAD · TRAZABILIDAD" open={explorerOpen} title={selected.label} onClose={()=>{setExplorerOpen(false);setActiveStep(null);}} headerActions={<div className="impact-nav-head"><button type="button" disabled={tab===0} onClick={()=>goTo(tab-1)} aria-label="Módulo anterior">←</button><button type="button" disabled={tab===7} onClick={()=>goTo(tab+1)} aria-label="Módulo siguiente">→</button></div>} footer={<div className="impact-nav-footer"><button type="button" disabled={tab===0} onClick={()=>goTo(tab-1)}>← Anterior</button><div className="impact-nav-progress"><strong aria-live="polite">{tab+1} / 8</strong><div>{impactTabs.map((item,i)=><button type="button" key={item.label} aria-current={tab===i?"step":undefined} aria-label={"Ir a "+item.label} onClick={()=>goTo(i)}><span/></button>)}</div></div><button type="button" disabled={tab===7} onClick={()=>goTo(tab+1)}>Siguiente →</button></div>}>
              <div  className="impact-explorer" style={{maxWidth: 1280, margin: "0 auto", padding: 0, color: "#0b2d4e", background: "#fff"}}>
        
        
        <div className="impact-nav-tabs" role="tablist" aria-label="Módulos humanitarios" onKeyDown={e=>{let next=tab;if(e.key==="ArrowRight")next=(tab+1)%8;else if(e.key==="ArrowLeft")next=(tab+7)%8;else if(e.key==="Home")next=0;else if(e.key==="End")next=7;else return;e.preventDefault();goTo(next);document.getElementById("impact-tab-"+next)?.focus();}}>{impactTabs.map((item,i)=><button type="button" key={item.label} id={"impact-tab-"+i} role="tab" aria-selected={tab===i} aria-controls="impact-panel" tabIndex={tab===i?0:-1} onClick={()=>goTo(i)}>{item.label}</button>)}</div>
        <p className="exec-reference"><strong>ESCENARIO DE REFERENCIA</strong> · Propuesta técnica, económica y humanitaria abierta a la evaluación conjunta. Los mecanismos de ejecución, financiamiento y participación podrán adaptarse a los lineamientos y acuerdos institucionales.</p><div id="impact-panel" role="tabpanel" aria-labelledby={"impact-tab-"+tab} tabIndex={0} style={{borderTop:"1px solid #dbe3ec",padding:"28px 0"}}>
          <p style={{fontSize:12,fontWeight:700,letterSpacing:".12em",marginBottom:12}}>0{tab+1} / {selected.label.toUpperCase()}</p>
          <h4 style={{fontSize:"clamp(24px,3vw,40px)",fontWeight:800,lineHeight:1.15,marginBottom:12}}>{selected.title}</h4>
          <p style={{maxWidth:850,lineHeight:1.6,marginBottom:24}}>{selected.text}</p>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,190px),1fr))",gap:12}}>
            {selected.metrics.map(([value,label])=><article key={label} style={{background:"#f0f5f9",padding:20,borderRadius:6}}><strong style={{display:"block",fontSize:"clamp(26px,4vw,48px)",fontWeight:800,lineHeight:1.1}}>{value}</strong><p style={{marginTop:8}}>{label}</p></article>)}
          </div>
          {tab===0 && <section className="impact-human-detail"><h3>Dimensión económica de referencia</h3><div className="exec-grid">{[[mill(coalition),"Captación humanitaria"],[mill(renace),"Renace proyectado"],[mill(resources),"Recursos totales"],[mill(contract),"Presupuesto habitacional"],[mill(social),"Fondo social potencial bruto"],[(resources/coalition).toFixed(2).replace(".",",")+"×","Multiplicador de recursos"],["6.000 m²","Equipamiento educativo"],["10.746 m²","Equipamiento complementario estimado"]].map(([v,l])=><article key={l}><strong>{v}</strong><small>{l}</small></article>)}</div><p className="impact-note">Montos del escenario financiero previo a la distinción de 20 residencias internacionales; su elegibilidad y financiamiento están pendientes de validación. Presupuesto base sin costos de prolongación aún por validar. Fondo social condicionado a obligaciones y reservas. El multiplicador expresa recursos totales proyectados por cada dólar de captación humanitaria; no es rentabilidad ni garantía de financiación. El equipamiento complementario es una propuesta de superficies, no un presupuesto.</p><h3>Unidades habitacionales acumuladas</h3><svg viewBox="0 0 600 210" role="img" aria-label="Proyección escalonada de 1020 unidades" style={{width:"100%",maxHeight:300}}>{[0,180,360,540,720,900,1020].map(v=><g key={v}><line x1="48" x2="580" y1={175-v/1020*150} y2={175-v/1020*150} stroke="#dbe4ec"/><text x="42" y={179-v/1020*150} textAnchor="end" fontSize="11">{v}</text></g>)}<path d={Array.from({length:horizon+1},(_,m)=>{const x=48+m/horizon*532,y=175-homesAt(m)/1020*150;return m===0?"M"+x+" "+y:"H"+x+" V"+y}).join(" ")} fill="none" stroke="#23865b" strokeWidth="3"/>{[0,...deliveries].map(m=><text key={m} x={48+m/horizon*532} y="198" textAnchor="middle" fontSize="11">M{m}</text>)}</svg><button className="impact-link" onClick={()=>goTo(4)}>CONSULTAR CRONOGRAMA →</button></section>}
          {tab===1 && <section className="impact-tech">
            <div className="impact-tech-grid">{[{phase:"ETAPA 1",teams:1,pours:3,rate:9},{phase:"ETAPAS 2–5",teams:2,pours:6,rate:18}].map(v=><article key={v.phase}><p className="impact-tech-kicker">{v.phase}</p><strong className="impact-tech-rate">{v.rate}</strong><p>Viviendas por semana · meta de producción estructural</p><div className="impact-tech-bar"><div style={{width:v.rate/18*100+"%"}}/></div><dl><dt>Equipos de túneles</dt><dd>{v.teams}</dd><dt>Vaciados por semana</dt><dd>{v.pours}</dd><dt>Viviendas por vaciado</dt><dd>3</dd></dl></article>)}</div>
            <div className="impact-tech-equation"><strong>2×</strong><div><h3>Capacidad semanal proyectada</h3><p>La incorporación de un segundo equipo duplica el rendimiento estructural previsto, sujeto a disponibilidad de equipos, personal, materiales y logística.</p></div></div>
            <h3>De la estructura a una vivienda habitable</h3>
            <ol className="impact-tech-process">{["Producción estructural","Instalaciones y acabados","Urbanismo y servicios","Verificación de habitabilidad","Entrega documentada"].map((v,i)=><li key={v}><span>{String(i+1).padStart(2,"0")}</span><strong>{v}</strong></li>)}</ol>
            <p className="impact-note">Los ritmos semanales corresponden al sistema túnel; no equivalen a viviendas terminadas ni entregadas. El cronograma completo contempla otras actividades y dependencias. La capacidad operativa del segundo equipo requiere validación.</p>
            <h3>Consultar la fuente técnica</h3><p>Los planos, geología, sistema constructivo, edificios y urbanismo se mantienen en el Project Explorer del bloque 03.</p>
            <button type="button" className="impact-link" onClick={()=>{setExplorerOpen(false);window.requestAnimationFrame(()=>document.getElementById("reality")?.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"}));}}>IR AL PROJECT EXPLORER · BLOQUE 03 →</button>
            <button type="button" className="impact-link" style={{display:"block"}} onClick={()=>goTo(6)}>CONSULTAR TRAZABILIDAD →</button>
            <p className="impact-note">Fuente de rendimientos: escenario humanitario V2.3, cronograma maestro. La documentación técnica de referencia se conserva en el bloque 03.</p>
          </section>}
          {tab===2 && <section className="impact-model">
            <h3>Dos mecanismos. Un propósito común.</h3>
            <div className="impact-model-grid"><article><span>01 · COALICIÓN HUMANITARIA</span><h4>Movilizar solidaridad</h4><p>Aportes monetarios, materiales y servicios para habilitar la ejecución y cubrir el complemento de adquisición previsto.</p></article><article><span>02 · VENEZUELA RENACE</span><h4>Facilitar la adquisición</h4><p>Posible subsidio para viviendas terminadas y familias elegibles, sujeto a condiciones y aprobación. No es financiamiento anticipado de obra.</p></article></div>
            <h3>Objetivo de cobertura de la adquisición</h3><div className="impact-model-bar" role="img" aria-label="Escenario objetivo: 80 por ciento subsidio Renace y 20 por ciento complemento de la Coalición"><div>80%</div><div>20%</div></div><div className="impact-model-legend"><span>Subsidio Renace proyectado</span><span>Complemento humanitario previsto</span></div><p className="impact-note">Distribución objetivo del valor de adquisición, no de los recursos totales del proyecto. Sujeta a elegibilidad, aceptación del complemento y aprobación institucional. La exploración de esta alternativa de financiación es voluntaria.</p>
            <div className="exec-grid"><article><strong>{usd(renace)}</strong><small>Renace proyectado · 80%</small></article><article><strong>{usd(complement)}</strong><small>Complemento Coalición · 20%</small></article></div><h3>Programa social complementario</h3><div className="exec-social">100% COALICIÓN HUMANITARIA</div><p>Educación, deporte, capacitación y equipamiento comunitario.</p><div className="impact-model-goal"><strong>Sin deuda de adquisición</strong><p>La meta es cubrir el valor elegible de la vivienda sin trasladar a las familias el crédito complementario. No es una garantía ni implica ausencia de gastos futuros de mantenimiento o servicios.</p></div>
            <h3>Cómo se multiplica la solidaridad</h3><p>La posible recuperación de recursos mediante la adquisición de viviendas terminadas permitiría sostener nuevas etapas. Explora la lógica propuesta.</p>
            <div className="impact-model-flow" role="group" aria-label="Flujo conceptual de recursos">{["Aportes iniciales","Ejecución","Adquisición","Continuidad","Legado social"].map((s,i)=><button key={s} type="button" aria-pressed={modelStep===i} onClick={()=>setModelStep(i)}><small>{String(i+1).padStart(2,"0")}</small><strong>{s}</strong></button>)}</div>
            <div className="impact-model-explain" aria-live="polite"><strong>{["Capital humanitario de arranque","Producción y habitabilidad","Evaluación y liquidación","Continuidad condicionada","Recursos sociales potenciales"][modelStep]}</strong><p>{["La Coalición movilizaría los aportes necesarios para iniciar las obras y cubrir necesidades aprobadas.","Los recursos se asignarían a etapas de ejecución, hasta obtener viviendas habitables y documentadas.","Las unidades terminadas podrían acogerse al mecanismo Renace, si se aprueban las familias, las viviendas y el procedimiento de cobro.","Los desembolsos efectivamente recibidos podrían contribuir a la continuidad de las etapas, conforme al flujo de caja y los compromisos pendientes.","Solo después de cubrir obligaciones y preservar las reservas necesarias se evaluaría la disponibilidad de recursos para equipamiento comunitario."][modelStep]}</p></div>
            <p className="impact-note">Escenario conceptual V2.3. No existe aquí confirmación de convenio, fondos recibidos, mecanismo de liquidación aprobado ni compromiso de subsidio. Los valores corresponden al escenario financiero previo a la distinción de las 20 residencias; su elegibilidad y financiamiento están por validar.</p>
            <div className="impact-model-links"><button type="button" className="impact-link" onClick={()=>{setExplorerOpen(false);window.requestAnimationFrame(()=>document.getElementById("venezuela-renace")?.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"}));}}>CONSULTAR VENEZUELA RENACE · BLOQUE 07 →</button><button type="button" className="impact-link" onClick={()=>goTo(3)}>EXPLORAR FACTIBILIDAD FINANCIERA →</button><button type="button" className="impact-link" onClick={()=>goTo(6)}>EXPLORAR TRAZABILIDAD →</button></div>
          </section>}
          {tab===3 && <section className="impact-finance"><h3>Presupuesto de obra consolidado</h3><strong className="exec-total">{usd(contract)}</strong><div className="exec-budget">{[reference.budget[0],reference.budget[1],{label:"Construcción de viviendas",value:reference.budget[2].value+reference.budget[3].value},...reference.budget.slice(4)].map((b,i)=><div key={b.label}><div><strong>{b.label}</strong><span>{usd(b.value)} · {(b.value/contract*100).toFixed(1)}%</span></div><div className="exec-track"><i style={{width:b.value/contract*100+"%",background:["#94a3b8","#d5a52c","#245895","#9a83bc","#64748b"][i]}}/></div></div>)}</div><h3>Origen de los recursos</h3><div className="exec-grid"><article><strong>{usd(coalition)}</strong><small>Coalición Humanitaria</small></article><article><strong>{usd(renace)}</strong><small>Venezuela Renace proyectado</small></article></div><div className="exec-source"><i style={{width:coalition/resources*100+"%"}}/><i style={{width:renace/resources*100+"%"}}/></div><h3>Resumen financiero</h3><table className="exec-table"><tbody>{[["Recursos totales",resources],["Presupuesto habitacional",-contract],["Saldo teórico",resources-contract],["Reserva prevista",-reserve],["Fondo social potencial bruto",social]].map(([l,v])=><tr key={l}><th scope="row">{l}</th><td>{usd(Number(v))}</td></tr>)}</tbody></table><p className="impact-note">Escenario financiero previo a la distinción de 20 residencias internacionales; elegibilidad y financiamiento pendientes de validación. No fondos comprometidos. No incluye costos adicionales de prolongación aún por validar. El detalle mensual y los análisis de sensibilidad se conservan en documentación de revisión independiente.</p></section>}
          {tab===4 && <HumanitarianSchedule/>}
          {tab===5 && <section className="impact-finance"><h3>Participar de distintas maneras</h3><div className="exec-grid">{[["Aportes monetarios","Contribuciones económicas a necesidades aprobadas."],["Materiales y equipos","Bienes y suministros aplicables a la ejecución."],["Pagos directos","Partidas y proveedores autorizados."],["Cooperación técnica","Servicios especializados y apoyo institucional."]].map(([t,d])=><article key={t}><strong style={{fontSize:22}}>{t}</strong><p>{d}</p></article>)}</div><p>Objetivo general de captación: <b>{mill(coalition)}</b>. Las modalidades podrán acordarse con las instituciones participantes, sin doble contabilización.</p></section>}
          {tab===7 && <section className="impact-finance"><div className="exec-social">100% COALICIÓN HUMANITARIA</div><div className="exec-grid">{[["Educación","Escuela básica, preescolar y guardería · 6.000 m² previstos."],["Deporte","Canchas deportivas · 2.448 m² estimados, incluidos en el cuadro complementario."],["Capacitación","Formación profesional y oportunidades productivas."],["Integración comunitaria","Centro Cívico, Faro-Museo y Plaza de las Voluntades."]].map(([t,d])=><article key={t}><strong style={{fontSize:22}}>{t}</strong><p>{d}</p></article>)}</div><h3>Fondo social potencial bruto</h3><strong className="exec-total">{mill(social)}</strong><p className="impact-note">El fondo social potencial bruto es una estimación del escenario financiero y no equivale al fondo remanente final disponible.</p><h3>Equipamiento urbano complementario</h3><div className="exec-grid"><article><strong>10.746 m²</strong><small>Superficie estimada · propuesta preliminar del anteproyecto</small></article></div><p>El cuadro de superficies del Explorer de Proyectos identifica siete componentes de equipamiento urbano complementario no incluidos en el presupuesto habitacional actual. Su presupuesto específico se elaborará tras la validación de los proyectos definitivos.</p><p>Su eventual ejecución estará condicionada a la disponibilidad efectiva del fondo remanente final, una vez cubiertas las obligaciones del proyecto, las reservas necesarias y los compromisos aplicables. No constituye un compromiso de financiación ni de ejecución.</p><p className="impact-note">La referencia educativa de 6.000 m² es independiente del cuadro complementario; su alcance y compatibilidad deberán validarse técnicamente. Las canchas deportivas ya están incluidas en los 10.746 m².</p></section>}
          {tab===6 && (<div id="impact-passport" className="impact-passport-detail">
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
      </div>)}
          {tab===6 && (<div id="impact-trace-detail" className="impact-trace-detail">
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
              onClick={() => setActiveStep(activeStep?.id===step.id ? null : step)}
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

        {activeStep && <article className="impact-trace-description"><h4>{activeStep.title}</h4><p>{activeStep.text}</p></article>}
        <div className="traceability-callout">
          <div>
            <span>PRINCIPIO</span>
            <h4>LA TRANSPARENCIA TAMBIÉN ES LUZ.</h4>
          </div>
          <p>
            Público: impacto agregado. Privado: detalle del aporte. Interno: control, documentación y auditoría.
          </p>
        </div>
      </div>)}
          <p style={{fontSize:12,marginTop:20,color:"#52677a"}}>El propósito permanece. Los mecanismos pueden evolucionar. Escenario de referencia sujeto a evaluación conjunta; no resultados ejecutados.</p>
        </div>
      </div>


      </DetailModal>
      <style>{`
.exec-reference{background:#edf3f7;color:#082b4c;border-left:3px solid #23865b;padding:12px;margin:12px 0;font-size:13px;line-height:1.5}.exec-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr));gap:12px;margin:16px 0}.exec-grid article{background:#f0f5f9;padding:20px;border-radius:6px}.exec-grid strong,.exec-total{display:block;font-size:clamp(24px,3vw,38px);font-weight:850;line-height:1.2}.exec-grid small{display:block;color:#52677a;margin-top:8px}.exec-social{background:#23865b;color:white;padding:18px;font-size:clamp(18px,3vw,30px);font-weight:850;text-align:center;border-radius:6px;margin:12px 0}.exec-budget{display:grid;gap:14px;margin:20px 0}.exec-budget>div>div:first-child{display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px}.exec-track{height:14px;background:#e5eaf0;border-radius:4px;overflow:hidden;margin-top:5px}.exec-track i{display:block;height:100%}.exec-source{display:flex;height:24px;border-radius:4px;overflow:hidden}.exec-source i:first-child{background:#23865b}.exec-source i:last-child{background:#245895}.exec-table{width:100%;border-collapse:collapse;margin:12px 0}.exec-table th,.exec-table td{padding:12px;border-bottom:1px solid #dbe4ec;text-align:left}.exec-table td{text-align:right;white-space:nowrap}.exec-table tr:last-child{background:#edf3f7;font-weight:800}

        #feasibility{background:#f7f5f0;color:#082b4c}
        .impact-compact{width:min(1180px,calc(100% - 64px));margin:0 auto;min-height:100svh;display:flex;flex-direction:column;justify-content:center;gap:clamp(18px,3vh,34px);padding:clamp(84px,12vh,130px) 0 clamp(24px,5vh,60px);box-sizing:border-box}
        .impact-main{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(24px,4vw,64px);align-items:center}
        .impact-copy{min-width:0;container-type:inline-size}.impact-residence-title{font-size:clamp(16px,1.6vw,22px);font-weight:800;line-height:1.25;margin:0 0 8px}.impact-residence-copy{font-size:clamp(13px,1.2vw,17px)!important;line-height:1.45;margin-bottom:12px!important}.impact-reference-label{font-size:12px;font-weight:850;letter-spacing:.08em;margin:0 0 8px;color:#082b4c}.impact-title{font-family:var(--font-display);font-weight:900;font-size:clamp(26px,9.2cqw,59px);line-height:1.02;letter-spacing:-.055em;margin:18px 0}.impact-title span{display:block}.impact-title span:last-child{color:#23865b}.impact-lead{font-size:clamp(15px,1.4vw,20px);line-height:1.45;max-width:490px;margin:0 0 18px}.impact-link{font-size:13px;font-weight:800;text-decoration:underline;text-underline-offset:4px;min-height:44px}
        .impact-principles{display:flex;flex-wrap:wrap;gap:5px 14px;font-size:12px;font-weight:850;letter-spacing:.035em;margin:0 0 4px}.impact-principles span:nth-child(2){color:#1659a7}.impact-principles span:nth-child(3){color:#23865b}.impact-mini{min-width:0;background:#fff;border:1px solid #d5dbe1;border-radius:10px;padding:clamp(14px,2vw,24px);display:grid;gap:9px}.impact-mini-top,.impact-month,.impact-progress-label{display:flex;align-items:center;justify-content:space-between;gap:8px}.impact-mini-top p{font-size:11px;font-weight:800;letter-spacing:.04em}.impact-open{border:1px solid #d5dbe1;padding:7px 10px;font-size:12px;font-weight:700;white-space:nowrap;min-height:36px}.impact-month>strong{font-size:clamp(22px,2.6vw,34px);font-weight:850;white-space:nowrap}.impact-controls{display:flex;gap:4px;align-items:center}.impact-controls button{min-height:36px;min-width:30px;padding:5px 7px;border:1px solid #d5dbe1;font-size:12px;font-weight:700}.impact-controls button:disabled{opacity:.4}.impact-controls .impact-play{background:#082b4c;color:white}.impact-mini input{width:100%;accent-color:#23865b;margin:0;height:28px}.impact-ticks{display:flex;justify-content:space-between;font-size:10px;color:#49647d}.impact-metrics{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.impact-metrics>div+div{border-left:1px solid #dbe4ec;padding-left:10px}.impact-house-legend{display:flex;flex-wrap:wrap;gap:6px 12px;font-size:11px;color:#49647d}.impact-house-legend span{display:flex;align-items:center;gap:5px}.impact-house-legend i{width:10px;height:10px;border-radius:2px;display:inline-block}.impact-metrics small{font-size:12px;color:#49647d;display:block}.impact-metrics strong{font-size:clamp(30px,4vw,48px);font-weight:850;line-height:1.1;font-variant-numeric:tabular-nums}.impact-metrics>div:nth-child(2) strong{color:#23865b}.impact-metrics>div:nth-child(3) strong{color:#b58412}.impact-metrics strong{font-size:clamp(23px,3vw,44px)}.impact-mini svg{display:block;width:100%;max-height:104px}.impact-progress{height:10px;background:#e5eaf0;border-radius:3px;overflow:hidden}.impact-progress>div{height:100%;background:#23865b}.impact-progress-label{font-size:12px;font-weight:700}.impact-note{font-size:10px;color:#49647d;line-height:1.3;margin:0}
        .impact-discover{border-top:1px solid #d5dbe1;padding-top:14px;scroll-margin-top:90px}.impact-discover>p{font-size:11px;font-weight:800;letter-spacing:.06em;margin-bottom:9px}.impact-links{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}.impact-links button{display:flex;align-items:center;gap:9px;text-align:left;background:#fff;border:1px solid #d5dbe1;padding:9px 12px;min-height:44px;font-size:12px;color:#082b4c}.impact-links button span:first-child{color:#1659a7;font-size:11px}.impact-links button span:last-child{margin-left:auto;color:#1659a7}.impact-links button:hover{border-color:#1659a7}.impact-compact button:focus-visible{outline:2px solid #1659a7;outline-offset:2px}
        .impact-trace-detail,.impact-passport-detail{margin:24px 0;padding:18px;background:#f2f6fa;color:#082b4c}.impact-trace-detail .traceability-heading{display:block}.impact-trace-detail .traceability-heading h3,.impact-passport-detail h3{font-size:clamp(22px,4vw,36px);color:#082b4c}.impact-trace-detail .traceability-rail{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:16px 0}.impact-trace-detail .traceability-step{display:flex;align-items:center;justify-content:flex-start;gap:8px;border:1px solid #d5dbe1;background:white;color:#082b4c;padding:9px;min-height:44px}.impact-trace-detail .traceability-node{display:inline-flex;min-width:24px;width:auto;height:auto;background:none;border:0;color:#082b4c}.impact-trace-detail .traceability-node i,.impact-trace-detail .traceability-line{display:none}.impact-trace-detail .traceability-callout{display:block;background:#fff;color:#082b4c;padding:16px}.impact-trace-description{padding:14px;background:white;margin:12px 0}.impact-passport-detail .passport-card{margin-top:18px}
        @media(max-height:760px) and (min-width:901px){.impact-compact{padding-top:76px;padding-bottom:18px;gap:14px}.impact-mini{gap:6px;padding:12px 18px}.impact-mini svg{max-height:72px}.impact-title{margin:12px 0}.impact-discover{padding-top:9px}}
        @media(max-width:900px){.impact-compact{width:calc(100% - 36px);padding-top:100px;gap:20px}.impact-main{grid-template-columns:1fr;gap:18px}.impact-title{font-size:clamp(28px,7.2cqw,52px);margin:12px 0}.impact-lead{margin-bottom:6px}.impact-links{grid-template-columns:repeat(2,minmax(0,1fr))}}
        @media(max-width:420px){.impact-compact{width:calc(100% - 28px);padding-top:84px}.impact-mini{padding:12px;gap:6px}.impact-mini-top p{font-size:10px}.impact-controls button{font-size:11px;padding:5px}.impact-links button{font-size:12px;padding:8px;gap:5px}.impact-title{font-size:clamp(26px,8.6cqw,36px)}.impact-trace-detail .traceability-rail{grid-template-columns:1fr}}
        .impact-nav-head{display:flex;gap:8px;align-items:center}
        .impact-nav-head>button,.impact-nav-footer>button{border:1px solid #1659a7;background:white;color:#082b4c;font-weight:800;cursor:pointer;min-height:44px}
        .impact-nav-head>button{border-radius:50%;width:44px;font-size:25px;line-height:1}
        .impact-nav-head>button:last-child,.impact-nav-footer>button:last-child{background:#082b4c;color:white}
        .impact-nav-head>button:disabled,.impact-nav-footer>button:disabled{opacity:.35;cursor:default}
        .impact-nav-footer{flex:0 0 auto;display:flex;align-items:center;justify-content:space-between;gap:12px;margin:8px 20px 16px;padding:12px 16px;background:white;border:1px solid #d5dbe1;border-radius:12px;box-shadow:0 -4px 22px #082b4c18,0 7px 18px #082b4c20;z-index:2}
        .impact-nav-footer>button{border-radius:8px;padding:9px 16px;font-size:18px}
        .impact-nav-progress{text-align:center;color:#082b4c;font-size:14px}.impact-nav-progress>div{display:flex;justify-content:center}
        .impact-nav-progress button{display:grid;place-items:center;border:0;background:transparent;padding:0;width:18px;height:24px;cursor:pointer}
        .impact-nav-progress button span{width:8px;height:8px;border-radius:50%;background:#aab8c5}.impact-nav-progress button[aria-current=step] span{background:#1659a7;width:11px;height:11px}
        @media(max-width:767px){.pe-content-grid{grid-template-columns:1fr}.impact-nav-footer{margin:4px 8px max(8px,env(safe-area-inset-bottom));padding:8px;gap:4px}.impact-nav-footer>button{font-size:13px;padding:8px}.impact-nav-progress button{width:12px}.impact-nav-head>button{width:36px;min-height:36px;font-size:20px}.impact-nav-head{gap:4px}}
        .impact-nav-tabs{display:flex;flex-wrap:wrap;gap:7px;margin-bottom:24px}
        .impact-nav-tabs button,.pe-gallery-controls button{min-height:44px;border:1px solid #d5dbe1;padding:8px 12px;background:#fff;color:#082b4c;font-size:14px;font-weight:700;cursor:pointer}
        .impact-nav-tabs button[aria-selected=true]{background:#082b4c;color:#fff;border-color:#082b4c}
        dialog:has(.impact-explorer){height:min(86dvh,880px)}
        @media(max-width:767px){dialog:has(.impact-explorer){height:100dvh}.impact-nav-tabs button{font-size:13px;padding:7px 9px}}
        .impact-human-detail h3{font-size:clamp(22px,3vw,32px);font-weight:800;margin:24px 0 12px;color:#082b4c}.impact-human-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:12px 0}.impact-human-grid article{background:#f2f6fa;padding:14px;border:1px solid #e4ebf2;border-radius:6px;display:flex;flex-direction:column;gap:6px}.impact-human-grid strong{font-size:clamp(26px,4vw,42px);line-height:1;color:#23865b;font-weight:850}.impact-human-grid span{font-size:13px;color:#49647d}@media(max-width:480px){.impact-human-grid{grid-template-columns:1fr}}
        .impact-tech-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}.impact-tech-grid article{padding:22px;background:#f2f6fa;border:1px solid #dbe4ec;border-radius:8px}.impact-tech-kicker{font-size:13px;font-weight:800;color:#1659a7}.impact-tech-rate{display:block;font-size:clamp(48px,7vw,78px);font-weight:900;line-height:1;color:#082b4c}.impact-tech-grid article+article .impact-tech-rate{color:#23865b}.impact-tech-grid article>p{font-size:15px}.impact-tech-bar{height:12px;background:#dbe4ec;margin:14px 0;border-radius:4px;overflow:hidden}.impact-tech-bar div{height:100%;background:#23865b}.impact-tech-grid dl{display:grid;grid-template-columns:1fr auto;gap:6px 12px;font-size:14px}.impact-tech-grid dd{font-weight:800}.impact-tech-equation{display:flex;align-items:center;gap:18px;padding:20px 0;border-bottom:1px solid #dbe4ec}.impact-tech-equation>strong{font-size:54px;color:#23865b;line-height:1}.impact-tech h3{font-size:clamp(21px,3vw,32px);font-weight:800;margin:18px 0 8px}.impact-tech-equation h3{margin:0}.impact-tech-process{list-style:none;padding:0;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;margin:14px 0}.impact-tech-process li{display:flex;flex-direction:column;gap:6px;background:#f2f6fa;border-top:3px solid #1659a7;padding:10px;font-size:13px}.impact-tech-process span{color:#1659a7;font-weight:800}.impact-tech .impact-note{font-size:13px;margin:12px 0}.impact-tech>p{font-size:16px}@media(max-width:600px){.impact-tech-grid{grid-template-columns:1fr}.impact-tech-process{grid-template-columns:1fr}.impact-tech-process li{flex-direction:row;align-items:center}}
        .impact-model h3{font-size:clamp(22px,3vw,32px);font-weight:800;color:#082b4c;margin:24px 0 12px}.impact-model-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}.impact-model-grid article{background:#f2f6fa;border:1px solid #dbe4ec;border-radius:8px;padding:20px}.impact-model-grid article span{font-size:12px;color:#1659a7;font-weight:800}.impact-model-grid h4{font-size:24px;font-weight:800;margin:8px 0}.impact-model-grid p,.impact-model p{font-size:16px;line-height:1.55}.impact-model-bar{display:grid;grid-template-columns:4fr 1fr;height:58px;overflow:hidden;border-radius:6px}.impact-model-bar div{display:grid;place-items:center;background:#245895;color:#fff;font-size:clamp(22px,4vw,34px);font-weight:850}.impact-model-bar div+div{background:#23865b}.impact-model-legend{display:grid;grid-template-columns:1fr 1fr;gap:12px;font-size:13px;color:#49647d;margin:8px 0}.impact-model-legend span+span{text-align:right}.impact-model-goal{border-left:4px solid #23865b;padding:16px 20px;background:#f2f7f4;margin:22px 0}.impact-model-goal strong{font-size:clamp(23px,4vw,38px);color:#23865b;font-weight:850}.impact-model-flow{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;margin:16px 0}.impact-model-flow button{min-height:75px;border:1px solid #d5dbe1;background:#fff;color:#082b4c;padding:10px;text-align:left;display:flex;flex-direction:column;gap:6px;font-size:13px}.impact-model-flow button[aria-pressed=true]{background:#082b4c;color:#fff;border-color:#082b4c}.impact-model-flow small{font-weight:800}.impact-model-explain{background:#f2f6fa;padding:18px;border-radius:6px;min-height:110px}.impact-model-explain strong{font-size:20px;color:#082b4c}.impact-model .impact-note{font-size:13px;margin:12px 0}.impact-model-links{display:flex;flex-direction:column;align-items:flex-start;gap:4px}@media(max-width:650px){.impact-model-grid{grid-template-columns:1fr}.impact-model-flow{grid-template-columns:repeat(2,minmax(0,1fr))}}
        .impact-finance h3{font-size:clamp(22px,3vw,32px);font-weight:800;color:#082b4c;margin:24px 0 12px}.impact-finance p{font-size:16px;line-height:1.55}.impact-finance-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.impact-finance-grid article,.impact-finance-result{padding:18px;background:#f2f6fa;border:1px solid #dbe4ec;border-radius:8px}.impact-finance-grid small{color:#1659a7;font-weight:800}.impact-finance h4{font-size:21px;font-weight:800;margin:5px 0}.impact-finance-tranches{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.impact-finance-tranches article{border-top:3px solid #1659a7;background:#f2f6fa;padding:14px}.impact-finance-tranches strong{font-size:34px;color:#1659a7;font-weight:850}.impact-finance-tranches p{font-size:14px}.impact-finance-switch{display:flex;gap:8px;margin:16px 0}.impact-finance-switch button{flex:1;min-height:44px;border:1px solid #d5dbe1;font-weight:800;background:white;color:#082b4c}.impact-finance-switch button[aria-pressed=true]{background:#082b4c;color:white}.impact-finance-timeline{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:14px;align-items:center;padding:20px 0}.impact-finance-timeline small{display:block;font-size:11px;font-weight:800;color:#49647d}.impact-finance-timeline strong{font-size:32px;color:#082b4c;font-weight:850}.impact-finance-track{height:12px;border-radius:5px;background:#dbe4ec;position:relative;margin-bottom:15px}.impact-finance-track div{background:#245895;height:100%;border-radius:5px}.impact-finance-track span{position:absolute;top:18px;left:0;font-size:12px;color:#49647d}.impact-finance-result strong{font-size:19px;color:#082b4c}.impact-finance-rules{padding-left:20px;display:grid;gap:8px;font-size:15px}.impact-finance .impact-note{font-size:13px;margin:12px 0}@media(max-width:600px){.impact-finance-grid,.impact-finance-tranches{grid-template-columns:1fr}.impact-finance-tranches article{display:flex;align-items:center;gap:12px}.impact-finance-timeline{gap:7px}.impact-finance-timeline strong{font-size:24px}.impact-finance-timeline small{font-size:9px}.impact-finance-track span{font-size:10px}}
      `}</style>
    </section>
  );
}
