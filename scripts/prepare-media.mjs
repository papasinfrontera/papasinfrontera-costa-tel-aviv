import { readdir,readFile,mkdir,writeFile } from "node:fs/promises";
import path from "node:path";
const dir=path.join(process.cwd(),"public","hero");
const output=path.join(dir,"originals");
await mkdir(output,{recursive:true});
const files=await readdir(dir);
const groups=new Map();
for(const file of files){const match=/^(.+)-(\d+)\.txt$/.exec(file);if(!match)continue;const [,rawName,index]=match;const name=rawName==="mapa-regional-part"?"mapa-regional":rawName;if(!groups.has(name))groups.set(name,[]);groups.get(name).push({file,index:Number(index)});}
for(const [name,parts] of groups){parts.sort((a,b)=>a.index-b.index);if(parts.some((p,i)=>p.index!==i))throw new Error("Missing image segment: "+name);const raw=(await Promise.all(parts.map(p=>readFile(path.join(dir,p.file),"utf8")))).join("");const bytes=Buffer.from(raw,"base64");if(bytes.toString("base64")!==raw.trim()||bytes.subarray(0,8).toString("hex")!=="89504e470d0a1a0a")throw new Error("Invalid PNG: "+name);let cursor=8,ended=false;while(cursor+12<=bytes.length){const n=bytes.readUInt32BE(cursor);if(cursor+n+12>bytes.length)throw new Error("Truncated PNG: "+name);const type=bytes.toString("ascii",cursor+4,cursor+8);cursor+=n+12;if(type==="IEND"){ended=true;break;}}if(!ended)throw new Error("Missing PNG end: "+name);await writeFile(path.join(output,name+".png"),bytes);console.log("Original image ready:",name,bytes.length);}
for(const name of ["etapa-1","etapas-2-3-4","etapa-5","mapa-regional","tunel-obra","tunel-tecnico","planta-edificio","fachada-interna","edificios-perspectiva"]){if(!groups.has(name))throw new Error("Missing expected image: "+name);}
