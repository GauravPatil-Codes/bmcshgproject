-- Create enum types
CREATE TYPE public.shg_status AS ENUM ('ACTIVE', 'INACTIVE', 'DORMANT', 'REVIVED');
CREATE TYPE public.member_role AS ENUM ('PRESIDENT', 'SECRETARY', 'TREASURER', 'MEMBER');
CREATE TYPE public.app_role AS ENUM ('ADMIN', 'CITY_NODAL_OFFICER', 'PROJECT_MANAGER', 'WARD_COORDINATOR', 'CRP', 'ALF_PRESIDENT', 'SHG_PRESIDENT');
CREATE TYPE public.training_type AS ENUM ('FINANCIAL_LITERACY', 'DIGITAL_LITERACY', 'ENTREPRENEURSHIP', 'SKILL_DEVELOPMENT', 'LEADERSHIP', 'MARKET_ACCESS');

-- CLF (City Level Federation) Table
CREATE TABLE public.clf (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  clf_name TEXT NOT NULL,
  clf_code TEXT UNIQUE NOT NULL,
  registration_date DATE,
  registration_number TEXT,
  formation_date DATE NOT NULL,
  president_name TEXT,
  president_contact TEXT,
  secretary_name TEXT,
  treasurer_name TEXT,
  bank_account_number TEXT,
  bank_name TEXT,
  bank_branch TEXT,
  ifsc_code TEXT,
  current_balance DECIMAL(12, 2) DEFAULT 0,
  meeting_frequency TEXT,
  last_meeting_date DATE,
  performance_score INTEGER CHECK (performance_score >= 0 AND performance_score <= 100),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ALF (Area Level Federation) Table
CREATE TABLE public.alf (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  alf_name TEXT NOT NULL,
  alf_code TEXT UNIQUE NOT NULL,
  formation_date DATE NOT NULL,
  registration_date DATE,
  registration_number TEXT,
  zone TEXT NOT NULL,
  coverage_area TEXT,
  president_name TEXT,
  president_contact TEXT,
  secretary_name TEXT,
  treasurer_name TEXT,
  bank_account_number TEXT,
  bank_name TEXT,
  bank_branch TEXT,
  ifsc_code TEXT,
  current_balance DECIMAL(12, 2) DEFAULT 0,
  meeting_frequency TEXT,
  last_meeting_date DATE,
  performance_score INTEGER CHECK (performance_score >= 0 AND performance_score <= 100),
  clf_id UUID REFERENCES public.clf(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- SHG Table
CREATE TABLE public.shgs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  shg_name TEXT NOT NULL,
  shg_code TEXT UNIQUE NOT NULL,
  formation_date DATE NOT NULL,
  registration_date DATE,
  registration_number TEXT,
  status public.shg_status DEFAULT 'ACTIVE',
  zone TEXT NOT NULL,
  ward TEXT NOT NULL,
  address TEXT,
  pincode TEXT,
  geo_coordinates POINT,
  
  -- Contact & Leadership
  contact_phone TEXT,
  contact_email TEXT,
  president_name TEXT,
  president_contact TEXT,
  secretary_name TEXT,
  treasurer_name TEXT,
  leadership_tenure_start DATE,
  last_election_date DATE,
  
  -- Financial Information
  bank_account_number TEXT,
  bank_name TEXT,
  bank_branch TEXT,
  ifsc_code TEXT,
  current_savings_amount DECIMAL(12, 2) DEFAULT 0,
  last_savings_deposit DATE,
  monthly_meeting_frequency INTEGER DEFAULT 1,
  internal_lending_active BOOLEAN DEFAULT false,
  bank_loan_amount DECIMAL(12, 2),
  loan_purpose TEXT,
  loan_status TEXT,
  revolving_fund_received BOOLEAN DEFAULT false,
  rf_amount DECIMAL(12, 2),
  rf_utilization_percentage DECIMAL(5, 2),
  
  -- Panchasutra Compliance
  regular_meetings_compliant BOOLEAN DEFAULT false,
  savings_compliant BOOLEAN DEFAULT false,
  internal_lending_compliant BOOLEAN DEFAULT false,
  loan_repayment_compliant BOOLEAN DEFAULT false,
  bookkeeping_compliant BOOLEAN DEFAULT false,
  meeting_attendance_rate DECIMAL(5, 2),
  
  -- Performance Metrics
  grading TEXT,
  last_grading_date DATE,
  grading_score INTEGER,
  
  -- Market Access & Enterprise
  ecommerce_onboarded BOOLEAN DEFAULT false,
  products_listed INTEGER DEFAULT 0,
  certifications TEXT[], 
  brand_name TEXT,
  packaging_status TEXT,
  market_reach TEXT,
  revenue_generated DECIMAL(12, 2) DEFAULT 0,
  employment_created INTEGER DEFAULT 0,
  
  -- Program Integration
  business_activities TEXT[],
  training_received TEXT[],
  
  -- Relationships
  alf_id UUID REFERENCES public.alf(id) ON DELETE SET NULL,
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Members Table
CREATE TABLE public.members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  member_name TEXT NOT NULL,
  father_husband_name TEXT,
  date_of_birth DATE,
  aadhaar_number TEXT UNIQUE,
  mobile_number TEXT,
  email_id TEXT,
  address TEXT,
  pincode TEXT,
  
  -- Socio-Economic Profile
  caste TEXT,
  religion TEXT,
  education_level TEXT,
  occupation TEXT,
  marital_status TEXT,
  family_size INTEGER,
  family_income DECIMAL(10, 2),
  income_source TEXT,
  poverty_line_status TEXT,
  disability_status TEXT,
  android_phone_available BOOLEAN DEFAULT false,
  
  -- SHG Participation
  role public.member_role DEFAULT 'MEMBER',
  join_date DATE NOT NULL,
  active_status BOOLEAN DEFAULT true,
  attendance_rate DECIMAL(5, 2),
  savings_amount DECIMAL(10, 2) DEFAULT 0,
  loans_received DECIMAL(10, 2) DEFAULT 0,
  loans_repaid DECIMAL(10, 2) DEFAULT 0,
  
  -- Skills & Training
  digital_literacy_level TEXT,
  financial_literacy_level TEXT,
  training_participation TEXT[],
  skills_certified TEXT[],
  vocational_courses TEXT[],
  
  -- Enterprise & Livelihood
  individual_business TEXT,
  business_type TEXT,
  business_revenue DECIMAL(10, 2),
  skill_set TEXT[],
  employment_status TEXT,
  
  -- Surveys
  baseline_survey_completed BOOLEAN DEFAULT false,
  last_survey_date DATE,
  financial_literacy_score INTEGER,
  digital_skill_score INTEGER,
  
  -- Relationship
  shg_id UUID REFERENCES public.shgs(id) ON DELETE CASCADE NOT NULL,
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Training Sessions Table
CREATE TABLE public.training_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  training_name TEXT NOT NULL,
  training_type public.training_type NOT NULL,
  batch_number TEXT,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  trainer_name TEXT,
  venue TEXT,
  capacity INTEGER,
  participants_enrolled INTEGER DEFAULT 0,
  participants_completed INTEGER DEFAULT 0,
  certification_issued BOOLEAN DEFAULT false,
  feedback_score DECIMAL(3, 2),
  cost DECIMAL(10, 2),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Training Participation (Junction Table)
CREATE TABLE public.training_participation (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  member_id UUID REFERENCES public.members(id) ON DELETE CASCADE,
  training_id UUID REFERENCES public.training_sessions(id) ON DELETE CASCADE,
  attendance_percentage DECIMAL(5, 2),
  completed BOOLEAN DEFAULT false,
  certificate_issued BOOLEAN DEFAULT false,
  feedback TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(member_id, training_id)
);

-- User Roles Table (for RBAC)
CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role public.app_role NOT NULL,
  assigned_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, role)
);

-- Profiles Table
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  mobile_number TEXT,
  designation TEXT,
  ward_assigned TEXT,
  zone_assigned TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE public.clf ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.alf ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.shgs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.training_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.training_participation ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Security Definer Function for Role Checking
CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id AND role = _role
  )
