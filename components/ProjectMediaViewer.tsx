"use client";
import {useState} from "react";
export type ProjectMedia = {src:string;label:string;caption:string};
export function ProjectMediaViewer({images}:{images:readonly ProjectMedia[]}) {
 const [selected,setSelected]=useState(0);
 const index=Math.min(selected,images.length-1);
 const image=images[index];
 if(!image)return <div className="pe-media-placeholder">Material gráfico pendiente de incorporar.</div>;
 return <div className="pe-sprint02 pe-media-viewer">
 {images.length>1&&<div className="pe-view-switch" aria-label="Seleccionar imagen">{images.map((entry,i)=><button key={entry.src} type="button" aria-pressed={index===i} onClick={()=>setSelected(i)}>{entry.label}</button>)}</div>}
 <figure><a href={image.src} target="_blank" rel="noopener noreferrer" aria-label={"Ampliar "+image.label}><img src={image.src} alt={image.caption}/></a><figcaption>{image.caption} · <a href={image.src} target="_blank" rel="noopener noreferrer">Ampliar imagen ↗</a></figcaption></figure>
 {images.length>1&&<div className="pe-media-count" aria-live="polite">Imagen {index+1} de {images.length}</div>}
 </div>;
}
