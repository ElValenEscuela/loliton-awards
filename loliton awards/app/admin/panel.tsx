"use client";
import { useState } from "react";
type Cat = {id:string;name:string;nominees:{id:string;name:string}[]};
export default function AdminClient({categories,votes}:{categories:Cat[];votes:{category_id:string;nominee_id:string}[]}) {
 const [name,setName]=useState<Record<string,string>>({});
 const [msg,setMsg]=useState("");
 async function add(id:string){const r=await fetch("/api/admin/nominees",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({category_id:id,name:name[id]})});const j=await r.json();setMsg(r.ok?"Nominado agregado. Recargá la página para verlo.":j.error);if(r.ok)setName(v=>({...v,[id]:""}));}
 return <main className="shell admin"><a className="back" href="/">← VOLVER A LA WEB</a><div className="eyebrow">PANEL PRIVADO</div><h1>ADMIN <em>AWARDS.</em></h1><p>Gestión de nominados y consulta de votos.</p>
 {msg&&<div className="notice">{msg}</div>}
 {categories.map(c=><section className="admin-card" key={c.id}><h2>{c.name}</h2><p>{c.nominees.length} nominados · {votes.filter(v=>v.category_id===c.id).length} votos emitidos</p><ul>{c.nominees.map(n=><li key={n.id}>{n.name} <b>{votes.filter(v=>v.nominee_id===n.id).length} votos</b></li>)}</ul><div className="admin-add"><input placeholder="Nombre del nominado" value={name[c.id]||""} onChange={e=>setName(v=>({...v,[c.id]:e.target.value}))}/><button onClick={()=>add(c.id)}>AGREGAR</button></div></section>)}
 </main>
}
