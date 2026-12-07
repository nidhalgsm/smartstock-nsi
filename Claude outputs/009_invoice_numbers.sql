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
