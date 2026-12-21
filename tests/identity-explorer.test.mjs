import {readFileSync} from "node:fs";
import assert from "node:assert/strict";
import {test} from "node:test";
const source=readFileSync(new URL("../components/InstitutionalIdentity.tsx",import.meta.url),"utf8");
const css=readFileSync(new URL("../components/InstitutionalIdentity.module.css",import.meta.url),"utf8");
const shell=readFileSync(new URL("../components/PurposeModal.module.css",import.meta.url),"utf8");
test("identity explorer opens on purpose and gives philosophy its own fourth view",()=>{
  assert.match(source,/\{id:"philosophy",label:"Filosofía"\}/);
  assert.ok(source.includes("setActive(0);setOpen(true)"));
  assert.ok(!source.includes('>Todos<'));
  assert.ok(source.includes('{item?<article'));
  assert.ok(source.includes('</article>:<article className={styles.philosophy}'));
  assert.equal(source.split('LAS DIFERENCIAS PUEDEN SEPARARNOS.').length-1,1);
  assert.equal(source.split('MUCHAS VOLUNTADES.').length-1,1);
  assert.ok(source.includes("Propósito · Misión · Visión · Filosofía"));
});
test("identity explorer has accessible tabs, bounded navigation, keyboard and swipe",()=>{
  for(const marker of ['role="tablist"','role="tab"','aria-selected={active===index}','role="tabpanel"','aria-disabled={active===0}','aria-disabled={active===lastView}','ArrowLeft','ArrowRight','onTouchEnd','Math.abs(dx)>Math.abs(dy)*1.5','resetKey={current.id}','aria-live="polite"']) assert.ok(source.includes(marker),marker);
  assert.ok(source.includes('Math.max(0,Math.min(lastView,index))'));
});
test("compact styles scoped to the identity modal, with full height mobile shell",()=>{
  assert.ok(shell.includes('.modal:global(#identidad-institucional)'));
  assert.ok(css.includes(':global(#identidad-institucional) .body'));
  assert.ok(css.includes('grid-template-columns:repeat(4,minmax(0,1fr))'));
  assert.ok(css.includes('min-height:44px'));
  assert.ok(css.includes('@media(max-width:767px)'));
});
