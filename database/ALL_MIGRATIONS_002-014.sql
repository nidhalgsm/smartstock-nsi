-- SmartStock NSI : toutes les mises à jour de la base (002 → 014), dans l'ordre.
-- Sans danger : chaque partie peut être relancée et ne supprime aucune ligne.
-- Supabase > SQL Editor > coller tout ce fichier > Run.


-- =====================================================================
-- 002_sajalni_status.sql
-- =====================================================================
-- Safe to re-run. Never deletes rows.
alter table devices add column if not exists sajalni_status text check (sajalni_status in ('autorise','non_autorise','bloque'));
alter table devices drop constraint if exists devices_imei1_key, drop constraint if exists devices_imei2_key, drop constraint if exists devices_serial_number_key;
create unique index if not exists devices_imei1_uq on devices(imei1) where deleted_at is null;
create unique index if not exists devices_imei2_uq on devices(imei2) where deleted_at is null;
create unique index if not exists devices_serial_uq on devices(serial_number) where deleted_at is null;

-- =====================================================================
-- 003_status_repair_returns.sql
-- =====================================================================
-- Safe to re-run. Never deletes rows.
alter table devices drop constraint if exists devices_status_check;
alter table devices add constraint devices_status_check check (status in ('in_stock','sold','returned','defective','repair'));
alter table devices add column if not exists status_reason text;
alter table sales drop constraint if exists sales_device_id_key;
create index if not exists tasjil_device_idx on tasjil_checks(device_id);

-- =====================================================================
-- 004_color_ram_rom_client.sql
-- =====================================================================
-- Safe to re-run. Never deletes rows.
alter table devices add column if not exists color text, add column if not exists ram smallint, add column if not exists rom smallint;
alter table sales add column if not exists client_name text;
drop function if exists sell_device(uuid, numeric, text, text);
create or replace function sell_device(p_device_id uuid, p_price numeric, p_seller text, p_notes text, p_client text)
returns uuid language plpgsql as $$
declare v_id uuid;
begin
  update devices set status='sold', updated_at=now()
   where id=p_device_id and status='in_stock' and deleted_at is null;
  if not found then raise exception 'DEVICE_NOT_AVAILABLE'; end if;
  insert into sales(device_id, sale_price, seller_name, notes, client_name)
   values (p_device_id, p_price, p_seller, p_notes, p_client) returning id into v_id;
  return v_id;
end $$;

-- =====================================================================
-- 005_repaired_phones.sql
-- =====================================================================
-- Safe to re-run. Never deletes rows.
alter table devices add column if not exists owner_name text, add column if not exists is_repair boolean not null default false;
do $$ declare c record; begin
  for c in select conname from pg_constraint where conrelid = 'devices'::regclass and contype = 'c'
           and pg_get_constraintdef(oid) ilike '%imei1 is not null%' loop
    execute format('alter table devices drop constraint %I', c.conname);
  end loop; end $$;

-- =====================================================================
-- 006_repairs_and_sellable_repaired.sql
-- =====================================================================
-- Safe to re-run. Never deletes rows.
-- 1) Repair tickets (phones repaired in the shop for customers) - a NEW table, separate from stock.
create table if not exists repairs (
  id uuid primary key default gen_random_uuid(),
  owner_name text not null, owner_phone text,
  model text, color text, imei1 text, issue text,
  price numeric(10,3), notes text,
  status text not null default 'received' check (status in ('received','in_repair','ready','delivered')),
  received_at timestamptz not null default now(),
  delivered_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);
create index if not exists repairs_status_idx on repairs(status);
alter table repairs enable row level security;
-- 2) "Repaired phone" entries in Stock are phones the owner never collected: we SELL them.
--    Earlier versions parked them in status 'repair' (not sellable). Put them back in stock.
update devices set status = 'in_stock', status_reason = null where is_repair and status = 'repair' and deleted_at is null;

