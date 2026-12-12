import generated from "@/data/media-manifest.generated";
type Variant={width:number;height:number;url:string;local:string;bytes:number};
type Entry={original:string;localOriginal:string;variants:Variant[]};
const manifest:Record<string,Entry>=generated;
export function mediaOriginal(src:string,local=false){const entry=manifest[src];return entry?(local?entry.localOriginal:entry.original):src;}
export function mediaPreview(src:string,width=1280,local=false){
 const entry=manifest[src];if(!entry)return src;
 const variant=entry.variants.find(v=>v.width>=width)??entry.variants[entry.variants.length-1];
 return variant?(local?variant.local:variant.url):mediaOriginal(src,local);
}
export function mediaSrcSet(src:string,local=false){
 const variants=manifest[src]?.variants;
 return variants?.length?variants.map(v=>(local?v.local:v.url)+" "+v.width+"w").join(", "):undefined;
}