$$;

-- RLS Policies for CLF
CREATE POLICY "CLF readable by authenticated users"
  ON public.clf FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "CLF manageable by admins"
  ON public.clf FOR ALL
  TO authenticated
  USING (public.has_role(auth.uid(), 'ADMIN'));

-- RLS Policies for ALF
CREATE POLICY "ALF readable by authenticated users"
  ON public.alf FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "ALF manageable by admins and coordinators"
  ON public.alf FOR ALL
  TO authenticated
  USING (
    public.has_role(auth.uid(), 'ADMIN') OR 
    public.has_role(auth.uid(), 'PROJECT_MANAGER') OR
    public.has_role(auth.uid(), 'CITY_NODAL_OFFICER')
  );

-- RLS Policies for SHGs
CREATE POLICY "SHGs readable by authenticated users"
  ON public.shgs FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "SHGs insertable by authorized staff"
  ON public.shgs FOR INSERT
  TO authenticated
  WITH CHECK (
    public.has_role(auth.uid(), 'ADMIN') OR 
    public.has_role(auth.uid(), 'PROJECT_MANAGER') OR
    public.has_role(auth.uid(), 'WARD_COORDINATOR') OR
    public.has_role(auth.uid(), 'CRP')
  );

CREATE POLICY "SHGs updatable by authorized staff"
  ON public.shgs FOR UPDATE
  TO authenticated
  USING (
    public.has_role(auth.uid(), 'ADMIN') OR 
    public.has_role(auth.uid(), 'PROJECT_MANAGER') OR
    public.has_role(auth.uid(), 'WARD_COORDINATOR') OR
    public.has_role(auth.uid(), 'CRP')
  );

