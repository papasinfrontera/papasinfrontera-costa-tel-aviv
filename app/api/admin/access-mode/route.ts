import {NextResponse} from "next/server";
import {adminIdentity,sameOrigin,setDemoMode} from "@/lib/smart-access";

export async function POST(req:Request){
 const forbidden=()=>NextResponse.json({error:"Access denied"},{status:403,headers:{"Cache-Control":"no-store"}});
 const redirect=(error=false)=>{
  const response=NextResponse.redirect(new URL(error?"/admin?mode_error=1":"/admin",req.url),303);
  response.headers.set("Cache-Control","no-store");
  return response;
 };
 if(!sameOrigin(req))return forbidden();
 try{
  const user=await adminIdentity();
  if(!user)return forbidden();
  if(!(req.headers.get("content-type")??"").startsWith("application/x-www-form-urlencoded")||Number(req.headers.get("content-length")??0)>128)return redirect(true);
  const raw=await req.text();
  if(raw.length>128)return redirect(true);
  const form=new URLSearchParams(raw);
  const desired=form.get("demo");
  if(form.getAll("demo").length!==1||(desired!=="true"&&desired!=="false"))return redirect(true);
  const saved=await setDemoMode(user.id,desired==="true");
  return redirect(saved.demo!==(desired==="true"));
 }catch{return redirect(true)}
}
