-- Safe to re-run. Never deletes rows. Run 013 first.
-- v31: Comptoir (counter): cash register sessions (opening / closing), counter agents with a PIN code,
-- and how each sale was paid (cash, instalments, mixed) + which agent sold it.
do $$ begin
  if not exists (select 1 from information_schema.tables where table_name = 'brands') then
    raise exception 'Run migration 013_brands_supplier_phone.sql first';
  end if;
end $$;

-- 1) agents of the counter: name + PIN code (stored hashed, never in clear)
create table if not exists counter_agents (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(btrim(name)) between 1 and 60),
  phone text,
  pin_hash text not null,
  can_add boolean not null default true,       -- may add a phone to the stock from the counter
  active boolean not null default true,
  created_at timestamptz not null default now(),
  deleted_at timestamptz
);
create unique index if not exists counter_agents_name_uq on counter_agents (lower(name)) where deleted_at is null;
alter table counter_agents enable row level security;

-- 2) cash register sessions: one open at a time
create table if not exists cash_sessions (
  id uuid primary key default gen_random_uuid(),
  opened_at timestamptz not null default now(),
  opened_by text,
  opening_float numeric(12, 3) not null default 0 check (opening_float >= 0),
  closed_at timestamptz,
  closed_by text,
  expected numeric(12, 3),        -- what should be in the drawer at closing
  counted numeric(12, 3),         -- what was counted
  difference numeric(12, 3),      -- counted - expected
  left_for_next numeric(12, 3),   -- left in the drawer: the next opening float
  other_payments numeric(12, 3),  -- card / transfer / cheque (not in the drawer)
  details jsonb,                  -- banknotes counted, breakdown
  notes text
);
create unique index if not exists cash_sessions_one_open on cash_sessions ((true)) where closed_at is null;
create index if not exists cash_sessions_opened_idx on cash_sessions (opened_at desc);
alter table cash_sessions enable row level security;

-- 3) how each sale was paid, who sold it, in which session, and which sales were made together (one ticket)
alter table sales add column if not exists payment_method text,
                  add column if not exists cash_part numeric(12, 3),
                  add column if not exists other_part numeric(12, 3),
                  add column if not exists other_method text,
                  add column if not exists agent_id uuid references counter_agents(id) on delete set null,
                  add column if not exists agent_name text,
                  add column if not exists session_id uuid references cash_sessions(id) on delete set null,
                  add column if not exists order_id uuid;
alter table sales drop constraint if exists sales_payment_method_check;
alter table sales add constraint sales_payment_method_check check (payment_method is null or payment_method in ('especes', 'facilite', 'mixte'));
alter table sales drop constraint if exists sales_other_method_check;
alter table sales add constraint sales_other_method_check check (other_method is null or other_method in ('carte', 'virement', 'cheque'));
create index if not exists sales_session_idx on sales (session_id) where session_id is not null;
create index if not exists sales_order_idx on sales (order_id) where order_id is not null;
create index if not exists sales_agent_idx on sales (agent_id, sale_date desc) where agent_id is not null;
