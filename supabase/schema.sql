-- Run this entire file in the Supabase SQL Editor

create extension if not exists "uuid-ossp";

-- ── Menu items ───────────────────────────────────────────────────────────────
create table if not exists menu_items (
  id               uuid    primary key default uuid_generate_v4(),
  name             text    not null,
  description      text    not null default '',
  price            integer not null default 1800,   -- cents
  inventory_count  integer not null default 50,
  is_available     boolean not null default true,
  image_url        text,
  created_at       timestamptz default now(),
  updated_at       timestamptz default now()
);

insert into menu_items (name, description, price, inventory_count) values (
  'The Blue Brother',
  'Beef and Mexican chorizo patty. Homemade pickled onions. Green chili aioli. Fresh mozzarella. Brioche bun.',
  1800,
  50
);

alter table menu_items enable row level security;
create policy "public read menu_items" on menu_items for select using (true);

-- ── Add-ons ──────────────────────────────────────────────────────────────────
create table if not exists addons (
  id             uuid    primary key default uuid_generate_v4(),
  menu_item_id   uuid    not null references menu_items(id) on delete cascade,
  name           text    not null,
  price          integer not null default 0,   -- cents
  is_available   boolean not null default true,
  created_at     timestamptz default now()
);

create index if not exists addons_menu_item_id_idx on addons(menu_item_id);

-- Seed the default avocado addon linked to the first menu item
insert into addons (menu_item_id, name, price)
select id, 'Avocado', 300 from menu_items limit 1;

alter table addons enable row level security;
create policy "public read addons" on addons for select using (true);

-- ── Orders ───────────────────────────────────────────────────────────────────
create table if not exists orders (
  id                uuid    primary key default uuid_generate_v4(),
  stripe_session_id text    unique,
  customer_email    text    not null,
  customer_name     text,
  quantity          integer not null default 1,
  total             integer not null,
  status            text    not null default 'paid',
  selected_addons   jsonb   not null default '[]',
  created_at        timestamptz default now()
);

alter table orders enable row level security;
-- orders are only accessible via service role key (no public policy)

-- ── Realtime ─────────────────────────────────────────────────────────────────
-- In Supabase dashboard → Database → Replication
-- Enable menu_items and addons tables for INSERT / UPDATE / DELETE
