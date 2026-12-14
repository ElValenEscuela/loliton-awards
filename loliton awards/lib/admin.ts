import { readSession } from "./session";
export async function requireAdmin() {
  const session = await readSession();
  const ids = (process.env.ADMIN_DISCORD_IDS || "").split(",").map(x => x.trim()).filter(Boolean);
  if (!session || !ids.includes(session.discordId)) return null;
  return session;
}
