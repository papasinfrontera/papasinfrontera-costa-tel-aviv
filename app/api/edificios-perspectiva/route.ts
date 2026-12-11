import { readFile } from "node:fs/promises";
import path from "node:path";
export const runtime = "nodejs";
export const dynamic = "force-static";
export async function GET() {
 const parts = await Promise.all(Array.from({length:5},(_,i)=>readFile(path.join(process.cwd(),"public","hero",`edificios-perspectiva-${i}.txt`),"utf8")));
 return new Response(new Uint8Array(Buffer.from(parts.join(""),"base64")), {headers:{"Content-Type":"image/png","Cache-Control":"public, max-age=86400"}});
}
