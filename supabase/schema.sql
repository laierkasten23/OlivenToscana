-- ============================================================================
-- Supabase Datenbank-Schema für das interne Familien-Portal
-- Anleitung:
--   1. Im Supabase-Projekt den "SQL Editor" öffnen
--   2. Dieses gesamte Skript einfügen und auf "Run" klicken
--   3. Unter Authentication -> Users die Familienmitglieder per E-Mail anlegen
--   4. URL und Anon Key in assets/js/config.js eintragen
-- ============================================================================

create extension if not exists "pgcrypto";

-- 1) Ernte- & Resa-Protokolle (Kilo Oliven, Kilo/Liter Öl, Ausbeute/Resa %)
create table if not exists public.harvest_logs (
  id uuid primary key default gen_random_uuid(),
  year integer not null,
  harvest_date date not null default current_date,
  mill text not null default '',
  olives_kg numeric(10, 2),
  oil_kg numeric(10, 2) not null default 0,
  oil_liters numeric(10, 2) not null default 0,
  resa_percent numeric(6, 2),
  trees_count integer,
  notes text not null default '',
  created_at timestamptz not null default now()
);

-- 2) Verkäufe & Abgaben (Kanistergrößen, Mengen, Preise, Zahlungsstatus)
create table if not exists public.sales (
  id uuid primary key default gen_random_uuid(),
  year integer not null,
  sale_date date not null default current_date,
  buyer_name text not null,
  canister_size_l numeric(6, 2) not null default 5,
  quantity integer not null default 1 check (quantity > 0),
  total_liters numeric(10, 2) not null default 0,
  unit_price_eur numeric(10, 2) not null default 0,
  total_price_eur numeric(10, 2) not null default 0,
  status text not null default 'reserviert'
    check (status in ('angefragt', 'reserviert', 'offen', 'bezahlt')),
  notes text not null default '',
  created_at timestamptz not null default now()
);

-- 3) Kosten & Ausgaben (Mühle, Kanister, Pflege, Reise/Versand, Labor usw.)
create table if not exists public.expenses (
  id uuid primary key default gen_random_uuid(),
  year integer not null,
  expense_date date not null default current_date,
  category text not null,
  description text not null,
  amount_eur numeric(10, 2) not null default 0,
  paid_by text not null default '',
  notes text not null default '',
  created_at timestamptz not null default now()
);

-- Row Level Security aktivieren: Öffentliche Besucher haben KEINERLEI Zugriff.
alter table public.harvest_logs enable row level security;
alter table public.sales enable row level security;
alter table public.expenses enable row level security;

-- Nur eingeloggte Familienmitglieder (authenticated) dürfen lesen und schreiben
drop policy if exists "Authenticated full access on harvest_logs" on public.harvest_logs;
create policy "Authenticated full access on harvest_logs"
  on public.harvest_logs
  for all
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated full access on sales" on public.sales;
create policy "Authenticated full access on sales"
  on public.sales
  for all
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated full access on expenses" on public.expenses;
create policy "Authenticated full access on expenses"
  on public.expenses
  for all
  to authenticated
  using (true)
  with check (true);

-- Optionaler Starteintrag für eure erste Ernte 2026 (95 kg / ca. 110 Liter):
-- insert into public.harvest_logs (year, harvest_date, mill, olives_kg, oil_kg, oil_liters, resa_percent, notes)
-- values (2026, '2026-11-03', 'Frantoio Borgo Ricasoli', null, 95, 110, null, 'Erste Familienernte 2026 – Oliven-Rohgewicht bei Bedarf ergänzen');
