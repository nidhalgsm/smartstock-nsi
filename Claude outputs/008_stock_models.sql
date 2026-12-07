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
