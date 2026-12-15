import { NextRequest,NextResponse } from "next/server";
import { readSession } from "@/lib/session";
import { getSupabaseAdmin } from "@/lib/supabase";
export async function POST(req:NextRequest) {
 const session=await readSession();
 if(!session) return NextResponse.json({error:"Iniciá sesión con una cuenta del servidor."},{status:401});
 try {
  const body=await req.json() as {votes?:{category_id:string;nominee_id:string}[]};
  if(!Array.isArray(body.votes)||body.votes.length<1||body.votes.length>8) return NextResponse.json({error:"La selección de votos no es válida."},{status:400});
  const unique=new Set(body.votes.map(v=>v.category_id));
  if(unique.size!==body.votes.length||body.votes.some(v=>typeof v.category_id!=="string"||typeof v.nominee_id!=="string")) return NextResponse.json({error:"Elegí un solo nominado por categoría."},{status:400});
  const db=getSupabaseAdmin();
  // Verify every nominee actually belongs to the category being voted on.
  const nomineeIds=body.votes.map(v=>v.nominee_id);
  const {data: validNominees,error: lookupError}=await db.from("nominees").select("id,category_id").in("id",nomineeIds);
  if(lookupError || !validNominees || validNominees.length!==body.votes.length ||
     body.votes.some(v=>!validNominees.some(n=>n.id===v.nominee_id && n.category_id===v.category_id))) {
    return NextResponse.json({error:"Uno de los nominados no corresponde a esa categoría."},{status:400});
  }
  const rows=body.votes.map(v=>({discord_user_id:session.discordId,category_id:v.category_id,nominee_id:v.nominee_id}));
  const {error}=await db.from("votes").insert(rows);
  if(error) {
   if(error.code==="23505") return NextResponse.json({error:"Ya votaste en una o más de estas categorías. Cada cuenta puede votar una sola vez por categoría."},{status:409});
   return NextResponse.json({error:"No se pudieron registrar los votos."},{status:400});
  }
  return NextResponse.json({ok:true});
 } catch { return NextResponse.json({error:"Solicitud inválida."},{status:400}); }
}
