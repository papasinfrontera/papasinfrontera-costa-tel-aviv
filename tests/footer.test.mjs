import {readFileSync} from "node:fs";
import {test} from "node:test";
import assert from "node:assert/strict";
const footer=readFileSync(new URL("../components/Footer.tsx",import.meta.url),"utf8");
const coalition=readFileSync(new URL("../components/CoalitionSection.tsx",import.meta.url),"utf8");
const css=readFileSync(new URL("../components/Footer.module.css",import.meta.url),"utf8");

test("footer preserves project, institutional and participation navigation",()=>{
  for(const value of ["menuItems.map","Ubicación y entorno","Master Plan General","Etapas de desarrollo","Galería de fotografías reales","Geología y suelo","Infraestructura y servicios","Equipamiento urbano","Factibilidad financiera","Cronograma de ejecución","CONOCER LA EMPRESA","Transparencia y trazabilidad","QUIERO SER PARTE","InstitutionalNoticeFooter","IdentityLink variant=\"footer\"","Technology Lab","data-volunteer-cta=\"footer\"","data-volunteer-cta=\"footer-join\"","cta-footer-navigation"]) assert.ok(footer.includes(value),value);
});
test("footer organization links match coalition links and open safely",()=>{
  for(const url of ["https://zakaworld.org","https://nicolemischel.org/#nexos"]){
    assert.ok(coalition.includes('href="'+url+'"'));
    assert.ok(footer.includes('href="'+url+'" target="_blank" rel="noopener noreferrer"'));
  }
});
test("only mobile collapses link lists, with accessible controls",()=>{
  assert.ok(footer.includes("aria-expanded={expanded} aria-controls={id}"));
  assert.ok(footer.includes('data-expanded={expanded}'));
  assert.ok(css.includes('@media (max-width: 640px)'));
  assert.ok(css.includes('.linkList[data-expanded="false"] { display: none; }'));
  assert.ok(css.includes(':focus-visible'));
});
