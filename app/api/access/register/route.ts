import {NextResponse} from "next/server";
import {COOKIE,NOTICE,VERSION,hash,token,rpc,sameOrigin,siteAccessMode} from "@/lib/smart-access";
import {VISITOR_SESSION_SECONDS} from "@/lib/visitor-session-policy";
export async function POST(req:Request){
 if(!sameOrigin(req))return NextResponse.json({error:"Forbidden"},{status:403});
 try{
 const raw=await req.text();if(raw.length>3000)return NextResponse.json({error:"Invalid"},{status:400});
 const d=JSON.parse(raw);const name=typeof d.name==="string"?d.name.trim():"",email=typeof d.email==="string"?d.email.trim().toLowerCase():"",organization=typeof d.organization==="string"?d.organization.trim():"";
 if(name.length<2||name.length>150||email.length>254||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||organization.length>200||d.accepted!==true)return NextResponse.json({error:"Invalid"},{status:400});
 if((await siteAccessMode()).demo)return NextResponse.json({error:"Demo mode"},{status:409,headers:{"Cache-Control":"no-store"}});
 const t=token(),analytics=d.analytics===true;
 const saved=await rpc<boolean>("cta_access_register",{p_name:name,p_email:email,p_org:organization,p_hash:hash(t),p_notice:NOTICE,p_publication:VERSION,p_analytics:analytics});
 if(saved!==true)throw Error("Registration not persisted");
 const r=NextResponse.json({accepted:true,analytics},{headers:{"Cache-Control":"no-store"}});r.cookies.set(COOKIE,t,{httpOnly:true,secure:true,sameSite:"lax",path:"/",maxAge:VISITOR_SESSION_SECONDS});return r;
 }catch{return NextResponse.json({error:"Registration unavailable"},{status:503})}
}
