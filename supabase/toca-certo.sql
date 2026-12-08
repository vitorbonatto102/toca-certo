-- Execute este arquivo uma única vez no SQL Editor do projeto Supabase.
-- Ele não altera as tabelas de autenticação nem os dados do outro site.

create table if not exists public.toca_certo_submissions (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('diagnostico', 'lead')),
  status text not null default 'ready',
  name text not null,
  email text not null,
  phone text,
  source text not null,
  answers jsonb not null default '{}'::jsonb,
  summary text,
  attachments jsonb not null default '[]'::jsonb,
  marketing_consent boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists toca_certo_submissions_created_at_idx
  on public.toca_certo_submissions (created_at desc);

create index if not exists toca_certo_submissions_kind_idx
  on public.toca_certo_submissions (kind);

alter table public.toca_certo_submissions enable row level security;
revoke all on table public.toca_certo_submissions from anon, authenticated;
grant all on table public.toca_certo_submissions to service_role;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'toca-certo-diagnosticos',
  'toca-certo-diagnosticos',
  false,
  10485760,
  array['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif']
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;
