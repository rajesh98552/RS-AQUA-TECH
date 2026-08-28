-- RS AQUA TECH production database foundation.
-- Run in Supabase SQL Editor, then create an authenticated owner user.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  role text not null default 'owner' check (role in ('owner','admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text,
  description text,
  features jsonb not null default '[]'::jsonb,
  image_url text,
  price numeric(12,2) not null default 0 check (price >= 0),
  stock_quantity integer not null default 0 check (stock_quantity >= 0),
  low_stock_threshold integer not null default 5 check (low_stock_threshold >= 0),
  is_available boolean not null default true,
  is_archived boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.customers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  mobile text not null unique,
  whatsapp text,
  address text,
  customer_since date not null default current_date,
  tags text[] not null default '{}',
  private_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.service_bookings (
  id uuid primary key default gen_random_uuid(),
  reference_no text not null unique default ('RS-S-' || upper(substr(replace(gen_random_uuid()::text,'-',''),1,8))),
  customer_id uuid references public.customers(id),
  name text not null,
  mobile text not null,
  address text not null,
  service_type text not null,
  preferred_date date not null,
  preferred_time time not null,
  message text,
  status text not null default 'New' check (status in ('New','Confirmed','Assigned','In Progress','Completed','Cancelled')),
  technician_id uuid,
  created_at timestamptz not null default now()
);

create table if not exists public.machine_orders (
  id uuid primary key default gen_random_uuid(),
  order_no text not null unique default ('RS-O-' || upper(substr(replace(gen_random_uuid()::text,'-',''),1,8))),
  customer_id uuid references public.customers(id),
  customer_name text not null,
  mobile text not null,
  address text not null,
  payment_method text not null check (payment_method in ('COD','UPI')),
  payment_status text not null default 'PAYMENT PENDING' check (payment_status in ('PAYMENT PENDING','PAYMENT SUBMITTED','PAYMENT VERIFIED','PAYMENT REJECTED','REFUND PENDING','REFUNDED')),
  order_status text not null default 'New' check (order_status in ('New','Pending','Confirmed','Preparing','Delivered','Cancelled')),
  subtotal numeric(12,2) not null default 0,
  total numeric(12,2) not null default 0,
  message text,
  created_at timestamptz not null default now()
);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.machine_orders(id) on delete cascade,
  product_id uuid not null references public.products(id),
  product_name text not null,
  unit_price numeric(12,2) not null,
  quantity integer not null check (quantity > 0),
  line_total numeric(12,2) not null
);

create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  order_id uuid references public.machine_orders(id),
  customer_id uuid references public.customers(id),
  amount numeric(12,2) not null check (amount >= 0),
  method text not null,
  status text not null default 'Pending',
  utr text,
  payment_date date,
  proof_url text,
  verified_by uuid references auth.users(id),
  verified_at timestamptz,
  notes text,
  created_at timestamptz not null default now(),
  unique(utr)
);

create table if not exists public.service_records (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references public.customers(id),
  booking_id uuid references public.service_bookings(id),
  service_date date not null default current_date,
  service_type text not null,
  technician text,
  complaint text,
  work_done text,
  parts jsonb not null default '[]'::jsonb,
  service_charge numeric(12,2) not null default 0,
  total_amount numeric(12,2) not null default 0,
  next_service_date date,
  notes text,
  created_at timestamptz not null default now()
);

create table if not exists public.technicians (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  mobile text,
  status text not null default 'Active',
  specialization text,
  notes text,
  created_at timestamptz not null default now()
);

create table if not exists public.complaints (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid references public.customers(id),
  complaint text not null,
  status text not null default 'Open' check (status in ('Open','In Progress','Resolved')),
  action_taken text,
  technician_id uuid references public.technicians(id),
  resolution text,
  notes text,
  created_at timestamptz not null default now(),
  resolved_at timestamptz
);

create table if not exists public.stock_movements (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id),
  quantity integer not null,
  reason text not null,
  reference text,
  notes text,
  created_at timestamptz not null default now(),
  created_by uuid references auth.users(id)
);

