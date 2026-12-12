"use client";
import {useEffect,useState} from "react";
import {mediaOriginal,mediaPreview} from "@/data/media";
export type ProjectMedia = {src:string;label:string;caption:string};
const warmed=new Set<string>();
function previewWidth(){return typeof window==="undefined"||window.innerWidth>=768?1280:640;}
export function warmProjectImage(src?:string){
 if(!src)return;
 const url=mediaPreview(src,previewWidth());if(warmed.has(url))return;
 warmed.add(url);const image=new Image();image.decoding="async";image.fetchPriority="low";image.onerror=()=>warmed.delete(url);image.src=url;
}
export function ProjectMediaViewer({images}:{images:readonly ProjectMedia[]}) {
 const [selected,setSelected]=useState(0);
 const [width,setWidth]=useState(1280);
 const [fallback,setFallback]=useState<string|null>(null);
 const [ready,setReady]=useState<string|null>(null);
 const [failed,setFailed]=useState<string|null>(null);
 const [retry,setRetry]=useState(0);
 useEffect(()=>{setWidth(previewWidth());const resize=()=>setWidth(previewWidth());window.addEventListener("resize",resize);return()=>window.removeEventListener("resize",resize)},[]);
 const index=Math.min(selected,images.length-1),image=images[index],src=image?.src;
 const url=src?mediaPreview(src,width,fallback===src):"";
 useEffect(()=>{if(!src||ready!==url||images.length<2)return;const timer=window.setTimeout(()=>warmProjectImage(images[(index+1)%images.length]?.src),120);return()=>window.clearTimeout(timer)},[src,url,ready,index,images]);
 if(!image||!src)return <div className="pe-media-placeholder">Material gráfico pendiente de incorporar.</div>;
 const original=mediaOriginal(src);
 const localOriginal=mediaOriginal(src,true);
 const request=retry?url+(url.includes("?")?"&":"?")+"retry="+retry:url;
 return <div className="pe-sprint02 pe-media-viewer">
 {images.length>1&&<div className="pe-view-switch" aria-label="Seleccionar imagen">{images.map((entry,i)=><button key={entry.src} type="button" aria-pressed={index===i} onPointerEnter={()=>warmProjectImage(entry.src)} onFocus={()=>warmProjectImage(entry.src)} onClick={()=>{setSelected(i);setRetry(0)}}>{entry.label}</button>)}</div>}
 <figure><div className="pe-image-frame" aria-busy={ready!==url&&failed!==url}>
 {failed===url?<div className="pe-image-status" role="status">No se pudo cargar la imagen. <button type="button" onClick={()=>{setFailed(null);setReady(null);setFallback(null);setRetry(n=>n+1)}}>Reintentar</button></div>:<>
 {ready!==url&&<div className="pe-image-status" role="status">Cargando imagen…</div>}
 <a href={original} target="_blank" rel="noopener noreferrer" aria-label={"Ampliar "+image.label}><img key={url+retry} src={request} alt={image.caption} decoding="async" loading="eager" onLoad={()=>{setReady(url);setFailed(null);warmed.add(url)}} onError={()=>{warmed.delete(url);if(fallback!==src&&mediaPreview(src,width,true)!==url){setFallback(src);setReady(null)}else setFailed(url)}} style={{visibility:ready===url?"visible":"hidden"}}/></a></>}
 </div><figcaption>{image.caption} · <a href={original} target="_blank" rel="noopener noreferrer">Ampliar original ↗</a>{original!==localOriginal&&<> · <a href={localOriginal} target="_blank" rel="noopener noreferrer">Copia local</a></>}</figcaption></figure>
 </div>;
}
