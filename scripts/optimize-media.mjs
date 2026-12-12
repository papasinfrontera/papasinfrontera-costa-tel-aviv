import { readdir,readFile,mkdir,writeFile } from "node:fs/promises";
import path from "node:path";
import { createHash } from "node:crypto";
import sharp from "sharp";
import { list, put } from "@vercel/blob";

const root=process.cwd(), hero=path.join(root,"public","hero"), originals=path.join(hero,"originals"), variants=path.join(hero,"optimized");
await mkdir(variants,{recursive:true});
const paths=[
 ...((await readdir(originals)).filter(n=>n.endsWith(".png")).map(n=>"/hero/originals/"+n)),
 "/hero/hero-01-territorio.webp","/hero/hero-02-faro.webp","/hero/hero-03-comunidad.webp","/hero/hero-04-voluntades.webp",
 "/hero/croquis-ubicacion.svg"
];
const prefix="costa-tel-aviv/media-v1/";
let useBlob=Boolean(process.env.BLOB_READ_WRITE_TOKEN), failures=0, uploaded=0,reused=0;
const known=new Map();
if(useBlob){
 try{let cursor;do{const page=await list({prefix,limit:1000,...(cursor?{cursor}:{})});for(const item of page.blobs)known.set(item.pathname,item.url);cursor=page.hasMore?page.cursor:undefined;}while(cursor);}
 catch{useBlob=false;console.warn("MEDIA: CDN unavailable, keeping local static fallback.");}
}
async function publish(bytes,key,contentType,local){
 if(!useBlob)return local;
 if(known.has(key)){reused++;return known.get(key);}
 try{const blob=await put(key,bytes,{access:"public",contentType,addRandomSuffix:false,cacheControlMaxAge:31536000});known.set(key,blob.url);uploaded++;return blob.url;}
 catch{failures++;console.warn("MEDIA: upload failed for "+key+"; local fallback used.");return local;}
}
const manifest={};
const report=[];
for(const src of paths){
 const bytes=await readFile(path.join(root,"public",src.replace(/^\//,"")));
 const hash=createHash("sha256").update(bytes).digest("hex").slice(0,20);
 const filename=path.basename(src), stem=filename.replace(/\.[^.]+$/,""), isSvg=filename.endsWith(".svg");
 const original=await publish(bytes,prefix+stem+"/"+hash+"/original."+filename.split(".").pop(),isSvg?"image/svg+xml":filename.endsWith(".png")?"image/png":"image/webp",src);
 const item={original,localOriginal:src,variants:[]};
 if(!isSvg){
  const meta=await sharp(bytes).metadata();
  const isPlan=/etapa|planta|fachada|mapa|tunel-tecnico/.test(stem);
  const widths=[...new Set([640,1280,1920].map(w=>Math.min(w,meta.width||w)))];
  for(const width of widths){
   const encoded=await sharp(bytes).resize({width,withoutEnlargement:true}).webp({quality:isPlan?91:78,effort:5}).toBuffer({resolveWithObject:true});
   const variantHash=createHash("sha256").update(encoded.data).digest("hex").slice(0,20);
   const basename=stem+"-"+variantHash+"-"+width+".webp";
   await writeFile(path.join(variants,basename),encoded.data);
   const local="/hero/optimized/"+basename;
   const url=await publish(encoded.data,prefix+stem+"/"+variantHash+"/"+width+".webp","image/webp",local);
   item.variants.push({width:encoded.info.width,height:encoded.info.height,url,local,bytes:encoded.data.length});
  }
 }
 manifest[src]=item;
 report.push({src,originalBytes:bytes.length,previewBytes:item.variants.map(x=>({width:x.width,bytes:x.bytes})),cdn:original.startsWith("https://"),cdnVariants:item.variants.filter(x=>x.url.startsWith("https://")).length});
}
await writeFile(path.join(root,"data","media-manifest.generated.ts"),"// Generated at build time; contains public URLs only.\nexport default "+JSON.stringify(manifest,null,2)+";\n");
await writeFile(path.join(variants,"report.json"),JSON.stringify({assets:report,uploaded,reused,failures,cdnEnabled:useBlob},null,2));
console.log("MEDIA REPORT "+JSON.stringify({assets:report,uploaded,reused,failures,cdnEnabled:useBlob}));
