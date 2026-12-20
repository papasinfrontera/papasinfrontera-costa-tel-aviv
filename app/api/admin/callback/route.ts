import {NextResponse} from "next/server";
import {cookies} from "next/headers";
import {rpc} from "@/lib/smart-access";
import {authorizedGoogleAdmin} from "@/lib/smart-access-policy";
export async function GET(req:Request) {
  const denied=()=>NextResponse.json({error:"Access denied"},{status:403,headers:{"Cache-Control":"no-store"}});
  try {
    const code=new URL(req.url).searchParams.get("code"), verifier=(await cookies()).get("cta_pkce")?.value;
    const url=process.env.SMART_ACCESS_SUPABASE_URL, key=process.env.SMART_ACCESS_PUBLISHABLE_KEY;
    if(!code||!verifier||!url||!key) return denied();
    const res=await fetch(url+"/auth/v1/token?grant_type=pkce", {
      method:"POST",headers:{apikey:key,"Content-Type":"application/json"},
      body:JSON.stringify({auth_code:code,code_verifier:verifier}),cache:"no-store",signal:AbortSignal.timeout(8000)
    });
    if(!res.ok) return denied();
    const d=await res.json(), user=authorizedGoogleAdmin(d.user);
    if(!user || typeof d.access_token!=="string") return denied();
    // DB verifies the same confirmed Google identity and never reactivates revoked roles.
    if(await rpc<boolean>("cta_admin_bootstrap",{p_admin:user.id})!==true) return denied();
    const r=NextResponse.redirect(new URL("/admin",req.url));
    r.headers.set("Cache-Control","no-store");
    r.cookies.set("cta_admin",d.access_token,{httpOnly:true,secure:true,sameSite:"lax",path:"/",maxAge:Math.max(1,Math.min(3600,Number(d.expires_in)||3600))});
    r.cookies.set("cta_pkce","",{path:"/api/admin/callback",maxAge:0,httpOnly:true,secure:true,sameSite:"lax"});
    return r;
  } catch { return denied(); }
}
