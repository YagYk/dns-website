-- Supabase Schema for DNS Wholesale

-- 1. Create Products Table
CREATE TABLE products (
  id text PRIMARY KEY,
  name text NOT NULL,
  brand text NOT NULL,
  category text NOT NULL,
  unit text NOT NULL,
  stock integer NOT NULL DEFAULT 0,
  hsn text,
  gst integer NOT NULL DEFAULT 18,
  description text,
  tags text[],
  origin text DEFAULT 'India',
  image_url text DEFAULT '/placeholder-product.jpg',
  active boolean DEFAULT true,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Create Analytics Table
CREATE TABLE analytics (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id text REFERENCES products(id) ON DELETE CASCADE,
  clicks integer DEFAULT 0,
  last_clicked timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Create Restock Requests Table (Phase 3)
CREATE TABLE restock_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id text REFERENCES products(id) ON DELETE CASCADE,
  whatsapp_number text NOT NULL,
  fulfilled boolean DEFAULT false,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. Set up Row Level Security (RLS)
-- Allow public read access to active products
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public read access to products" ON products FOR SELECT USING (active = true);
CREATE POLICY "Allow public insert to products" ON products FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update to products" ON products FOR UPDATE USING (true);

-- Allow public to increment clicks on analytics
ALTER TABLE analytics ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public insert to analytics" ON analytics FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update to analytics" ON analytics FOR UPDATE USING (true);
CREATE POLICY "Allow public read to analytics" ON analytics FOR SELECT USING (true);

-- Allow public to insert restock requests
ALTER TABLE restock_requests ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public insert to restock_requests" ON restock_requests FOR INSERT WITH CHECK (true);
-- Allow public (or admin) to read/update (in reality we'd restrict this, but keeping it simple for now)
CREATE POLICY "Allow public read to restock_requests" ON restock_requests FOR SELECT USING (true);
CREATE POLICY "Allow public update to restock_requests" ON restock_requests FOR UPDATE USING (true);


-- 5. Create Storage Bucket for Images (this might require running manually in the Supabase UI depending on SQL runner permissions)
-- insert into storage.buckets (id, name, public) values ('product-images', 'product-images', true);
-- create policy "Public Access" on storage.objects for select using ( bucket_id = 'product-images' );
-- create policy "Authenticated Insert" on storage.objects for insert with check ( bucket_id = 'product-images' );
-- create policy "Authenticated Update" on storage.objects for update using ( bucket_id = 'product-images' );
-- create policy "Authenticated Delete" on storage.objects for delete using ( bucket_id = 'product-images' );
