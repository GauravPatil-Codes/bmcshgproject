-- Create member baseline surveys table
CREATE TABLE IF NOT EXISTS public.member_baseline_surveys (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  member_id UUID NOT NULL REFERENCES public.members(id) ON DELETE CASCADE,
  survey_date DATE,
  
  -- Personal & Family Information
  family_size INTEGER,
  family_income NUMERIC,
  family_expenses NUMERIC,
  housing_type TEXT,
  owns_house BOOLEAN,
  
  -- Economic Status
  monthly_household_income NUMERIC,
  primary_income_source TEXT,
  secondary_income_source TEXT,
  owns_land BOOLEAN,
  land_size_acres NUMERIC,
  livestock_owned JSONB DEFAULT '[]'::jsonb,
  
  -- Financial Inclusion
  has_bank_account BOOLEAN,
  bank_name TEXT,
  uses_digital_banking BOOLEAN,
  has_insurance BOOLEAN,
  insurance_types JSONB DEFAULT '[]'::jsonb,
  has_pension_scheme BOOLEAN,
  
  -- Education & Skills
  literacy_level TEXT,
  education_completed TEXT,
  vocational_training JSONB DEFAULT '[]'::jsonb,
  skills_possessed JSONB DEFAULT '[]'::jsonb,
  interested_in_training BOOLEAN,
  preferred_training_areas JSONB DEFAULT '[]'::jsonb,
  
  -- Health & Social
  health_status TEXT,
  has_health_insurance BOOLEAN,
  disability_status TEXT,
  social_security_schemes JSONB DEFAULT '[]'::jsonb,
  
  -- Livelihood & Enterprise
  currently_employed BOOLEAN,
  employment_type TEXT,
  monthly_personal_income NUMERIC,
  has_business BOOLEAN,
  business_type TEXT,
  business_monthly_income NUMERIC,
  business_challenges JSONB DEFAULT '[]'::jsonb,
  interested_in_enterprise BOOLEAN,
  
  -- Assets
  owns_vehicle BOOLEAN,
  vehicle_types JSONB DEFAULT '[]'::jsonb,
  has_smartphone BOOLEAN,
  has_internet_access BOOLEAN,
  
  -- Financial Behavior
  saves_regularly BOOLEAN,
  monthly_savings_amount NUMERIC,
  has_loans BOOLEAN,
  total_loan_amount NUMERIC,
  loan_sources JSONB DEFAULT '[]'::jsonb,
  
  -- SHG Participation
  years_in_shg INTEGER,
  shg_position TEXT,
  attended_meetings_last_3months INTEGER,
  taken_shg_loan BOOLEAN,
  shg_loan_amount NUMERIC,
  shg_loan_purpose TEXT,
  
  -- Government Schemes
  aware_of_govt_schemes BOOLEAN,
  availed_govt_schemes JSONB DEFAULT '[]'::jsonb,
  interested_schemes JSONB DEFAULT '[]'::jsonb,
  
  -- Aspirations
  future_goals TEXT,
  support_needed TEXT,
  
  -- Survey Metadata
  surveyed_by UUID REFERENCES auth.users(id),
  remarks TEXT,
  
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.member_baseline_surveys ENABLE ROW LEVEL SECURITY;

-- RLS Policies for member baseline surveys
CREATE POLICY "Staff can read member surveys in their zone"
ON public.member_baseline_surveys
FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM public.members m
    JOIN public.shgs s ON m.shg_id = s.id
    JOIN public.profiles p ON p.id = auth.uid()
    WHERE m.id = member_baseline_surveys.member_id
    AND (
      (p.zone_assigned IS NOT NULL AND s.zone = p.zone_assigned)
      OR (p.ward_assigned IS NOT NULL AND s.ward = p.ward_assigned)
      OR has_role(auth.uid(), 'ADMIN'::app_role)
      OR has_role(auth.uid(), 'PROJECT_MANAGER'::app_role)
    )
  )
);

CREATE POLICY "Staff can insert member surveys"
ON public.member_baseline_surveys
FOR INSERT
WITH CHECK (
  has_role(auth.uid(), 'ADMIN'::app_role) 
  OR has_role(auth.uid(), 'PROJECT_MANAGER'::app_role)
  OR has_role(auth.uid(), 'WARD_COORDINATOR'::app_role)
  OR has_role(auth.uid(), 'CRP'::app_role)
);

CREATE POLICY "Staff can update member surveys"
ON public.member_baseline_surveys
FOR UPDATE
USING (
  has_role(auth.uid(), 'ADMIN'::app_role) 
  OR has_role(auth.uid(), 'PROJECT_MANAGER'::app_role)
  OR has_role(auth.uid(), 'WARD_COORDINATOR'::app_role)
  OR has_role(auth.uid(), 'CRP'::app_role)
);

