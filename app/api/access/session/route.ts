import {NextResponse} from "next/server";
import {session} from "@/lib/smart-access";
export async function GET(){try{return NextResponse.json(await session()??{accepted:false},{headers:{"Cache-Control":"no-store"}})}catch{return NextResponse.json({accepted:false},{status:503,headers:{"Cache-Control":"no-store"}})}}
