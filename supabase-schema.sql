-- PYTHA FTW schema additions and secure customer-owned records.
create table if not exists public.customer_profiles (
 user_id uuid primary key references auth.users(id) on delete cascade,
 phone text not null unique,
 auth_email text not null unique,
 recovery_email text not null,
 full_name text,
 created_at timestamptz not null default now()
);
alter table public.customer_profiles enable row level security;
drop policy if exists "Customers can read own profile" on public.customer_profiles;
create policy "Customers can read own profile" on public.customer_profiles for select using (auth.uid() = user_id);
drop policy if exists "Customers can insert own profile" on public.customer_profiles;
create policy "Customers can insert own profile" on public.customer_profiles for insert with check (auth.uid() = user_id);
drop policy if exists "Customers can update own profile" on public.customer_profiles;
create policy "Customers can update own profile" on public.customer_profiles for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

create table if not exists public.orders (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 customer_name text not null,
 customer_phone text not null,
 items jsonb not null,
 total_amount numeric(12,2) not null check(total_amount >= 0),
 status text not null default 'whatsapp_pending',
 payment_status text not null default 'pending',
 invoice_number text unique,
 created_at timestamptz not null default now(),
 paid_at timestamptz
);
alter table public.orders enable row level security;
drop policy if exists "Customers can read own orders" on public.orders;
create policy "Customers can read own orders" on public.orders for select using (auth.uid() = user_id);
drop policy if exists "Customers can create own orders" on public.orders;
create policy "Customers can create own pending orders" on public.orders for insert with check (auth.uid() = user_id and payment_status = 'pending' and status = 'whatsapp_pending' and invoice_number is null and paid_at is null);
-- Do not grant customers UPDATE permission on payment_status, invoice_number, paid_at or status.
-- Configure Supabase Auth email confirmation OFF for this phone-alias/password approach.
-- Set SITE_URL, RESEND_API_KEY and SUPABASE_SERVICE_ROLE_KEY as Edge Function secrets.

-- Important: use a trusted admin/server-side workflow to update payment_status, paid_at, status and invoice_number after independently verifying payment. Customers must never be able to mark their own orders paid.
