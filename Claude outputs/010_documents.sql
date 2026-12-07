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
