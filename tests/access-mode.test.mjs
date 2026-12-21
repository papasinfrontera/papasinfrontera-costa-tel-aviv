import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseAccessMode,resolveVisitorAccess,demoNoticeKey } from '../lib/access-mode-policy.ts';
const source=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('demo grants visitor access without registered session and disables tracking',()=>{
 assert.deepEqual(resolveVisitorAccess({demo:true,revision:2},null), {mode:'demo',accepted:true,analytics:false,revision:2});
 assert.equal(resolveVisitorAccess({demo:true,revision:2},{accepted:true,analytics:true,remaining_ms:3600000}).analytics,false);
});
test('restricted mode preserves existing one-hour authorization; expired and anonymous denied',()=>{
 const mode={demo:false,revision:3};
 assert.deepEqual(resolveVisitorAccess(mode,null),{mode:'registered',accepted:false});
 assert.equal(resolveVisitorAccess(mode,{accepted:true,analytics:true,remaining_ms:0}).accepted,false);
 assert.deepEqual(resolveVisitorAccess(mode,{accepted:true,analytics:true,remaining_ms:3599000}),{mode:'registered',accepted:true,analytics:true,remaining_ms:3599000});
});
test('invalid or missing configuration never opens the web',()=>{
 for(const v of [null,{}, {demo:'true',revision:1},{demo:true,revision:0},{demo:true,revision:1.5}])assert.throws(()=>parseAccessMode(v));
 assert.deepEqual(parseAccessMode({demo:false,revision:1}),{demo:false,revision:1});
 assert.notEqual(demoNoticeKey(1),demoNoticeKey(3));
});
test('admin write endpoint checks same origin and verified admin identity; anonymous tracking rejected',()=>{
 const route=source('app/api/admin/access-mode/route.ts');
 assert.match(route,/if\(!sameOrigin\(req\)\)return forbidden\(\)/);
 assert.match(route,/const user=await adminIdentity\(\);\s*if\(!user\)return forbidden\(\)/);
 assert.match(route,/setDemoMode\(user.id,desired==="true"\)/);
 assert.match(source('app/api/access/events/route.ts'),/siteAccessMode\(\)\)\.demo/);
 assert.match(source('app/api/access/register/route.ts'),/siteAccessMode\(\)\)\.demo/);
});
test('server controls rendered content, client rechecks open tabs and admin kept separate',()=>{
 assert.match(source('app/page.tsx'),/access\?\.accepted === true && <IdentityProvider>/);
 assert.match(source('components/InstitutionalNotice.tsx'),/sessionStorage\.setItem\(demoNoticeKey/);
 assert.match(source('components/InstitutionalNotice.tsx'),/setInterval\(resume,60000\)/);
 assert.doesNotMatch(source('app/layout.tsx'),/InstitutionalNoticeProvider/);
});
