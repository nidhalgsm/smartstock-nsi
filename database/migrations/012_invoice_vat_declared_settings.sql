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
