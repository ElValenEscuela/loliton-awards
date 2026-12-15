import { NextRequest, NextResponse } from "next/server";
import { randomBytes } from "crypto";
export async function GET(req:NextRequest) {
 const client=process.env.DISCORD_CLIENT_ID, redirect=process.env.DISCORD_REDIRECT_URI;
 if(!client||!redirect) return NextResponse.json({error:"Falta configurar Discord OAuth."},{status:500});
 const state=randomBytes(24).toString("hex");
 const url=new URL("https://discord.com/oauth2/authorize");
 url.searchParams.set("client_id",client); url.searchParams.set("response_type","code");
 url.searchParams.set("redirect_uri",redirect); url.searchParams.set("scope","identify guilds");
 url.searchParams.set("state",state);
 const response=NextResponse.redirect(url);
 response.cookies.set("discord_oauth_state",state,{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"lax",path:"/",maxAge:600});
 return response;
}
