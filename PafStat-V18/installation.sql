-- Projet Supabase dédié. Cette commande ne remplace aucune donnée.
begin;
create table if not exists public.paf_club (
 id integer primary key check (id=1),
 revision bigint not null default 1,
 state jsonb not null
);
alter table public.paf_club enable row level security;
revoke all on table public.paf_club from public, anon, authenticated;
grant select,insert,update on table public.paf_club to service_role;
commit;
