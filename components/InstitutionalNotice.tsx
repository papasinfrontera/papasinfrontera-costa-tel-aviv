"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import styles from "./InstitutionalNotice.module.css";

const NoticeContext = createContext<() => void>(() => {});
const paragraphs = [
  "La presente plataforma constituye una propuesta conceptual, técnica y estratégica, desarrollada para visualizar un posible camino de cooperación y ejecución del proyecto Costa Tel Aviv.",
  "Su contenido tiene carácter exclusivamente informativo, ilustrativo y propositivo. En ningún momento representa una aprobación, autorización, alianza, convenio o compromiso formal de las instituciones, organizaciones o personas mencionadas.",
  "Las referencias a Coalición Humanitaria, Venezuela Renace y demás organizaciones e instituciones son meramente enunciativas y referenciales, incorporadas para facilitar la comprensión de un posible modelo de cooperación, respetando plenamente su autonomía, identidad y capacidad de decisión.",
  "Los escenarios presentados están abiertos a evaluación, adaptación y validación conjunta, en caso de existir interés y voluntad de avanzar."
];

export function InstitutionalNoticeProvider({children}:{children:ReactNode}) {
  const pathname=usePathname();
  const [acceptedPath,setAcceptedPath]=useState<string|null>(null);
  const [checked,setChecked]=useState(false);
  const [review,setReview]=useState(false);
  const mandatory=acceptedPath!==pathname;
  const open=mandatory||review;
  const dialog=useRef<HTMLDialogElement>(null);
  const previousFocus=useRef<HTMLElement|null>(null);
  useEffect(()=>{setChecked(false);},[pathname]);
  useEffect(()=>{
    const onRestore=(e:PageTransitionEvent)=>{if(e.persisted){setAcceptedPath(null);setChecked(false);setReview(false);}};
    window.addEventListener("pageshow",onRestore);
    return ()=>window.removeEventListener("pageshow",onRestore);
  },[]);
  useEffect(()=>{
    const el=dialog.current;
    if(!el)return;
    if(open){
      previousFocus.current=document.activeElement instanceof HTMLElement?document.activeElement:null;
      if(!el.open)el.showModal();
      const previous=document.body.style.overflow;
      document.body.style.overflow="hidden";
      return ()=>{document.body.style.overflow=previous;if(el.open)el.close();previousFocus.current?.focus({preventScroll:true});};
    }
  },[open]);
  const finish=()=>{
    if(mandatory&&!checked)return;
    if(mandatory)setAcceptedPath(pathname);
    setReview(false);
  };
  return <NoticeContext.Provider value={()=>setReview(true)}>
    <div inert={open}>{children}</div>
    {open&&<div className={styles.shield} aria-hidden="true"/>}
    <dialog ref={dialog} className={styles.dialog} aria-labelledby="institutional-notice-title"
      onCancel={e=>{e.preventDefault();if(!mandatory)setReview(false);}}>
      {open&&<div className={styles.inner}>
        <header className={styles.header}><span>COSTA TEL AVIV / AVISO INSTITUCIONAL {mandatory?"DE ACCESO":""}</span>{!mandatory&&<button className={styles.close} type="button" aria-label="Cerrar aviso" onClick={()=>setReview(false)}>×</button>}</header>
        <h2 id="institutional-notice-title" className={styles.title}>UNA PROPUESTA.<br/><span>UN POSIBLE CAMINO.</span></h2>
        <div className={styles.copy}>{paragraphs.map(p=><p key={p}>{p}</p>)}</div>
        {mandatory&&<label className={styles.confirm}><input type="checkbox" checked={checked} onChange={e=>setChecked(e.target.checked)}/><span>He leído y comprendido el presente aviso institucional y acepto acceder a la plataforma bajo el carácter propositivo de su contenido.</span></label>}
        <button className={styles.primary} type="button" disabled={mandatory&&!checked} onClick={finish}>{mandatory?"ACEPTAR Y EXPLORAR LA PROPUESTA →":"CERRAR AVISO"}</button>
        <p className={styles.note}>La aceptación de este aviso no implica aprobación del proyecto ni compromiso institucional.</p>
        <p className={styles.values}>RESPETO · TRANSPARENCIA · COOPERACIÓN</p>
      </div>}
    </dialog>
  </NoticeContext.Provider>;
}
export function InstitutionalNoticeFooter(){
  const show=useContext(NoticeContext);
  return <div className={styles.footerNotice}>
    <p>Esta plataforma presenta una propuesta de carácter conceptual, informativo y referencial. Su contenido no implica aprobaciones, alianzas ni compromisos institucionales.</p>
    <button type="button" onClick={show}>Aviso institucional completo ↗</button>
  </div>;
}
