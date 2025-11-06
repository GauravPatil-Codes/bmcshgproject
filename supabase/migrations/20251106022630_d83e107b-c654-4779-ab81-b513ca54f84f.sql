-- Self Employment Program (SEP) Tables

CREATE TABLE public.sep_entrepreneurs (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  member_id UUID REFERENCES public.members(id),
  entrepreneur_name TEXT NOT NULL,
  mobile TEXT NOT NULL,
  email TEXT,
  support_type TEXT NOT NULL CHECK (support_type IN ('GROUP_ENTERPRISE', 'INDIVIDUAL_ENTREPRENEUR')),
  enterprise_type TEXT NOT NULL,
  dpr_status TEXT NOT NULL CHECK (dpr_status IN ('NOT_STARTED', 'IN_PROGRESS', 'COMPLETED', 'APPROVED')) DEFAULT 'NOT_STARTED',
  seed_grant_amount DECIMAL(10,2),
  seed_grant_status TEXT CHECK (seed_grant_status IN ('NOT_APPLIED', 'APPLIED', 'APPROVED', 'DISBURSED')) DEFAULT 'NOT_APPLIED',
  bank_name TEXT,
  bank_account TEXT,
  business_registration_status TEXT CHECK (business_registration_status IN ('NOT_STARTED', 'IN_PROGRESS', 'COMPLETED')) DEFAULT 'NOT_STARTED',
  license_number TEXT,
  mentoring_sessions_completed INTEGER DEFAULT 0,
  skill_training_completed BOOLEAN DEFAULT FALSE,
  ward_id TEXT NOT NULL,
  zone_id TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('ACTIVE', 'INACTIVE', 'GRADUATED')) DEFAULT 'ACTIVE',
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

CREATE TABLE public.sep_mentoring_sessions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  entrepreneur_id UUID NOT NULL REFERENCES public.sep_entrepreneurs(id) ON DELETE CASCADE,
  session_date DATE NOT NULL,
  session_type TEXT NOT NULL,
  mentor_name TEXT NOT NULL,
  topics_covered TEXT NOT NULL,
  action_items TEXT,
  next_session_date DATE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Street Vendors/Hawkers Development Program Tables

CREATE TABLE public.street_vendors (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  vendor_id_card TEXT NOT NULL UNIQUE,
  vendor_name TEXT NOT NULL,
  mobile TEXT NOT NULL,
  aadhaar TEXT,
  email TEXT,
  business_type TEXT NOT NULL,
  product_category TEXT NOT NULL,
  vending_zone TEXT NOT NULL,
  vending_location TEXT NOT NULL,
  stall_number TEXT,
  digital_id_issued BOOLEAN DEFAULT FALSE,
  qr_code_enabled BOOLEAN DEFAULT FALSE,
  qr_code_id TEXT,
  license_number TEXT,
  license_status TEXT CHECK (license_status IN ('NOT_APPLIED', 'APPLIED', 'APPROVED', 'ISSUED')) DEFAULT 'NOT_APPLIED',
  hygiene_training_completed BOOLEAN DEFAULT FALSE,
  customer_service_training_completed BOOLEAN DEFAULT FALSE,
  microfinance_linked BOOLEAN DEFAULT FALSE,
  microfinance_institution TEXT,
  daily_income_estimate DECIMAL(10,2),
  monthly_income_estimate DECIMAL(10,2),
  ward_id TEXT NOT NULL,
  zone_id TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('ACTIVE', 'INACTIVE', 'SUSPENDED')) DEFAULT 'ACTIVE',
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

CREATE TABLE public.vendor_sales_records (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  vendor_id UUID NOT NULL REFERENCES public.street_vendors(id) ON DELETE CASCADE,
  sale_date DATE NOT NULL,
  daily_sales DECIMAL(10,2) NOT NULL,
  payment_mode TEXT CHECK (payment_mode IN ('CASH', 'QR_CODE', 'MIXED')),
  inventory_notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

CREATE TABLE public.vendor_training_records (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  vendor_id UUID NOT NULL REFERENCES public.street_vendors(id) ON DELETE CASCADE,
  training_type TEXT NOT NULL CHECK (training_type IN ('HYGIENE', 'CUSTOMER_SERVICE', 'DIGITAL_PAYMENT', 'BUSINESS_DEVELOPMENT')),
  training_date DATE NOT NULL,
  trainer_name TEXT,
  completion_status TEXT CHECK (completion_status IN ('COMPLETED', 'IN_PROGRESS', 'ABSENT')) DEFAULT 'COMPLETED',
  certificate_issued BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.sep_entrepreneurs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sep_mentoring_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.street_vendors ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vendor_sales_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vendor_training_records ENABLE ROW LEVEL SECURITY;

-- RLS Policies for SEP Entrepreneurs
CREATE POLICY "Users can view sep_entrepreneurs in their zone"
  ON public.sep_entrepreneurs FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.user_roles
      WHERE user_id = auth.uid()
      AND role IN ('ADMIN', 'PROJECT_MANAGER', 'WARD_COORDINATOR', 'CRP')
    )
  );

