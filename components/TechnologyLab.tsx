"use client";
import {useState} from "react";
import {DetailModal} from "./DetailModal";
import {reference,homesAt} from "@/lib/humanitarian-master";
import s from "./TechnologyLab.module.css";

const modules=[
 ["SMART BUILDING","Identidad digital","¿Consultar toda la historia de un edificio escaneando un código QR?","qr"],
 ["DIGITAL TWIN","Gemelo digital","¿Explorar los 34 edificios y visualizar su evolución constructiva?","twin"],
 ["TIME MACHINE","Explorador temporal","¿Recorrer el pasado, presente y futuro del desarrollo?","time"],
 ["TRAZABILIDAD 360°","Transparencia digital","¿Seguir cada aporte humanitario hasta su impacto verificable?","trace"],
 ["AI LAB","Inteligencia artificial","¿Anticipar riesgos, optimizar recursos y mejorar decisiones?","ai"],
 ["SMART COMMUNITY","Comunidad inteligente","¿Imaginar una comunidad conectada, eficiente y sostenible?","community"]
];
const trace=[
 ["Origen","Identificar y documentar el aporte recibido.","Comprobante de recepción"],
 ["Asignación","Vincular el recurso a una partida o componente aprobado.","Orden de asignación"],
 ["Ejecución","Registrar materiales, servicios y trabajos realizados.","Registro de obra y facturas"],
 ["Verificación","Validar física y financieramente por responsables autorizados.","Acta de revisión técnica"],
 ["Impacto","Documentar el resultado físico y social.","Evidencia de entrega"]
];
const buildings=reference.stages.flatMap(stage=>Array.from({length:stage.n},()=>stage)).map((stage,i)=>({id:i+1,stage}));
const id=(n:number)=>String(n).padStart(2,"0");
function Icon({kind}:{kind:string}){
 const paths:Record<string,string>={qr:"M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h3v3h-3z M20 14v7h-6 M6 6h1 M17 6h1 M6 17h1",twin:"M3 9 12 4l9 5v10l-9 5-9-5z M3 9l9 5 9-5 M12 14v10",time:"M3 12a9 9 0 1 1 3 7 M3 5v7h7 M12 7v6l4 2",trace:"M12 3 21 7v6c0 5-9 9-9 9s-9-4-9-9V7z M8 12l3 3 5-6",ai:"M8 4h8v16H8z M3 8h5 M3 16h5 M16 8h5 M16 16h5 M12 1v3 M12 20v3 M11 9h2v6h-2z",community:"M7 2h10v20H7z M10 18h4 M10 6h4",home:"M2 11 12 2l10 9 M5 9v13h14V9 M9 22v-8h6v8"};
 return <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[kind]||paths.home}/></svg>;
}
function Building({done=false}:{done?:boolean}){
 return <svg viewBox="0 0 38 42" width="38" height="42" aria-hidden="true"><path d="M3 10 22 3 35 10v25l-19 6L3 34z" fill={done?"#23865b":"#285579"} stroke="#9bc9e8" strokeWidth=".7"/><path d="M3 10l13 7 19-7M16 17v24" stroke="#a9cde7" fill="none"/>{[0,1,2,3,4].map(j=><path key={j} d={`M19 ${19+j*4}l5-1v2l-5 1z M27 ${17+j*4}l5-1v2l-5 1z`} fill="#d4e7f3"/>)}</svg>;
}
export function TechnologyLab({onParticipate}:{onParticipate:()=>void}){
 const [tab,setTab]=useState<number|null>(null),[building,setBuilding]=useState(7),[month,setMonth]=useState(16),[step,setStep]=useState(0),[planned,setPlanned]=useState(9),[actual,setActual]=useState(7),[water,setWater]=useState(65),[energy,setEnergy]=useState(82),[service,setService]=useState(0);
 const b=buildings[building-1],delivered=homesAt(month),progress=building<=6?100:building<=12?65:building<=18?35:0;
 const services=[["Agua","Monitoreo de almacenamiento y alertas de niveles bajos."],["Energía","Seguimiento de consumo y eficiencia de áreas comunes."],["Mantenimiento","Registro de incidencias y órdenes de servicio."],["Comunidad","Información de actividades, formación y servicios."]];
 const deviation=planned?Math.round((actual-planned)/planned*100):0;
 return <section className={s.lab} id="technology-lab">
 <div className={s.wrap}>
 <p className={s.eyebrow}>COSTA TEL AVIV / TECHNOLOGY LAB</p>
 <div className={s.hero}>
 <div><h3 className={s.headline}>TECNOLOGÍA<br/>AL SERVICIO<br/><span>DE LA HUMANIDAD.</span></h3></div>
 <div className={s.network} aria-label="Una casa conectada a una red de innovación"><svg viewBox="0 0 340 220" role="img" aria-label="Casita conectada a una red tecnológica">
 {Array.from({length:12},(_,i)=><path key={"v"+i} d={`M${i*31} 0V220`} stroke="#173a59" strokeWidth=".6"/>)}{Array.from({length:8},(_,i)=><path key={"h"+i} d={`M0 ${i*31}H340`} stroke="#173a59" strokeWidth=".6"/>)}
 {[[35,45],[65,175],[112,22],[228,22],[275,175],[305,45]].map(([x,y],i)=><g key={i}><path d={`M${x} ${y}L170 110`} stroke="#4f9cd8" strokeDasharray="4 5" className={s.signal}/><circle cx={x} cy={y} r="12" fill="#123a5c" stroke="#4f9cd8"/><circle cx={x} cy={y} r="4" fill="#77b9ff"/></g>)}
 <circle cx="170" cy="110" r="66" fill="#0b2943" stroke="#345b7a"/><circle cx="170" cy="110" r="54" fill="none" stroke="#77b9ff" strokeDasharray="4 5"/><path d="M135 107l35-31 35 31M145 98v45h50V98M162 143v-27h16v27" fill="none" stroke="#d8eeff" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round"/></svg></div>
 </div>
 <p className={s.lead}>Creemos en el potencial de la tecnología para transformar la manera de construir, cooperar y generar impacto social.</p>
 <p className={s.lead}>Compartimos algunas ideas y propuestas de cómo la inteligencia artificial, la conectividad y la innovación digital podrían ayudarnos a alcanzar nuestra misión humanitaria con mayor eficiencia, transparencia y sostenibilidad.</p>
 <button className={s.link} onClick={()=>setTab(0)}>EXPLOREMOS JUNTOS LAS POSIBILIDADES +</button>
 <p className={s.values}>IMAGINAR · EXPLORAR · INNOVAR</p>
 <div className={s.sectionHead}><p className={s.eyebrow}>IDEAS PARA EXPLORAR</p><h4>¿Y SI PUDIÉRAMOS...?</h4></div>
 <div className={s.cards}>{modules.map((m,i)=><button key={m[0]} onClick={()=>setTab(i)} className={s.card}><div className={s.cardTop}><Icon kind={m[3]}/><span>{id(i+1)}</span></div><strong>{m[0]}</strong><small>{m[1]}</small><p>{m[2]}</p><b>EXPLORAR LA IDEA ↗</b></button>)}</div>
 <p className={s.note}>Propuestas conceptuales abiertas a la colaboración, evaluación y desarrollo tecnológico.</p>
 <div className={s.closing}><p className={s.eyebrow}>UNA INVITACIÓN A INNOVAR</p><h4>EL FUTURO TAMBIÉN<br/><span>SE CONSTRUYE CON IDEAS.</span></h4><p>No pretendemos tener todas las respuestas. Queremos abrir un espacio donde la creatividad, el conocimiento y las capacidades tecnológicas de diferentes organizaciones puedan converger para desarrollar soluciones extraordinarias al servicio de una causa humana.</p><button className={s.link} onClick={onParticipate}>CONSTRUYAMOS TAMBIÉN EL FUTURO DIGITAL →</button></div>
 </div>
 <DetailModal section="TECHNOLOGY LAB" open={tab!==null} title={modules[tab??0][0]} onClose={()=>setTab(null)} footer={<div className={s.footer}><button disabled={tab===0} onClick={()=>setTab(t=>Math.max(0,(t??0)-1))}>← Anterior</button><span>{(tab??0)+1} / 6</span><button disabled={tab===5} onClick={()=>setTab(t=>Math.min(5,(t??0)+1))}>Siguiente →</button></div>}>
 <div className={s.explorer}>
 <nav className={s.tabs} aria-label="Experiencias tecnológicas">{modules.map((m,i)=><button key={m[0]} aria-pressed={tab===i} onClick={()=>setTab(i)}>{id(i+1)} · {m[0]}</button>)}</nav>
 <p className={s.eyebrow}>DEMOSTRACIÓN CONCEPTUAL · DATOS SIMULADOS</p>
 <h3>{modules[tab??0][1]}</h3>
 {(tab===0||tab===1)&&<>
 <p>{tab===0?"Selecciona un edificio para explorar cómo podría funcionar su pasaporte digital permanente.":"Selecciona cualquiera de los 34 edificios. La cuadrícula es esquemática, no representa la implantación topográfica real."}</p>
 {tab===0?<label className={s.control}>Edificio<select value={building} onChange={e=>setBuilding(+e.target.value)}>{buildings.map(x=><option key={x.id} value={x.id}>E-{id(x.id)} · Etapa {x.stage.label}</option>)}</select></label>:<div className={s.buildings}>{buildings.map(x=><button key={x.id} aria-pressed={building===x.id} onClick={()=>setBuilding(x.id)}><Building done={x.id<=6}/><span>E-{id(x.id)}</span></button>)}</div>}
 <div className={s.panel}><div className={s.cardTop}><div><p className={s.eyebrow}>PASAPORTE DIGITAL</p><h4>EDIFICIO E-{id(building)}</h4></div><Icon kind="qr"/></div><p>CTA-E{String(building).padStart(3,"0")} · Etapa {b.stage.label} · 30 unidades</p><div className={s.metric}><span>Avance físico simulado</span><strong>{progress}%</strong></div><div className={s.bar}><div style={{width:progress+"%"}}/></div><p>Entrega de referencia: mes {b.stage.end}</p><div className={s.miniGrid}>{["Registro fotográfico","Cronograma","Certificación técnica","Historial y mantenimiento"].map(x=><div key={x}>{x}<small>Información prevista</small></div>)}</div><p className={s.note}>El símbolo QR es ilustrativo, no escaneable. No hay registros reales ni datos de residentes.</p></div>
 </>}
 {tab===2&&<>
 <p>Explora las entregas proyectadas del escenario de referencia de 46 meses.</p><label className={s.control}>Mes seleccionado <strong>M{id(month)}</strong><input type="range" min="0" max="46" value={month} onChange={e=>setMonth(+e.target.value)}/></label>
 <div className={s.buildings}>{buildings.map(x=><div key={x.id} className={s.buildingStatic}><Building done={x.stage.end<=month}/><span>E-{id(x.id)}</span></div>)}</div>
 <div className={s.miniGrid}><div><strong>{delivered.toLocaleString("es-ES")}</strong><small>Unidades proyectadas</small></div><div><strong>{delivered/30}</strong><small>Edificios entregados en escenario</small></div><div><strong>{Math.round(delivered/1020*100)}%</strong><small>Meta de unidades</small></div></div>
 <p className={s.note}>1.020 unidades: 1.000 viviendas familiares y 20 residencias humanitarias. No representa ejecución real.</p>
 </>}
 {tab===3&&<>
 <p>Cada aporte podría dejar una huella documental verificable.</p><div className={s.steps}>{trace.map((t,i)=><button key={t[0]} aria-pressed={step===i} onClick={()=>setStep(i)}><strong>{id(i+1)}</strong><span>{t[0]}</span></button>)}</div><div className={s.panel}><p className={s.eyebrow}>ETAPA {id(step+1)}</p><h4>{trace[step][0]}</h4><p>{trace[step][1]}</p><p><strong>Evidencia propuesta:</strong> {trace[step][2]}</p></div><p className={s.note}>Modelo conceptual, sin aportes registrados ni auditoría real.</p>
 </>}
 {tab===4&&<>
 <p>Ejemplo de asistencia a la planificación: compara producción semanal prevista y observada en un escenario ficticio.</p>
 <label className={s.control}>Apartamentos previstos por semana <strong>{planned}</strong><input type="range" min="1" max="18" value={planned} onChange={e=>setPlanned(+e.target.value)}/></label><label className={s.control}>Apartamentos ejecutados (simulados) <strong>{actual}</strong><input type="range" min="0" max="18" value={actual} onChange={e=>setActual(+e.target.value)}/></label><div className={s.miniGrid}><div><strong>{Math.round(actual/planned*100)}%</strong><small>Cumplimiento</small></div><div><strong>{deviation>0?"+":""}{deviation}%</strong><small>Desviación</small></div></div><div className={s.panel}><p className={s.eyebrow}>ASISTENTE DE ANÁLISIS · DEMO</p><h4>{actual<planned?"Revisar desviación":actual===planned?"Meta alcanzada":"Producción superior a la meta"}</h4><p>{actual<planned?"Evaluar disponibilidad de materiales, coordinación de equipos y secuencia de trabajo antes de ajustar el cronograma.":"Validar calidad y seguridad, documentar los resultados y mantener seguimiento técnico."}</p></div><p className={s.note}>Reglas matemáticas ilustrativas, no modelo IA conectado ni predicción validada.</p>
 </>}
 {tab===5&&<>
 <p>Imagina cómo podrían visualizarse los servicios comunes de una comunidad conectada.</p><label className={s.control}>Nivel de almacenamiento de agua (simulado) <strong>{water}%</strong><input type="range" min="0" max="100" value={water} onChange={e=>setWater(+e.target.value)}/></label><div className={s.bar}><div style={{width:water+"%"}}/></div><label className={s.control}>Consumo energético respecto a meta (simulado) <strong>{energy}%</strong><input type="range" min="0" max="150" value={energy} onChange={e=>setEnergy(+e.target.value)}/></label><div className={s.panel}><p>Agua: {water<25?"revisar nivel bajo":"nivel de referencia"}.</p><p>Energía: {energy>100?"revisar consumo superior a meta":"dentro de meta simulada"}.</p></div><div className={s.steps}>{services.map((x,i)=><button key={x[0]} aria-pressed={service===i} onClick={()=>setService(i)}>{x[0]}</button>)}</div><div className={s.panel}><h4>{services[service][0]}</h4><p>{services[service][1]}</p></div><p className={s.note}>No existen sensores conectados a esta demostración. Umbrales ilustrativos.</p>
 </>}
 <p className={s.note}>Ideas abiertas a cooperación y desarrollo. No representan infraestructura instalada ni compromisos adquiridos.</p>
 </div>
 </DetailModal>
 </section>;
}
