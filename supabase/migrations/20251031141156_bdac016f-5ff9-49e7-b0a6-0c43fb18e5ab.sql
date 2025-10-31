-- Create products table
CREATE TABLE public.products (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  product_name TEXT NOT NULL,
  shg_id UUID REFERENCES public.shgs(id) ON DELETE CASCADE,
  shg_name TEXT NOT NULL,
  description TEXT,
  category TEXT NOT NULL,
  zone TEXT NOT NULL,
  ward TEXT NOT NULL,
  price NUMERIC NOT NULL,
  weight TEXT,
  unit TEXT,
  features TEXT[],
  region_specialty TEXT,
  gi_tag BOOLEAN DEFAULT false,
  gi_tag_details TEXT,
  certifications TEXT[],
  image_url_1 TEXT,
  image_url_2 TEXT,
  image_url_3 TEXT,
  contact_person TEXT,
  contact_number TEXT NOT NULL,
  email TEXT,
  available_stock INTEGER DEFAULT 0,
  minimum_order_quantity INTEGER DEFAULT 1,
  is_active BOOLEAN DEFAULT true,
  rating NUMERIC DEFAULT 0,
  total_orders INTEGER DEFAULT 0,
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create storage bucket for product images
INSERT INTO storage.buckets (id, name, public) 
VALUES ('product-images', 'product-images', true);

-- Enable RLS on products table
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

-- Products readable by everyone
CREATE POLICY "Products readable by everyone"
ON public.products
FOR SELECT
USING (true);

-- Products insertable by authorized staff
CREATE POLICY "Products insertable by authorized staff"
ON public.products
FOR INSERT
WITH CHECK (
  has_role(auth.uid(), 'ADMIN'::app_role) OR
  has_role(auth.uid(), 'PROJECT_MANAGER'::app_role) OR
  has_role(auth.uid(), 'WARD_COORDINATOR'::app_role) OR
  has_role(auth.uid(), 'CRP'::app_role)
);

-- Products updatable by authorized staff
CREATE POLICY "Products updatable by authorized staff"
ON public.products
FOR UPDATE
USING (
  has_role(auth.uid(), 'ADMIN'::app_role) OR
  has_role(auth.uid(), 'PROJECT_MANAGER'::app_role) OR
  has_role(auth.uid(), 'WARD_COORDINATOR'::app_role) OR
  has_role(auth.uid(), 'CRP'::app_role)
);

-- Products deletable by admins only
CREATE POLICY "Products deletable by admins"
ON public.products
FOR DELETE
USING (has_role(auth.uid(), 'ADMIN'::app_role));

-- Storage policies for product images
CREATE POLICY "Product images readable by everyone"
ON storage.objects
FOR SELECT
USING (bucket_id = 'product-images');

CREATE POLICY "Authorized staff can upload product images"
ON storage.objects
FOR INSERT
WITH CHECK (
  bucket_id = 'product-images' AND
  (
    has_role(auth.uid(), 'ADMIN'::app_role) OR
    has_role(auth.uid(), 'PROJECT_MANAGER'::app_role) OR
    has_role(auth.uid(), 'WARD_COORDINATOR'::app_role) OR
    has_role(auth.uid(), 'CRP'::app_role)
  )
);

CREATE POLICY "Authorized staff can update product images"
ON storage.objects
FOR UPDATE
USING (
  bucket_id = 'product-images' AND
  (
    has_role(auth.uid(), 'ADMIN'::app_role) OR
    has_role(auth.uid(), 'PROJECT_MANAGER'::app_role) OR
    has_role(auth.uid(), 'WARD_COORDINATOR'::app_role) OR
    has_role(auth.uid(), 'CRP'::app_role)
  )
);

CREATE POLICY "Authorized staff can delete product images"
ON storage.objects
FOR DELETE
USING (
  bucket_id = 'product-images' AND
  (
    has_role(auth.uid(), 'ADMIN'::app_role) OR
    has_role(auth.uid(), 'PROJECT_MANAGER'::app_role)
  )
);

-- Create trigger for updated_at
CREATE TRIGGER update_products_updated_at
BEFORE UPDATE ON public.products
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Create index for better query performance
CREATE INDEX idx_products_zone_ward ON public.products(zone, ward);
CREATE INDEX idx_products_category ON public.products(category);
CREATE INDEX idx_products_shg_id ON public.products(shg_id);