create table if not exists public.expenses (
  id uuid primary key default gen_random_uuid(),
  date date not null default current_date,
  category text not null,
  description text,
  amount numeric(12,2) not null check (amount >= 0),
  notes text,
  created_at timestamptz not null default now()
);

create table if not exists public.invoices (
  id uuid primary key default gen_random_uuid(),
  invoice_no text not null unique default ('RS-I-' || upper(substr(replace(gen_random_uuid()::text,'-',''),1,8))),
  customer_id uuid references public.customers(id),
  snapshot jsonb not null default '{}'::jsonb,
  total numeric(12,2) not null default 0,
  payment_status text not null default 'Pending',
  created_at timestamptz not null default now()
);

create table if not exists public.quotations (
  id uuid primary key default gen_random_uuid(),
  quotation_no text not null unique default ('RS-Q-' || upper(substr(replace(gen_random_uuid()::text,'-',''),1,8))),
  customer_id uuid references public.customers(id),
  snapshot jsonb not null default '{}'::jsonb,
  total numeric(12,2) not null default 0,
  valid_until date,
  created_at timestamptz not null default now()
);

create table if not exists public.follow_ups (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid references public.customers(id),
  due_date date not null,
  type text not null,
  notes text,
  status text not null default 'Pending',
  created_at timestamptz not null default now()
);

create table if not exists public.warranties (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid references public.customers(id),
  machine_brand text,
  model text,
  serial_number text,
  warranty_start date,
  warranty_end date,
  status text not null default 'Active',
  created_at timestamptz not null default now()
);

create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  type text not null,
  title text not null,
  message text,
  related_id uuid,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.website_settings (
  id integer primary key default 1 check (id=1),
  business_name text not null default 'RS AQUA TECH',
  owner_name text not null default 'RAJESH R',
  phone text not null default '8344264910',
  whatsapp text not null default '8344264910',
  address text not null default 'No.25, Sundrambal Nagar, Acharya Complex, Velayuthampalayam, Karur - 639117',
  tagline text not null default 'ASSURING PURITY',
  logo_url text,
  hero_text text default 'Pure Water. Better Living.',
  hero_image_url text
);

create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  action text not null,
  record_type text,
  record_id uuid,
  details jsonb,
  user_id uuid references auth.users(id),
  created_at timestamptz not null default now()
);

-- Owner role helper.
create or replace function public.is_owner()
returns boolean language sql stable security definer set search_path = public
as $$ select exists(select 1 from public.profiles p where p.id=auth.uid() and p.role in ('owner','admin')); $$;

-- Server-side order creation: fetches current DB price and does not trust client price.
create or replace function public.create_machine_order(
  p_customer_name text,
  p_mobile text,
  p_address text,
  p_payment_method text,
  p_message text,
  p_product_id uuid,
  p_quantity integer,
  p_total numeric
) returns jsonb
language plpgsql security definer set search_path = public
as $$
declare
  v_product products%rowtype;
  v_order machine_orders%rowtype;
  v_total numeric(12,2);
begin
  if p_quantity <= 0 then raise exception 'Quantity must be positive'; end if;
  if p_payment_method not in ('COD','UPI') then raise exception 'Invalid payment method'; end if;
  select * into v_product from public.products where id=p_product_id and is_archived=false and is_available=true for update;
  if not found then raise exception 'Product is unavailable'; end if;
  if v_product.stock_quantity < p_quantity then raise exception 'Insufficient stock'; end if;
  v_total := v_product.price * p_quantity;
  insert into public.machine_orders(customer_name,mobile,address,payment_method,subtotal,total,message)
  values(p_customer_name,p_mobile,p_address,p_payment_method,v_total,v_total,p_message)
  returning * into v_order;
  insert into public.order_items(order_id,product_id,product_name,unit_price,quantity,line_total)
  values(v_order.id,v_product.id,v_product.name,v_product.price,p_quantity,v_total);
  -- Stock is reserved/deducted at order creation in this foundation.
  update public.products set stock_quantity=stock_quantity-p_quantity,updated_at=now() where id=v_product.id;
  insert into public.stock_movements(product_id,quantity,reason,reference) values(v_product.id,-p_quantity,'Machine Sale',v_order.order_no);
  insert into public.notifications(type,title,message,related_id) values('New Machine Order','New machine order',v_order.order_no || ' • ' || p_customer_name,v_order.id);
  return jsonb_build_object('order_no',v_order.order_no,'total',v_total);
