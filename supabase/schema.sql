-- Empleos Jalpan · Personal Listo de Temporada
-- Ejecuta este archivo completo en Supabase: SQL Editor > New query > Run.
-- Se puede ejecutar varias veces sin romper nada.

-- ───────────── Tablas ─────────────

create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.solicitudes (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  negocio text not null check (char_length(negocio) between 2 and 120),
  contacto text not null check (char_length(contacto) between 2 and 120),
  telefono text not null check (char_length(telefono) between 10 and 20),
  giro text,
  puesto text not null,
  temporada text not null,
  personas int not null check (personas between 1 and 10),
  horario text,
  fecha_inicio date,
  notas text check (char_length(coalesce(notas, '')) <= 1000),
  candidatos_elegidos text[] not null default '{}',
  estado text not null default 'nueva'
    check (estado in ('nueva', 'en_proceso', 'cubierta', 'cancelada'))
);

create table if not exists public.candidatos (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  nombre text not null check (char_length(nombre) between 2 and 120),
  telefono text not null check (char_length(telefono) between 10 and 20),
  edad int check (edad between 16 and 80),
  localidad text,
  puestos text[] not null default '{}',
  disponibilidad text[] not null default '{}',
  experiencia text check (char_length(coalesce(experiencia, '')) <= 1000),
  acepta_privacidad boolean not null check (acepta_privacidad),
  curso_completado boolean not null default false,
  referencias_verificadas int not null default 0 check (referencias_verificadas between 0 and 5),
  estado text not null default 'registrado'
    check (estado in ('registrado', 'en_curso', 'listo', 'colocado', 'baja'))
);

create table if not exists public.colocaciones (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  solicitud_id bigint not null references public.solicitudes(id) on delete cascade,
  candidato_id bigint not null references public.candidatos(id) on delete cascade,
  estado text not null default 'propuesto'
    check (estado in ('propuesto', 'contratado', 'primera_semana', 'pagado', 'reemplazo')),
  unique (solicitud_id, candidato_id)
);

-- ───────────── Funciones auxiliares ─────────────

create or replace function public.es_admin()
returns boolean
language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.admins where user_id = auth.uid()) $$;

-- Fichas anónimas para el público: solo candidatos con curso completado,
-- sin nombre ni teléfono. Las usa la página "Solicitar personal".
create or replace function public.fichas_publicas(p_puesto text)
returns table (
  ficha text,
  puesto text,
  disponibilidad text[],
  experiencia text,
  referencias int
)
language sql stable security definer set search_path = public
as $$
  select 'C-' || c.id::text, p_puesto, c.disponibilidad,
         left(coalesce(nullif(c.experiencia, ''), 'Sin experiencia previa; curso completado'), 140),
         c.referencias_verificadas
  from public.candidatos c
  where p_puesto = any (c.puestos)
    and c.curso_completado
    and c.estado = 'listo'
  order by c.referencias_verificadas desc, c.created_at
  limit 12
$$;

-- Cifras agregadas para la portada (no expone datos personales).
create or replace function public.resumen_publico()
returns json
language sql stable security definer set search_path = public
as $$
  select json_build_object(
    'candidatos', (select count(*) from public.candidatos where estado <> 'baja'),
    'listos', (select count(*) from public.candidatos where estado = 'listo'),
    'solicitudes', (select count(*) from public.solicitudes),
    'colocados', (select count(*) from public.colocaciones where estado in ('primera_semana', 'pagado'))
  )
$$;

-- Vacantes abiertas para la página pública: sin nombre, contacto, teléfono ni notas del negocio.
create or replace function public.vacantes_publicas()
returns table (
  id bigint,
  publicada timestamptz,
  puesto text,
  temporada text,
  personas int,
  giro text,
  horario text,
  fecha_inicio date
)
language sql stable security definer set search_path = public
as $$
  select s.id, s.created_at, s.puesto, s.temporada, s.personas, s.giro, s.horario, s.fecha_inicio
  from public.solicitudes s
  where s.estado in ('nueva', 'en_proceso')
  order by s.created_at desc
  limit 50
$$;

grant execute on function public.vacantes_publicas() to anon, authenticated;
grant execute on function public.fichas_publicas(text) to anon, authenticated;
grant execute on function public.resumen_publico() to anon, authenticated;
grant execute on function public.es_admin() to anon, authenticated;

-- ───────────── Seguridad (RLS) ─────────────

alter table public.admins enable row level security;
alter table public.solicitudes enable row level security;
alter table public.candidatos enable row level security;
alter table public.colocaciones enable row level security;

drop policy if exists "admins se ven a si mismos" on public.admins;
create policy "admins se ven a si mismos" on public.admins
  for select to authenticated using (user_id = auth.uid());

-- Cualquiera puede enviar una solicitud o registrarse; nadie puede leer
-- datos ajenos salvo un administrador.
drop policy if exists "publico inserta solicitudes" on public.solicitudes;
create policy "publico inserta solicitudes" on public.solicitudes
  for insert to anon, authenticated with check (estado = 'nueva');

drop policy if exists "admin gestiona solicitudes" on public.solicitudes;
create policy "admin gestiona solicitudes" on public.solicitudes
  for all to authenticated using (public.es_admin()) with check (public.es_admin());

drop policy if exists "publico se registra" on public.candidatos;
create policy "publico se registra" on public.candidatos
  for insert to anon, authenticated
  with check (estado = 'registrado' and not curso_completado and referencias_verificadas = 0);

drop policy if exists "admin gestiona candidatos" on public.candidatos;
create policy "admin gestiona candidatos" on public.candidatos
  for all to authenticated using (public.es_admin()) with check (public.es_admin());

drop policy if exists "admin gestiona colocaciones" on public.colocaciones;
create policy "admin gestiona colocaciones" on public.colocaciones
  for all to authenticated using (public.es_admin()) with check (public.es_admin());

-- ───────────── Permisos de tabla ─────────────
-- Algunos proyectos de Supabase no exponen las tablas nuevas automáticamente.
-- Estos permisos son el mínimo necesario; las políticas RLS de arriba siguen
-- decidiendo qué filas puede tocar cada quien.
grant usage on schema public to anon, authenticated;
-- Público: solo puede INSERTAR solicitudes y registros (no leer, editar ni borrar).
grant insert on public.solicitudes, public.candidatos to anon;
-- Usuarios con sesión: acceso completo, pero RLS lo limita a quienes están en "admins".
grant select, insert, update, delete on public.solicitudes, public.candidatos, public.colocaciones to authenticated;
grant select on public.admins to authenticated;

-- ───────────── Primer administrador ─────────────
-- 1. Crea tu usuario en Authentication > Users > Add user (correo y contraseña).
-- 2. Ejecuta, cambiando el correo:
--
-- insert into public.admins (user_id)
-- select id from auth.users where email = 'tu-correo@ejemplo.com'
-- on conflict do nothing;