CREATE POLICY "Only admins and managers can delete member surveys"
ON public.member_baseline_surveys
FOR DELETE
USING (
  has_role(auth.uid(), 'ADMIN'::app_role) 
  OR has_role(auth.uid(), 'PROJECT_MANAGER'::app_role)
);

-- Update RLS policies for SHGs table to allow CRP and Ward Coordinator insertions
DROP POLICY IF EXISTS "SHGs insertable by authorized staff" ON public.shgs;
CREATE POLICY "SHGs insertable by authorized staff"
ON public.shgs
FOR INSERT
WITH CHECK (
  has_role(auth.uid(), 'ADMIN'::app_role) 
  OR has_role(auth.uid(), 'PROJECT_MANAGER'::app_role)
  OR has_role(auth.uid(), 'WARD_COORDINATOR'::app_role)
  OR has_role(auth.uid(), 'CRP'::app_role)
);

DROP POLICY IF EXISTS "SHGs updatable by authorized staff" ON public.shgs;
CREATE POLICY "SHGs updatable by authorized staff"
ON public.shgs
FOR UPDATE
USING (
  has_role(auth.uid(), 'ADMIN'::app_role) 
  OR has_role(auth.uid(), 'PROJECT_MANAGER'::app_role)
  OR has_role(auth.uid(), 'WARD_COORDINATOR'::app_role)
  OR has_role(auth.uid(), 'CRP'::app_role)
);

-- Ensure only admins and managers can delete SHGs
DROP POLICY IF EXISTS "SHGs deletable by admins only" ON public.shgs;
CREATE POLICY "SHGs deletable by admins and managers only"
ON public.shgs
FOR DELETE
USING (
  has_role(auth.uid(), 'ADMIN'::app_role) 
  OR has_role(auth.uid(), 'PROJECT_MANAGER'::app_role)
);

-- Update baseline_surveys policies
DROP POLICY IF EXISTS "Baseline surveys manageable by authorized staff" ON public.baseline_surveys;

CREATE POLICY "Baseline surveys insertable by staff"
ON public.baseline_surveys
FOR INSERT
WITH CHECK (
  has_role(auth.uid(), 'ADMIN'::app_role) 
  OR has_role(auth.uid(), 'PROJECT_MANAGER'::app_role)
  OR has_role(auth.uid(), 'WARD_COORDINATOR'::app_role)
  OR has_role(auth.uid(), 'CRP'::app_role)
);

CREATE POLICY "Baseline surveys updatable by staff"
ON public.baseline_surveys
FOR UPDATE
USING (
  has_role(auth.uid(), 'ADMIN'::app_role) 
  OR has_role(auth.uid(), 'PROJECT_MANAGER'::app_role)
  OR has_role(auth.uid(), 'WARD_COORDINATOR'::app_role)
  OR has_role(auth.uid(), 'CRP'::app_role)
);

CREATE POLICY "Only admins and managers can delete baseline surveys"
ON public.baseline_surveys
FOR DELETE
USING (
  has_role(auth.uid(), 'ADMIN'::app_role) 
  OR has_role(auth.uid(), 'PROJECT_MANAGER'::app_role)
);

-- Update members table policies
DROP POLICY IF EXISTS "Members manageable by authorized staff" ON public.members;

CREATE POLICY "Members insertable by staff"
ON public.members
FOR INSERT
WITH CHECK (
  has_role(auth.uid(), 'ADMIN'::app_role) 
  OR has_role(auth.uid(), 'PROJECT_MANAGER'::app_role)
  OR has_role(auth.uid(), 'WARD_COORDINATOR'::app_role)
  OR has_role(auth.uid(), 'CRP'::app_role)
);

CREATE POLICY "Members updatable by staff"
ON public.members
FOR UPDATE
USING (
  has_role(auth.uid(), 'ADMIN'::app_role) 
  OR has_role(auth.uid(), 'PROJECT_MANAGER'::app_role)
  OR has_role(auth.uid(), 'WARD_COORDINATOR'::app_role)
  OR has_role(auth.uid(), 'CRP'::app_role)
);

CREATE POLICY "Only admins and managers can delete members"
ON public.members
FOR DELETE
USING (
  has_role(auth.uid(), 'ADMIN'::app_role) 
  OR has_role(auth.uid(), 'PROJECT_MANAGER'::app_role)
);

-- Add trigger for updated_at
CREATE TRIGGER update_member_baseline_surveys_updated_at
BEFORE UPDATE ON public.member_baseline_surveys
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();