-- =====================================================================
-- 007_performance.sql
-- =====================================================================
-- Safe to re-run. Only adds indexes and 2 read-only functions: no data is touched.
create extension if not exists pg_trgm with schema extensions;
create index if not exists devices_imei1_trgm  on devices using gin (imei1 extensions.gin_trgm_ops);
create index if not exists devices_imei2_trgm  on devices using gin (imei2 extensions.gin_trgm_ops);
create index if not exists devices_serial_trgm on devices using gin (serial_number extensions.gin_trgm_ops);
create index if not exists devices_model_trgm  on devices using gin (model extensions.gin_trgm_ops);
create index if not exists devices_supplier_trgm on devices using gin (supplier_name extensions.gin_trgm_ops);
create index if not exists devices_list_idx    on devices (status, created_at desc) where deleted_at is null;
create index if not exists devices_sold_idx    on devices (updated_at desc) where status = 'sold';
create index if not exists sales_date_idx      on sales (sale_date desc);
create index if not exists repairs_received_idx on repairs (received_at desc);
-- Dashboard numbers in ONE query instead of downloading every row
create or replace function dashboard_summary() returns json language sql stable as $$
  select json_build_object(
    'in_stock', count(*) filter (where status = 'in_stock'),
    'blocked_in_stock', count(*) filter (where status = 'in_stock' and sajalni_status = 'bloque'),
    'sold', count(*) filter (where status = 'sold'),
    'tunisien', count(*) filter (where status = 'in_stock' and category = 'tunisien'),
    'parallele', count(*) filter (where status = 'in_stock' and category = 'parallele'),
    'stock_value_tnd', coalesce(sum(purchase_price) filter (where status = 'in_stock'), 0),
    'revenue_tnd', (select coalesce(sum(sale_price), 0) from sales),
    'gross_margin_tnd', (select coalesce(sum(s.sale_price - d.purchase_price), 0) from sales s join devices d on d.id = s.device_id
                         where s.sale_price is not null and d.purchase_price is not null))
  from devices where deleted_at is null;
$$;
create or replace function tasjil_last() returns json language sql stable as $$
  select coalesce(json_object_agg(device_id, json_build_object('device_id', device_id, 'checked_at', checked_at, 'result_status', result_status, 'n', n)), '{}'::json)
  from (select distinct on (device_id) device_id, checked_at, result_status, count(*) over (partition by device_id) as n
        from tasjil_checks order by device_id, checked_at desc) t;
$$;

-- =====================================================================
-- 008_stock_models.sql
-- =====================================================================
-- Safe to re-run. Never deletes rows.
-- Stock page "Model" filter: list of the phone model names in stock, with how many of each.

-- 1) Tidy existing model names: remove spaces at the start/end and double spaces ("Honor  X7d " -> "Honor X7d").
--    Only spaces are changed, nothing else. The backend now saves new names the same way.
update devices set model = btrim(regexp_replace(model, '\s+', ' ', 'g'))
 where model is not null and model <> btrim(regexp_replace(model, '\s+', ' ', 'g'));

-- (the model filter uses the search index devices_model_trgm from migration 007)

-- 2) Model names in stock + count, one entry per name ("honor x7d" and "Honor X7d" are the same model)
create or replace function stock_models(p_category text default null) returns json language sql stable as $$
  select coalesce(json_agg(json_build_object('model', name, 'count', n) order by lower(name)), '[]'::json)
  from (select min(model) as name, count(*) as n
          from devices
         where status = 'in_stock' and deleted_at is null and model is not null and model <> ''
           and (p_category is null or category = p_category)
         group by lower(model)) t;
$$;

-- =====================================================================
-- 009_invoice_numbers.sql
-- =====================================================================
-- Safe to re-run. Never deletes rows.
-- Invoice numbers (BL- FACTURE T001, T002, ...): one unique number per sale, given by the database.

alter table sales add column if not exists invoice_no bigint;
create sequence if not exists sales_invoice_seq;

-- number the existing sales in date order (only those that have no number yet)
with t as (
  select id, row_number() over (order by sale_date, id) + coalesce((select max(invoice_no) from sales), 0) as n
  from sales where invoice_no is null)
update sales s set invoice_no = t.n from t where s.id = t.id;

-- next sales continue after the highest number
select setval('sales_invoice_seq', greatest(coalesce((select max(invoice_no) from sales), 0), 1), (select max(invoice_no) from sales) is not null);
alter table sales alter column invoice_no set default nextval('sales_invoice_seq');
create unique index if not exists sales_invoice_no_uq on sales (invoice_no);

