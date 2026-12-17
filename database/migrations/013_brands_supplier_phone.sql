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
