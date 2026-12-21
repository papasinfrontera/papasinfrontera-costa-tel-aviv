import {NextResponse} from "next/server";
import {cookies} from "next/headers";
import {COOKIE,NOTICE,VERSION,hash,rpc,sameOrigin,validToken,siteAccessMode} from "@/lib/smart-access";
const blocks=new Set(["vision","purpose","technology-lab","reality","community","coalition","venezuela-renace","feasibility","invitation","closing"]);
const kinds=new Set(["block_view","active_time","explorer_open","render_view","video_open","video_play","ally_click","volunteer_open","whatsapp_click","slide_view","exit"]);
export async function POST(req:Request){
 if(!sameOrigin(req))return NextResponse.json({error:"Forbidden"},{status:403});
 const t=(await cookies()).get(COOKIE)?.value;if(!validToken(t))return NextResponse.json({error:"Unauthorized"},{status:401});
 try{if((await siteAccessMode()).demo)return NextResponse.json({error:"Demo mode"},{status:403});const raw=await req.text();if(raw.length>24000)return NextResponse.json({error:"Invalid"},{status:400});const d=JSON.parse(raw);
 if(!Array.isArray(d.events)||d.events.length<1||d.events.length>40)return NextResponse.json({error:"Invalid"},{status:400});
 const events=d.events.map((e:Record<string,unknown>)=>{if(typeof e.id!=="string"||!/^[a-f0-9-]{36}$/i.test(e.id)||typeof e.event_type!=="string"||!kinds.has(e.event_type)||!(e.block_id===null||typeof e.block_id==="string"&&blocks.has(e.block_id))||typeof e.active_seconds!=="number"||!Number.isInteger(e.active_seconds)||e.active_seconds<0||e.active_seconds>15)throw Error("Invalid");return {id:e.id,event_type:e.event_type,block_id:e.block_id,active_seconds:e.event_type==="active_time"?e.active_seconds:0,target:null}});
 const ok=await rpc<boolean>("cta_access_events",{p_hash:hash(t),p_notice:NOTICE,p_publication:VERSION,p_events:events});return NextResponse.json({ok},{status:ok?200:403});
 }catch{return NextResponse.json({error:"Unavailable"},{status:503})}
}
