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
