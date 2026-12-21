import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {VISITOR_SESSION_SECONDS,VISITOR_SESSION_MS,visitorSessionRemaining} from '../lib/visitor-session-policy.ts';
const source = path => readFileSync(new URL('../'+path,import.meta.url),'utf8');
test('visitor cookie is exactly one hour, HTTP-only, secure, host-scoped',()=>{
 assert.equal(VISITOR_SESSION_SECONDS,3600);
 assert.equal(VISITOR_SESSION_MS,3600000);
 const register=source('app/api/access/register/route.ts');
 assert.match(register,/httpOnly:true,secure:true,sameSite:"lax",path:"\/",maxAge:VISITOR_SESSION_SECONDS/);
 assert.doesNotMatch(register,/2592000|domain:/);
});
test('server-reported remaining time is non-sliding and bounded',()=>{
 assert.equal(visitorSessionRemaining({accepted:true,remaining_ms:3600000}),3600000);
 assert.equal(visitorSessionRemaining({accepted:true,remaining_ms:3539000}),3539000);
 assert.equal(visitorSessionRemaining({accepted:true,remaining_ms:1}),1);
 assert.equal(visitorSessionRemaining({accepted:true,remaining_ms:2592000000}),3600000);
 for(const value of [null,{accepted:false,remaining_ms:3600000},{accepted:true,remaining_ms:0},{accepted:true,remaining_ms:-1},{accepted:true},{accepted:true,remaining_ms:Infinity}]) assert.equal(visitorSessionRemaining(value),null);
});
test('restored pages recheck, timer reloads and service failures do not invite registration',()=>{
 const notice=source('components/InstitutionalNotice.tsx');
 assert.match(notice,/setTimeout\(expire,remaining\)/);
 assert.match(notice,/addEventListener\("pageshow",resume\)/);
 assert.match(notice,/addEventListener\("focus",resume\)/);
 assert.match(notice,/addEventListener\("visibilitychange",resume\)/);
 assert.match(notice,/setStatus\("unavailable"\)/);
 assert.match(notice,/window.location.reload\(\)/);
});
test('admin timeout and identity untouched',()=>{
 assert.match(source('app/api/admin/login/route.ts'),/maxAge:Math.min\(1800,Math.floor\(ttl\)\)/);
 assert.match(source('lib/smart-access-policy.ts'),/aimindsetdaily@gmail.com/);
});
