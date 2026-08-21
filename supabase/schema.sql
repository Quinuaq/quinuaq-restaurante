create extension if not exists "pgcrypto";

create table if not exists public.reservations (
  id uuid primary key default gen_random_uuid(),
  guest_name text not null,
  phone text not null,
  email text,
  visit_date date not null,
  visit_time time not null,
  party_size integer not null check (party_size between 1 and 30),
  occasion text,
  notes text,
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'cancelled', 'completed')),
  created_at timestamptz not null default now()
);

alter table public.reservations enable row level security;

comment on table public.reservations is
  'Reservas creadas de forma segura desde el servidor de la web de QuinuaQ.';
