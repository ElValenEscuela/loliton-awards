import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";
export async function GET() {
 try {
  const {data,error}=await getSupabaseAdmin().from("categories").select("id,name,description,nominees(id,name)").eq("active",true).order("sort_order");
  if(error) throw error;
  return NextResponse.json({categories:data});
 } catch { return NextResponse.json({error:"No se pudieron cargar las categorías."},{status:500}); }
}
