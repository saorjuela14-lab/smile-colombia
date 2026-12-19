-- SMILE COLOMBIA+ app v0.1: servicios, solicitudes y coordinadores.
-- Seguridad: RLS en todas las tablas; anon no toca tablas, solo dos funciones que validan.

create table public.servicios (
  id text primary key check (id ~ '^[a-z0-9-]{2,30}$'),
  nombre_es text not null,
  nombre_en text not null,
  activo boolean not null default false,
  salud boolean not null default false
);
insert into public.servicios (id, nombre_es, nombre_en, activo, salud) values
  ('dental', 'SMILE COLOMBIA+ · Ortodoncia y odontología', 'SMILE COLOMBIA+ · Orthodontics and dentistry', true, true);

create table public.coordinadores (
  correo text primary key check (correo = lower(correo) and length(correo) <= 120)
);

create table public.solicitudes (
  id uuid primary key default gen_random_uuid(),
  codigo text not null unique,
  token uuid not null default gen_random_uuid(),
  servicio_id text not null references public.servicios(id),
  paquete text not null check (paquete in ('chequeo','express','ortodoncia')),
  nombre text not null check (length(btrim(nombre)) between 2 and 80),
  correo text not null check (length(correo) <= 120 and correo ~* '^[^@\s<>]+@[^@\s<>]+\.[a-z]{2,}$'),
  pais text not null check (length(btrim(pais)) between 2 and 60),
  fecha_llegada date not null,
  vuelo text check (vuelo is null or vuelo ~ '^[A-Z0-9]{2} ?[0-9]{1,4}$'),
  noches int not null check (noches between 1 and 30),
  idioma text not null default 'en' check (idioma in ('es','en')),
  acepta_datos boolean not null check (acepta_datos),
  acepta_transferencia boolean not null check (acepta_transferencia),
  acepta_mercadeo boolean not null default false,
  estado text not null default 'recibida' check (estado in ('recibida','en_revision','plan_enviado','confirmada','cancelada')),
  nota_paciente text check (nota_paciente is null or length(nota_paciente) <= 1000),
  creado timestamptz not null default now(),
  actualizado timestamptz not null default now()
);
create index solicitudes_creado_idx on public.solicitudes (creado desc);
create index solicitudes_correo_idx on public.solicitudes (correo, creado desc);

alter table public.servicios enable row level security;
alter table public.coordinadores enable row level security;
alter table public.solicitudes enable row level security;

revoke all on public.servicios, public.coordinadores, public.solicitudes from anon, authenticated;
grant select on public.servicios to anon, authenticated;
grant select on public.solicitudes to authenticated;
grant update (estado, nota_paciente) on public.solicitudes to authenticated;

create or replace function public.es_coordinador()
returns boolean language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.coordinadores c
    join auth.users u on lower(u.email) = c.correo
    where u.id = auth.uid() and u.email_confirmed_at is not null
  );
$$;
revoke execute on function public.es_coordinador() from public, anon;
grant execute on function public.es_coordinador() to authenticated;

create policy servicios_leer on public.servicios for select to anon, authenticated using (activo);
create policy solicitudes_coord_leer on public.solicitudes for select to authenticated using (public.es_coordinador());
create policy solicitudes_coord_editar on public.solicitudes for update to authenticated
  using (public.es_coordinador()) with check (public.es_coordinador());

create or replace function public.tocar_actualizado() returns trigger language plpgsql set search_path = ''
as $$ begin new.actualizado := now(); return new; end $$;
create trigger solicitudes_actualizado before update on public.solicitudes
  for each row execute function public.tocar_actualizado();

-- Crear solicitud: valida todo en el servidor y limita la frecuencia.
create or replace function public.crear_solicitud(
  p_paquete text, p_nombre text, p_correo text, p_pais text,
  p_fecha_llegada date, p_vuelo text, p_noches int, p_idioma text,
  p_acepta_datos boolean, p_acepta_transferencia boolean, p_acepta_mercadeo boolean
) returns table (codigo text, token uuid)
language plpgsql security definer set search_path = ''
as $$
declare
  v_correo text := lower(btrim(coalesce(p_correo, '')));
  v_vuelo text := nullif(upper(regexp_replace(btrim(coalesce(p_vuelo, '')), '\s+', ' ', 'g')), '');
  v_codigo text;
begin
  if p_fecha_llegada is null or p_fecha_llegada < current_date or p_fecha_llegada > current_date + 365 then
    raise exception 'fecha_invalida' using errcode = '22023';
  end if;
  if (select count(*) from public.solicitudes s where s.creado > now() - interval '1 minute') >= 20 then
    raise exception 'demasiadas_solicitudes' using errcode = '53400';
  end if;
  if (select count(*) from public.solicitudes s where s.correo = v_correo and s.creado > now() - interval '1 day') >= 3 then
    raise exception 'demasiadas_solicitudes' using errcode = '53400';
  end if;
  v_codigo := 'SC-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 6));
  return query
  insert into public.solicitudes as s (codigo, servicio_id, paquete, nombre, correo, pais, fecha_llegada, vuelo, noches, idioma,
    acepta_datos, acepta_transferencia, acepta_mercadeo)
  values (v_codigo, 'dental', p_paquete, btrim(p_nombre), v_correo, btrim(p_pais), p_fecha_llegada, v_vuelo, p_noches,
    coalesce(p_idioma, 'en'), coalesce(p_acepta_datos, false), coalesce(p_acepta_transferencia, false), coalesce(p_acepta_mercadeo, false))
  returning s.codigo, s.token;
end $$;
revoke execute on function public.crear_solicitud(text,text,text,text,date,text,int,text,boolean,boolean,boolean) from public;
grant execute on function public.crear_solicitud(text,text,text,text,date,text,int,text,boolean,boolean,boolean) to anon, authenticated;

-- Consultar el estado: solo con el código y el token privado que recibió el paciente.
create or replace function public.consultar_solicitud(p_codigo text, p_token uuid)
returns table (codigo text, paquete text, estado text, nota_paciente text, fecha_llegada date, noches int, vuelo text, actualizado timestamptz)
language sql stable security definer set search_path = ''
as $$
  select s.codigo, s.paquete, s.estado, s.nota_paciente, s.fecha_llegada, s.noches, s.vuelo, s.actualizado
  from public.solicitudes s where s.codigo = upper(btrim(p_codigo)) and s.token = p_token;
$$;
revoke execute on function public.consultar_solicitud(text, uuid) from public;
grant execute on function public.consultar_solicitud(text, uuid) to anon, authenticated;
