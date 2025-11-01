-- Secure storage buckets by requiring authentication
-- This prevents unauthenticated public access to library documents and product images

-- Drop existing public policies that allow unauthenticated access
DROP POLICY IF EXISTS "Library documents readable by everyone" ON storage.objects;
DROP POLICY IF EXISTS "Product images readable by everyone" ON storage.objects;

-- Require authentication for library documents (internal training materials)
CREATE POLICY "Library documents readable by authenticated users"
  ON storage.objects FOR SELECT
  USING (
    bucket_id = 'library-documents' AND 
    auth.role() = 'authenticated'
  );

-- Require authentication for product images (marketplace images)
CREATE POLICY "Product images readable by authenticated users"
  ON storage.objects FOR SELECT
  USING (
    bucket_id = 'product-images' AND 
    auth.role() = 'authenticated'
  );