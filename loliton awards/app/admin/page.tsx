import { requireAdmin } from "@/lib/admin";
import { getSupabaseAdmin } from "@/lib/supabase";
import AdminClient from "./panel";
import { redirect } from "next/navigation";

export default async function AdminPage() {
  const admin = await requireAdmin();
  if (!admin) redirect("/");
  const db = getSupabaseAdmin();
  const [{data: categories}, {data: votes}] = await Promise.all([
    db.from("categories").select("id,name,nominees(id,name)").order("sort_order"),
    db.from("votes").select("category_id,nominee_id")
  ]);
  return <AdminClient categories={(categories || []) as any} votes={votes || []}/>;
}
