-- Ejecutar completo en Supabase > SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  sort_order integer not null default 0,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.nominees (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.categories(id) on delete cascade,
  name text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.votes (
  id uuid primary key default gen_random_uuid(),
  discord_user_id text not null,
  category_id uuid not null references public.categories(id) on delete cascade,
  nominee_id uuid not null references public.nominees(id) on delete cascade,
  created_at timestamptz not null default now(),
  constraint one_vote_per_user_per_category unique(discord_user_id, category_id)
);

-- La API usa la service role key únicamente en el servidor. No habilitar acceso público.
alter table public.categories enable row level security;
alter table public.nominees enable row level security;
alter table public.votes enable row level security;

insert into public.categories(name,description,sort_order)
select seed.name, seed.description, seed.sort_order
from (values
('Mejor jugador de CVCs','El jugador que más se destacó dentro de la cancha.',1),
('Mejor streamer','Quien hizo los streams más entretenidos del año.',2),
('Más gracioso de la comunidad','El que siempre termina haciendo reír a todos.',3),
('Mejor compañero','El que siempre está para ayudar y jugar en equipo.',4),
('Más competitivo','El que nunca quiere perder.',5),
('Mayor revelación del año','Quien sorprendió a todos durante este año.',6),
('Mejor momento del año','Ese momento que quedó en la historia de la comunidad.',7),
('Ídolo de la comunidad','Un histórico que acompaña los streams y es parte de la historia del canal.',8)
) as seed(name,description,sort_order)
where not exists (select 1 from public.categories c where c.name=seed.name);
