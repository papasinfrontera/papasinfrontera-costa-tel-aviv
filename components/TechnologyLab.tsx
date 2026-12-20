"use client";
import {useEffect,useRef,useState} from "react";
import {labTopics,labCopy as c} from "@/data/lab-guide";
import s from "./TechnologyLab.module.css";

const paths:Record<string,string>={
 family:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M22 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75 M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0",
 blocks:"M3 3h8v8H3z M13 13h8v8h-8z M13 3h8v8h-8z M3 13h8v8H3z",
 wallet:"M20 8V5H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16v-4 M3 8h19v9h-6a4.5 4.5 0 0 1 0-9 M17 12.5h.1",
 building:"M3 22V7l9-4v19 M12 10h9v12 M1 22h22 M6 10h3 M6 14h3 M6 18h3 M15 13h3 M15 17h3",
 ai:"M8 4h8v16H8z M3 8h5 M3 16h5 M16 8h5 M16 16h5 M12 1v3 M12 20v3 M11 9h2v6h-2z",
 impact:"M3 3v18h18 M7 17v-4 M12 17V9 M17 17V5 M7 9l5-4 4 1 5-4",
 globe:"M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0 M2 12h20 M12 2a15 15 0 0 1 0 20 M12 2a15 15 0 0 0 0 20",
 spark:"M12 2l2.7 7.3L22 12l-7.3 2.7L12 22l-2.7-7.3L2 12l7.3-2.7z"
};
function Icon({kind}:{kind:string}){return <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[kind]||paths.spark}/></svg>}
type Turn={q:string;a:string;k:number};
export function TechnologyLab(){
 const [active,setActive]=useState<number|null>(null);
 const [turns,setTurns]=useState<Turn[]>([]);
 const [visible,setVisible]=useState(0);
 const [revision,setRevision]=useState(0);
 const [copied,setCopied]=useState(false);
 const scroll=useRef<HTMLDivElement>(null);
 const latest=turns[turns.length-1];
 const current=active===null?null:labTopics[active];
 const done=!latest||visible>=latest.a.length;
 const options=current?current.followups.map((f,i)=>({q:f[0],a:f[1],i})).filter(f=>!turns.some(t=>t.k===f.i)).slice(0,2):[];
 function start(i:number){setActive(i);setTurns([{q:labTopics[i].question,a:labTopics[i].answer,k:-1}]);setVisible(0);setCopied(false);setRevision(r=>r+1);}
 function reset(){setActive(null);setTurns([]);setVisible(0);setCopied(false);setRevision(r=>r+1);}
 function ask(i:number){if(!current||!done||turns.some(t=>t.k===i))return;const f=current.followups[i];setTurns(old=>[...old,{q:f[0],a:f[1],k:i}]);setVisible(0);setCopied(false);setRevision(r=>r+1);}
 function explore(i:number){window.dispatchEvent(new CustomEvent<number>("cta-lab-explorer",{detail:i}));}
 useEffect(()=>{if(!latest)return;const length=latest.a.length;if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){setVisible(length);return;}let n=0;const timer=window.setInterval(()=>{n=Math.min(length,n+4);setVisible(n);if(n>=length)window.clearInterval(timer);},20);return()=>window.clearInterval(timer);},[latest,revision]);
 useEffect(()=>{const el=scroll.current;if(el)el.scrollTop=el.scrollHeight;},[turns,visible,active]);
 async function copy(){if(!latest||!done)return;try{await navigator.clipboard.writeText(latest.a);setCopied(true);}catch{setCopied(false);}}
 return <section className={s.lab} id="technology-lab" aria-labelledby="lab-title">
  <div className={s.wrap}>
   <header className={s.intro}><p className={s.eyebrow}>03 / TECNOLOGÍA E INTELIGENCIA ARTIFICIAL</p><p className={s.eyebrow}>{c.eyebrow}</p><h3 id="lab-title" className={s.headline}>{c.title} <span>{c.titleAccent}</span></h3><p className={s.lead}>{c.subtitle}</p></header>
   <div className={s.workspace}>
    <nav className={s.navigation} aria-label="Capacidades del Technology Lab">
     <p className={s.eyebrow}>{c.navigation}</p>
     {labTopics.map((topic,i)=><div key={topic.title} className={s.module} data-active={active===i} data-coalition={i===6}>
      <button type="button" className={s.moduleMain} onClick={()=>start(i)} aria-pressed={active===i}><Icon kind={topic.icon}/><span>{topic.title}{i===6&&<small>Ecosistema 360°</small>}</span></button>
      <button type="button" className={s.moduleExplore} onClick={()=>explore(i)} aria-haspopup="dialog" aria-label={"Ver Explorer: "+topic.title}>{c.explore}</button>
     </div>)}
    </nav>
    <div className={s.chat}>
     <header className={s.chatHeader}><span className={s.avatar}><Icon kind="spark"/></span><div><strong>{c.guide}</strong><small>{current?.title??"Descubre nuestro ecosistema a través de una conversación."}</small></div><button type="button" className={s.newChat} onClick={reset} aria-label="Nuevo chat">＋ Nuevo</button></header>
     <div className={s.chatScroll} ref={scroll} tabIndex={0} aria-label="Conversación">
      {!current?<div className={s.welcome}><Icon kind="spark"/><h4>{c.welcome}</h4><p>{c.welcomeBody}</p></div>:<>
       {turns.map((turn,i)=>{const last=i===turns.length-1;const complete=!last||done;const text=last?turn.a.slice(0,visible):turn.a;return <article key={i} className={s.turn}>
        <div className={s.userBubble}>{turn.q}</div>
        <div className={s.assistantLabel}><Icon kind="spark"/> Humanitarian AI</div>
        <div className={s.answer} aria-live="off">{text}{!complete&&<span className={s.cursor} aria-hidden="true">▍</span>}</div>
        {i===0&&complete&&active!==null&&<button type="button" className={s.exploreFull} onClick={()=>explore(active)} aria-haspopup="dialog">▧ {c.exploreFull}</button>}
       </article>})}
       {done&&<div className={s.followups}>{options.length>0?<><p>{c.suggestions}</p>{options.map(o=><button type="button" key={o.i} onClick={()=>ask(o.i)}><span>{o.q}</span><span aria-hidden="true">↗</span></button>)}</>:<p>{c.finished}</p>}</div>}
      </>}
     </div>
     <footer className={s.chatFooter}>{current&&<div className={s.actions}><button type="button" disabled={!done} onClick={copy}>{copied?"Copiado":"Copiar"}</button><button type="button" disabled={!done} onClick={()=>{setVisible(0);setRevision(r=>r+1);}}>Repetir</button></div>}<small>{c.guided}</small><span role="status" className={s.srOnly}>{done?"Respuesta completa":"Escribiendo respuesta"}</span></footer>
    </div>
   </div>
   <footer className={s.closing}><div className={s.global}><Icon kind="globe"/><div><p className={s.eyebrow}>GLOBAL REPLICATION</p><h4>{c.global}</h4><p>{c.globalBody}</p></div><button type="button" onClick={()=>window.dispatchEvent(new CustomEvent("cta-footer-navigation",{detail:{target:"participation",index:0,view:0}}))}>CONSTRUYAMOS EL FUTURO DIGITAL →</button></div><p className={s.values}>{c.principles}</p><p className={s.note}>{c.note}</p></footer>
  </div>
 </section>
}
