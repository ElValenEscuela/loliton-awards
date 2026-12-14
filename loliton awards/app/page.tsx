"use client";
import { useEffect, useState } from "react";

type Category = { id: string; name: string; description: string | null; nominees: { id: string; name: string }[] };
export default function Home() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [user, setUser] = useState<{ username: string } | null>(null);
  const [choices, setChoices] = useState<Record<string,string>>({});
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  async function load() {
    const [c,u] = await Promise.all([fetch("/api/categories"), fetch("/api/me")]);
    const cj = await c.json(); const uj = await u.json();
    setCategories(cj.categories || []); setUser(uj.user || null);
  }
  useEffect(() => { load(); }, []);
  async function vote() {
    setBusy(true); setMessage("");
    try {
      const votes = Object.entries(choices).map(([category_id, nominee_id]) => ({category_id, nominee_id}));
      const response = await fetch("/api/vote", { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({votes}) });
      const result = await response.json();
      setMessage(response.ok ? "¡Votos registrados! Gracias por participar." : (result.error || "No se pudieron guardar los votos."));
    } catch { setMessage("Hubo un problema de conexión. Probá otra vez."); }
    finally { setBusy(false); }
  }
  return <main className="shell">
    <header className="top"><a className="brand" href="#"><span className="brand-mark">L</span><span>LOLITON <b>AWARDS</b><small>EDICIÓN 2026</small></span></a><a className="discord-link" href="/api/auth/discord">{user ? `Conectado: ${user.username}` : "Entrar con Discord"} <span>↗</span></a></header>
    <section className="hero">
      <div className="eyebrow"><i/> PREMIOS DE LA COMUNIDAD</div>
      <h1>LO QUE HACE<br/><em>GRANDE</em> A LA<br/>COMUNIDAD.</h1>
      <p>Un año de partidas, streams y momentos inolvidables. Elegí a tus favoritos en los Loliton Awards 2026.</p>
      <div className="hero-foot"><span>08 CATEGORÍAS</span><span>·</span><span>UNA COMUNIDAD</span><span>·</span><span>UN GANADOR</span></div>
    </section>
    <section className="vote-head"><div><div className="eyebrow">01 / VOTACIONES</div><h2>Elegí a los ganadores<span>.</span></h2><p>Iniciá sesión con Discord y votá una vez en cada categoría.</p></div><div className="lock">◈ <span>VOTOS<br/>VERIFICADOS</span></div></section>
    {!user && <div className="notice">Para votar necesitás pertenecer al servidor de Discord de Loliton. <a href="/api/auth/discord">Iniciar sesión →</a></div>}
    <div className="cards">{categories.map((cat,i)=><article className="category" key={cat.id}>
      <div className="cat-top"><span className="cat-num">{String(i+1).padStart(2,"0")}</span><span className="cat-tag">CATEGORÍA</span></div>
      <h3>{cat.name}</h3>{cat.description && <p>{cat.description}</p>}
      {cat.nominees.length ? <div className="options">{cat.nominees.map(n=><label className={`option ${choices[cat.id]===n.id?"selected":""}`} key={n.id}><input type="radio" name={cat.id} value={n.id} checked={choices[cat.id]===n.id} onChange={()=>setChoices(v=>({...v,[cat.id]:n.id}))}/><span className="radio"/>{n.name}</label>)}</div> : <div className="empty">Los nominados se anunciarán próximamente.</div>}
    </article>)}</div>
    <div className="submit-row"><span>{Object.keys(choices).length} de {categories.length} categorías seleccionadas</span><button disabled={!user || busy || !Object.keys(choices).length} onClick={vote}>{busy?"ENVIANDO...":"CONFIRMAR VOTOS ↗"}</button></div>
    {message && <p className="message">{message}</p>}
    <footer><span>LOLITON AWARDS © 2026</span><span>HECHO PARA LA COMUNIDAD <b>●</b></span></footer>
  </main>;
}
