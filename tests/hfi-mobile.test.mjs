import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {test} from 'node:test';
import assert from 'node:assert/strict';
const explorer=readFileSync(new URL('../components/HfiExplorer.tsx',import.meta.url),'utf8');
const block=readFileSync(new URL('../components/FeasibilitySection.tsx',import.meta.url),'utf8');
test('V1.23.4 financial datasets, captions and seven modules remain unchanged',()=>{
  const dataset=explorer.slice(explorer.indexOf('export const hfiTabs='),explorer.indexOf('type Item='));
  assert.equal(createHash('sha256').update(dataset).digest('hex'),'ecbe710e6452e26c43cea188be4d7dcfb63bffbe6b9ae7ec51f5761d5cdbc906');
});
test('mobile pagination is based on available height, desktop retains its original rule',()=>{
  assert.match(explorer,/panel\.scrollHeight>panel\.clientHeight\+2/);
  assert.match(explorer,/const paged=\(mobile\?mobileSplit:compact\)&&!graph/);
  assert.match(explorer,/const chartPages=graph&&\(mobile\?mobileSplit:compact\)/);
  assert.match(explorer,/i>=2&&show\(i\)/);
});
test('the institutional development commitment is an addition to block eight',()=>{
  assert.match(block,/Desarrollo tecnológico/);
  assert.match(block,/La empresa promotora y desarrolladora asumirá íntegramente el desarrollo del software y de la plataforma tecnológica, aportando sus capacidades técnicas, experiencia, conocimiento y recursos especializados\./);
  assert.match(block,/El desarrollo tecnológico será donado y entregado a la Coalición Humanitaria para su aprovechamiento, continuidad y aplicación en futuros proyectos e iniciativas humanitarias\./);
  assert.match(block,/Propuesta sujeta a evaluación, aprobación y formalización institucional\./);
});
