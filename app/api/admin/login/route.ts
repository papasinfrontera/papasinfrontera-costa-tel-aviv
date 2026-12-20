import {NextResponse} from "next/server";
import {sameOrigin,rpc} from "@/lib/smart-access";
import {authorizedNativeAdmin,adminCredentials} from "@/lib/smart-access-policy";
export async function POST(req:Request){
 const forbidden=()=>NextResponse.json({error:"Access denied"},{status:403,headers:{"Cache-Control":"no-store"}});
 const denied=()=>{
  const r=NextResponse.redirect(new URL("/admin?error=1",req.url),303);
  r.headers.set("Cache-Control","no-store");
  r.cookies.set("cta_admin","",{path:"/",maxAge:0,httpOnly:true,secure:true,sameSite:"strict"});
  return r;
 };
 if(!sameOrigin(req))return forbidden();
 try{
  const type=req.headers.get("content-type")??"";
  if(!type.startsWith("application/x-www-form-urlencoded")||Number(req.headers.get("content-length")??0)>4096)return denied();
  const raw=await req.text();if(raw.length>4096)return denied();
  const form=new URLSearchParams(raw);
  if(form.getAll("email").length!==1||form.getAll("password").length!==1)return denied();
  const credentials=adminCredentials(form.get("email"),form.get("password"));
  const url=process.env.SMART_ACCESS_SUPABASE_URL,key=process.env.SMART_ACCESS_PUBLISHABLE_KEY;
  if(!credentials||!url||!key)return denied();
  const res=await fetch(url+"/auth/v1/token?grant_type=password",{method:"POST",headers:{apikey:key,"Content-Type":"application/json"},body:JSON.stringify(credentials),cache:"no-store",signal:AbortSignal.timeout(8000)});
  if(!res.ok)return denied();const d=await res.json(),user=authorizedNativeAdmin(d.user);
  if(!user||typeof d.access_token!=="string"||d.access_token.length>3800||await rpc<boolean>("cta_admin_bootstrap",{p_admin:user.id})!==true)return denied();
  const ttl=Number(d.expires_in);if(!Number.isFinite(ttl)||ttl<1)return denied();
  const r=NextResponse.redirect(new URL("/admin",req.url),303);r.headers.set("Cache-Control","no-store");
  r.cookies.set("cta_admin",d.access_token,{httpOnly:true,secure:true,sameSite:"strict",path:"/",maxAge:Math.min(1800,Math.floor(ttl))});
  return r;
 }catch{return denied()}
}
export async function GET(req:Request){return NextResponse.redirect(new URL("/admin",req.url),303)}
