-- Create library_resources table
CREATE TABLE public.library_resources (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  category TEXT NOT NULL,
  resource_type TEXT NOT NULL,
  file_url TEXT,
  video_url TEXT,
  external_link TEXT,
  thumbnail_url TEXT,
  file_size TEXT,
  duration TEXT,
  tags TEXT[],
  is_featured BOOLEAN DEFAULT false,
  downloads_count INTEGER DEFAULT 0,
  views_count INTEGER DEFAULT 0,
  uploaded_by UUID REFERENCES auth.users(id),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create storage bucket for library documents
INSERT INTO storage.buckets (id, name, public) 
VALUES ('library-documents', 'library-documents', true);

-- Enable RLS on library_resources table
ALTER TABLE public.library_resources ENABLE ROW LEVEL SECURITY;

-- Library resources readable by everyone
CREATE POLICY "Library resources readable by everyone"
ON public.library_resources
FOR SELECT
USING (is_active = true);

-- Library resources insertable by authorized staff
CREATE POLICY "Library resources insertable by authorized staff"
ON public.library_resources
FOR INSERT
WITH CHECK (
  has_role(auth.uid(), 'ADMIN'::app_role) OR
  has_role(auth.uid(), 'PROJECT_MANAGER'::app_role) OR
  has_role(auth.uid(), 'CITY_NODAL_OFFICER'::app_role)
);

-- Library resources updatable by authorized staff
CREATE POLICY "Library resources updatable by authorized staff"
ON public.library_resources
FOR UPDATE
USING (
  has_role(auth.uid(), 'ADMIN'::app_role) OR
  has_role(auth.uid(), 'PROJECT_MANAGER'::app_role) OR
  has_role(auth.uid(), 'CITY_NODAL_OFFICER'::app_role)
);

-- Library resources deletable by admins only
CREATE POLICY "Library resources deletable by admins"
ON public.library_resources
FOR DELETE
USING (has_role(auth.uid(), 'ADMIN'::app_role));

-- Storage policies for library documents
CREATE POLICY "Library documents readable by everyone"
ON storage.objects
FOR SELECT
USING (bucket_id = 'library-documents');

CREATE POLICY "Authorized staff can upload library documents"
ON storage.objects
FOR INSERT
WITH CHECK (
  bucket_id = 'library-documents' AND
  (
    has_role(auth.uid(), 'ADMIN'::app_role) OR
    has_role(auth.uid(), 'PROJECT_MANAGER'::app_role) OR
    has_role(auth.uid(), 'CITY_NODAL_OFFICER'::app_role)
  )
);

CREATE POLICY "Authorized staff can update library documents"
ON storage.objects
FOR UPDATE
USING (
  bucket_id = 'library-documents' AND
  (
    has_role(auth.uid(), 'ADMIN'::app_role) OR
    has_role(auth.uid(), 'PROJECT_MANAGER'::app_role) OR
    has_role(auth.uid(), 'CITY_NODAL_OFFICER'::app_role)
  )
);

CREATE POLICY "Authorized staff can delete library documents"
ON storage.objects
FOR DELETE
USING (
  bucket_id = 'library-documents' AND
  (
    has_role(auth.uid(), 'ADMIN'::app_role) OR
    has_role(auth.uid(), 'PROJECT_MANAGER'::app_role)
  )
);

-- Create trigger for updated_at
CREATE TRIGGER update_library_resources_updated_at
BEFORE UPDATE ON public.library_resources
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Create indexes for better query performance
CREATE INDEX idx_library_resources_category ON public.library_resources(category);
CREATE INDEX idx_library_resources_type ON public.library_resources(resource_type);
CREATE INDEX idx_library_resources_tags ON public.library_resources USING GIN(tags);