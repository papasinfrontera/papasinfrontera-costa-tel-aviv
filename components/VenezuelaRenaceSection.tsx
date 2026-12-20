"use client";
import {useState} from "react";
import {DetailModal} from "./DetailModal";
import s from "./InstitutionalCooperation.module.css";

const actors=[
 ["Estado venezolano","ARTICULAR · HABILITAR · CONECTAR","Coordinación nacional, regional y municipal; facilitación de permisos y procesos; identificación y evaluación de familias; articulación de programas públicos, servicios y sostenibilidad comunitaria."],
 ["Sector privado","DESARROLLAR · EJECUTAR","Capacidad técnica, construcción, gestión, innovación y ejecución del proyecto."],
 ["Coalición Humanitaria","CONVOCAR · MOVILIZAR","Posible articulación de voluntades, recursos y capacidades humanitarias."],
 ["Organizaciones no gubernamentales","ACOMPAÑAR · CAPACITAR","Programas sociales, educativos, sanitarios y comunitarios."],
 ["Cooperación internacional","COOPERAR · COMPARTIR","Intercambio de conocimientos, asistencia técnica, especialistas y recursos."],
 ["Venezuela Renace","FACILITAR EL ACCESO HABITACIONAL","Posible mecanismo de adquisición de viviendas terminadas para familias elegibles, sujeto a requisitos oficiales, evaluación bancaria y acuerdos institucionales."]
];
const areas=[
 ["Articulación institucional","Coordinación pública y facilitación administrativa."],
 ["Vivienda e infraestructura","Desarrollo habitacional, urbanismo y servicios."],
 ["Educación y capacitación","Formación profesional e intercambio de conocimientos."],
 ["Salud y asistencia humanitaria","Prevención, atención y acompañamiento comunitario."],
 ["Cooperación internacional","Especialistas, organizaciones y asistencia técnica."],
 ["Deporte y desarrollo social","Convivencia, integración y oportunidades."],
 ["Recursos y mecanismos de apoyo","Aportes, programas e instrumentos de cooperación."],
 ["Tecnología y transparencia","Innovación, trazabilidad y seguimiento de resultados."]
];
const modules=["Mapa de articulación","Simulador Venezuela Renace","Explorador de oportunidades"];
const descriptions=["Comprender las capacidades.","Visualizar recursos y acceso habitacional.","Identificar cómo participar."];
const fmt=(n:number)=>n.toLocaleString("es-ES",{useGrouping:"always"});
const usd=(n:number)=>n.toLocaleString("en-US",{style:"currency",currency:"USD",minimumFractionDigits:2,maximumFractionDigits:2});
const mil=(n:number)=>"$"+(n/1e6).toFixed(2).replace(".",",")+" M";
const clamp=(v:number,min:number,max:number)=>Math.min(max,Math.max(min,Number.isFinite(v)?v:0));

