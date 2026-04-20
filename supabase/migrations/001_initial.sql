-- ============================================================
-- 美ら海TRIPドライブナビ 初期スキーマ
-- ============================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================
-- SPOTS（観光スポット）
-- ============================================================
CREATE TABLE spots (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  name_en TEXT,
  description TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('beach', 'nature', 'food', 'culture', 'activity', 'view')),
  lat DOUBLE PRECISION NOT NULL,
  lng DOUBLE PRECISION NOT NULL,
  address TEXT,
  phone TEXT,
  hours TEXT,
  fee TEXT,
  image_url TEXT,
  tags TEXT[] DEFAULT '{}',
  area TEXT NOT NULL CHECK (area IN ('north', 'central', 'south', 'island')),
  rating NUMERIC(2,1) DEFAULT 0,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- COURSES（ドライブコース）
-- ============================================================
CREATE TABLE courses (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('classic', 'scenic', 'gourmet', 'family')),
  duration_min INTEGER NOT NULL,
  distance_km NUMERIC(5,1),
  image_url TEXT,
  spots UUID[] DEFAULT '{}',
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- OPTION_ITEMS（オプション品）
-- ============================================================
CREATE TABLE option_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  description TEXT,
  category TEXT NOT NULL CHECK (category IN ('cooling', 'baby', 'outdoor', 'gadget', 'car', 'other')),
  price INTEGER NOT NULL,
  image_url TEXT,
  in_stock BOOLEAN DEFAULT TRUE,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- RENTALS（レンタル利用者）
-- ============================================================
CREATE TABLE rentals (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  qr_code TEXT UNIQUE NOT NULL,
  customer_name TEXT,
  is_repeater BOOLEAN DEFAULT FALSE,
  car_model TEXT,
  rental_start DATE,
  rental_end DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- ORDERS（オプション品注文）
-- ============================================================
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  rental_id UUID REFERENCES rentals(id),
  items JSONB NOT NULL DEFAULT '[]',
  subtotal INTEGER NOT NULL DEFAULT 0,
  discount INTEGER NOT NULL DEFAULT 0,
  total INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL CHECK (status IN ('pending', 'confirmed', 'delivered', 'cancelled')) DEFAULT 'pending',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- CHAT_MESSAGES
-- ============================================================
CREATE TABLE chat_messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  rental_id UUID REFERENCES rentals(id),
  sender TEXT NOT NULL CHECK (sender IN ('customer', 'staff')),
  message TEXT NOT NULL,
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- INDEXES
-- ============================================================
CREATE INDEX idx_spots_category ON spots(category);
CREATE INDEX idx_spots_area ON spots(area);
CREATE INDEX idx_option_items_category ON option_items(category);
CREATE INDEX idx_orders_rental_id ON orders(rental_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_chat_messages_rental_id ON chat_messages(rental_id);
CREATE INDEX idx_chat_messages_created_at ON chat_messages(created_at DESC);

-- ============================================================
-- RLS (全SELECTオープン、INSERT/UPDATEもオープン - MVP)
-- ============================================================
ALTER TABLE spots ENABLE ROW LEVEL SECURITY;
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE option_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE rentals ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "spots_read" ON spots FOR SELECT USING (true);
CREATE POLICY "courses_read" ON courses FOR SELECT USING (true);
CREATE POLICY "option_items_read" ON option_items FOR SELECT USING (true);
CREATE POLICY "rentals_all" ON rentals FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "orders_all" ON orders FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "chat_all" ON chat_messages FOR ALL USING (true) WITH CHECK (true);

-- ============================================================
-- Realtime（チャット用）
-- ============================================================
ALTER PUBLICATION supabase_realtime ADD TABLE chat_messages;
