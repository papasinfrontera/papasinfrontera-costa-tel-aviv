"use client";
import {useState,useEffect,useLayoutEffect,useRef} from "react";
import {MasterModal} from "./MasterModal";
export const hfiTabs=["Capital y CAPEX","Presupuesto de obra","Financiación","Cronograma y flujo de caja","OPEX y desarrollo comunitario","Impacto humanitario","Trazabilidad y gobernanza","Donación tecnológica"];
const stages=[["I",180,0,60,198,288,320,380],["II",180,195,285,353,443,447,535],["III",180,349,439,507,597,601,689],["IV",180,525,615,683,773,777,865],["V-A",120,669,759,804,894,919,986],["V-B",180,866,956,1024,1114,1118,1206]] as const;
export const hfiHorizon=38;
export const hfiDeliveries=stages.map(s=>Math.ceil(s[5]/30));
export const hfiHomesAt=(m:number)=>stages.filter(s=>Math.ceil(s[5]/30)<=m).reduce((n,s)=>n+s[1],0);
const money=(n:number)=>"$"+new Intl.NumberFormat("es-ES",{minimumFractionDigits:2,maximumFractionDigits:2,useGrouping:"always"}).format(n);
const total=60730720, capex=52059168, gift=19900000, coop=40830720, development=8237974.4, opex=433577.6;
const colors=["#a0acbc","#5689af","#17456a","#c5a34f","#8999aa"];
const budget=[["Terreno, proyecto y permisos",3123550.08,6],["Urbanismo e infraestructura",15732280.57,30.22],["Construcción de Edificaciones Residenciales",27508064.37,52.84],["Imprevistos",2602958.4,5],["Incidencia presupuestaria IVA",3092314.58,5.94]] as const;
const trace=[["Aporte","Registro y destino aprobado"],["Custodia","Separación y control de recursos"],["Autorización","Presupuesto y aprobación institucional"],["Certificación","Hitos, evidencia y revisión técnica"],["Desembolso","Pago documentado y conciliación"],["Auditoría","Rendición de cuentas e impacto"]];
const kpis=[
[["CAPEX habitacional",money(capex)],["Recursos globales proyectados",money(total)],["Inversión por m²","$980,00"],["Inversión por vivienda",money(51038.4)],["Superficie vendible","53.121,60 m²"],["Edificios residenciales","34"]],
budget.map(b=>[b[0],money(b[1])+" · "+b[2].toFixed(2).replace(".",",")+"%"]).concat([["CAPEX habitacional total",money(capex)]]),
[["Capital filantrópico",money(gift)],["Financiación institucional potencial",money(coop)],["Capital inicial objetivo",money(5970000)],["Multiplicador de financiación","3,05×"],["Complemento filantrópico familiar",money(10207680)],["Cobertura institucional objetivo","80%"]],
[["Primera entrega","Mes 10"],["Primera recuperación","Mes 11"],["Captación filantrópica","14 meses"],["Grupos de ejecución","6"],["Cierre habitacional","Mes 38"],["Recuperación final","Mes 41"]],
[["Recursos para equipamiento y gestión",money(development+opex)],["Equipamiento urbano y sostenibilidad",money(development)],["OPEX institucional asignado",money(opex)],["Incidencia del fondo de gestión","5%"],["OPEX asignado / recursos globales","0,71%"],["Equipamiento Urbano Integral","10.746 m²"]],
[["Familias beneficiarias","1.000"],["Personas beneficiadas estimadas","5.000"],["Viviendas familiares y residencias","1.020"],["Residencias humanitarias","20"],["Estacionamientos","510"],["Deuda familiar objetivo","$0,00"]],
trace];
type Item={label:string,value:number,color:string};
function Allocation({items,base}:{items:Item[],base:number}){return <div className="hfi-allocation"><svg viewBox="0 0 180 180" role="img" aria-label="Distribución proporcional de recursos">{items.map((x,i)=><circle key={x.label} cx="90" cy="90" r="67" fill="none" stroke={x.color} strokeWidth="29" pathLength="100" strokeDasharray={(x.value/base*100)+" "+(100-x.value/base*100)} strokeDashoffset={-items.slice(0,i).reduce((a,b)=>a+b.value/base*100,0)} transform="rotate(-90 90 90)"/>)}<text x="90" y="88" textAnchor="middle" fontSize="17" fontWeight="800" fill="#17456a">{(base/1e6).toFixed(2).replace(".",",")} M</text><text x="90" y="105" textAnchor="middle" fontSize="10" fill="#52677a">USD</text></svg><div className="hfi-legend">{items.map(x=><div key={x.label}><i style={{background:x.color}}/><span>{x.label}<b>{money(x.value)}</b></span><strong>{(x.value/base*100).toFixed(2).replace(".",",")}%</strong></div>)}</div></div>}

