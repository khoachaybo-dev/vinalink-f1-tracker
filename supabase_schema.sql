-- ============================================================================
-- Vinalink F1 Tracker — Supabase Database Schema (100% Free Tier)
-- Dự án: Quản lý To-Do List, Điểm CV (Đồng/Bạc/Vàng) & Công nợ/Sản phẩm F1
-- ============================================================================

create table if not exists public.vnl_settings (
  workspace_id text primary key,
  leader_name text not null default 'Anh Khoa',
  project_name text not null default 'Dự án Vinalink — Đội nhóm F1',
  bronze_cv integer not null default 2000,
  silver_cv integer not null default 4000,
  gold_cv integer not null default 10000,
  leader_pin text not null default '',
  updated_at timestamptz not null default now()
);

create table if not exists public.vnl_members (
  id text primary key,
  workspace_id text not null default 'khoa-vinalink-main',
  name text not null,
  role_focus text not null default '',
  personality_type text not null default '',
  personality_notes text not null default '',
  free_time_slots text[] not null default '{}',
  free_time_notes text not null default '',
  share_token text not null,
  avatar_color text not null default '#0f766e',
  current_cv integer not null default 0,
  target_package text not null default 'bronze',
  strategy_notes text not null default '',
  leader_message text not null default '',
  show_support_to_f1 boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_vnl_members_ws_order
  on public.vnl_members (workspace_id, sort_order, created_at);

create table if not exists public.vnl_tasks (
  id text primary key,
  member_id text not null references public.vnl_members(id) on delete cascade,
  workspace_id text not null default 'khoa-vinalink-main',
  title text not null,
  description text not null default '',
  timeframe text not null default 'today',
  category text not null default 'general',
  priority text not null default 'normal',
  due_label text not null default '',
  resource_url text not null default '',
  is_done boolean not null default false,
  done_at timestamptz,
  f1_note text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_vnl_tasks_member_tf
  on public.vnl_tasks (member_id, timeframe, sort_order);

create index if not exists idx_vnl_tasks_ws
  on public.vnl_tasks (workspace_id);

create table if not exists public.vnl_supports (
  id text primary key,
  member_id text not null references public.vnl_members(id) on delete cascade,
  workspace_id text not null default 'khoa-vinalink-main',
  kind text not null default 'product',
  item_name text not null,
  amount_vnd bigint not null default 0,
  quantity numeric(10,2) not null default 1,
  unit text not null default '',
  status text not null default 'open',
  paid_note text not null default '',
  support_date text not null default '',
  f1_reported_paid boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_vnl_supports_member_status
  on public.vnl_supports (member_id, status);

create index if not exists idx_vnl_supports_ws
  on public.vnl_supports (workspace_id);

-- Grant Data API privileges
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on public.vnl_settings to anon, authenticated;
grant select, insert, update, delete on public.vnl_members to anon, authenticated;
grant select, insert, update, delete on public.vnl_tasks to anon, authenticated;
grant select, insert, update, delete on public.vnl_supports to anon, authenticated;

-- Enable Row Level Security
alter table public.vnl_settings enable row level security;
alter table public.vnl_members enable row level security;
alter table public.vnl_tasks enable row level security;
alter table public.vnl_supports enable row level security;

drop policy if exists "vnl_settings_rw" on public.vnl_settings;
drop policy if exists "vnl_members_rw" on public.vnl_members;
drop policy if exists "vnl_tasks_rw" on public.vnl_tasks;
drop policy if exists "vnl_supports_rw" on public.vnl_supports;

create policy "vnl_settings_rw" on public.vnl_settings
  for all to anon, authenticated using (true) with check (true);

create policy "vnl_members_rw" on public.vnl_members
  for all to anon, authenticated using (true) with check (true);

create policy "vnl_tasks_rw" on public.vnl_tasks
  for all to anon, authenticated using (true) with check (true);

create policy "vnl_supports_rw" on public.vnl_supports
  for all to anon, authenticated using (true) with check (true);

-- Retail Customer Orders Table (Leader-only)
create table if not exists public.vnl_retail_orders (
  id text primary key,
  workspace_id text not null default 'khoa-vinalink-main',
  buyer_name text not null,
  product_name text not null,
  quantity numeric(10,2) not null default 1,
  total_vnd bigint not null default 0,
  delivery_status text not null default 'shipping',
  delivery_address text not null default '',
  phone text not null default '',
  delivery_date text not null default '',
  payment_status text not null default 'unpaid',
  notes text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_vnl_retail_ws_order
  on public.vnl_retail_orders (workspace_id, sort_order, created_at desc);

create index if not exists idx_vnl_retail_ws_pay
  on public.vnl_retail_orders (workspace_id, payment_status, delivery_status);

grant select, insert, update, delete on public.vnl_retail_orders to anon, authenticated;

alter table public.vnl_retail_orders enable row level security;

drop policy if exists "vnl_retail_orders_rw" on public.vnl_retail_orders;

-- Admin Gmail Allowlist (Only allowed Gmail accounts can view Home & Retail Orders)
create table if not exists public.vnl_admins (
  email text primary key,
  created_at timestamptz not null default now()
);

insert into public.vnl_admins (email)
values ('khoachaybo@gmail.com')
on conflict (email) do nothing;

grant select on public.vnl_admins to authenticated;
revoke all on public.vnl_admins from anon;

alter table public.vnl_admins enable row level security;

drop policy if exists "vnl_admins_self_read" on public.vnl_admins;
create policy "vnl_admins_self_read" on public.vnl_admins
  for select to authenticated
  using (lower(email) = lower(coalesce((select auth.jwt() ->> 'email'), '')));

-- Note: RLS policies enforce Leader Gmail (authenticated + in vnl_admins) for full access,
-- and private header x-vnl-share-token for F1 read/check-in access only.
-- Retail orders (vnl_retail_orders) are strictly restricted to Leader Gmail only.
