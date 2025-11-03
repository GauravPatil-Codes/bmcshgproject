-- Create enum for license types
CREATE TYPE public.license_type AS ENUM (
  'FSSAI',
  'GST',
  'SHOP_ACT',
  'HANDLOOM_MARK',
  'TEXTILE_WASHING_FASTNESS',
  'TEXTILE_COLOR_FASTNESS',
  'COSMETICS_PH_BALANCE',
  'SOAP_PH_BALANCE',
  'ISI_CERTIFICATION',
  'ORGANIC_CERTIFICATION',
  'TRADEMARK',
  'MSME_REGISTRATION',
  'POLLUTION_CONTROL',
  'FIRE_SAFETY',
  'OTHER'
);

-- Create enum for license status
CREATE TYPE public.license_status AS ENUM (
  'ACTIVE',
  'EXPIRED',
  'PENDING',
  'REJECTED',
  'NOT_APPLIED'
);

-- Create licenses table
CREATE TABLE public.licenses (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  entity_type TEXT NOT NULL CHECK (entity_type IN ('SHG', 'MEMBER')),
  entity_id UUID NOT NULL,
  license_type license_type NOT NULL,
  license_number TEXT,
  license_status license_status NOT NULL DEFAULT 'NOT_APPLIED',
  issue_date DATE,
  expiry_date DATE,
  issuing_authority TEXT,
  document_url TEXT,
  test_report_url TEXT,
  test_results JSONB DEFAULT '{}'::jsonb,
  product_category TEXT,
  remarks TEXT,
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(entity_type, entity_id, license_type)
);

-- Enable RLS
ALTER TABLE public.licenses ENABLE ROW LEVEL SECURITY;

-- RLS Policies for licenses
CREATE POLICY "Licenses readable by authenticated users"
  ON public.licenses
  FOR SELECT
  USING (true);

CREATE POLICY "Licenses insertable by staff"
  ON public.licenses
  FOR INSERT
  WITH CHECK (
    has_role(auth.uid(), 'ADMIN'::app_role) OR 
    has_role(auth.uid(), 'PROJECT_MANAGER'::app_role) OR 
    has_role(auth.uid(), 'WARD_COORDINATOR'::app_role) OR 
    has_role(auth.uid(), 'CRP'::app_role)
  );

CREATE POLICY "Licenses updatable by staff"
  ON public.licenses
  FOR UPDATE
  USING (
    has_role(auth.uid(), 'ADMIN'::app_role) OR 
    has_role(auth.uid(), 'PROJECT_MANAGER'::app_role) OR 
    has_role(auth.uid(), 'WARD_COORDINATOR'::app_role) OR 
    has_role(auth.uid(), 'CRP'::app_role)
  );

CREATE POLICY "Only admins and managers can delete licenses"
  ON public.licenses
  FOR DELETE
  USING (
    has_role(auth.uid(), 'ADMIN'::app_role) OR 
    has_role(auth.uid(), 'PROJECT_MANAGER'::app_role)
  );

-- Create trigger for updated_at
CREATE TRIGGER update_licenses_updated_at
  BEFORE UPDATE ON public.licenses
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Create indexes for better performance
CREATE INDEX idx_licenses_entity ON public.licenses(entity_type, entity_id);
CREATE INDEX idx_licenses_type ON public.licenses(license_type);
CREATE INDEX idx_licenses_status ON public.licenses(license_status);
CREATE INDEX idx_licenses_expiry ON public.licenses(expiry_date) WHERE license_status = 'ACTIVE';