"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import modal from "./PurposeModal.module.css";
import styles from "./InstitutionalIdentity.module.css";

const statements = [
  { id:"purpose", label:"Propósito", question:"¿POR QUÉ EXISTIMOS?", word:"UNIR.", statement:"Unir a la humanidad en torno a una causa común: la dignidad de las personas.", description:"Creemos que, por encima de nuestras diferencias culturales, religiosas, políticas y geográficas, existe una responsabilidad compartida: proteger la vida, aliviar el sufrimiento y devolver la esperanza a quienes más lo necesitan.", icon:"M20.8 4.6a5.5 5.5 0 0 0-7.8 0l-1 1-1-1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" },
  { id:"mission", label:"Misión", question:"¿QUÉ HACEMOS?", word:"ARTICULAR.", statement:"Articular voluntades, conocimiento, capacidades y recursos para transformar la solidaridad en soluciones humanas, concretas y sostenibles.", description:"Conectamos personas, organizaciones e instituciones alrededor de causas comunes, promoviendo la cooperación, la innovación y la acción coordinada para reconstruir vidas, fortalecer comunidades y generar oportunidades de desarrollo.", icon:"M12 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6 M3 16a3 3 0 1 0 0 6 3 3 0 0 0 0-6 M21 16a3 3 0 1 0 0 6 3 3 0 0 0 0-6 M12 8v4 M3 16v-4h18v4" },
  { id:"vision", label:"Visión", question:"¿HACIA DÓNDE VAMOS?", word:"TRANSFORMAR.", statement:"Un mundo donde la cooperación humanitaria trascienda fronteras, supere diferencias y transforme comunidades de manera sostenible.", description:"Aspiramos a consolidar un modelo internacional de cooperación humanitaria, capaz de movilizar voluntades y multiplicar su impacto, construyendo comunidades más resilientes, inclusivas y con oportunidades para las futuras generaciones.", icon:"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20 M2 12h20 M12 2a18 18 0 0 1 0 20 M12 2a18 18 0 0 0 0 20" },
] as const;
type Filter = "all" | typeof statements[number]["id"];
const IdentityContext = createContext<((trigger: HTMLElement)=>void) | null>(null);

export function IdentityLink({variant}: {variant:"coalition"|"footer"}) {
  const open = useContext(IdentityContext);
  return <a href="#identidad-institucional" aria-haspopup="dialog" aria-controls="identidad-institucional"
    className={variant==="coalition"?styles.coalitionLink:styles.footerLink}
    onClick={e=>{if(open){e.preventDefault();open(e.currentTarget);}}}>
    <span>{variant==="coalition"?"CONOCER NUESTRA IDENTIDAD":"Identidad institucional"} <span aria-hidden="true">{variant==="coalition"?"+":"↗"}</span></span>
    <small>Propósito · Misión · Visión{variant==="coalition"?" · Filosofía":""}</small>
  </a>;
}

export function IdentityProvider({children}: {children:ReactNode}) {
  const [open,setOpen]=useState(false);
  const [filter,setFilter]=useState<Filter>("all");
  const triggerRef=useRef<HTMLElement|null>(null);
  const dialogRef=useRef<HTMLDialogElement>(null);
  const closeRef=useRef<HTMLButtonElement>(null);
  const bodyRef=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const dialog=dialogRef.current;
    if(!open||!dialog)return;
    const bodyOverflow=document.body.style.overflow;
    const rootOverflow=document.documentElement.style.overflow;
    document.body.style.overflow="hidden";
    document.documentElement.style.overflow="hidden";
    dialog.showModal();
    closeRef.current?.focus({preventScroll:true});
    return ()=>{
      if(dialog.open)dialog.close();
      document.body.style.overflow=bodyOverflow;
      document.documentElement.style.overflow=rootOverflow;
      triggerRef.current?.focus({preventScroll:true});
    };
  },[open]);
  useEffect(()=>{if(bodyRef.current)bodyRef.current.scrollTop=0;},[filter,open]);
  return <IdentityContext.Provider value={trigger=>{triggerRef.current=trigger;setFilter("all");setOpen(true);}}>
    {children}
    <dialog id="identidad-institucional" ref={dialogRef} className={modal.modal} aria-labelledby="identity-title"
      onCancel={e=>{e.preventDefault();setOpen(false);}}
      onClick={e=>{if(e.target===e.currentTarget){const r=e.currentTarget.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)setOpen(false);}}}>
      <header className={modal.header}>
        <span>COALICIÓN HUMANITARIA / IDENTIDAD INSTITUCIONAL</span>
        <button ref={closeRef} type="button" className={modal.close} aria-label="Cerrar" onClick={()=>setOpen(false)}>×</button>
      </header>
      <nav className={styles.filters} aria-label="Explorar identidad institucional">
        <button type="button" aria-pressed={filter==="all"} onClick={()=>setFilter("all")}>Todos</button>
        {statements.map(item=><button type="button" key={item.id} aria-pressed={filter===item.id} onClick={()=>setFilter(item.id)}>{item.label}</button>)}
      </nav>
      <div className={modal.body} ref={bodyRef} tabIndex={0} aria-label="Contenido institucional">
        <h2 id="identity-title" className={styles.title}><span>MUCHAS VOLUNTADES.</span><span>UN MISMO PROPÓSITO.</span></h2>
        <div className={styles.statements}>
          {statements.filter(item=>filter==="all"||filter===item.id).map(item=><article className={styles.statement} key={item.id} data-statement={item.id}>
            <div className={styles.label}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={item.icon}/></svg><span>{item.label.toUpperCase()} · {item.question}</span></div>
            <h3>{item.word}</h3>
            <p className={styles.declaration}>{item.statement}</p>
            <p className={styles.description}>{item.description}</p>
          </article>)}
        </div>
        <div className={styles.philosophy}>
          <p>NUESTRA FILOSOFÍA</p>
          <blockquote><span>LAS DIFERENCIAS PUEDEN SEPARARNOS.</span><span>UNA CAUSA HUMANA PUEDE UNIRNOS.</span></blockquote>
        </div>
      </div>
    </dialog>
  </IdentityContext.Provider>;
}