-- =====================================================================
-- 010_documents.sql
-- =====================================================================
-- Safe to re-run. Never deletes rows. Run 009 first.
-- Facturation: invoices (factures) and quotes (devis) for any product, with their compressed PDF.
do $$ begin
  if not exists (select 1 from information_schema.columns where table_name = 'sales' and column_name = 'invoice_no') then
    raise exception 'Run migration 009_invoice_numbers.sql first';
  end if;
end $$;

create table if not exists documents (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('facture', 'devis')),
  number bigint not null,                       -- facture: T series (shared with phone sales), devis: DV series
  doc_date date not null default ((now() at time zone 'Africa/Tunis')::date),
  client_name text not null,
  client_address text, client_mf text, client_phone text,
  items jsonb not null default '[]'::jsonb,     -- [{"desc": "...", "qty": 1, "ttc": 10.000}]  (unit price TTC)
  timbre boolean not null default false,        -- timbre fiscal 1,000 added to the total
  notes text,
  total_ttc numeric(12, 3) not null default 0,
  sale_id uuid references sales(id) on delete set null,   -- invoice of a phone sale
  pdf bytea, pdf_size integer,                  -- the generated PDF (compressed, a few KB)
  created_by uuid, created_at timestamptz not null default now(), deleted_at timestamptz,
  unique (kind, number)
);
create unique index if not exists documents_sale_uq on documents (sale_id) where sale_id is not null and kind = 'facture';
create index if not exists documents_list_idx on documents (kind, created_at desc) where deleted_at is null;
alter table documents enable row level security;

create sequence if not exists devis_seq;
-- next number: factures continue the T series of phone sales, devis have their own series
create or replace function next_doc_number(p_kind text) returns bigint language sql volatile as $$
  select case when p_kind = 'facture' then nextval('sales_invoice_seq') else nextval('devis_seq') end;
$$;

-- =====================================================================
-- 011_customers_cash_suppliers_instalments.sql
-- =====================================================================
-- Safe to re-run. Never deletes rows. Run 009 and 010 first.
-- Customers, cancelled sales + credit notes (avoirs), supplier payments, instalments (facilités).
do $$ begin
  if not exists (select 1 from information_schema.tables where table_name = 'documents') then
    raise exception 'Run migration 010_documents.sql first';
  end if;
end $$;

-- 1) customer file
create table if not exists customers (
  id uuid primary key default gen_random_uuid(),
  name text not null, phone text, address text, mf text, notes text,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now(), deleted_at timestamptz
);
create index if not exists customers_name_idx on customers (lower(name)) where deleted_at is null;
alter table customers enable row level security;

-- 2) sales: cancellation (return) + link to a customer
alter table sales add column if not exists cancelled_at timestamptz,
                  add column if not exists cancel_reason text,
                  add column if not exists customer_id uuid references customers(id) on delete set null;
create index if not exists sales_active_idx on sales (sale_date desc) where cancelled_at is null;

-- 3) documents: credit notes (avoir AV001…) and link to a customer
alter table documents add column if not exists customer_id uuid references customers(id) on delete set null,
                      add column if not exists ref_number bigint;   -- avoir: number of the invoice it cancels
alter table documents drop constraint if exists documents_kind_check;
alter table documents add constraint documents_kind_check check (kind in ('facture', 'devis', 'avoir'));
create sequence if not exists avoir_seq;
create or replace function next_doc_number(p_kind text) returns bigint language sql volatile as $$
  select case p_kind when 'facture' then nextval('sales_invoice_seq') when 'avoir' then nextval('avoir_seq') else nextval('devis_seq') end;
$$;

-- 4) what you pay to your suppliers
create table if not exists supplier_payments (
  id uuid primary key default gen_random_uuid(),
  supplier_name text not null,
  amount numeric(12, 3) not null check (amount > 0),
  paid_at date not null default ((now() at time zone 'Africa/Tunis')::date),
  note text, created_at timestamptz not null default now(), deleted_at timestamptz
);
create index if not exists supplier_payments_name_idx on supplier_payments (lower(supplier_name)) where deleted_at is null;
alter table supplier_payments enable row level security;

