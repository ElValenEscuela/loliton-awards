import {NextRequest,NextResponse} from "next/server";
import {requireAdmin} from "@/lib/admin";
import {getSupabaseAdmin} from "@/lib/supabase";
export async function POST(req:NextRequest) {
 if(!await requireAdmin()) return NextResponse.json({error:"No autorizado."},{status:403});
 try {
  const {category_id,name}=await req.json() as {category_id:string;name:string};
  if(typeof category_id!=="string"||typeof name!=="string"||!name.trim()||name.trim().length>60) return NextResponse.json({error:"Revisá el nombre del nominado."},{status:400});
  const {error}=await getSupabaseAdmin().from("nominees").insert({category_id,name:name.trim()});
  if(error) throw error;
  return NextResponse.json({ok:true});
 } catch {return NextResponse.json({error:"No se pudo agregar el nominado."},{status:400});}
}
