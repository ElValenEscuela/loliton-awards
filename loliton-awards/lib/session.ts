import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

const COOKIE = "loliton_awards_session";
function secret() {
  const value = process.env.SESSION_SECRET;
  if (!value || value.length < 32) throw new Error("SESSION_SECRET debe tener al menos 32 caracteres.");
  return new TextEncoder().encode(value);
}
export type Session = { discordId: string; username: string; isMember: boolean };

export async function createSession(data: Session) {
  return new SignJWT(data)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(secret());
}
export async function readSession(): Promise<Session | null> {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret());
    if (typeof payload.discordId !== "string" || typeof payload.username !== "string" || payload.isMember !== true) return null;
    return { discordId: payload.discordId, username: payload.username, isMember: true };
  } catch { return null; }
}
export const sessionCookieName = COOKIE;
