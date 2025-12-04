-- Supabase schema for the data service

create table if not exists public.zipcodes (
  id bigserial primary key,
  zipcode text not null unique,
  active boolean not null default true,
  created_at timestamptz default now()
);

create table if not exists public.restaurants (
  id bigserial primary key,
  external_id text,               -- yelp/google id if available
  name text not null,
  address text,
  zipcode text,
  rating numeric,
  source text,                    -- 'yelp' | 'google' | 'doordash' | 'scraped'
  last_updated timestamptz default now(),
  unique (name, address)
);

create table if not exists public.menu_items (
  id bigserial primary key,
  restaurant_id bigint references public.restaurants(id) on delete cascade,
  item_name text not null,
  price numeric,
  currency text default 'USD',
  category text,
  last_updated timestamptz default now(),
  unique (restaurant_id, item_name)
);

create table if not exists public.etl_job_log (
  id bigserial primary key,
  job_id uuid not null default gen_random_uuid(),
  started_at timestamptz default now(),
  finished_at timestamptz,
  status text check (status in ('RUNNING','SUCCESS','FAILED')) default 'RUNNING',
  error_log text
);

-- Helpful views
create view if not exists public.v_latest_menu as
select r.name as restaurant, r.address, mi.item_name, mi.price, mi.category
from public.menu_items mi
join public.restaurants r on r.id = mi.restaurant_id;