CREATE POLICY "SHGs deletable by admins only"
  ON public.shgs FOR DELETE
  TO authenticated
  USING (public.has_role(auth.uid(), 'ADMIN'));

-- RLS Policies for Members
CREATE POLICY "Members readable by authenticated users"
  ON public.members FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Members manageable by authorized staff"
  ON public.members FOR ALL
  TO authenticated
  USING (
    public.has_role(auth.uid(), 'ADMIN') OR 
    public.has_role(auth.uid(), 'PROJECT_MANAGER') OR
    public.has_role(auth.uid(), 'WARD_COORDINATOR') OR
    public.has_role(auth.uid(), 'CRP')
  );

-- RLS Policies for Training
CREATE POLICY "Training readable by all authenticated"
  ON public.training_sessions FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Training manageable by staff"
  ON public.training_sessions FOR ALL
  TO authenticated
  USING (
    public.has_role(auth.uid(), 'ADMIN') OR 
    public.has_role(auth.uid(), 'PROJECT_MANAGER')
  );

-- RLS Policies for User Roles
CREATE POLICY "User roles readable by owner"
  ON public.user_roles FOR SELECT
  TO authenticated
  USING (user_id = auth.uid() OR public.has_role(auth.uid(), 'ADMIN'));

CREATE POLICY "User roles manageable by admins"
  ON public.user_roles FOR ALL
  TO authenticated
  USING (public.has_role(auth.uid(), 'ADMIN'));

-- RLS Policies for Profiles
CREATE POLICY "Profiles readable by authenticated users"
  ON public.profiles FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Profiles insertable by owner"
  ON public.profiles FOR INSERT
  TO authenticated
  WITH CHECK (id = auth.uid());

CREATE POLICY "Profiles updatable by owner"
  ON public.profiles FOR UPDATE
  TO authenticated
  USING (id = auth.uid());

-- Trigger for updating updated_at timestamp
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

CREATE TRIGGER update_clf_updated_at BEFORE UPDATE ON public.clf
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_alf_updated_at BEFORE UPDATE ON public.alf
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_shgs_updated_at BEFORE UPDATE ON public.shgs
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_members_updated_at BEFORE UPDATE ON public.members
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Create indexes for performance
CREATE INDEX idx_shgs_ward ON public.shgs(ward);
CREATE INDEX idx_shgs_zone ON public.shgs(zone);
CREATE INDEX idx_shgs_status ON public.shgs(status);
CREATE INDEX idx_shgs_alf_id ON public.shgs(alf_id);
CREATE INDEX idx_members_shg_id ON public.members(shg_id);
CREATE INDEX idx_members_role ON public.members(role);
CREATE INDEX idx_alf_clf_id ON public.alf(clf_id);