-- 5) instalments (facilités): a plan = total, deposit, number of months, first due date; then the payments
create table if not exists instalment_plans (
  id uuid primary key default gen_random_uuid(),
  sale_id uuid references sales(id) on delete set null,
  customer_id uuid references customers(id) on delete set null,
  client_name text not null, client_phone text,
  description text not null,
  total numeric(12, 3) not null check (total > 0),
  deposit numeric(12, 3) not null default 0 check (deposit >= 0),
  months integer not null check (months between 1 and 36),
  first_due date not null,
  notes text,
  created_at timestamptz not null default now(), closed_at timestamptz, deleted_at timestamptz
);
create table if not exists instalment_payments (
  id uuid primary key default gen_random_uuid(),
  plan_id uuid not null references instalment_plans(id) on delete cascade,
  amount numeric(12, 3) not null check (amount > 0),
  paid_at timestamptz not null default now(),
  note text, deleted_at timestamptz
);
create index if not exists instalment_payments_plan_idx on instalment_payments (plan_id) where deleted_at is null;
create index if not exists instalment_payments_date_idx on instalment_payments (paid_at) where deleted_at is null;
alter table instalment_plans enable row level security;
alter table instalment_payments enable row level security;

-- 6) dashboard numbers: a cancelled sale no longer counts in revenue and margin
create or replace function dashboard_summary() returns json language sql stable as $$
  select json_build_object(
    'in_stock', count(*) filter (where status = 'in_stock'),
    'blocked_in_stock', count(*) filter (where status = 'in_stock' and sajalni_status in ('non_autorise', 'bloque')),
    'sold', count(*) filter (where status = 'sold'),
    'tunisien', count(*) filter (where status = 'in_stock' and category = 'tunisien'),
    'parallele', count(*) filter (where status = 'in_stock' and category = 'parallele'),
    'stock_value_tnd', coalesce(sum(purchase_price) filter (where status = 'in_stock'), 0),
    'revenue_tnd', (select coalesce(sum(sale_price), 0) from sales where cancelled_at is null),
    'gross_margin_tnd', (select coalesce(sum(s.sale_price - d.purchase_price), 0) from sales s join devices d on d.id = s.device_id
                         where s.cancelled_at is null and s.sale_price is not null and d.purchase_price is not null))
  from devices where deleted_at is null;
$$;

-- =====================================================================
-- 012_invoice_vat_declared_settings.sql
-- =====================================================================
-- Safe to re-run. Never deletes rows. Run 011 first.
-- v23: invoices with a chosen VAT rate, declared invoices (manual number), deleting the last invoice, app settings.
do $$ begin
  if not exists (select 1 from information_schema.tables where table_name = 'customers') then
    raise exception 'Run migration 011_customers_cash_suppliers_instalments.sql first';
  end if;
end $$;

-- VAT rate of a document (prices stay TTC: the VAT is inside) + its comment, e.g. 7 % "(taux réduit)"
alter table documents add column if not exists tva_rate numeric(5, 2) not null default 19;
alter table documents drop constraint if exists documents_tva_rate_check;
alter table documents add constraint documents_tva_rate_check check (tva_rate >= 0 and tva_rate <= 100);
alter table documents add column if not exists tva_note text;

-- invoice type: "normale" (T series) or "declaree" (number typed by hand, e.g. 2026/045)
alter table documents add column if not exists regime text not null default 'normale';
alter table documents drop constraint if exists documents_regime_check;
alter table documents add constraint documents_regime_check check (regime in ('normale', 'declaree'));
alter table documents add column if not exists manual_no text;
-- each series has its own numbers: declared invoices use an internal series, so the T series stays continuous
alter table documents drop constraint if exists documents_kind_number_key;
create unique index if not exists documents_number_uq on documents (kind, regime, number);
create unique index if not exists documents_manual_uq on documents (lower(manual_no)) where manual_no is not null and deleted_at is null;
create sequence if not exists decl_seq;

drop function if exists next_doc_number(text);
create or replace function next_doc_number(p_kind text, p_regime text default 'normale') returns bigint language sql volatile as $$
  select case when p_kind = 'facture' and p_regime = 'declaree' then nextval('decl_seq')
              when p_kind = 'facture' then nextval('sales_invoice_seq')
              when p_kind = 'avoir' then nextval('avoir_seq') else nextval('devis_seq') end;
$$;