end $$;

-- Basic RLS: public can read only public product fields; owner can manage private tables.
alter table public.profiles enable row level security;
alter table public.products enable row level security;
alter table public.customers enable row level security;
alter table public.service_bookings enable row level security;
alter table public.machine_orders enable row level security;
alter table public.order_items enable row level security;
alter table public.payments enable row level security;
alter table public.service_records enable row level security;
alter table public.technicians enable row level security;
alter table public.complaints enable row level security;
alter table public.stock_movements enable row level security;
alter table public.expenses enable row level security;
alter table public.invoices enable row level security;
alter table public.quotations enable row level security;
alter table public.follow_ups enable row level security;
alter table public.warranties enable row level security;
alter table public.notifications enable row level security;
alter table public.website_settings enable row level security;
alter table public.audit_logs enable row level security;

create policy "public products read" on public.products for select using (is_archived=false and is_available=true);
create policy "owner products all" on public.products for all using (public.is_owner()) with check (public.is_owner());

create policy "owner profiles" on public.profiles for select using (auth.uid()=id or public.is_owner());

create policy "public booking insert" on public.service_bookings for insert with check (true);
create policy "owner booking select" on public.service_bookings for select using (public.is_owner());
create policy "owner booking update" on public.service_bookings for update using (public.is_owner()) with check (public.is_owner());

create policy "owner customers all" on public.customers for all using (public.is_owner()) with check (public.is_owner());
create policy "owner orders all" on public.machine_orders for all using (public.is_owner()) with check (public.is_owner());
create policy "owner order items all" on public.order_items for all using (public.is_owner()) with check (public.is_owner());
create policy "owner payments all" on public.payments for all using (public.is_owner()) with check (public.is_owner());
create policy "owner services all" on public.service_records for all using (public.is_owner()) with check (public.is_owner());
create policy "owner technicians all" on public.technicians for all using (public.is_owner()) with check (public.is_owner());
create policy "owner complaints all" on public.complaints for all using (public.is_owner()) with check (public.is_owner());
create policy "owner stock all" on public.stock_movements for all using (public.is_owner()) with check (public.is_owner());
create policy "owner expenses all" on public.expenses for all using (public.is_owner()) with check (public.is_owner());
create policy "owner invoices all" on public.invoices for all using (public.is_owner()) with check (public.is_owner());
create policy "owner quotations all" on public.quotations for all using (public.is_owner()) with check (public.is_owner());
create policy "owner followups all" on public.follow_ups for all using (public.is_owner()) with check (public.is_owner());
create policy "owner warranties all" on public.warranties for all using (public.is_owner()) with check (public.is_owner());
create policy "owner notifications all" on public.notifications for all using (public.is_owner()) with check (public.is_owner());
create policy "public website settings read" on public.website_settings for select using (true);
create policy "owner website settings all" on public.website_settings for all using (public.is_owner()) with check (public.is_owner());
create policy "owner audit all" on public.audit_logs for all using (public.is_owner()) with check (public.is_owner());

insert into public.website_settings(id) values(1) on conflict (id) do nothing;

-- IMPORTANT:
-- 1) Create an owner user in Supabase Auth.
-- 2) Insert that user's UUID into public.profiles with role='owner'.
-- 3) Add storage policies/bucket for media after creating a private/public media bucket.
-- 4) WhatsApp Cloud API must be implemented in a server-side Edge Function; never put its token in VITE_ variables.
