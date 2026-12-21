"use client";
import {useEffect} from "react";
const blocks=["vision","purpose","technology-lab","reality","community","coalition","venezuela-renace","feasibility","invitation","closing"] as const;
type Block=typeof blocks[number];
type EventType="block_view"|"active_time"|"explorer_open"|"render_view"|"video_open"|"video_play"|"ally_click"|"volunteer_open"|"whatsapp_click"|"slide_view"|"exit";
type Item={id:string;block_id:Block|null;event_type:EventType;target:string|null;active_seconds:number};
export function VisitorTracker(){
 useEffect(()=>{
  let current:Block|null=null,lastActivity=performance.now(),lastTick=performance.now(),pendingSeconds=0,lastBlock:Block|null=null,stopped=false,sending=false;
  let queue:Item[]=[];const seenDialogs=new WeakSet<Element>();
  const enqueue=(event_type:EventType,target:string|null=null,active_seconds=0,block_id=current)=>{if(stopped||queue.length>=120)return;queue.push({id:crypto.randomUUID(),block_id,event_type,target,active_seconds});};
  function account(){const now=performance.now();const elapsed=Math.min(2,(now-lastTick)/1000);lastTick=now;if(document.visibilityState==="visible"&&document.hasFocus()&&current&&now-lastActivity<60000){pendingSeconds+=elapsed;}if(pendingSeconds>=10)saveTime();}
  function saveTime(){const n=Math.min(15,Math.floor(pendingSeconds));if(n>0){enqueue("active_time",null,n);pendingSeconds-=n;}}
  function select(){if(document.querySelector("dialog[open]"))return;let best:Block|null=null,area=0;for(const id of blocks){const el=document.getElementById(id);if(!el)continue;const r=el.getBoundingClientRect(),visible=Math.max(0,Math.min(innerHeight,r.bottom)-Math.max(0,r.top));if(visible>area){area=visible;best=id;}}if(area<innerHeight*.15)best=null;if(best!==current){account();saveTime();pendingSeconds=0;current=best;if(best&&best!==lastBlock){enqueue("block_view");lastBlock=best;}}}
  const activity=()=>{lastActivity=performance.now();};
  const click=(event:MouseEvent)=>{activity();const el=event.target instanceof Element?event.target.closest("button,a"):null;if(!el)return;const href=el.getAttribute("href")??"";if(el.hasAttribute("data-volunteer-cta"))enqueue("volunteer_open",el.getAttribute("data-volunteer-cta"));else if(href.startsWith("https://nicolemischel.org/"))enqueue("ally_click","nexos");else if(href.startsWith("https://zakaworld.org"))enqueue("ally_click","zaka");else if(href.startsWith("https://wa.me/"))enqueue("whatsapp_click");else if(el.closest(".hero-progress"))enqueue("slide_view");};
  const projectMedia=()=>{activity();enqueue("slide_view",null,0,"reality");};
  const play=(e:Event)=>{if(e.target instanceof HTMLVideoElement)enqueue("video_play");};
  const observer=new MutationObserver(()=>{document.querySelectorAll("dialog[open]").forEach(d=>{if(seenDialogs.has(d))return;seenDialogs.add(d);const id=d.id;if(id==="volunteer-dialog")return;if(/explorer/i.test(id))enqueue("explorer_open",id.slice(0,100));});document.querySelectorAll("dialog:not([open])").forEach(d=>seenDialogs.delete(d));});
  observer.observe(document.body,{subtree:true,attributes:true,attributeFilter:["open"],childList:true});
  async function flush(){if(sending||!queue.length||stopped)return;sending=true;const batch=queue.slice(0,40);try{const res=await fetch("/api/access/events",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({events:batch}),keepalive:true});if(res.ok){const ids=new Set(batch.map(e=>e.id));queue=queue.filter(e=>!ids.has(e.id));}else if(res.status===401||res.status===403){queue=[];stopped=true;}}catch{}finally{sending=false;}}
  const visibility=()=>{account();saveTime();void flush();lastTick=performance.now();};
  const leaving=()=>{account();saveTime();enqueue("exit");if(queue.length)navigator.sendBeacon("/api/access/events",new Blob([JSON.stringify({events:queue.slice(0,40)})],{type:"application/json"}));};
  const timer=window.setInterval(()=>{account();select();},1000);
  const flushTimer=window.setInterval(()=>{saveTime();void flush()},15000);
  const activityEvents=["pointerdown","pointermove","scroll","touchstart","keydown"] as const;for(const e of activityEvents)window.addEventListener(e,activity,{passive:true});
  window.addEventListener("cta-project-media-view",projectMedia);document.addEventListener("click",click,true);document.addEventListener("play",play,true);document.addEventListener("visibilitychange",visibility);window.addEventListener("pagehide",leaving);select();
  return()=>{stopped=true;clearInterval(timer);clearInterval(flushTimer);observer.disconnect();for(const e of activityEvents)window.removeEventListener(e,activity);window.removeEventListener("cta-project-media-view",projectMedia);document.removeEventListener("click",click,true);document.removeEventListener("play",play,true);document.removeEventListener("visibilitychange",visibility);window.removeEventListener("pagehide",leaving);};
 },[]);
 return null;
}
