import {NextResponse} from "next/server";
import {sameOrigin} from "@/lib/smart-access";
export async function POST(req:Request){if(!sameOrigin(req))return new Response("Forbidden",{status:403});const r=NextResponse.redirect(new URL("/admin",req.url),303);r.cookies.set("cta_admin","",{path:"/",maxAge:0,httpOnly:true,secure:true,sameSite:"lax"});return r}
