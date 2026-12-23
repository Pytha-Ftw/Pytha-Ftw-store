-- Run in Supabase SQL Editor. Review before production.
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
create policy "Customers can read own orders" on public.orders for select using (auth.uid() = user_id);
create policy "Customers can create own orders" on public.orders for insert with check (auth.uid() = user_id);
-- Do not allow customers to update payment_status or invoice_number.
-- Add a secure admin-only Edge Function/dashboard to mark payment as paid
-- and issue invoices. Do not expose service-role keys in config.js.
-- For phone+password without OTP, configure Supabase Auth phone/email settings
-- deliberately. This starter maps a mobile number to a synthetic email; this
-- is a convenience login alias, NOT proof of phone ownership.
