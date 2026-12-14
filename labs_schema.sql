-- ============================================================================
-- UIKEY LABS — Stealth Supabase Schema (labs_schema.sql)
-- Prefix: labs_* (isolated cleanly alongside leads_* and pulse_* tables)
-- Security: ROW LEVEL SECURITY enabled on ALL tables with ZERO public/anon
--           policies. All reads/writes occur strictly via server-side
--           SUPABASE_SERVICE_ROLE_KEY in Next.js Server Actions & /api/* routes.
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. Clients Table
CREATE TABLE IF NOT EXISTS public.labs_clients (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  business_name TEXT,
  phone TEXT,
  city TEXT,
  password_hash TEXT NOT NULL,
  encrypted_metadata TEXT, -- AES-256-GCM encrypted payload
  role TEXT NOT NULL DEFAULT 'client' CHECK (role IN ('client', 'admin')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Inquiries Table
CREATE TABLE IF NOT EXISTS public.labs_inquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  email TEXT,
  phone TEXT NOT NULL,
  business_name TEXT,
  city TEXT,
  industry TEXT,
  package_interest TEXT,
  message TEXT,
  encrypted_metadata TEXT,
  source_ip_hash TEXT,
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'qualified', 'closed')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Project Orders Table
CREATE TABLE IF NOT EXISTS public.labs_project_orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id UUID REFERENCES public.labs_clients(id) ON DELETE SET NULL,
  order_code TEXT UNIQUE NOT NULL,
  client_name TEXT NOT NULL DEFAULT 'Client',
  client_email TEXT,
  client_phone TEXT NOT NULL DEFAULT 'Not Provided',
  business_name TEXT NOT NULL DEFAULT 'Individual',
  contact_phone TEXT NOT NULL,
  contact_email TEXT,
  notes TEXT,
  package_tier TEXT NOT NULL CHECK (package_tier IN ('starter', 'growth', 'pro', 'kit', 'custom')),
  total_inr INTEGER NOT NULL CHECK (total_inr > 0),
  advance_inr INTEGER NOT NULL CHECK (advance_inr >= 0),
  status TEXT NOT NULL DEFAULT 'pending_advance' CHECK (
    status IN ('pending_advance', 'in_progress', 'staging_review', 'completed', 'cancelled')
  ),
  staging_url TEXT,
  encrypted_notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Payments & UTR Submissions Table
CREATE TABLE IF NOT EXISTS public.labs_payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID REFERENCES public.labs_project_orders(id) ON DELETE CASCADE,
  client_id UUID REFERENCES public.labs_clients(id) ON DELETE SET NULL,
  amount_inr INTEGER NOT NULL CHECK (amount_inr > 0),
  milestone TEXT NOT NULL CHECK (milestone IN ('advance_50', 'final_50', 'full', 'kit')),
  utr_reference TEXT NOT NULL,
  payer_vpa_masked TEXT,
  encrypted_metadata TEXT,
  verification_status TEXT NOT NULL DEFAULT 'pending' CHECK (
    verification_status IN ('pending', 'verified', 'rejected')
  ),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  verified_at TIMESTAMPTZ
);

-- Ensure all required columns exist even if tables were created earlier
ALTER TABLE public.labs_clients
  ADD COLUMN IF NOT EXISTS email TEXT,
  ADD COLUMN IF NOT EXISTS full_name TEXT,
  ADD COLUMN IF NOT EXISTS business_name TEXT,
  ADD COLUMN IF NOT EXISTS phone TEXT,
  ADD COLUMN IF NOT EXISTS city TEXT,
  ADD COLUMN IF NOT EXISTS password_hash TEXT,
  ADD COLUMN IF NOT EXISTS encrypted_metadata TEXT,
  ADD COLUMN IF NOT EXISTS role TEXT NOT NULL DEFAULT 'client',
  ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW();

ALTER TABLE public.labs_inquiries
  ADD COLUMN IF NOT EXISTS full_name TEXT,
  ADD COLUMN IF NOT EXISTS email TEXT,
  ADD COLUMN IF NOT EXISTS phone TEXT,
  ADD COLUMN IF NOT EXISTS business_name TEXT,
  ADD COLUMN IF NOT EXISTS city TEXT,
  ADD COLUMN IF NOT EXISTS industry TEXT,
  ADD COLUMN IF NOT EXISTS package_interest TEXT,
  ADD COLUMN IF NOT EXISTS message TEXT,
  ADD COLUMN IF NOT EXISTS encrypted_metadata TEXT,
  ADD COLUMN IF NOT EXISTS source_ip_hash TEXT,
  ADD COLUMN IF NOT EXISTS status TEXT NOT NULL DEFAULT 'new',
  ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ NOT NULL DEFAULT NOW();

ALTER TABLE public.labs_project_orders
  ADD COLUMN IF NOT EXISTS client_id UUID,
  ADD COLUMN IF NOT EXISTS order_code TEXT,
  ADD COLUMN IF NOT EXISTS client_name TEXT,
  ADD COLUMN IF NOT EXISTS client_email TEXT,
  ADD COLUMN IF NOT EXISTS client_phone TEXT,
  ADD COLUMN IF NOT EXISTS business_name TEXT,
  ADD COLUMN IF NOT EXISTS notes TEXT,
  ADD COLUMN IF NOT EXISTS contact_phone TEXT,
  ADD COLUMN IF NOT EXISTS contact_email TEXT,
  ADD COLUMN IF NOT EXISTS package_tier TEXT,
  ADD COLUMN IF NOT EXISTS total_inr INTEGER,
  ADD COLUMN IF NOT EXISTS advance_inr INTEGER,
  ADD COLUMN IF NOT EXISTS status TEXT NOT NULL DEFAULT 'pending_advance',
  ADD COLUMN IF NOT EXISTS staging_url TEXT,
  ADD COLUMN IF NOT EXISTS encrypted_notes TEXT,
  ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW();

ALTER TABLE public.labs_payments
  ADD COLUMN IF NOT EXISTS order_id UUID,
  ADD COLUMN IF NOT EXISTS client_id UUID,
  ADD COLUMN IF NOT EXISTS amount_inr INTEGER,
  ADD COLUMN IF NOT EXISTS milestone TEXT,
  ADD COLUMN IF NOT EXISTS utr_reference TEXT,
  ADD COLUMN IF NOT EXISTS payer_vpa_masked TEXT,
  ADD COLUMN IF NOT EXISTS encrypted_metadata TEXT,
  ADD COLUMN IF NOT EXISTS verification_status TEXT NOT NULL DEFAULT 'pending',
  ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  ADD COLUMN IF NOT EXISTS verified_at TIMESTAMPTZ;

-- Indexes for fast server-side lookups
CREATE INDEX IF NOT EXISTS idx_labs_clients_email ON public.labs_clients(email);
CREATE INDEX IF NOT EXISTS idx_labs_inquiries_created ON public.labs_inquiries(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_labs_orders_code ON public.labs_project_orders(order_code);
CREATE INDEX IF NOT EXISTS idx_labs_payments_utr ON public.labs_payments(utr_reference);
CREATE UNIQUE INDEX IF NOT EXISTS idx_labs_payments_utr_number_unique
  ON public.labs_payments(utr_number)
  WHERE utr_number IS NOT NULL;

-- Strict Row Level Security (ZERO anonymous/public access)
ALTER TABLE public.labs_clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.labs_inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.labs_project_orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.labs_payments ENABLE ROW LEVEL SECURITY;

-- Force RLS even for table owners unless bypassed by service_role
ALTER TABLE public.labs_clients FORCE ROW LEVEL SECURITY;
ALTER TABLE public.labs_inquiries FORCE ROW LEVEL SECURITY;
ALTER TABLE public.labs_project_orders FORCE ROW LEVEL SECURITY;
ALTER TABLE public.labs_payments FORCE ROW LEVEL SECURITY;

-- 5. Gateway Checkout Orders Table (Razorpay INR & PayPal USD)
CREATE TABLE IF NOT EXISTS public.labs_orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_code TEXT UNIQUE NOT NULL,
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  tier TEXT NOT NULL,
  currency TEXT NOT NULL CHECK (currency IN ('INR', 'USD')),
  amount NUMERIC(12, 2) NOT NULL CHECK (amount > 0),
  gateway TEXT NOT NULL CHECK (gateway IN ('razorpay', 'paypal', 'upi')),
  gateway_order_id TEXT,
  gateway_payment_id TEXT,
  status TEXT NOT NULL DEFAULT 'created' CHECK (status IN ('created', 'paid', 'failed', 'refunded')),
  customer_name TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  business_name TEXT NOT NULL,
  service_description TEXT NOT NULL,
  note TEXT,
  encrypted_metadata TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  paid_at TIMESTAMPTZ
);

ALTER TABLE public.labs_orders ADD COLUMN IF NOT EXISTS note TEXT;
ALTER TABLE public.labs_orders ADD COLUMN IF NOT EXISTS user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL;

-- 6. Idempotent Webhook Events Log
CREATE TABLE IF NOT EXISTS public.labs_webhook_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  gateway TEXT NOT NULL CHECK (gateway IN ('razorpay', 'paypal')),
  event_id TEXT NOT NULL,
  event_type TEXT NOT NULL,
  gateway_order_id TEXT,
  gateway_payment_id TEXT,
  processed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (gateway, event_id)
);

CREATE INDEX IF NOT EXISTS idx_labs_orders_order_code ON public.labs_orders(order_code);
CREATE INDEX IF NOT EXISTS idx_labs_orders_gateway_order_id ON public.labs_orders(gateway_order_id);
CREATE UNIQUE INDEX IF NOT EXISTS idx_labs_orders_gateway_payment_id ON public.labs_orders(gateway_payment_id) WHERE gateway_payment_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_labs_orders_customer_email ON public.labs_orders(customer_email);
CREATE INDEX IF NOT EXISTS idx_labs_webhook_events_lookup ON public.labs_webhook_events(gateway, event_id);

ALTER TABLE public.labs_orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.labs_webhook_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.labs_orders FORCE ROW LEVEL SECURITY;
ALTER TABLE public.labs_webhook_events FORCE ROW LEVEL SECURITY;

-- Revoke all default privileges from anon and authenticated roles
REVOKE ALL ON public.labs_clients FROM anon, authenticated;
REVOKE ALL ON public.labs_inquiries FROM anon, authenticated;
REVOKE ALL ON public.labs_project_orders FROM anon, authenticated;
REVOKE ALL ON public.labs_payments FROM anon, authenticated;
REVOKE ALL ON public.labs_orders FROM anon, authenticated;
REVOKE ALL ON public.labs_webhook_events FROM anon, authenticated;

GRANT SELECT ON public.labs_orders TO authenticated;

DROP POLICY IF EXISTS "Users can view own orders" ON public.labs_orders;
CREATE POLICY "Users can view own orders"
  ON public.labs_orders
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);
