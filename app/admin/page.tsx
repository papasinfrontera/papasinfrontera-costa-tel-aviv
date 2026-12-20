import {adminIdentity,rpc} from "@/lib/smart-access";
export const dynamic="force-dynamic";
export default async function Admin(){let user=null;try{user=await adminIdentity()}catch{}if(!user)return <main style={{maxWidth:480,margin:"10vh auto",padding:24,color:"#082b4c"}}><h1>Super Admin</h1><p>Acceso restringido a la cuenta autorizada.</p><a href="/api/admin/login">Continuar con Google</a></main>;
let report:unknown;try{report=await rpc("cta_admin_report",{p_admin:user.id})}catch{return <main><h1>Control Center</h1><p>Servicio administrativo no disponible.</p></main>}
return <main style={{maxWidth:1000,margin:"40px auto",padding:24,color:"#082b4c"}}><h1>Visitor Intelligence</h1><p>{user.email}</p><p>Datos restringidos · registros declarados</p><pre style={{whiteSpace:"pre-wrap",overflowWrap:"anywhere"}}>{JSON.stringify(report,null,2)}</pre></main>}
