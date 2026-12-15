# Loliton Awards 2026

Proyecto Next.js para la votación de la comunidad de Loliton.

## Estructura importante
Este proyecto está preparado para que **el contenido de esta carpeta sea la raíz del repositorio**. En GitHub, `app`, `lib`, `supabase` y `package.json` deben verse directamente en la página principal del repositorio. En Vercel, el directorio raíz debe quedar como `./` (vacío/raíz), no como una carpeta interna.

## Configuración
1. Ejecutar `supabase/schema.sql` en el SQL Editor del proyecto Supabase.
2. Configurar las variables de `.env.example` en Vercel. Nunca subir secretos al repositorio.
3. En Discord Developer Portal, agregar como Redirect URI el valor exacto de `DISCORD_REDIRECT_URI`.
4. En Vercel seleccionar Next.js y dejar los comandos y el directorio de salida predeterminados.
5. Hacer un nuevo deployment.

## Variables
- `NEXT_PUBLIC_SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY` (secreto, solo servidor)
- `DISCORD_CLIENT_ID`
- `DISCORD_CLIENT_SECRET` (secreto)
- `DISCORD_GUILD_ID`
- `DISCORD_REDIRECT_URI`
- `SESSION_SECRET` (mínimo 32 caracteres aleatorios)
- `ADMIN_DISCORD_IDS` (ID personal de Discord del administrador, no el ID del servidor)
- `NEXT_PUBLIC_SITE_URL`

## Importante
- El login usa Discord OAuth2 con `identify` y `guilds`.
- Solo miembros del servidor configurado pueden iniciar sesión.
- La restricción de un voto por categoría se aplica en la base de datos.
- Los resultados y la gestión de nominados están en `/admin`.
- La sesión dura hasta 7 días. Si una persona abandona el servidor, la sesión existente no se invalida automáticamente hasta expirar.
- Antes de abrir la votación real, probá el flujo con un usuario de prueba.
