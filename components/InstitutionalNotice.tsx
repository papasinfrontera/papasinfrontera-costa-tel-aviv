"use client";
import {createContext,useContext,useEffect,useRef,useState,type ReactNode,type FormEvent} from "react";
import {usePathname} from "next/navigation";
import styles from "./InstitutionalNotice.module.css";
import {visitorSessionRemaining} from "@/lib/visitor-session-policy";
import {VisitorTracker} from "./VisitorTracker";
const NoticeContext=createContext<()=>void>(()=>{});
const paragraphs = [
  "La presente plataforma constituye una propuesta conceptual, técnica y estratégica, desarrollada para visualizar un posible camino de cooperación y ejecución del proyecto Costa Tel Aviv.",
  "Su contenido tiene carácter exclusivamente informativo, ilustrativo y propositivo. En ningún momento representa una aprobación, autorización, alianza, convenio o compromiso formal de las instituciones, organizaciones o personas mencionadas.",
  "Las referencias a Coalición Humanitaria, Venezuela Renace y demás organizaciones e instituciones son meramente enunciativas y referenciales, incorporadas para facilitar la comprensión de un posible modelo de cooperación, respetando plenamente su autonomía, identidad y capacidad de decisión.",
  "Los escenarios presentados están abiertos a evaluación, adaptación y validación conjunta, en caso de existir interés y voluntad de avanzar."
];
export function InstitutionalNoticeProvider({children}:{children:ReactNode}){
 const pathname=usePathname();
 if(pathname==="/admin"||pathname.startsWith("/admin/"))return <>{children}</>;
 return <VisitorNotice>{children}</VisitorNotice>;
}
function VisitorNotice({children}:{children:ReactNode}){
 const [status,setStatus]=useState<"loading"|"required"|"accepted"|"unavailable">("loading");
 const [review,setReview]=useState(false),[full,setFull]=useState(false);
 const [name,setName]=useState(""),[email,setEmail]=useState(""),[organization,setOrganization]=useState("");
 const [checked,setChecked]=useState(false),[analytics,setAnalytics]=useState(false);
 const [track,setTrack]=useState(false),[pending,setPending]=useState(false),[error,setError]=useState("");
 const dialog=useRef<HTMLDialogElement>(null);
 const mandatory=status!=="accepted",open=mandatory||review;
 useEffect(()=>{
  let live=true,inFlight=false,accepted=false,initialized=false,deadline=0,timer:ReturnType<typeof setTimeout>|undefined;
  const expire=()=>{if(!live)return;accepted=false;setTrack(false);setStatus("loading");window.location.reload();};
  const check=async()=>{
   if(!live||inFlight)return;
   if(accepted&&performance.now()>=deadline){expire();return;}
   inFlight=true;
   try{
    const r=await fetch("/api/access/session",{cache:"no-store"});
    if(!r.ok)throw Error("Access verification unavailable");
    const d=await r.json();if(!live)return;
    const remaining=visitorSessionRemaining(d);
    if(remaining===null){accepted=false;initialized=true;clearTimeout(timer);setTrack(false);setStatus("required");return;}
    if(initialized&&!accepted){window.location.reload();return;}
    initialized=true;accepted=true;deadline=performance.now()+remaining;
    clearTimeout(timer);timer=setTimeout(expire,remaining);
    setTrack(d.analytics===true);setStatus("accepted");
   }catch{if(live&&!accepted){initialized=true;setTrack(false);setStatus("unavailable");}}
   finally{inFlight=false;}
  };
  const resume=()=>{if(document.visibilityState==="visible")void check();};
  void check();window.addEventListener("focus",resume);window.addEventListener("pageshow",resume);document.addEventListener("visibilitychange",resume);
  return()=>{live=false;clearTimeout(timer);window.removeEventListener("focus",resume);window.removeEventListener("pageshow",resume);document.removeEventListener("visibilitychange",resume)};
 },[]);
 useEffect(()=>{const el=dialog.current;if(!el||!open)return;const focus=document.activeElement instanceof HTMLElement?document.activeElement:null;const previous=document.body.style.overflow;el.showModal();document.body.style.overflow="hidden";return()=>{document.body.style.overflow=previous;if(el.open)el.close();focus?.focus({preventScroll:true})}},[open]);
 async function submit(e:FormEvent){e.preventDefault();if(pending||!checked||!name.trim()||!email.trim())return;setPending(true);setError("");try{const r=await fetch("/api/access/register",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:name.trim(),email:email.trim(),organization:organization.trim(),accepted:true,analytics})});if(!r.ok)throw Error("No fue posible guardar tu registro. Intenta nuevamente.");const d=await r.json();if(d.accepted!==true)throw Error("No fue posible confirmar el registro.");window.location.reload();}catch(e){setError(e instanceof Error?e.message:"Servicio temporalmente no disponible.")}finally{setPending(false)}}
 return <NoticeContext.Provider value={()=>{setFull(true);setReview(true)}}>
 <div inert={open}>{!mandatory&&children}</div>
 {!mandatory&&track&&<VisitorTracker/>}
 {open&&<div className={styles.shield} aria-hidden="true"/>}
 <dialog ref={dialog} className={styles.dialog} aria-labelledby="institutional-notice-title" onCancel={e=>{e.preventDefault();if(!mandatory)setReview(false)}}>
 {open&&<div className={styles.inner}>
 <div className={styles.accessBrand}><img src="/hero/costa-tel-aviv-community-logo.webp" alt="Costa Tel Aviv — Comunidad de Luz, Fe y Esperanza" width={200} height={115}/>{!mandatory&&<button className={styles.close} type="button" aria-label="Cerrar aviso" onClick={()=>setReview(false)}>×</button>}</div>
 <h2 id="institutional-notice-title" className={styles.accessTitle}>{mandatory?"Acceso a la propuesta":"Aviso institucional"}</h2>
 {status==="loading"?<p role="status">Comprobando acceso…</p>:status==="unavailable"?<><p role="alert">No fue posible verificar el acceso. Tu registro no se ha perdido; intenta nuevamente.</p><button className={styles.primary} type="button" onClick={()=>window.location.reload()}>REINTENTAR</button></>:<>
 <div className={styles.accessNotice}><strong>AVISO IMPORTANTE</strong><p>Esta plataforma presenta una propuesta conceptual, informativa y referencial, sujeta a evaluación y aprobación. No implica alianzas, autorizaciones ni compromisos institucionales.</p><button type="button" className={styles.noticeToggle} aria-expanded={full} aria-controls="full-institutional-notice" onClick={()=>setFull(v=>!v)}>{full?"Ocultar aviso completo −":"Leer aviso de confidencialidad completo +"}</button><div hidden={!full} id="full-institutional-notice">{paragraphs.map(p=><p key={p}>{p}</p>)}<p>La aceptación de este aviso no implica aprobación del proyecto ni compromiso institucional.</p></div></div>
 {mandatory?<form className={styles.accessForm} onSubmit={submit}>
 <label>Nombre completo *<input autoComplete="name" required minLength={2} maxLength={150} value={name} onChange={e=>setName(e.target.value)} /></label>
 <label>Correo electrónico *<input type="email" autoComplete="email" required maxLength={254} value={email} onChange={e=>setEmail(e.target.value)} /></label>
 <label>Organización <small>(opcional)</small><input autoComplete="organization" maxLength={200} value={organization} onChange={e=>setOrganization(e.target.value)} /></label>
 <p className={styles.privacyNote}>Usamos tus datos declarados para registrar el acceso, la aceptación del aviso y las visitas. La analítica individual opcional mide bloques consultados, tiempo activo e interacciones dentro de esta web. No grabamos pantallas ni pulsaciones.</p>
 <label className={styles.confirm}><input type="checkbox" checked={checked} required onChange={e=>setChecked(e.target.checked)}/><span>He leído, comprendido y acepto el aviso institucional y el registro de acceso.</span></label>
 <label className={styles.confirm}><input type="checkbox" checked={analytics} onChange={e=>setAnalytics(e.target.checked)}/><span>Acepto el seguimiento individual de mi recorrido (opcional).</span></label>
 {error&&<p role="alert" className={styles.accessError}>{error}</p>}
 <button className={styles.primary} type="submit" disabled={!checked||pending||!name.trim()||!email.trim()}>{pending?"REGISTRANDO…":"ACCEDER A LA PROPUESTA"}</button>
 </form>:<button className={styles.primary} onClick={()=>setReview(false)}>CERRAR AVISO</button>}
 </>}
 </div>}
 </dialog>
 </NoticeContext.Provider>
}
export function InstitutionalNoticeFooter(){const show=useContext(NoticeContext);return <div className={styles.footerNotice}><p>Esta plataforma presenta una propuesta de carácter conceptual, informativo y referencial. Su contenido no implica aprobaciones, alianzas ni compromisos institucionales.</p><button type="button" onClick={show}>Aviso institucional completo ↗</button></div>}
