import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {buildingPhotos} from "../data/project-buildings.ts";
const source=readFileSync(new URL("../components/RealitySection.tsx",import.meta.url),"utf8");
test("preserve the 33 existing grouped real photographs, plus four territorial/conceptual views",()=>{
  const counts={vialidadMedia:12,playasMedia:8,entornoMedia:9,topografiaMedia:2,instalacionesMedia:2};
  for(const [name,count] of Object.entries(counts)){
    const row=source.match(new RegExp("const "+name+"[^=]*= \\[([^\\]]+)\\]"));
    assert.ok(row,name);
    assert.equal(row[1].match(/"\d+"/g)?.length,count,name)
  }
  assert.match(source,/7:\[\{src:"\/hero\/hero-01-territorio.webp".*hero-04-voluntades.webp/);
});
test("six real building photographs are distinct, readable, described and reused in both views",()=>{
  assert.equal(buildingPhotos.length,6);
  assert.equal(new Set(buildingPhotos.map(x=>x.src)).size,6);
  for(const photo of buildingPhotos){
    assert.ok(photo.alt&&photo.caption.includes("Fotografía real"));
    const data=readFileSync(new URL("../public"+photo.src,import.meta.url));
    assert.equal(data.subarray(0,4).toString(),"RIFF");
    assert.equal(data.subarray(8,12).toString(),"WEBP");
  }
  assert.match(source,/id:"edificios", label:"Edificios", images:buildingPhotos/);
  assert.match(source,/images=\{buildingPhotos\} category="Edificios" numeric/);
});
test("11 institutional sections and original technical images are retained",()=>{
  assert.match(source,/const explorerOrder = \[-1,6,0,1,8,9,2,3,4,5,7\]/);
  for(const image of ["planta-edificio.png","fachada-interna.png","edificios-perspectiva.png","hero-04-voluntades.webp"])
    assert.ok(source.includes(image),image);
});

import {galleryDestination} from "../data/gallery-navigation.ts";
test("housing reuses the complete building photo collection without replacing its metrics",()=>{
  assert.match(source,/active===5 \? <ProjectMediaViewer key="housing-photos" images=\{buildingPhotos\} category="Viviendas" numeric quickNavigation/);
  for(const value of ["51,36 m²","52,44 m²","53.040 m² (1.020 × 52 m²)"])assert.ok(source.includes(value));
});
test("internal navigation covers all 43 images in order, crosses categories, and stops at gallery ends",()=>{
  const sizes=[12,8,9,2,2,4,6];
  let current={group:0,index:0},visited=1;
  assert.equal(galleryDestination(sizes,0,0,-1),null);
  for(let next;(next=galleryDestination(sizes,current.group,current.index,1));){
    assert.deepEqual(galleryDestination(sizes,next.group,next.index,-1),current);
    current=next;visited++;
  }
  assert.equal(visited,43);
  assert.deepEqual(current,{group:6,index:5});
  assert.equal(galleryDestination(sizes,6,5,1),null);
  assert.deepEqual(galleryDestination(sizes,0,11,1),{group:1,index:0});
  assert.deepEqual(galleryDestination(sizes,1,0,-1),{group:0,index:11});
});

test("project metric matches the sum of the projected urban-equipment areas, retaining parking detail",()=>{
  const module=source.match(/label: "Equipamiento Urbano"[^\n]+/)[0];
  const values=[...module.matchAll(/\["[^"]+","([\d.]+) m²"\]/g)].map(m=>Number(m[1].replaceAll(".","")));
  assert.equal(values.reduce((a,b)=>a+b,0),10746);
  assert.match(source,/const urbanEquipmentTotal = "10\.746 m²"/);
  assert.match(source,/value: urbanEquipmentTotal, label: "Equipamiento urbano proyectado", icon: "tree"/);
  assert.match(module,/\["Total estimado",urbanEquipmentTotal\]/);
  assert.match(source,/"Estacionamientos estimados","510 · 1 por cada 2 viviendas"/);
});

test("Master Plan retains six original views and synchronizes selector, viewer and metrics",()=>{
  const master=source.slice(source.indexOf("const masterViews = ["),source.indexOf("const masterMedia:"));
  assert.equal((master.match(/\{src:/g)||[]).length,6);
  for(const path of ["hero-01-territorio.webp","master-plan-implantacion-territorial.webp","etapa-1.png","etapas-2-3-4.png","etapa-5.png","hero-04-voluntades.webp"])assert.ok(master.includes(path),path);
  assert.match(source,/id="pe-master-select" value=\{masterIndex\}/);
  assert.match(source,/images=\{masterMedia\} category=\{masterView.label\} numeric quickNavigation technical/);
  assert.match(source,/index:masterIndex,choose:setMasterIndex/);
  assert.match(source,/canPrevious:masterIndex>0,canNext:masterIndex<masterViews.length-1/);
  assert.match(source,/active===1\?masterView.rows:item.rows/);
  assert.ok(source.indexOf("images={masterMedia}")<source.indexOf('className="pe-master-editorial"'));
});

test("mobile explorer keeps the section selector above the scroll body and uses a separate compact footer",()=>{
  const modal=readFileSync(new URL("../components/DetailModal.tsx",import.meta.url),"utf8");
  const css=readFileSync(new URL("../components/DetailModal.module.css",import.meta.url),"utf8");
  const viewer=readFileSync(new URL("../components/ProjectMediaViewer.tsx",import.meta.url),"utf8");
  assert.match(modal,/beforeBody=\{compact&&titleActions\?titleRow:undefined\}/);
  assert.match(modal,/resetKey=\{title\}/);
  assert.match(css,/\.pinnedTitle :global\(\.pe-section-picker select\) \{ width:100%/);
  assert.match(source,/\.pe-progress>div\{display:none\}/);
  assert.match(viewer,/technical\?"Vista":"Fotografía"/);
});
