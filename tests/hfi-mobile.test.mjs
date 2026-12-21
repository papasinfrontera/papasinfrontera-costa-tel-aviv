import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {test} from 'node:test';
import assert from 'node:assert/strict';
const explorer=readFileSync(new URL('../components/HfiExplorer.tsx',import.meta.url),'utf8');
const block=readFileSync(new URL('../components/FeasibilitySection.tsx',import.meta.url),'utf8');
test('V1.23.4 financial datasets, captions and seven modules remain unchanged',()=>{
  const dataset=explorer.slice(explorer.indexOf('export const hfiTabs='),explorer.indexOf('type Item=')).replace(',"Donación tecnológica"]',']');
  assert.equal(createHash('sha256').update(dataset).digest('hex'),'ecbe710e6452e26c43cea188be4d7dcfb63bffbe6b9ae7ec51f5761d5cdbc906');
});
test('mobile pagination is based on available height, desktop retains its original rule',()=>{
  assert.match(explorer,/panel\.scrollHeight>panel\.clientHeight\+2/);
  assert.match(explorer,/const paged=\(mobile\?mobileSplit:compact\)&&!graph&&!donation/);
  assert.match(explorer,/const chartPages=graph&&\(mobile\?mobileSplit:compact\)/);
  assert.match(explorer,/i>=2&&show\(i\)/);
});

test('donation is the eighth explorer module, not an exterior block',()=>{
  assert.match(explorer,/["]Trazabilidad y gobernanza["],["]Donación tecnológica["]\];/);
  assert.match(explorer,/Donación tecnológica de la empresa promotora y constructora/);
  assert.match(explorer,/const donation=tab===hfiTabs.length-1/);
  assert.match(explorer,/const content=donation\?<article className="hfi-donation"/);
  assert.match(explorer,/Math.min\(hfiTabs.length-1,n\)/);
  assert.match(explorer,/\{tab\+1\} \/ \{hfiTabs.length\}/);
  assert.match(explorer,/donation\?onClose\(\):navigate\(tab\+1\)/);
  assert.doesNotMatch(block,/impact-tech-contribution/);
  assert.match(block,/hfiTabs.map\(\(item,i\)=>/);
});
test('approved institutional copy remains in the explorer without fake metrics or pagination',()=>{
  assert.match(explorer,/La empresa promotora y constructora asumirá íntegramente el desarrollo del software y de la plataforma tecnológica/);
  assert.match(explorer,/equipo multidisciplinario de expertos en tecnología e inteligencia artificial/);
  assert.match(explorer,/estrecha colaboración con la Coalición Humanitaria/);
  assert.match(explorer,/excelencia tecnológica, seguridad, confiabilidad, escalabilidad y trazabilidad/);
  assert.match(explorer,/La solución tecnológica resultante será donada y entregada a la Coalición Humanitaria/);
  assert.match(explorer,/Propuesta sujeta a evaluación, aprobación y formalización institucional\./);
  assert.match(explorer,/const canSplit=!donation&&/);
  assert.match(explorer,/!donation&&<div className="hfi-switch"/);
});
