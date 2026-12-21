import "server-only";
import {cookies} from "next/headers";
import {createHash,randomBytes} from "node:crypto";
import { ADMIN_EMAIL, authorizedNativeAdmin, serviceHeaders } from "./smart-access-policy";
import type {VisitorSession} from "./visitor-session-policy";
import {parseAccessMode,resolveVisitorAccess} from "./access-mode-policy";
export const VERSION="V1.23.0";
export const NOTICE="institutional-2026-12-v1";
export const COOKIE="cta_access";
export const ADMIN=ADMIN_EMAIL;
export const hash=(s:string)=>createHash("sha256").update(s).digest("hex");
export const token=()=>randomBytes(32).toString("hex");
export const validToken=(s:string|undefined):s is string=>typeof s==="string"&&/^[a-f0-9]{64}$/.test(s);
export async function rpc<T>(name:string,args:Record<string,unknown>):Promise<T>{
 const url=process.env.SMART_ACCESS_SUPABASE_URL,key=process.env.SMART_ACCESS_SERVICE_KEY;
 if(!url||!key)throw Error("Backend unavailable");
 const res=await fetch(url+"/rest/v1/rpc/"+name,{method:"POST",headers:serviceHeaders(key),body:JSON.stringify(args),cache:"no-store",signal:AbortSignal.timeout(8000)});
 if(!res.ok)throw Error("Backend unavailable");
 return await res.json() as T;
}
export async function session(){
 const t=(await cookies()).get(COOKIE)?.value;if(!validToken(t))return null;
 return rpc<VisitorSession|null>("cta_access_session",{p_hash:hash(t),p_notice:NOTICE});
}
export function sameOrigin(req:Request){return req.headers.get("origin")===new URL(req.url).origin}
export async function adminIdentity(){
 const access=(await cookies()).get("cta_admin")?.value;
 const url=process.env.SMART_ACCESS_SUPABASE_URL,key=process.env.SMART_ACCESS_PUBLISHABLE_KEY;
 if(!access||!url||!key)return null;
 const r=await fetch(url+"/auth/v1/user",{headers:{apikey:key,Authorization:"Bearer "+access},cache:"no-store",signal:AbortSignal.timeout(8000)});
 if(!r.ok)return null;
 const u=await r.json();
 const identity=authorizedNativeAdmin(u);
 if(!identity || await rpc<boolean>("cta_admin_bootstrap",{p_admin:identity.id})!==true)return null;
 return identity;
}

// Read the shared setting every time; no client-writable flag or cached authorization.
export async function siteAccessMode(){
 return parseAccessMode(await rpc<unknown>("cta_site_access_mode",{}));
}
export async function visitorAccess(){
 const mode=await siteAccessMode();
 return resolveVisitorAccess(mode,mode.demo?null:await session());
}
export async function setDemoMode(adminId:string,demo:boolean){
 return parseAccessMode(await rpc<unknown>("cta_admin_set_demo_mode",{p_admin:adminId,p_demo:demo}));
}
