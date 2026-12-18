-- Run this SQL in your Supabase SQL Editor.
create table if not exists public.orders (
 id uuid primary key default gen_random_uuid(),
 customer_name text not null,
 phone text not null,
 address text default '',
 notes text default '',
 fulfillment text not null default 'pickup',
 items jsonb not null default '[]'::jsonb,
 total numeric(10,2) not null default 0,
 status text not null default 'pending',
 created_at timestamptz not null default now()
);
alter table public.orders enable row level security;
-- The service-role key is used only by the server API. Never expose it in NEXT_PUBLIC variables.
-- Do not create public read/write policies for orders.
