import {NextResponse} from "next/server";
// Google OAuth is retired; an old callback can never create a session.
export async function GET(){return NextResponse.json({error:"Access denied"},{status:403,headers:{"Cache-Control":"no-store"}})}