const shortTabs=["Capital y CAPEX","Presupuesto","Financiación","Cronograma","OPEX y legado","Impacto","Trazabilidad","Donación tecnológica"];
const paths=["M3 10L12 4l9 6M5 10v10h14V10M9 20v-6h6v6","M4 20V4h16v16zM8 8h8M8 12h8M8 16h5","M4 8h16v12H4zM8 8V4h8v4M9 14h6","M4 5h16v15H4zM4 10h16M8 3v4M16 3v4","M12 21V11M12 15C2 15 3 4 3 4s9-1 9 8M12 12c0-8 9-8 9-8s1 11-9 12","M12 3a4 4 0 1 0 0 8a4 4 0 1 0 0-8M5 21v-4a7 7 0 0 1 14 0v4M2 18v-3M22 18v-3","M12 3l8 3v6c0 5-8 9-8 9s-8-4-8-9V6zM8 12l3 3 5-6","m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18"];
function Glyph({n}:{n:number}){return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={paths[n%paths.length]}/></svg>}
function Metric({label,value,index=0,accent=false}:{label:string,value:string,index?:number,accent?:boolean}){return <article className={"hfi-metric"+(accent?" accent":"")}><span className="hfi-icon"><Glyph n={index}/></span><div><small>{label}</small><strong>{value}</strong></div></article>}
function Pictograms({indicatorLabels=false}:{indicatorLabels?:boolean}={}){return <div className="hfi-pictograms"><article><svg viewBox="0 0 210 65" role="img" aria-label="20 símbolos, 50 familias por símbolo">{Array.from({length:20},(_,i)=><g key={i} transform={"translate("+(5+i%10*20)+","+(3+Math.floor(i/10)*31)+")"}><path d="M0 9 L8 1 L16 9 V25 H0Z" fill="#17456a"/><rect x="6" y="15" width="4" height="10" fill="white"/></g>)}</svg><strong>1.000</strong><span>Familias beneficiarias</span><small>1 casa = 50 familias</small></article><article><svg viewBox="0 0 210 78" role="img" aria-label="25 símbolos, 200 personas por símbolo">{Array.from({length:25},(_,i)=><g key={i} transform={"translate("+(5+i%10*20)+","+(Math.floor(i/10)*25)+")"} fill="#23865b"><circle cx="8" cy="4" r="4"/><path d="M4 10h8l3 9h-4v6H5v-6H1z"/></g>)}</svg><strong>5.000</strong><span>{indicatorLabels?"Personas beneficiadas estimadas":"Personas estimadas"}</span><small>1 símbolo = 200 personas</small></article></div>}
function FundingBars(){return <div className="hfi-funding-bars"><h4>Origen potencial de los recursos</h4><strong className="hfi-big">{money(total)}</strong><div className="hfi-stacked"><span style={{width:gift/total*100+"%",background:"#23865b"}}>32,77%</span><span style={{width:coop/total*100+"%",background:"#17456a"}}>67,23%</span></div><div className="hfi-pair"><div><small>Capital filantrópico</small><b>{money(gift)}</b></div><div><small>Financiación institucional potencial</small><b>{money(coop)}</b></div></div><h4>Modelo habitacional por familia</h4><strong>{money(51038.4)}</strong><div className="hfi-stacked"><span style={{width:"80%",background:"#17456a"}}>80%</span><span style={{width:"20%",background:"#23865b"}}>20%</span></div><div className="hfi-pair"><div><small>Financiación institucional potencial</small><b>{money(40830.72)}</b></div><div><small>Complemento filantrópico</small><b>{money(10207.68)}</b></div></div><div className="hfi-inline"><b>3,05×</b><span>Multiplicador potencial de financiación</span></div></div>}
export function HfiExplorer({open,onClose,tab,onTab}:{open:boolean,onClose:()=>void,tab:number,onTab:(n:number)=>void}){
const [graph,setGraph]=useState(false);const [stage,setStage]=useState(-1);const [page,setPage]=useState(0);const [traceIndex,setTraceIndex]=useState(0);const [compact,setCompact]=useState(false);const [tiny,setTiny]=useState(false);const viewRef=useRef<HTMLDivElement>(null);
const [mobile,setMobile]=useState(false);
const [viewSize,setViewSize]=useState({width:0,height:0});
const [splitKey,setSplitKey]=useState<string|null>(null);
const contentRef=useRef<HTMLDivElement>(null);
const innerRef=useRef<HTMLDivElement>(null);
useEffect(()=>{const mq=window.matchMedia("(max-width: 767px)");const update=()=>setMobile(mq.matches);update();mq.addEventListener("change",update);return()=>mq.removeEventListener("change",update)},[]);
const donation=tab===hfiTabs.length-1;
const navigate=(n:number)=>{onTab(Math.max(0,Math.min(hfiTabs.length-1,n)));setPage(0);setStage(-1);setTraceIndex(0)};
useEffect(()=>{if(!open)return;const handler=(e:KeyboardEvent)=>{if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||!["ArrowLeft","ArrowRight"].includes(e.key))return;const el=e.target as HTMLElement;if(el?.closest("input,select,textarea,[contenteditable=true]"))return;e.preventDefault();navigate(tab+(e.key==="ArrowRight"?1:-1))};document.addEventListener("keydown",handler);return()=>document.removeEventListener("keydown",handler)},[open,tab,onTab]);
useEffect(()=>{if(!open||!viewRef.current)return;const el=viewRef.current;const ro=new ResizeObserver(([entry])=>{setCompact(entry.contentRect.height<375||entry.contentRect.width<500);setTiny(entry.contentRect.height<235);const width=Math.round(entry.contentRect.width),height=Math.round(entry.contentRect.height);setViewSize(size=>size.width===width&&size.height===height?size:{width,height})});ro.observe(el);return()=>ro.disconnect()},[open]);
useEffect(()=>{setPage(0)},[tab,graph,compact,tiny]);
const chosen=stage<0?null:stages[stage];
const allocation=[{label:"CAPEX habitacional",value:capex,color:"#17456a"},{label:"Equipamiento urbano y sostenibilidad",value:development,color:"#23865b"},{label:"Fondo de Gestión y Cooperación Humanitaria",value:opex,color:"#c5a34f"}];
// Desktop keeps the previous pagination. On mobile, first lay out the full
// module and measure its natural height against the actual scroll viewport.
const fitKey=tab+":"+Number(graph)+":"+viewSize.width+":"+viewSize.height;
const mobileSplit=mobile&&splitKey===fitKey;
const canSplit=!donation&&(!graph||tab===2||tab===5);
useLayoutEffect(()=>{
  if(!open||!mobile||mobileSplit||!canSplit||!viewSize.height)return;
  const panel=contentRef.current,inner=innerRef.current;
  if(!panel||!inner)return;
  const measure=()=>{if(panel.clientHeight>0&&panel.scrollHeight>panel.clientHeight+2)setSplitKey(fitKey)};
  measure();
  const observer=new ResizeObserver(measure);observer.observe(panel);observer.observe(inner);
  return()=>observer.disconnect();
},[open,mobile,mobileSplit,canSplit,fitKey,viewSize.height]);
useLayoutEffect(()=>{if(mobile&&contentRef.current)contentRef.current.scrollTop=0},[mobile,tab,graph,page]);
useEffect(()=>{if(mobile)setPage(0)},[fitKey,mobile]);
const chartPages=graph&&(mobile?mobileSplit:compact)&&(tab===2||tab===5)?2:1;
const paged=(mobile?mobileSplit:compact)&&!graph&&!donation;
const count=mobile?3:tiny?2:3;
const pages=paged?Math.ceil(6/count):chartPages;
const show=(i:number)=>!paged||Math.floor(i/count)===page;
const graphFunding=tab===2&&graph;
const fundingOrigin=<Allocation items={[{label:"Capital filantrópico",value:gift,color:"#23865b"},{label:"Financiación institucional potencial",value:coop,color:"#17456a"}]} base={total}/>;
const fundingFamily=<div className="hfi-funding-bars"><h4>Modelo habitacional por familia</h4><strong>{money(51038.4)}</strong><div className="hfi-stacked"><span style={{width:"80%",background:"#17456a"}}>80%</span><span style={{width:"20%",background:"#23865b"}}>20%</span></div><div className="hfi-pair"><div><small>Institucional potencial</small><b>{money(40830.72)}</b></div><div><small>Complemento filantrópico</small><b>{money(10207.68)}</b></div></div><div className="hfi-inline"><b>3,05×</b><span>Multiplicador potencial</span></div></div>;
function gantt(){const axisStart=chosen?chosen[2]:0,axisEnd=chosen?chosen[7]:1260,scale=(d:number)=>70+(d-axisStart)/(axisEnd-axisStart)*520;const ticks=chosen?Array.from({length:5},(_,i)=>axisStart+(axisEnd-axisStart)*i/4):[0,300,600,900,1200];return <div className="hfi-gantt"><div className="hfi-gantt-head"><select aria-label="Seleccionar etapa" value={stage} onChange={e=>setStage(Number(e.target.value))}><option value={-1}>Todas las etapas</option>{stages.map((s,i)=><option key={s[0]} value={i}>Etapa {s[0]}</option>)}</select><div className="hfi-stage-buttons">{["Total",...stages.map(s=>s[0])].map((s,i)=><button key={s} aria-pressed={stage===i-1} onClick={()=>setStage(i-1)}>{s}</button>)}</div></div><svg viewBox="0 0 615 205" role="img" aria-label="Cronograma proyectado por etapas"><g fontSize="12" fill="#52677a">{ticks.map((d,i)=><g key={i}><line x1={scale(d)} x2={scale(d)} y1="20" y2="198" stroke="#dbe4ec"/><text x={scale(d)} y="14" textAnchor="middle">M{Math.ceil(d/30)}</text></g>)}</g>{(chosen?[chosen]:stages).map((s,i)=><g key={s[0]}><text x="62" y={35+i*28} textAnchor="end" fill="#17456a" fontSize="13">{s[0]}</text>{[[s[2],s[3],"#98a5b5"],[s[3],s[4],"#17456a"],[s[4],s[5],"#5689af"],[s[6],s[7],"#23865b"]].map(([a,b,c],j)=><rect key={j} x={scale(Number(a))} y={23+i*28+(j===3?14:0)} width={scale(Number(b))-scale(Number(a))} height={j===3?6:12} rx="2" fill={String(c)}/>)}</g>)}</svg><div className="hfi-key">{[["Urbanismo","#98a5b5"],["Estructuras","#17456a"],["Cierre de obra","#5689af"],["Recuperación","#23865b"]].map(([t,c])=><span key={t}><i style={{background:c}}/>{t}</span>)}</div><div className="hfi-gantt-summary"><span>{chosen?chosen[1]:"1.020"} unidades</span><span>Entrega M{chosen?Math.ceil(chosen[5]/30):38}</span><span>Recuperación M{chosen?Math.ceil(chosen[7]/30):41}</span></div></div>}
const content=donation?<article className="hfi-donation" aria-labelledby="hfi-donation-title">
  <div className="hfi-donation-title"><Glyph n={7}/><h3 id="hfi-donation-title">Donación tecnológica de la empresa promotora y constructora</h3></div>
  <p>La empresa promotora y constructora asumirá íntegramente el desarrollo del software y de la plataforma tecnológica, integrando sus capacidades técnicas, experiencia y recursos especializados, mediante la conformación de un equipo multidisciplinario de expertos en tecnología e inteligencia artificial.</p>
  <p>El desarrollo se realizará en estrecha colaboración con la Coalición Humanitaria, aprovechando su experiencia, conocimiento operativo y visión institucional, con el objetivo de construir una plataforma de clase mundial, bajo criterios de excelencia tecnológica, seguridad, confiabilidad, escalabilidad y trazabilidad.</p>
  <p>La solución tecnológica resultante será donada y entregada a la Coalición Humanitaria, facilitando su continuidad, evolución y aplicación en futuros proyectos e iniciativas humanitarias.</p>
  <p className="hfi-donation-note">Propuesta sujeta a evaluación, aprobación y formalización institucional.</p>
