"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { MasterModal } from "./MasterModal";
import styles from "./InstitutionalIdentity.module.css";

const statements = [
  { id:"purpose", label:"Propósito", question:"¿POR QUÉ EXISTIMOS?", word:"UNIR.", statement:"Unir a la humanidad en torno a una causa común: la dignidad de las personas.", description:"Creemos que, por encima de nuestras diferencias culturales, religiosas, políticas y geográficas, existe una responsabilidad compartida: proteger la vida, aliviar el sufrimiento y devolver la esperanza a quienes más lo necesitan.", icon:"M20.8 4.6a5.5 5.5 0 0 0-7.8 0l-1 1-1-1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" },
  { id:"mission", label:"Misión", question:"¿QUÉ HACEMOS?", word:"ARTICULAR.", statement:"Articular voluntades, conocimiento, capacidades y recursos para transformar la solidaridad en soluciones humanas, concretas y sostenibles.", description:"Conectamos personas, organizaciones e instituciones alrededor de causas comunes, promoviendo la cooperación, la innovación y la acción coordinada para reconstruir vidas, fortalecer comunidades y generar oportunidades de desarrollo.", icon:"M12 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6 M3 16a3 3 0 1 0 0 6 3 3 0 0 0 0-6 M21 16a3 3 0 1 0 0 6 3 3 0 0 0 0-6 M12 8v4 M3 16v-4h18v4" },
  { id:"vision", label:"Visión", question:"¿HACIA DÓNDE VAMOS?", word:"TRANSFORMAR.", statement:"Un mundo donde la cooperación humanitaria trascienda fronteras, supere diferencias y transforme comunidades de manera sostenible.", description:"Aspiramos a consolidar un modelo internacional de cooperación humanitaria, capaz de movilizar voluntades y multiplicar su impacto, construyendo comunidades más resilientes, inclusivas y con oportunidades para las futuras generaciones.", icon:"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20 M2 12h20 M12 2a18 18 0 0 1 0 20 M12 2a18 18 0 0 0 0 20" },
] as const;
const views = [...statements.map(item=>({id:item.id,label:item.label})),{id:"philosophy",label:"Filosofía"}] as const;
const lastView = views.length - 1;
const clampView = (index:number) => Math.max(0,Math.min(lastView,index));
const IdentityContext = createContext<((trigger: HTMLElement)=>void) | null>(null);

export function useInstitutionalIdentity() {
  return useContext(IdentityContext);
}

export function IdentityLink({variant}: {variant:"coalition"|"footer"}) {
  const open = useContext(IdentityContext);
  return <a href="#identidad-institucional" aria-haspopup="dialog" aria-controls="identidad-institucional"
    className={variant==="coalition"?styles.coalitionLink:styles.footerLink}
    onClick={e=>{if(open){e.preventDefault();open(e.currentTarget);}}}>
    <span>{variant==="coalition"?"CONOCER NUESTRA IDENTIDAD":"Identidad institucional"} <span aria-hidden="true">{variant==="coalition"?"+":"↗"}</span></span>
    <small>Propósito · Misión · Visión · Filosofía</small>
  </a>;
}

export function IdentityProvider({children}: {children:ReactNode}) {
  const [open,setOpen]=useState(false);
  const [active,setActive]=useState(0);
  const triggerRef=useRef<HTMLElement|null>(null);
  const gesture=useRef<{x:number;y:number}|null>(null);
  const current=views[active];
  const item=active<statements.length?statements[active]:null;
  const step=(direction:number)=>setActive(index=>clampView(index+direction));

  // Keep keyboard navigation scoped to the institutional dialog.
  useEffect(()=>{
    if(!open)return;
    const dialog=document.getElementById("identidad-institucional");
    if(!dialog)return;
    const navigate=(event:KeyboardEvent)=>{
      if(event.altKey||event.ctrlKey||event.metaKey||event.shiftKey)return;
      const target=event.target;
      const onTab=target instanceof HTMLElement&&target.getAttribute("role")==="tab";
      let next:number;
      if(event.key==="ArrowLeft")next=clampView(active-1);
      else if(event.key==="ArrowRight")next=clampView(active+1);
      else if(onTab&&event.key==="Home")next=0;
      else if(onTab&&event.key==="End")next=lastView;
      else return;
      event.preventDefault();
      setActive(next);
      if(onTab)document.getElementById("identity-tab-"+views[next].id)?.focus();
    };
    dialog.addEventListener("keydown",navigate);
    return ()=>dialog.removeEventListener("keydown",navigate);
  },[open,active]);

  return <IdentityContext.Provider value={trigger=>{triggerRef.current=trigger;gesture.current=null;setActive(0);setOpen(true);}}>
    {children}
    <MasterModal id="identidad-institucional" open={open} onClose={()=>setOpen(false)} labelledBy="identity-title"
      headerLabel="COALICIÓN HUMANITARIA / IDENTIDAD INSTITUCIONAL" bodyLabel="Contenido institucional"
      bodyClassName={styles.body} resetKey={current.id} returnFocusRef={triggerRef} kind="identity"
      beforeBody={<div className={styles.controls}>
        <h2 id="identity-title" className={styles.title}><span>MUCHAS VOLUNTADES.</span><span>UN MISMO PROPÓSITO.</span></h2>
        <div className={styles.filters} role="tablist" aria-label="Explorar identidad institucional">
          {views.map((view,index)=><button type="button" role="tab" key={view.id} id={"identity-tab-"+view.id}
            aria-selected={active===index} aria-controls="identity-panel" tabIndex={active===index?0:-1} onClick={()=>setActive(index)}>{view.label}</button>)}
        </div>
      </div>}
      footer={<nav className={styles.navigation} aria-label="Navegación de identidad institucional">
        <button type="button" onClick={()=>step(-1)} aria-disabled={active===0}>← Anterior</button>
        <div className={styles.progress} role="status" aria-live="polite" aria-atomic="true">
          <span className={styles.srOnly}>{current.label}, sección </span>{active+1} / {views.length}
        </div>
        <button type="button" onClick={()=>step(1)} aria-disabled={active===lastView}>Siguiente →</button>
      </nav>}>
        <div id="identity-panel" role="tabpanel" aria-labelledby={"identity-tab-"+current.id} className={styles.panel} tabIndex={0}
          onTouchStart={event=>{const touch=event.touches[0];gesture.current=event.touches.length===1&&touch?{x:touch.clientX,y:touch.clientY}:null;}}
          onTouchCancel={()=>{gesture.current=null;}}
          onTouchEnd={event=>{
            const start=gesture.current;gesture.current=null;
            if(!start||event.touches.length!==0)return;
            const touch=event.changedTouches[0];
            if(!touch)return;
            const dx=touch.clientX-start.x,dy=touch.clientY-start.y;
            if(Math.abs(dx)>=55&&Math.abs(dx)>Math.abs(dy)*1.5)step(dx<0?1:-1);
          }}>
          {item?<article className={styles.statement} data-statement={item.id}>
            <div className={styles.label}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={item.icon}/></svg><span>{item.question}</span></div>
            <h3>{item.word}</h3>
            <p className={styles.declaration}>{item.statement}</p>
            <p className={styles.description}>{item.description}</p>
          </article>:<article className={styles.philosophy} data-statement="philosophy">
            <p>NUESTRA FILOSOFÍA</p>
            <blockquote><span>LAS DIFERENCIAS PUEDEN SEPARARNOS.</span><span>UNA CAUSA HUMANA PUEDE UNIRNOS.</span></blockquote>
          </article>}
        </div>
    </MasterModal>
  </IdentityContext.Provider>;
}
