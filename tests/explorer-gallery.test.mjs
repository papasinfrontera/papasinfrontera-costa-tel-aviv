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