</article>:!graph?(
tab===1?<div className="hfi-budget">{budget.map((b,i)=>show(i)&&<article key={b[0]}><div><span>{b[0]}</span><b>{money(b[1])}</b><em>{b[2].toFixed(2).replace(".",",")}%</em></div><div className="hfi-track"><i style={{width:b[2]+"%",background:colors[i]}}/></div></article>)}{show(5)&&<div className="hfi-total"><small>CAPEX habitacional total</small><b>{money(capex)}</b></div>}</div>:
tab===5?<><div className="hfi-impact">{(mobile?(!mobileSplit||page===0):(!compact||page===0)&&!tiny)&&<Pictograms indicatorLabels={mobile}/>}<div className="hfi-kpis">{kpis[5].map(([label,value],i)=>(mobile?i>=2&&show(i):compact?show(i):i>=2)&&<Metric key={label} label={label} value={value} index={i===0?0:i===1?5:i} accent={i===1}/>)}</div></div></>:
tab===6?<div className="hfi-trace">{trace.map(([a,b],i)=>show(i)&&<article key={a}><span className="hfi-icon"><Glyph n={i}/></span><div><b>{i+1}. {a}</b><small>{b}</small></div></article>)}</div>:
<div className={"hfi-kpis hfi-kpis-"+tab}>{kpis[tab].map(([label,value],i)=>show(i)&&<Metric key={label} label={label} value={value} index={tab+i} accent={(tab===0&&i===1)||(tab===2&&(i===0||i===3))||(tab===4&&i===1)}/>)}</div>
):tab===0?<div className="hfi-capital-graph"><strong className="hfi-big">{money(total)}</strong><small>Recursos globales proyectados</small>{allocation.map(p=><div key={p.label}><div className="hfi-pair"><span>{p.label}</span><b>{money(p.value)}</b></div><div className="hfi-track"><i style={{width:p.value/total*100+"%",background:p.color}}/></div></div>)}</div>:
tab===1?<Allocation items={budget.map((b,i)=>({label:b[0],value:b[1],color:colors[i]}))} base={capex}/>:
tab===2?(mobile?(mobileSplit?(page===0?fundingOrigin:fundingFamily):<>{fundingOrigin}{fundingFamily}</>):compact?(page===0?fundingOrigin:fundingFamily):<FundingBars/>):
tab===3?gantt():
tab===4?<Allocation items={allocation.slice(1)} base={development+opex}/>:
tab===5?<div className="hfi-impact-graph">{(!(mobile?mobileSplit:compact)||page===0)&&<Pictograms/>}{(!(mobile?mobileSplit:compact)||page===1)&&<div><h4>Aplicación potencial de los recursos</h4><div className="hfi-stacked">{allocation.map(p=><span key={p.label} style={{width:p.value/total*100+"%",background:p.color}}/>)}</div><div className="hfi-legend">{allocation.map(p=><div key={p.label}><i style={{background:p.color}}/><span>{p.label}</span><b>{money(p.value)}</b></div>)}</div></div>}</div>:
<div className="hfi-trace-flow"><div className="hfi-flow-grid">{trace.map(([a],i)=><button key={a} aria-pressed={traceIndex===i} onClick={()=>setTraceIndex(i)}><Glyph n={i}/><b>{i+1}. {a}</b><span aria-hidden="true">{i===5?"✓":"→"}</span></button>)}</div><article><strong>{trace[traceIndex][0]}</strong><p>{trace[traceIndex][1]}</p></article></div>;
return <MasterModal open={open} onClose={onClose} labelledBy="hfi-heading" headerLabel="COSTA TEL AVIV / INTELIGENCIA FINANCIERA HUMANITARIA" bodyClassName="hfi-body" resetKey={tab} footer={<div className="hfi-footer"><button className="hfi-prev" disabled={tab===0} onClick={()=>navigate(tab-1)}>← <span>Anterior</span></button><div className="hfi-progress-wrap"><nav className="hfi-progress" aria-label="Avance entre módulos">{hfiTabs.map((t,i)=><button key={t} aria-label={"Ir a "+t} title={t} aria-current={tab===i?"step":undefined} data-past={i<tab} onClick={()=>navigate(i)}>{i+1}</button>)}</nav><small aria-live="polite">{tab+1} / {hfiTabs.length}</small></div><button className="hfi-next" onClick={()=>donation?onClose():navigate(tab+1)}>{donation?"Cerrar":"Siguiente"} <span aria-hidden="true">→</span></button></div>}>
<div className="hfi-shell" data-hfi-version={mobile?"5.5":"5.4"}><div className="hfi-top"><h2 id="hfi-heading">Recursos con propósito.</h2>{!donation&&<div className="hfi-switch"><button aria-pressed={!graph} onClick={()=>setGraph(false)}>Indicadores</button><button aria-pressed={graph} onClick={()=>setGraph(true)}>Gráficos</button></div>}</div>
<nav className="hfi-tabs" aria-label="Módulos financieros">{shortTabs.map((t,i)=><button key={t} title={hfiTabs[i]} aria-current={tab===i?"page":undefined} onClick={()=>navigate(i)}>{i+1}. {t}</button>)}</nav>
<select className="hfi-select" aria-label="Módulo financiero" value={tab} onChange={e=>navigate(Number(e.target.value))}>{hfiTabs.map((t,i)=><option key={t} value={i}>{i+1}. {t}</option>)}</select>
{!donation&&<div className="hfi-heading"><Glyph n={tab}/><h3>{hfiTabs[tab]}</h3></div>}
<div className={"hfi-view"+(donation?" hfi-donation-view":"")} ref={viewRef} data-compact={compact} data-tiny={tiny}>
{mobile?<div className="hfi-mobile-content" ref={contentRef}><div className="hfi-content-inner" ref={innerRef}>{content}</div></div>:content}
{pages>1&&<nav className="hfi-pages" aria-label="Páginas de contenido">{Array.from({length:pages},(_,i)=><button key={i} aria-pressed={page===i} onClick={()=>setPage(i)}>{i+1} / {pages}</button>)}</nav>}
</div>{!donation&&<p className="hfi-note">Escenario proyectado sujeto a financiación y acuerdos institucionales. Mecanismos de control propuestos.</p>}</div>
<style>{`
dialog:has(.hfi-shell){height:min(87dvh,810px);max-height:96dvh;width:min(1180px,calc(100% - 40px))}
dialog:has(.hfi-shell)>header{padding:8px 24px}
.hfi-body{padding:14px 24px!important;overflow:hidden!important;display:flex;min-height:0}
.hfi-shell{width:100%;min-width:0;min-height:0;display:flex;flex-direction:column;gap:12px;color:#17456a;font-variant-numeric:tabular-nums}
.hfi-top{display:flex;align-items:center;justify-content:space-between;gap:10px}
.hfi-top h2{font-size:clamp(22px,3vw,40px);line-height:1.1;font-weight:850;margin:0}
.hfi-switch,.hfi-tabs,.hfi-pages,.hfi-stage-buttons{display:flex;gap:5px}
.hfi-switch button,.hfi-tabs button,.hfi-footer button,.hfi-pages button,.hfi-select,.hfi-gantt select,.hfi-stage-buttons button{border:1px solid #cbd5e1;background:white;color:#17456a;border-radius:6px;padding:8px 10px;font-size:13px;font-weight:650;min-height:38px;cursor:pointer}
.hfi-switch button[aria-pressed=true],.hfi-tabs button[aria-current=page],.hfi-pages button[aria-pressed=true],.hfi-stage-buttons button[aria-pressed=true]{background:#17456a;color:white}
.hfi-tabs{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:5px}
.hfi-tabs button{padding:7px 4px;font-size:clamp(10px,1.1vw,14px);line-height:1.2}
.hfi-select{display:none}
.hfi-heading{display:flex;gap:10px;align-items:center}
.hfi-heading svg{width:27px;height:27px}
.hfi-shell h3{font-size:clamp(19px,2.5vw,30px);margin:0;font-weight:800;line-height:1.2}
.hfi-view{flex:1;min-height:0;display:flex;flex-direction:column;justify-content:flex-start;gap:8px}
.hfi-donation-view{overflow:auto;overscroll-behavior:contain;scrollbar-width:thin}
.hfi-donation{display:grid;gap:clamp(10px,1.8vh,18px);align-content:start;max-width:950px;padding:clamp(12px,2.2vw,24px);border:1px solid #dbe4ec;border-radius:8px;background:#f5f8fb;color:#17456a}
.hfi-donation-title{display:flex;align-items:flex-start;gap:10px;color:#082b4c}
.hfi-donation-title svg{width:26px;height:26px;flex:0 0 26px;margin-top:3px}
.hfi-donation-title h3{font-size:clamp(19px,2.5vw,30px);line-height:1.2;overflow-wrap:break-word}
.hfi-donation p{margin:0;font-size:clamp(14px,1.45vw,17px);line-height:1.5;color:#344659}
.hfi-donation p.hfi-donation-note{font-size:12px;line-height:1.4;color:#52677a}
@media(max-width:767px){.hfi-donation{padding:12px;gap:11px}.hfi-donation-title h3{font-size:20px}.hfi-donation-title svg{width:21px;height:21px;flex-basis:21px}.hfi-donation-view{overflow:hidden}}
.hfi-kpis,.hfi-trace{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;min-height:0}
.hfi-metric,.hfi-trace article{background:#f3f6fa;border:1px solid #e2e9f0;border-radius:8px;padding:clamp(9px,1.6vh,18px);min-width:0;display:flex;align-items:flex-start;gap:10px}
.hfi-metric.accent{background:#eef7f2;border-color:#d9ece1}
.hfi-metric.accent strong{color:#23865b}
.hfi-metric>div,.hfi-trace article>div{min-width:0;flex:1}
.hfi-icon{display:grid;place-items:center;width:32px;height:32px;flex:0 0 32px;color:#17456a}
.hfi-icon svg{width:26px;height:26px}
.hfi-metric small,.hfi-trace small,.hfi-pair small{display:block;font-size:clamp(12px,1.3vw,16px);line-height:1.25;color:#52677a}
.hfi-metric strong{display:block;margin-top:4px;font-size:clamp(20px,2.6vw,38px);line-height:1.12;font-weight:800;overflow-wrap:anywhere}
.hfi-budget{display:grid;gap:10px}
.hfi-budget article{display:grid;gap:5px}
.hfi-budget article>div:first-child{display:grid;grid-template-columns:minmax(0,1fr) auto 70px;align-items:center;gap:12px;font-size:clamp(12px,1.5vw,17px)}
.hfi-budget b{font-size:clamp(15px,1.7vw,22px)}
.hfi-budget em{font-style:normal;text-align:right;font-weight:750;color:#52677a}
.hfi-track{height:10px;background:#edf1f5;overflow:hidden;border-radius:5px}
.hfi-track i{display:block;height:100%;border-radius:5px}
.hfi-total{display:flex;justify-content:space-between;align-items:center;background:#eef4f9;padding:12px;border-radius:6px;gap:8px}
.hfi-total b,.hfi-big{font-size:clamp(23px,3vw,39px);font-weight:800}
.hfi-allocation{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.6fr);align-items:center;gap:22px;min-height:0}
.hfi-allocation svg{width:100%;max-height:37vh}
.hfi-legend{display:grid;gap:10px}
.hfi-legend>div{display:flex;align-items:center;gap:8px;font-size:clamp(12px,1.4vw,17px);line-height:1.2}
.hfi-legend i,.hfi-key i{width:10px;height:10px;flex-shrink:0;display:inline-block;border-radius:2px}
.hfi-legend span{flex:1;min-width:0}
.hfi-legend b{display:block;margin-top:3px}
.hfi-legend strong{white-space:nowrap}
.hfi-gantt,.hfi-funding-bars,.hfi-capital-graph,.hfi-impact-graph{min-height:0;display:flex;flex-direction:column;gap:9px}
.hfi-gantt-head{display:flex;align-items:center;justify-content:space-between;gap:8px}
.hfi-gantt svg{width:100%;height:clamp(75px,30vh,290px)}
.hfi-key{display:flex;gap:12px;flex-wrap:wrap;font-size:13px;color:#52677a}
.hfi-key span{display:flex;align-items:center;gap:4px}
.hfi-gantt-summary,.hfi-pair{display:flex;justify-content:space-between;gap:10px;font-size:clamp(12px,1.5vw,18px);font-weight:700}
.hfi-pair>div{flex:1;min-width:0}
.hfi-pair>div:last-child{text-align:right}
.hfi-funding-bars h4,.hfi-impact-graph h4{margin:0;font-size:clamp(14px,1.8vw,20px)}
.hfi-stacked{display:flex;height:28px;border-radius:6px;overflow:hidden}
.hfi-stacked span{display:grid;place-items:center;color:white;font-size:13px;font-weight:700}
.hfi-inline{display:flex;align-items:center;gap:12px}
.hfi-inline b{font-size:clamp(24px,3vw,38px);color:#23865b}
.hfi-inline span{font-size:14px;color:#52677a}
.hfi-capital-graph>div{display:grid;gap:8px;margin-top:6px}
.hfi-impact{display:flex;flex-direction:column;gap:10px;min-height:0}
.hfi-pictograms{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.hfi-pictograms article{background:#f5f8fb;border-radius:8px;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:10px;gap:3px;text-align:center;min-width:0}
.hfi-pictograms article:nth-child(2){background:#eef7f2;color:#23865b}
.hfi-pictograms svg{width:100%;max-height:105px}
.hfi-pictograms strong{font-size:clamp(26px,3.8vw,48px);line-height:1.05}
.hfi-pictograms span{font-size:clamp(12px,1.5vw,17px);font-weight:700}
.hfi-pictograms small{font-size:11px;color:#52677a}
.hfi-trace b{font-size:clamp(16px,1.8vw,23px);display:block;margin-bottom:5px}
.hfi-trace-flow{display:flex;flex-direction:column;gap:16px}
.hfi-flow-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.hfi-flow-grid button{display:flex;flex-direction:column;align-items:center;gap:8px;min-width:0;background:#eef4f9;border:1px solid #dbe4ec;border-radius:8px;padding:12px;color:#17456a;cursor:pointer}
.hfi-flow-grid button[aria-pressed=true]{background:#17456a;color:white}
.hfi-flow-grid svg{width:30px;height:30px}
.hfi-flow-grid b{font-size:clamp(12px,1.4vw,17px)}
.hfi-trace-flow article{border:1px solid #dbe4ec;border-radius:8px;padding:14px}
.hfi-trace-flow article strong{font-size:20px}
.hfi-trace-flow article p{margin:5px 0 0;font-size:15px}
.hfi-note{font-size:12px;color:#52677a;margin:0;flex-shrink:0;line-height:1.25}
.hfi-footer{display:flex;justify-content:space-between;align-items:center;padding:9px 24px;border-top:1px solid #dbe4ec;flex-shrink:0;gap:12px}
.hfi-footer .hfi-prev,.hfi-footer .hfi-next{min-height:44px;font-size:16px;font-weight:750;padding:9px 16px}
.hfi-footer .hfi-next{background:#17456a;color:white;border-color:#17456a}
.hfi-footer .hfi-next span{font-size:21px;line-height:1}
.hfi-footer button:disabled{opacity:.35;cursor:default}
.hfi-progress-wrap{display:flex;flex-direction:column;align-items:center;gap:3px;flex:1;max-width:380px;min-width:0}
.hfi-progress{display:flex;justify-content:space-between;width:100%;position:relative;gap:3px;align-items:center}
.hfi-progress:before{content:"";position:absolute;left:12px;right:12px;top:50%;height:2px;background:#cbd5e1;z-index:0}
.hfi-progress button{position:relative;z-index:1;padding:0;border-radius:50%;width:31px;height:31px;min-height:31px;min-width:31px;background:white;font-size:13px}
.hfi-progress button[data-past=true],.hfi-progress button[aria-current=step]{background:#17456a;color:white}
.hfi-progress button[aria-current=step]{outline:2px solid #23865b;outline-offset:2px}
.hfi-progress-wrap small{font-size:11px}
.hfi-pages{justify-content:center;margin-top:auto}
.hfi-shell button:focus-visible,.hfi-shell select:focus-visible,.hfi-footer button:focus-visible{outline:2px solid #23865b;outline-offset:2px}
.hfi-view[data-compact=true] .hfi-metric{padding:10px}
.hfi-view[data-compact=true] .hfi-metric strong{font-size:clamp(17px,2.4vw,27px)}
.hfi-view[data-compact=true] .hfi-pictograms svg{max-height:60px}
.hfi-view[data-compact=true] .hfi-pictograms strong{font-size:26px}
.hfi-view[data-compact=true] .hfi-pictograms article{padding:5px}
.hfi-view[data-tiny=true] .hfi-flow-grid button{padding:3px;gap:2px}
.hfi-view[data-tiny=true] .hfi-flow-grid svg{display:none}
.hfi-view[data-tiny=true] .hfi-trace-flow{gap:5px}
.hfi-view[data-tiny=true] .hfi-trace-flow article{padding:6px}
.hfi-view[data-tiny=true] .hfi-gantt svg{height:85px}
.hfi-view[data-tiny=true] .hfi-gantt{gap:3px}
.hfi-view[data-tiny=true] .hfi-legend{gap:4px}
.hfi-view[data-tiny=true] .hfi-allocation svg{max-height:80px}
@media(max-width:767px){dialog:has(.hfi-shell){height:100dvh;max-height:100dvh;width:100%}.hfi-body{padding:8px 12px!important}.hfi-shell{gap:7px}.hfi-tabs{display:none}.hfi-select{display:block;width:100%}.hfi-top{flex-wrap:wrap}.hfi-top h2{font-size:25px}.hfi-metric,.hfi-trace article{padding:8px;gap:5px}.hfi-icon{width:23px;height:23px;flex-basis:23px}.hfi-icon svg{width:20px;height:20px}.hfi-metric strong{font-size:clamp(18px,4.2vw,26px)}.hfi-allocation{grid-template-columns:1fr;gap:4px}.hfi-allocation svg{max-height:20vh}.hfi-legend{gap:5px}.hfi-budget article>div:first-child{grid-template-columns:minmax(0,1fr) auto;gap:3px}.hfi-budget em{grid-column:2;grid-row:2}.hfi-footer{padding:8px;gap:7px}.hfi-footer .hfi-prev,.hfi-footer .hfi-next{font-size:12px;padding:6px;min-height:40px}.hfi-prev span{display:none}.hfi-progress button{width:24px;height:24px;min-height:24px;min-width:24px;font-size:11px}.hfi-stage-buttons{display:none}.hfi-gantt svg{height:24vh}.hfi-key{font-size:10px;gap:5px}.hfi-note{font-size:10px}.hfi-pictograms svg{max-height:75px}.hfi-legend>div{font-size:12px}}
@media(max-height:580px){.hfi-tabs{display:none}.hfi-select{display:block;width:100%}.hfi-shell{gap:5px}.hfi-top h2{font-size:20px}.hfi-top button{min-height:30px;padding:4px}.hfi-heading h3{font-size:18px}.hfi-heading svg{width:20px;height:20px}.hfi-allocation svg{max-height:15vh}.hfi-gantt svg{height:18vh}.hfi-footer{padding-top:5px;padding-bottom:5px}.hfi-note{font-size:10px}.hfi-metric{padding:5px}.hfi-budget{gap:4px}.hfi-pictograms svg{max-height:45px}}

/* V1.23.5: mobile-only natural-height layout; desktop declarations above untouched. */
@media(max-width:767px){
  dialog:has(.hfi-shell)>header{padding:5px 12px;gap:8px}
  dialog:has(.hfi-shell)>header>span{font-size:11px;letter-spacing:.07em;line-height:1.4}
  .hfi-body{padding:8px 12px!important}
  .hfi-shell{gap:7px}
  .hfi-top h2{font-size:clamp(22px,6vw,25px)}
  .hfi-switch button,.hfi-select{min-height:44px}
  .hfi-heading{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
  .hfi-view{gap:6px}
  .hfi-mobile-content{flex:1 1 auto;min-height:0;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;scrollbar-width:thin}
  .hfi-content-inner{display:flex;flex-direction:column;gap:8px;min-width:0}
  .hfi-mobile-content .hfi-kpis,.hfi-mobile-content .hfi-trace{gap:7px}
  .hfi-mobile-content .hfi-metric,.hfi-mobile-content .hfi-trace article{padding:9px 7px;gap:5px}
  .hfi-mobile-content .hfi-icon{width:20px;height:20px;flex-basis:20px}
  .hfi-mobile-content .hfi-icon svg{width:19px;height:19px}
  .hfi-mobile-content .hfi-metric small,.hfi-mobile-content .hfi-trace small{font-size:12px;line-height:1.25}
  .hfi-mobile-content .hfi-metric strong{font-size:clamp(16px,4.5vw,23px);line-height:1.15;font-variant-numeric:tabular-nums}
  .hfi-mobile-content .hfi-budget{gap:8px}
  .hfi-mobile-content .hfi-budget article{gap:3px}
  .hfi-mobile-content .hfi-budget article>div:first-child{grid-template-columns:minmax(0,1fr) auto;font-size:12px;gap:2px 6px}
  .hfi-mobile-content .hfi-budget b{font-size:15px}
  .hfi-mobile-content .hfi-budget em{font-size:11px}
  .hfi-mobile-content .hfi-track{height:7px}
  .hfi-mobile-content .hfi-total{padding:8px}
  .hfi-mobile-content .hfi-total b{font-size:clamp(17px,5vw,24px)}
  .hfi-mobile-content .hfi-pictograms{gap:7px}
  .hfi-mobile-content .hfi-pictograms article{padding:6px;gap:3px}
  .hfi-mobile-content .hfi-pictograms strong{font-size:26px}
  .hfi-mobile-content .hfi-pictograms svg{max-height:64px}
  .hfi-mobile-content .hfi-pictograms span{font-size:12px}
  .hfi-mobile-content .hfi-pictograms small{font-size:11px}
  .hfi-mobile-content .hfi-trace b{font-size:14px}
  .hfi-pages{flex-shrink:0;margin-top:0}
  .hfi-pages button{min-height:44px}
  .hfi-footer{padding:5px 10px max(5px,env(safe-area-inset-bottom));gap:7px}
  .hfi-footer .hfi-prev,.hfi-footer .hfi-next{min-height:44px;padding:6px 10px;font-size:13px;white-space:nowrap}
  .hfi-footer .hfi-prev span{display:inline}
  .hfi-progress-wrap{flex:1 1 auto;max-width:none}
  .hfi-progress-wrap .hfi-progress{display:none}
  .hfi-progress-wrap small{font-size:12px;font-weight:700;white-space:nowrap;color:#17456a}
  .hfi-note{font-size:11px;line-height:1.25}
  .hfi-mobile-content .hfi-pair b{overflow-wrap:anywhere}
}
@media(max-width:350px){
  .hfi-mobile-content .hfi-icon{width:17px;height:17px;flex-basis:17px}
  .hfi-mobile-content .hfi-icon svg{width:17px;height:17px}
  .hfi-mobile-content .hfi-metric strong{font-size:15px}
  .hfi-footer .hfi-prev,.hfi-footer .hfi-next{padding:5px 7px;font-size:12px}
}
`}</style></MasterModal>}
