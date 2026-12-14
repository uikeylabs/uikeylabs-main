-- ============================================================================
-- UIKEY LABS — Orders & Webhook Idempotency Migration (Supabase / Postgres)
-- File: supabase/migrations/20261214_create_orders.sql
-- Security: Row Level Security (RLS) enabled & forced. ZERO public/anon/auth
--           policies. Only the server using SUPABASE_SERVICE_ROLE_KEY may
--           insert, update, or query orders.
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. Gateway Orders Table (Razorpay INR & PayPal USD)
CREATE TABLE IF NOT EXISTS public.labs_orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_code TEXT UNIQUE NOT NULL,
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

-- Safe idempotent column additions if table existed earlier
ALTER TABLE public.labs_orders ADD COLUMN IF NOT EXISTS note TEXT;

-- 2. Idempotent Webhook Events Log (prevents duplicate processing)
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

-- 3. Indexes (including unique index on gateway_payment_id to prevent duplicates)
CREATE INDEX IF NOT EXISTS idx_labs_orders_order_code ON public.labs_orders(order_code);
CREATE INDEX IF NOT EXISTS idx_labs_orders_gateway_order_id ON public.labs_orders(gateway_order_id);
CREATE UNIQUE INDEX IF NOT EXISTS idx_labs_orders_gateway_payment_id
  ON public.labs_orders(gateway_payment_id)
  WHERE gateway_payment_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_labs_orders_customer_email ON public.labs_orders(customer_email);
CREATE INDEX IF NOT EXISTS idx_labs_webhook_events_lookup ON public.labs_webhook_events(gateway, event_id);

-- 4. Strict Row Level Security (ONLY service_role bypasses RLS)
ALTER TABLE public.labs_orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.labs_webhook_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.labs_orders FORCE ROW LEVEL SECURITY;
ALTER TABLE public.labs_webhook_events FORCE ROW LEVEL SECURITY;

-- 5. Revoke all privileges from browser-exposed roles (anon & authenticated)
REVOKE ALL ON public.labs_orders FROM anon, authenticated;
REVOKE ALL ON public.labs_webhook_events FROM anon, authenticated;
