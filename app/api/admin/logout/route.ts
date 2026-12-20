import {NextResponse} from "next/server";
import {sameOrigin} from "@/lib/smart-access";
import {cookies} from "next/headers";
export async function POST(req:Request){
 if(!sameOrigin(req))return new Response("Forbidden",{status:403,headers:{"Cache-Control":"no-store"}});
 const access=(await cookies()).get("cta_admin")?.value,url=process.env.SMART_ACCESS_SUPABASE_URL,key=process.env.SMART_ACCESS_PUBLISHABLE_KEY;
 if(access&&url&&key){try{await fetch(url+"/auth/v1/logout?scope=local",{method:"POST",headers:{apikey:key,Authorization:"Bearer "+access},cache:"no-store",signal:AbortSignal.timeout(3000)})}catch{}}
 const r=NextResponse.redirect(new URL("/admin",req.url),303);r.headers.set("Cache-Control","no-store");r.cookies.set("cta_admin","",{path:"/",maxAge:0,httpOnly:true,secure:true,sameSite:"strict"});return r;
}
