CREATE TABLE permits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  permit_id TEXT UNIQUE NOT NULL,
  permit_url TEXT,
  status TEXT,
  raw_data JSONB,
  structured_data JSONB,
  enriched_entities JSONB,
  lead_score FLOAT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE buyer_ecosystem (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  vertical TEXT NOT NULL,
  name TEXT NOT NULL,
  specialty TEXT,
  phone TEXT,
  email TEXT,
  address TEXT,
  lat FLOAT,
  lng FLOAT,
  license_info JSONB,
  confidence_score FLOAT DEFAULT 0.7,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE sales_pipeline (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  permit_id UUID REFERENCES permits(id),
  buyer_id UUID REFERENCES buyer_ecosystem(id),
  product_type TEXT,
  email_sent_at TIMESTAMPTZ,
  opened BOOLEAN DEFAULT FALSE,
  clicked BOOLEAN DEFAULT FALSE,
  replied BOOLEAN DEFAULT FALSE,
  status TEXT DEFAULT 'pending'
);
