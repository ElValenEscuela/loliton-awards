import { NextRequest, NextResponse } from "next/server";
import { createSession, sessionCookieName } from "@/lib/session";
export async function GET(req:NextRequest) {
 const code=req.nextUrl.searchParams.get("code"), state=req.nextUrl.searchParams.get("state");
 const saved=req.cookies.get("discord_oauth_state")?.value;
 const fail=(msg:string)=>NextResponse.redirect(new URL("/?login_error="+encodeURIComponent(msg),req.url));
 if(!code||!state||!saved||state!==saved) return fail("No se pudo validar el inicio de sesión.");
 try {
  const body=new URLSearchParams({client_id:process.env.DISCORD_CLIENT_ID!,client_secret:process.env.DISCORD_CLIENT_SECRET!,grant_type:"authorization_code",code,redirect_uri:process.env.DISCORD_REDIRECT_URI!});
  const tokenRes=await fetch("https://discord.com/api/oauth2/token",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body});
  if(!tokenRes.ok) return fail("Discord rechazó la autorización.");
  const token=await tokenRes.json() as {access_token:string};
  const headers={Authorization:`Bearer ${token.access_token}`};
  const [userRes,guildRes]=await Promise.all([fetch("https://discord.com/api/users/@me",{headers}),fetch("https://discord.com/api/users/@me/guilds",{headers})]);
  if(!userRes.ok||!guildRes.ok) return fail("No se pudo verificar tu cuenta de Discord.");
  const user=await userRes.json() as {id:string;username:string};
  const guilds=await guildRes.json() as {id:string}[];
  if(!guilds.some(g=>g.id===process.env.DISCORD_GUILD_ID)) return fail("Tenés que pertenecer al servidor de Loliton para votar.");
  const jwt=await createSession({discordId:user.id,username:user.username,isMember:true});
  const response=NextResponse.redirect(new URL("/",req.url));
  response.cookies.set(sessionCookieName,jwt,{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"lax",path:"/",maxAge:60*60*24*7});
  response.cookies.delete("discord_oauth_state");
  return response;
 } catch { return fail("Ocurrió un error al iniciar sesión."); }
}