CREATE POLICY "Staff can insert sep_entrepreneurs"
  ON public.sep_entrepreneurs FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.user_roles
      WHERE user_id = auth.uid()
      AND role IN ('ADMIN', 'PROJECT_MANAGER', 'WARD_COORDINATOR', 'CRP')
    )
  );

CREATE POLICY "Staff can update sep_entrepreneurs"
  ON public.sep_entrepreneurs FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM public.user_roles
      WHERE user_id = auth.uid()
      AND role IN ('ADMIN', 'PROJECT_MANAGER', 'WARD_COORDINATOR', 'CRP')
    )
  );

CREATE POLICY "Admins can delete sep_entrepreneurs"
  ON public.sep_entrepreneurs FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM public.user_roles
      WHERE user_id = auth.uid()
      AND role IN ('ADMIN', 'PROJECT_MANAGER')
    )
  );

-- RLS Policies for SEP Mentoring Sessions
CREATE POLICY "Users can view sep_mentoring_sessions"
  ON public.sep_mentoring_sessions FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.user_roles
      WHERE user_id = auth.uid()
      AND role IN ('ADMIN', 'PROJECT_MANAGER', 'WARD_COORDINATOR', 'CRP')
    )
  );

CREATE POLICY "Staff can insert sep_mentoring_sessions"
  ON public.sep_mentoring_sessions FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.user_roles
      WHERE user_id = auth.uid()
      AND role IN ('ADMIN', 'PROJECT_MANAGER', 'WARD_COORDINATOR', 'CRP')
    )
  );

-- RLS Policies for Street Vendors
CREATE POLICY "Users can view street_vendors in their zone"
  ON public.street_vendors FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.user_roles
      WHERE user_id = auth.uid()
      AND role IN ('ADMIN', 'PROJECT_MANAGER', 'WARD_COORDINATOR', 'CRP')
    )
  );

CREATE POLICY "Staff can insert street_vendors"
  ON public.street_vendors FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.user_roles
      WHERE user_id = auth.uid()
      AND role IN ('ADMIN', 'PROJECT_MANAGER', 'WARD_COORDINATOR', 'CRP')
    )
  );

CREATE POLICY "Staff can update street_vendors"
  ON public.street_vendors FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM public.user_roles
      WHERE user_id = auth.uid()
      AND role IN ('ADMIN', 'PROJECT_MANAGER', 'WARD_COORDINATOR', 'CRP')
    )
  );

CREATE POLICY "Admins can delete street_vendors"
  ON public.street_vendors FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM public.user_roles
      WHERE user_id = auth.uid()
      AND role IN ('ADMIN', 'PROJECT_MANAGER')
    )
  );

-- RLS Policies for Vendor Sales Records
CREATE POLICY "Users can view vendor_sales_records"
  ON public.vendor_sales_records FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.user_roles
      WHERE user_id = auth.uid()
      AND role IN ('ADMIN', 'PROJECT_MANAGER', 'WARD_COORDINATOR', 'CRP')
    )
  );

CREATE POLICY "Staff can insert vendor_sales_records"
  ON public.vendor_sales_records FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.user_roles
      WHERE user_id = auth.uid()
      AND role IN ('ADMIN', 'PROJECT_MANAGER', 'WARD_COORDINATOR', 'CRP')
    )
  );

-- RLS Policies for Vendor Training Records
CREATE POLICY "Users can view vendor_training_records"
  ON public.vendor_training_records FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.user_roles
      WHERE user_id = auth.uid()
      AND role IN ('ADMIN', 'PROJECT_MANAGER', 'WARD_COORDINATOR', 'CRP')
    )
  );

CREATE POLICY "Staff can insert vendor_training_records"
  ON public.vendor_training_records FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.user_roles
      WHERE user_id = auth.uid()
      AND role IN ('ADMIN', 'PROJECT_MANAGER', 'WARD_COORDINATOR', 'CRP')
    )
  );

-- Triggers for updated_at
CREATE TRIGGER update_sep_entrepreneurs_updated_at
  BEFORE UPDATE ON public.sep_entrepreneurs
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_street_vendors_updated_at
  BEFORE UPDATE ON public.street_vendors
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Indexes for performance
CREATE INDEX idx_sep_entrepreneurs_ward ON public.sep_entrepreneurs(ward_id);
CREATE INDEX idx_sep_entrepreneurs_zone ON public.sep_entrepreneurs(zone_id);
CREATE INDEX idx_sep_entrepreneurs_status ON public.sep_entrepreneurs(status);
CREATE INDEX idx_street_vendors_ward ON public.street_vendors(ward_id);
CREATE INDEX idx_street_vendors_zone ON public.street_vendors(zone_id);
CREATE INDEX idx_street_vendors_status ON public.street_vendors(status);
CREATE INDEX idx_vendor_sales_date ON public.vendor_sales_records(sale_date);
CREATE INDEX idx_vendor_training_date ON public.vendor_training_records(training_date);