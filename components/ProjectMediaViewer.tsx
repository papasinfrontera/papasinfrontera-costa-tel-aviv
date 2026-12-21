"use client";
import {useEffect,useRef,useState,type PointerEvent} from "react";
import {mediaOriginal,mediaPreview} from "@/data/media";
import styles from "./ProjectMediaViewer.module.css";

export type ProjectMedia = {src:string;label:string;caption:string;alt?:string};
const warmed=new Set<string>();
const pad=(value:number)=>String(value).padStart(2,"0");
function previewWidth(){return typeof window==="undefined"||window.innerWidth>=768?1280:640;}
export function warmProjectImage(src?:string){
  if(!src||typeof window==="undefined")return;
  const url=mediaPreview(src,previewWidth());if(warmed.has(url))return;
  warmed.add(url);const image=new Image();image.decoding="async";image.fetchPriority="low";image.onerror=()=>warmed.delete(url);image.src=url;
}

export function ProjectMediaViewer({images,category,numeric=false}:{images:readonly ProjectMedia[];category?:string;numeric?:boolean}) {
  const [selected,setSelected]=useState(0);
  const [width,setWidth]=useState(1280);
  const [fallback,setFallback]=useState<string|null>(null);
  const [ready,setReady]=useState<string|null>(null);
  const [failed,setFailed]=useState<string|null>(null);
  const [retry,setRetry]=useState(0);
  const [expanded,setExpanded]=useState(false);
  const root=useRef<HTMLDivElement>(null);
  const lightbox=useRef<HTMLDialogElement>(null);
  const expandButton=useRef<HTMLButtonElement>(null);
  const lightboxClose=useRef<HTMLButtonElement>(null);
  const swipe=useRef<{x:number;y:number;id:number}|null>(null);
  const viewed=useRef<string|null>(null);
  useEffect(()=>{setWidth(previewWidth());const resize=()=>setWidth(previewWidth());window.addEventListener("resize",resize);return()=>window.removeEventListener("resize",resize)},[]);
  const index=Math.max(0,Math.min(selected,images.length-1)),image=images[index],src=image?.src;
  const url=src?mediaPreview(src,width,fallback===src):"";
  function choose(i:number){setSelected(Math.max(0,Math.min(i,images.length-1)));setRetry(0)}
  function step(delta:number){choose(index+delta)}
  useEffect(()=>{
    if(!src||ready!==url)return;
    if(viewed.current!==src){viewed.current=src;window.dispatchEvent(new CustomEvent("cta-project-media-view"));}
    if(images.length<2)return;
    const timer=window.setTimeout(()=>{warmProjectImage(images[index+1]?.src);warmProjectImage(images[index-1]?.src)},150);
    return()=>window.clearTimeout(timer)
  },[src,url,ready,index,images]);
  useEffect(()=>{
    const dialog=lightbox.current;if(!dialog||!expanded)return;
    dialog.showModal();lightboxClose.current?.focus({preventScroll:true});
    return()=>{if(dialog.open)dialog.close();expandButton.current?.focus({preventScroll:true})}
  },[expanded]);
  useEffect(()=>{
    function keydown(e:KeyboardEvent){
      if(e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||images.length<2||!root.current?.closest("dialog[open]"))return;
      const target=e.target;
      if(target instanceof HTMLElement&&(target.matches("input,select,textarea")||target.isContentEditable))return;
      if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();setSelected(i=>Math.max(0,Math.min(i+(e.key==="ArrowLeft"?-1:1),images.length-1)));setRetry(0)}
    }
    document.addEventListener("keydown",keydown);return()=>document.removeEventListener("keydown",keydown)
  },[images.length]);
  function touchStart(e:PointerEvent){if(e.pointerType==="touch")swipe.current={x:e.clientX,y:e.clientY,id:e.pointerId}}
  function touchEnd(e:PointerEvent){const start=swipe.current;swipe.current=null;if(!start||start.id!==e.pointerId)return;const dx=e.clientX-start.x,dy=e.clientY-start.y;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.4)step(dx<0?1:-1)}
  if(!image||!src)return null;
  const original=mediaOriginal(src),localOriginal=mediaOriginal(src,true);
  const request=retry?url+(url.includes("?")?"&":"?")+"retry="+retry:url;
  const count=pad(index+1)+"/"+pad(images.length);
  const alt=image.alt??(numeric&&category?category+" · fotografía "+pad(index+1):image.label);
  const arrow=(delta:number,extra="")=><button className={styles.arrow+" "+extra} type="button" aria-label={delta<0?"Fotografía anterior":"Fotografía siguiente"} disabled={delta<0?index===0:index===images.length-1} onClick={()=>step(delta)}>{delta<0?"‹":"›"}</button>;
  return <div ref={root} className={"pe-sprint02 pe-media-viewer "+styles.viewer}>
    {!numeric&&images.length>1&&<div className="pe-view-switch" aria-label="Seleccionar imagen">{images.map((entry,i)=><button key={entry.src} type="button" aria-pressed={index===i} onPointerEnter={()=>warmProjectImage(entry.src)} onFocus={()=>warmProjectImage(entry.src)} onClick={()=>choose(i)}>{entry.label}</button>)}</div>}
    <figure className={styles.figure}>
      <div className={styles.stage+(numeric?" "+styles.photoStage:" "+styles.technicalStage)} aria-busy={ready!==url&&failed!==url} onPointerDown={touchStart} onPointerUp={touchEnd} onPointerCancel={()=>{swipe.current=null}}>
        {images.length>1&&arrow(-1,styles.prev)}
        {failed===url?<div className={styles.status} role="status">No se pudo cargar la imagen. <button type="button" onClick={()=>{setFailed(null);setReady(null);setFallback(null);setRetry(n=>n+1)}}>Reintentar</button></div>:<>
          {ready!==url&&<div className={styles.status} role="status">Cargando imagen…</div>}
          <img key={url+retry} src={request} alt={alt} decoding="async" loading="eager" draggable={false} onLoad={()=>{setReady(url);setFailed(null);warmed.add(url)}} onError={()=>{warmed.delete(url);if(fallback!==src&&mediaPreview(src,width,true)!==url){setFallback(src);setReady(null)}else setFailed(url)}} style={{visibility:ready===url?"visible":"hidden"}}/>
        </>}
        {images.length>1&&arrow(1,styles.next)}
        <button type="button" className={styles.expand} ref={expandButton} aria-label="Ampliar fotografía" title="Ampliar fotografía" disabled={ready!==url} onClick={()=>setExpanded(true)}>⤢</button>
      </div>
      <div className={styles.meta}>
        <span aria-live="polite" className={styles.counter}>{category??image.label} · {count}</span>
        <a href={original} target="_blank" rel="noopener noreferrer">Original ↗</a>
        {original!==localOriginal&&<a href={localOriginal} target="_blank" rel="noopener noreferrer">Copia local</a>}
      </div>
      <figcaption className={styles.caption}>{image.caption}</figcaption>
      {numeric&&images.length>1&&<div className={styles.numbers} aria-label="Seleccionar fotografía">{images.map((entry,i)=><button key={entry.src} type="button" aria-label={"Fotografía "+pad(i+1)+" de "+images.length} aria-pressed={index===i} onClick={()=>choose(i)}>{pad(i+1)}</button>)}</div>}
    </figure>
    <dialog ref={lightbox} className={styles.lightbox} aria-label="Visor de fotografía ampliada"
      onCancel={e=>{e.preventDefault();e.stopPropagation();setExpanded(false)}}
      onClick={e=>{if(e.target===e.currentTarget)setExpanded(false);e.stopPropagation()}}>
      {expanded&&<><header className={styles.lightHeader}><span aria-live="polite">{category??image.label} · {count}</span><button type="button" ref={lightboxClose} aria-label="Cerrar fotografía ampliada" onClick={()=>setExpanded(false)}>×</button></header>
      <div className={styles.lightStage} onPointerDown={touchStart} onPointerUp={touchEnd} onPointerCancel={()=>{swipe.current=null}}>
        {images.length>1&&arrow(-1,styles.prev)}
        <img key={src} src={localOriginal} alt={alt} decoding="async" draggable={false}/>
        {images.length>1&&arrow(1,styles.next)}
      </div><p className={styles.lightCaption}>{image.caption}</p></>}
    </dialog>
  </div>
}
