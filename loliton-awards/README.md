# Loliton Awards 2026

Web inicial de votaciones con Next.js, Discord OAuth2 y Supabase.

## Antes de empezar
- No publiques `.env.local`, Client Secret ni claves de Supabase.
- El repositorio puede permanecer privado.
- El login comprueba que la cuenta pertenezca al servidor configurado.
- El panel `/admin` se habilita con `ADMIN_DISCORD_IDS`.
- Cada usuario puede votar una sola vez por categoría gracias a una restricción única en la base de datos.

## 1. Supabase
1. Creá un proyecto en Supabase.
2. Abrí **SQL Editor** y ejecutá todo `supabase/schema.sql`.
3. Copiá Project URL y `service_role` key desde Project Settings > API. La service role key es secreta y solo va en variables de entorno del servidor.

## 2. Discord OAuth
En Discord Developer Portal > tu aplicación > OAuth2:
1. Agregá Redirect URI exacta: `https://TU-DOMINIO/api/auth/discord/callback`.
2. Para desarrollo local agregá también `http://localhost:3000/api/auth/discord/callback`.
3. Usá scopes `identify` y `guilds`.
4. El Client ID ya está anotado en `.env.example`. El Client Secret se guarda solo en `.env.local`/Vercel Environment Variables.

## 3. Variables
Copiá `.env.example` a `.env.local` y completá los valores:
- `NEXT_PUBLIC_SITE_URL`
- `DISCORD_CLIENT_ID`
- `DISCORD_CLIENT_SECRET`
- `DISCORD_REDIRECT_URI`
- `DISCORD_GUILD_ID`
- `SESSION_SECRET` (texto aleatorio largo, mínimo 32 caracteres)
- `NEXT_PUBLIC_SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`
- `ADMIN_DISCORD_IDS` (tu ID numérico de usuario de Discord, no el ID del servidor)

## 4. Ejecutar en PC
Requiere Node.js 20 o superior.
```bash
npm install
npm run dev
```
Abrí http://localhost:3000

## 5. Administrar
Entrá con Discord y abrí `/admin`. Solo los IDs incluidos en `ADMIN_DISCORD_IDS` pueden ver el panel y agregar nominados.

## Estado y límites de esta primera versión
- La página, login, control de pertenencia al servidor, envío de votos y panel inicial están preparados.
- Para que funcione de punta a punta necesitás configurar Supabase, Discord OAuth y variables de entorno.
- La comprobación de pertenencia se realiza durante el inicio de sesión; la sesión dura 7 días. Si alguien abandona el servidor durante ese período, su sesión existente no se invalida automáticamente.
- El panel inicial permite agregar nominados y ver conteos; todavía no incluye edición/eliminación de categorías ni cierre programado de votaciones.
- Los resultados no se muestran públicamente.
