"use client";
import {useEffect,useState} from "react";
export type ProjectMedia = {src:string;label:string;caption:string};
const warmed=new Set<string>();
export function warmProjectImage(src?:string){
 if(!src||warmed.has(src))return;
 warmed.add(src);
 const image=new Image();image.decoding="async";image.fetchPriority="low";image.onerror=()=>warmed.delete(src);image.src=src;
}
export function ProjectMediaViewer({images}:{images:readonly ProjectMedia[]}) {
 const [selected,setSelected]=useState(0);
 const index=Math.min(selected,images.length-1);
 const image=images[index];
 const src=image?.src;
 const [ready,setReady]=useState<string|null>(null);
 const [failed,setFailed]=useState<string|null>(null);
 const [retry,setRetry]=useState(0);
 useEffect(()=>{if(!src||ready!==src||images.length<2)return;const timer=window.setTimeout(()=>warmProjectImage(images[(index+1)%images.length]?.src),120);return ()=>window.clearTimeout(timer)},[src,ready,index,images]);
 if(!image)return <div className="pe-media-placeholder">Material gráfico pendiente de incorporar.</div>;
 return <div className="pe-sprint02 pe-media-viewer">
 {images.length>1&&<div className="pe-view-switch" aria-label="Seleccionar imagen">{images.map((entry,i)=><button key={entry.src} type="button" aria-pressed={index===i} onPointerEnter={()=>warmProjectImage(entry.src)} onFocus={()=>warmProjectImage(entry.src)} onClick={()=>setSelected(i)}>{entry.label}</button>)}</div>}
 <figure><div className="pe-image-frame" aria-busy={ready!==src&&failed!==src}>
 {failed===src?<div className="pe-image-status" role="status">No se pudo cargar la imagen. <button type="button" onClick={()=>{setFailed(null);setRetry(n=>n+1)}}>Reintentar</button></div>:<>
 {ready!==src&&<div className="pe-image-status" role="status">Cargando imagen…</div>}
 <a href={image.src} target="_blank" rel="noopener noreferrer" aria-label={"Ampliar "+image.label}><img key={image.src+retry} src={retry?image.src+"?retry="+retry:image.src} alt={image.caption} decoding="async" loading="eager" onLoad={()=>{setReady(image.src);setFailed(null);warmed.add(image.src)}} onError={()=>{setFailed(image.src);warmed.delete(image.src)}} style={{visibility:ready===src?"visible":"hidden"}}/></a></>}
 </div><figcaption>{image.caption} · <a href={image.src} target="_blank" rel="noopener noreferrer">Ampliar imagen ↗</a></figcaption></figure>
 </div>;
}
