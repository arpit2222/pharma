-- UP FSDA Pharmacy Compliance Portal — Supabase Schema
-- Circular Reference: FSDA/OC/2026-27/3208 (Effective Nov 1, 2026)
-- Multi-store SaaS-ready schema with Row-Level Security (RLS)

create extension if not exists "pgcrypto";

-- 1. Pharmacies (Store + Drug Licence + Registered Pharmacist Details)
create table if not exists public.pharmacies (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references auth.users(id) on delete set null,
  slug text unique not null,
  store_name text not null,
  store_name_hi text not null,
  store_type text not null check (store_type in ('retail', 'hospital')) default 'retail',
  hospital_name text,
  license_form_20 text not null,
  license_form_21 text not null,
  license_valid_upto date not null,
  license_holder_name text not null,
  address_line text not null,
  district text not null,
  state text not null default 'Uttar Pradesh',
  pincode text not null,
  phone text not null,
  whatsapp_number text not null,
  email text,
  operating_hours text not null default '08:00 AM – 10:30 PM (Open All Days)',
  pharmacist_name text not null,
  pharmacist_qualification text not null default 'B.Pharm',
  pharmacist_uppc_reg text not null,
  pharmacist_photo_url text,
  last_stock_updated_at timestamptz not null default now(),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_pharmacies_owner_id on public.pharmacies(owner_id);
create index if not exists idx_pharmacies_district on public.pharmacies(district);

-- 2. Medicines (Publicly viewable stock list + Hospital PTR/PTC pricing)
create table if not exists public.medicines (
  id uuid primary key default gen_random_uuid(),
  pharmacy_id uuid not null references public.pharmacies(id) on delete cascade,
  brand_name text not null,
  generic_name text not null,
  manufacturer text not null,
  category text not null,
  dosage_form text not null,
  pack_size text not null,
  schedule text not null check (schedule in ('OTC', 'H', 'H1', 'X')) default 'OTC',
  batch_number text not null,
  expiry_date text not null,
  stock_qty integer not null default 0 check (stock_qty >= 0),
  stock_status text not null check (stock_status in ('in_stock', 'low_stock', 'out_of_stock')) default 'in_stock',
  mrp numeric(10, 2) not null check (mrp >= 0),
  ptr numeric(10, 2) not null check (ptr >= 0), -- Price to Retailer (Procurement Price)
  ptc numeric(10, 2) not null check (ptc >= 0), -- Price to Consumer (Selling Price)
  updated_at timestamptz not null default now()
);

create index if not exists idx_medicines_pharmacy_id on public.medicines(pharmacy_id);
create index if not exists idx_medicines_stock_status on public.medicines(pharmacy_id, stock_status);

-- 3. Weekly Compliance Audit Logs (Immutable record for Drug Inspectors)
create table if not exists public.compliance_audit_logs (
  id uuid primary key default gen_random_uuid(),
  pharmacy_id uuid not null references public.pharmacies(id) on delete cascade,
  action_type text not null check (action_type in ('csv_upload', 'manual_update', 'profile_update', 'verification_check')),
  summary text not null,
  items_count integer not null default 0,
  performed_by text not null,
  created_at timestamptz not null default now()
);

create index if not exists idx_audit_logs_pharmacy_created
  on public.compliance_audit_logs(pharmacy_id, created_at desc);

-- 4. Row-Level Security (RLS)
alter table public.pharmacies enable row level security;
alter table public.medicines enable row level security;
alter table public.compliance_audit_logs enable row level security;

-- Public read policies (UP FSDA requires public access without login)
create policy "Public can view active pharmacies"
  on public.pharmacies for select
  using (is_active = true);

create policy "Public can view medicines of active pharmacies"
  on public.medicines for select
  using (
    exists (
      select 1 from public.pharmacies p
      where p.id = medicines.pharmacy_id and p.is_active = true
    )
  );

create policy "Public can view audit logs of active pharmacies"
  on public.compliance_audit_logs for select
  using (
    exists (
      select 1 from public.pharmacies p
      where p.id = compliance_audit_logs.pharmacy_id and p.is_active = true
    )
  );

-- Authenticated owner write policies (using (select auth.uid()) for optimal RLS plan)
create policy "Owners can manage their pharmacy"
  on public.pharmacies for all
  to authenticated
  using ((select auth.uid()) = owner_id)
  with check ((select auth.uid()) = owner_id);

create policy "Owners can manage their medicines"
  on public.medicines for all
  to authenticated
  using (
    exists (
      select 1 from public.pharmacies p
      where p.id = medicines.pharmacy_id and p.owner_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1 from public.pharmacies p
      where p.id = medicines.pharmacy_id and p.owner_id = (select auth.uid())
    )
  );

create policy "Owners can insert audit logs"
  on public.compliance_audit_logs for insert
  to authenticated
  with check (
    exists (
      select 1 from public.pharmacies p
      where p.id = compliance_audit_logs.pharmacy_id and p.owner_id = (select auth.uid())
    )
  );