-- last number given in a series (0 if none yet): only that invoice can be deleted, so no number is ever missing
create or replace function doc_last_number(p_kind text, p_regime text default 'normale') returns bigint language plpgsql stable as $$
declare s text; v bigint; called boolean;
begin
  s := case when p_kind = 'facture' and p_regime = 'declaree' then 'decl_seq' when p_kind = 'facture' then 'sales_invoice_seq'
            when p_kind = 'avoir' then 'avoir_seq' else 'devis_seq' end;
  execute format('select last_value, is_called from %I', s) into v, called;
  return case when called then v else 0 end;
end $$;

-- gives the number back after deleting the last invoice: the next invoice takes the same number
create or replace function release_doc_number(p_kind text, p_regime text, p_number bigint) returns boolean language plpgsql volatile as $$
declare s text;
begin
  if doc_last_number(p_kind, p_regime) <> p_number then return false; end if;
  s := case when p_kind = 'facture' and p_regime = 'declaree' then 'decl_seq' when p_kind = 'facture' then 'sales_invoice_seq'
            when p_kind = 'avoir' then 'avoir_seq' else 'devis_seq' end;
  if p_number > 1 then perform setval(s, p_number - 1, true); else perform setval(s, 1, false); end if;
  return true;
end $$;

-- settings of the shop (shared by every device): e.g. {"suppliers": false, "customers": true}
create table if not exists app_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table app_settings enable row level security;
insert into app_settings (key, value) values ('features', '{"suppliers": true, "customers": true}') on conflict (key) do nothing;

-- =====================================================================
-- 013_brands_supplier_phone.sql
-- =====================================================================
-- Safe to re-run. Never deletes rows. Run 012 first.
-- v26: phone brands (list managed in the app, Marques page) + supplier phone number on each phone.
do $$ begin
  if not exists (select 1 from information_schema.tables where table_name = 'app_settings') then
    raise exception 'Run migration 012_invoice_vat_declared_settings.sql first';
  end if;
end $$;

create table if not exists brands (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(btrim(name)) between 1 and 40),
  created_at timestamptz not null default now()
);
create unique index if not exists brands_name_uq on brands (lower(name));
alter table brands enable row level security;

alter table devices add column if not exists brand text;
alter table devices add column if not exists supplier_phone text;
create index if not exists devices_brand_idx on devices (lower(brand));

-- the usual brands (the shop adds others in the app)
insert into brands (name) values ('Samsung'), ('Xiaomi'), ('Apple'), ('Honor'), ('Huawei'), ('Infinix'), ('Itel'), ('Tecno'),
  ('Oppo'), ('Vivo'), ('Realme'), ('Alcatel'), ('Logicom'), ('Evertek'), ('Smartek'), ('Nokia'), ('Motorola'), ('ZTE'),
  ('Lenovo'), ('OnePlus'), ('Google')
on conflict do nothing;

-- phones already in the database: brand read from the first word of the model name (only when it is sure)
with m(alias, brand) as (values
  ('galaxy', 'Samsung'), ('samsung', 'Samsung'), ('redmi', 'Xiaomi'), ('xiaomi', 'Xiaomi'), ('poco', 'Xiaomi'), ('mi', 'Xiaomi'),
  ('iphone', 'Apple'), ('apple', 'Apple'), ('ipad', 'Apple'), ('honor', 'Honor'), ('huawei', 'Huawei'), ('infinix', 'Infinix'),
  ('infinixe', 'Infinix'), ('itel', 'Itel'), ('tecno', 'Tecno'), ('oppo', 'Oppo'), ('vivo', 'Vivo'), ('realme', 'Realme'),
  ('alcatel', 'Alcatel'), ('logicom', 'Logicom'), ('evertek', 'Evertek'), ('smartek', 'Smartek'), ('nokia', 'Nokia'),
  ('motorola', 'Motorola'), ('moto', 'Motorola'), ('zte', 'ZTE'), ('lenovo', 'Lenovo'), ('oneplus', 'OnePlus'),
  ('pixel', 'Google'), ('google', 'Google'))
update devices d set brand = m.brand from m
where d.brand is null and d.model is not null
  and lower(regexp_replace(split_part(btrim(d.model), ' ', 1), '[^a-zA-Z0-9]', '', 'g')) = m.alias;


-- ============================================================
-- 014_counter_agents_cash_sessions.sql
-- ============================================================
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