export function VenezuelaRenaceSection(){
 const [tab,setTab]=useState<number|null>(null);
 const [actor,setActor]=useState(0);
 const [units,setUnits]=useState(1000);
 const [price,setPrice]=useState("51038.40");
 const [subsidy,setSubsidy]=useState(80);
 const [mortgage,setMortgage]=useState(false);
 const [human,setHuman]=useState(0);
 const [years,setYears]=useState(25);
 const [rate,setRate]=useState("5");
 const [selected,setSelected]=useState<number[]>([]);
 const [copyState,setCopyState]=useState("");
 const p=clamp(Number(price),0,1000000), state=p*subsidy/100, complement=p-state, contribution=complement*human/100, loan=complement-contribution;
 const r=clamp(Number(rate),0,100)/1200,n=years*12;
 const payment=loan===0?0:r===0?loan/n:loan*r/(-Math.expm1(-n*Math.log1p(r)));
 const profile="Áreas de interés para la cooperación con Costa Tel Aviv (exploración no vinculante):\n"+selected.map(i=>areas[i][0]).join("\n");
 const copy=async()=>{try{await navigator.clipboard.writeText(profile);setCopyState("Perfil copiado.");}catch{setCopyState("No se pudo copiar automáticamente. Selecciona y copia el texto del perfil.");}};
 const openMap=(i:number)=>{setActor(i);setTab(0)};
 return <section id="venezuela-renace" className={s.section}>
  <div className={s.wrap}>
   <p className="section-index section-index--dark">07 / ARTICULACIÓN INSTITUCIONAL</p>
   <h2 className={s.heroTitle}>UN PROPÓSITO COMÚN.<span>UN ESFUERZO COMPARTIDO.</span></h2>
   <p className={s.lead}>Estado, sector privado, organizaciones no gubernamentales y cooperación internacional pueden converger alrededor de una misma visión: impulsar una respuesta habitacional y comunitaria de alto impacto para La Guaira.</p>
   <p className={s.lead}>El Estado tiene una función vital en este modelo: <strong>articular, habilitar y conectar.</strong></p>
   <button className={s.link} type="button" onClick={()=>openMap(0)}>CONOCER CÓMO SE ARTICULA +</button>
   <button type="button" className="volunteer-inline-cta" data-volunteer-cta="institution" aria-haspopup="dialog" aria-controls="volunteer-dialog">EXPLORAR OPORTUNIDADES DE COOPERACIÓN <span aria-hidden="true">→</span></button>
   <div className={s.heroCards}>
    <button type="button" className={s.stateCard} onClick={()=>openMap(0)}><span>01 / ARTICULACIÓN ESTATAL</span><strong>EL ESTADO VENEZOLANO</strong><p>Articulador institucional vital.</p><b>EXPLORAR SU ROL ↗</b></button>
    <button type="button" className={s.renaceCard} onClick={()=>setTab(1)}><span>02 / COOPERACIÓN HABITACIONAL</span><strong>VENEZUELA RENACE</strong><p>Potencial mecanismo de acceso a una vivienda digna.</p><b>CONOCER EL PROGRAMA ↗</b></button>
   </div>
   <p className={s.kicker}>EXPLORAR LA COOPERACIÓN INSTITUCIONAL</p>
   <div className={s.moduleGrid}>{modules.map((m,i)=><button key={m} type="button" onClick={()=>setTab(i)}><small>0{i+1}</small><strong>{m}</strong><span>{descriptions[i]}</span><b aria-hidden="true">↗</b></button>)}</div>
   <p className={s.note}>Escenario de cooperación propuesto, abierto a evaluación y validación institucional. No implica acuerdos formalizados.</p>
  </div>
  <DetailModal section="07 · ARTICULACIÓN INSTITUCIONAL" open={tab!==null} title={modules[tab??0]} onClose={()=>setTab(null)} footer={<div className={s.footerNav}><button disabled={tab===0} onClick={()=>setTab(t=>Math.max(0,(t??0)-1))}>← Anterior</button><span>{(tab??0)+1} / 3</span><button disabled={tab===2} onClick={()=>setTab(t=>Math.min(2,(t??0)+1))}>Siguiente →</button></div>}>
    <div className={s.explorer}>
     <nav className={s.tabs} aria-label="Módulos institucionales">{modules.map((m,i)=><button type="button" aria-pressed={tab===i} key={m} onClick={()=>setTab(i)}>0{i+1} · {m}</button>)}</nav>
     {tab===0&&<div className={s.map}>
       <p className={s.kicker}>ECOSISTEMA PROPUESTO DE COOPERACIÓN</p><h3>CONECTAR CAPACIDADES.</h3>
       <button className={s.mapState} aria-pressed={actor===0} onClick={()=>setActor(0)}><strong>ESTADO VENEZOLANO</strong><span>ARTICULADOR INSTITUCIONAL VITAL</span></button>
       <div className={s.connector} aria-hidden="true">↓</div>
       <div className={s.actorGrid}>{actors.slice(1,5).map((a,i)=><button key={a[0]} aria-pressed={actor===i+1} onClick={()=>setActor(i+1)}><strong>{a[0]}</strong><span>Explorar +</span></button>)}</div>
       <button className={s.mapRenace} aria-pressed={actor===5} onClick={()=>setActor(5)}><strong>VENEZUELA RENACE</strong><span>Posible mecanismo de apoyo habitacional</span></button>
       <div className={s.actorDetail} aria-live="polite"><p className={s.kicker}>{actors[actor][1]}</p><h4>{actors[actor][0]}</h4><p>{actors[actor][2]}</p></div>
       <div className={s.impact}>1.000 FAMILIAS · 5.000 VIDAS ESTIMADAS</div>
       <p className={s.note}>Diagrama conceptual, no organigrama oficial ni estructura de subordinación. No representa acuerdos institucionales.</p>
     </div>}
     {tab===1&&<div className={s.sim}>
       <p className={s.kicker}>VENEZUELA RENACE / SIMULADOR INSTITUCIONAL</p><h3>RECURSOS QUE SE TRANSFORMAN EN HOGARES.</h3>
       <p>Ejercicio hipotético para viviendas familiares terminadas. El programa se considera como posible mecanismo de adquisición, no como financiador de la construcción.</p>
       <article className={s.normative} aria-labelledby="renace-framework">
        <p className={s.kicker}>MARCO INSTITUCIONAL DE REFERENCIA</p>
        <h4 id="renace-framework">VENEZUELA RENACE</h4>
        <div className={s.normDate}><strong>5 DE JULIO DE 2026</strong><p>Decreto Presidencial N.º 5.374 · Gaceta Oficial Extraordinaria N.º 7.046. Autorización de creación de la Fundación Venezuela Renace.</p><a href="https://www.tradex.com.ve/wp-content/uploads/Tradex-12va-Reforma-del-Arancel-de-Aduanas.pdf#page=2" target="_blank" rel="noopener noreferrer">Referencia posterior en Gaceta Oficial del 6 de noviembre de 2026 ↗</a></div>
        <p>El crédito social para la adquisición de vivienda principal de familias afectadas por los sismos contempla los siguientes tramos, según las condiciones publicadas por las entidades bancarias:</p>
        <div className={s.normTier}><small>HASTA EL EQUIVALENTE A USD 70.000</small><div className={s.normSplit}><div><strong>80%</strong><span>Subsidio directo</span></div><div><strong>20%</strong><span>Financiamiento</span></div></div><div className={s.bar} aria-label="80% subsidio y 20% financiamiento"><div style={{width:"80%"}}/><div style={{width:"20%"}}/></div></div>
        <div className={s.normTier}><small>DESDE USD 70.001 HASTA USD 100.000 (EQUIVALENTE)</small><div className={s.normSplit}><div><strong>50%</strong><span>Subsidio directo</span></div><div><strong>50%</strong><span>Financiamiento</span></div></div><div className={s.bar} aria-label="50% subsidio y 50% financiamiento"><div style={{width:"50%"}}/><div style={{width:"50%"}}/></div></div>
        <div className={s.normMetrics}>{[["25","Años de plazo máximo"],["5%","Tasa anual"],["12","Meses de gracia"]].map(([v,t])=><div key={t}><strong>{v}</strong><span>{t}</span></div>)}</div>
        <p className={s.note}>Crédito denominado en Unidad de Valor de Crédito (UVC), pagadero en bolívares conforme al Índice de Inversión (IDI). Las cuotas reales pueden variar; el simulador inferior no reproduce la indexación ni el período de gracia.</p>
        <div className={s.normSources}><strong>FUENTES INSTITUCIONALES</strong><a href="https://www.bancodevenezuela.com/credito-social-para-la-restitucion-de-vivienda/" target="_blank" rel="noopener noreferrer">Banco de Venezuela · Condiciones del crédito social ↗</a><a href="https://www.bdt.com.ve/venezuela-renace/" target="_blank" rel="noopener noreferrer">Banco Digital de los Trabajadores · Venezuela Renace ↗</a><a href="https://www.bancodevenezuela.com/index.html%40p%3D39476.html" target="_blank" rel="noopener noreferrer">Prensa BDV · 28 de agosto de 2026 ↗</a></div>
        <p className={s.note}>El decreto citado se refiere a la creación de la Fundación; las condiciones financieras proceden de publicaciones bancarias. No se ha identificado aquí el instrumento específico del subsidio. Su aplicación a Costa Tel Aviv requiere evaluación y aprobación institucional.</p>
       </article>
       <div className={s.controls}>
        <label><span>Viviendas familiares <strong>{fmt(units)}</strong></span><input type="range" min="0" max="1000" step="10" value={units} onChange={e=>setUnits(+e.target.value)}/></label>
        <label><span>Valor referencial por vivienda (USD)</span><input type="number" min="0" max="1000000" step="0.01" value={price} onChange={e=>setPrice(e.target.value)} onBlur={()=>setPrice(p.toFixed(2))}/></label>
        <label><span>Subsidio institucional hipotético <strong>{subsidy}%</strong></span><input type="range" min="0" max="80" step="5" value={subsidy} onChange={e=>setSubsidy(+e.target.value)}/></label>
       </div>
       <div className={s.kpis}><div><small>Recursos institucionales potenciales</small><strong>{mil(state*units)}</strong><span>{usd(state*units)}</span></div><div><small>Complemento de adquisición</small><strong>{mil(complement*units)}</strong><span>{usd(complement*units)}</span></div></div>
       <div className={s.bar} aria-label={subsidy+"% subsidio, "+(100-subsidy)+"% complemento"}><div style={{width:subsidy+"%"}}>{subsidy>=15?subsidy+"%":""}</div><div style={{width:100-subsidy+"%"}}>{100-subsidy}%</div></div>
       <div className={s.legend}><span>● Subsidio institucional</span><span>● Complemento de adquisición</span></div>
       <div className={s.total}><small>VALOR TOTAL DE ADQUISICIÓN</small><strong>{usd(p*units)}</strong></div>
       <div className={s.mortgage}>
        <label className={s.check}><input type="checkbox" checked={mortgage} onChange={e=>setMortgage(e.target.checked)}/><strong>Deseo calcular la cuota hipotecaria mensual.</strong></label>
        {!mortgage?<p className={s.note}>Opción voluntaria para explorar el costo mensual de financiar el complemento de adquisición.</p>:<>
         <h4>SIMULADOR HIPOTECARIO POR FAMILIA</h4>
         <div className={s.controls}>
          <label><span>Cobertura humanitaria del complemento <strong>{human}%</strong></span><input type="range" min="0" max="100" step="5" value={human} onChange={e=>setHuman(+e.target.value)}/></label>
          <div className={s.fields}><label><span>Plazo hipotecario</span><select value={years} onChange={e=>setYears(+e.target.value)}>{[5,10,15,20,25].map(y=><option key={y} value={y}>{y} años</option>)}</select></label><label><span>Tasa anual hipotética (%)</span><input type="number" min="0" max="100" step=".1" value={rate} onChange={e=>setRate(e.target.value)} onBlur={()=>setRate(String(clamp(Number(rate),0,100)))}/></label></div>
         </div>
         <dl className={s.breakdown}>{[["Valor de la vivienda",p],["Subsidio institucional",state],["Complemento de adquisición",complement],["Aporte humanitario hipotético",contribution],["Capital hipotecario",loan],["Intereses totales estimados",Math.max(0,payment*n-loan)],["Total a pagar por la hipoteca",payment*n]].map(([label,value])=><div key={label}><dt>{label}</dt><dd>{usd(Number(value))}</dd></div>)}</dl>
         <div className={s.payment} aria-live="polite"><small>CUOTA HIPOTECARIA MENSUAL ESTIMADA</small><strong>{usd(payment)}</strong>{loan===0&&<p>Sin deuda hipotecaria de adquisición en este escenario.</p>}</div>
         <p className={s.note}>Amortización francesa, tasa nominal anual dividida entre 12, cuotas constantes. No incluye seguros, comisiones, impuestos ni período de gracia.</p>
        </>}
       </div>
       <details className={s.program}><summary>Alcance y condiciones del escenario de referencia</summary><p>El 80% es una hipótesis de subsidio del ejercicio, no cobertura de familias ni aprobación de recursos. El 5% anual y los 25 años son parámetros ilustrativos editables. Las condiciones oficiales, límites de elegibilidad, plazos de gracia, evaluación bancaria e incorporación del proyecto requieren confirmación. Los valores pueden no corresponder a las condiciones aplicables a cada familia.</p></details>
       <p className={s.note}>Valor unitario referencial editable, no precio de venta. Se excluyen las 20 residencias de cooperación internacional. Esta simulación no es oferta de crédito, aprobación de subsidio, compromiso institucional ni prueba de viabilidad financiera.</p>
     </div>}
     {tab===2&&<div className={s.opportunities}>
       <p className={s.kicker}>EXPLORADOR DE OPORTUNIDADES</p><h3>¿CÓMO PODEMOS COOPERAR?</h3><p>Selecciona las áreas que mejor representan las capacidades o intereses de tu organización.</p>
       <div className={s.areaGrid}>{areas.map((a,i)=><button key={a[0]} aria-pressed={selected.includes(i)} onClick={()=>{setCopyState("");setSelected(old=>old.includes(i)?old.filter(v=>v!==i):[...old,i])}}><span>{selected.includes(i)?"✓":"+"}</span><strong>{a[0]}</strong><small>{a[1]}</small></button>)}</div>
       <p className={s.kicker}>{selected.length} / 8 ÁREAS SELECCIONADAS</p>
       {selected.length>0&&<textarea aria-label="Perfil de cooperación" className={s.profile} readOnly value={profile} rows={selected.length+2}/>}
       <button className={s.primary} disabled={!selected.length} onClick={copy}>COPIAR MI PERFIL DE COOPERACIÓN</button><p role="status">{copyState}</p>
       <button className={s.link} onClick={()=>{setTab(null);requestAnimationFrame(()=>document.getElementById("participate")?.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"}))}}>CONTINUAR A PARTICIPACIÓN →</button>
       <p className={s.note}>Exploración voluntaria y no vinculante. No se registra ni se envía información; no formaliza compromisos.</p>
     </div>}
    </div>
  </DetailModal>
 </section>
}
