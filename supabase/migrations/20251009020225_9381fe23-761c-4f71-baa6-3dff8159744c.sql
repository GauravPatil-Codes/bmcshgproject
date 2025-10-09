-- Create baseline survey table
CREATE TABLE IF NOT EXISTS public.baseline_surveys (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  shg_id UUID NOT NULL REFERENCES public.shgs(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  
  -- Header Section
  zone TEXT,
  ward TEXT,
  shg_name TEXT,
  shg_code TEXT,
  founder_president_name TEXT,
  address_line1 TEXT,
  address_line2 TEXT,
  mobile_no TEXT,
  survey_date DATE,
  consent BOOLEAN,
  consent_document_url TEXT,
  no_consent_reason1 TEXT,
  no_consent_reason2 TEXT,
  surveyor_name TEXT,
  
  -- SHG Status
  shg_status TEXT,
  closing_reasons TEXT[],
  ngo_help_revival BOOLEAN,
  members_interested BOOLEAN,
  not_interested_reason1 TEXT,
  not_interested_reason2 TEXT,
  
  -- Registration & Basic Info
  is_registered BOOLEAN,
  registered_with TEXT,
  formation_year INTEGER,
  registration_year INTEGER,
  registration_number TEXT,
  number_of_members INTEGER,
  election_ward_number TEXT,
  president_name TEXT,
  president_address TEXT,
  president_phone TEXT,
  president_mobile TEXT,
  
  -- Banking Information
  has_bank_account BOOLEAN,
  has_govt_bank_account BOOLEAN,
  bank_account_type TEXT,
  bank_name TEXT,
  bank_account_number TEXT,
  bank_account_opening_date DATE,
  current_savings_amount NUMERIC,
  last_savings_deposit_date DATE,
  previous_savings_deposit_date DATE,
  has_bank_loan BOOLEAN,
  bank_loan_amount NUMERIC,
  loan_reason TEXT,
  
  -- Group Activities
  meeting_frequency TEXT,
  savings_frequency TEXT,
  agreed_savings_amount NUMERIC,
  internal_lending_started BOOLEAN,
  loan_priority_method TEXT,
  max_loan_amount NUMERIC,
  max_repayment_time TEXT,
  members_received_loan INTEGER,
  total_loans_given INTEGER,
  interest_rate NUMERIC,
  late_payment_fine NUMERIC,
  non_repayment_action TEXT,
  
  -- Training & Assessment
  has_rating BOOLEAN,
  rating_score TEXT,
  total_trainings INTEGER,
  supporting_ngo TEXT,
  supporting_bank TEXT,
  has_received_grants BOOLEAN,
  guidance_source TEXT,
  group_vision1 TEXT,
  group_vision2 TEXT,
  govt_schemes_aware1 TEXT,
  govt_schemes_aware2 TEXT,
  women_children_schemes1 TEXT,
  women_children_schemes2 TEXT,
  future_plans1 TEXT,
  future_plans2 TEXT,
  
  -- Training Details
  training_1 BOOLEAN,
  training_2 BOOLEAN,
  training_3 BOOLEAN,
  training_4 BOOLEAN,
  records_update_frequency TEXT,
  register_name TEXT,
  
  -- Panchasutri
  panchasutri_knowledge1 TEXT,
  panchasutri_knowledge2 TEXT,
  panchasutri_trained BOOLEAN,
  last_panchasutri_training_date DATE,
  panchasutri_trainer TEXT,
  panchasutri_other_details1 TEXT,
  panchasutri_other_details2 TEXT,
  rating_benefits1 TEXT,
  rating_benefits2 TEXT,
  
  -- Leadership & Governance
  president_tenure_years INTEGER,
  election_frequency TEXT,
  non_bearers_banking BOOLEAN,
  support_person TEXT,
  
  -- Group Dynamics
  meeting_together_frequency TEXT,
  meeting_purpose TEXT,
  confidence_without_bearers TEXT,
  challenge1 TEXT,
  challenge2 TEXT,
  challenge3 TEXT,
  challenge4 TEXT,
  challenge5 TEXT,
  discussion_topics TEXT[],
  
  -- Financial Literacy (number of members with each skill)
  skill_bank_account INTEGER DEFAULT 0,
  skill_write_cheque INTEGER DEFAULT 0,
  skill_withdraw_cheque INTEGER DEFAULT 0,
  skill_deposit_cash INTEGER DEFAULT 0,
  skill_understand_interest INTEGER DEFAULT 0,
  skill_account_types INTEGER DEFAULT 0,
  skill_apply_loan INTEGER DEFAULT 0,
  skill_fixed_deposits INTEGER DEFAULT 0,
  skill_loan_against_fd INTEGER DEFAULT 0,
  skill_joint_account INTEGER DEFAULT 0,
  skill_joint_withdrawal INTEGER DEFAULT 0,
  skill_self_withdrawal INTEGER DEFAULT 0,
  skill_atm_withdrawal INTEGER DEFAULT 0,
  skill_atm_pin_security INTEGER DEFAULT 0,
  skill_atm_presence INTEGER DEFAULT 0,
  skill_card_pin_security INTEGER DEFAULT 0,
  skill_card_loss_reporting INTEGER DEFAULT 0,
  skill_payment_apps_aware INTEGER DEFAULT 0,
  skill_payment_apps_use INTEGER DEFAULT 0,
  skill_bill_payments INTEGER DEFAULT 0,
  skill_net_banking INTEGER DEFAULT 0,
  skill_personal_account INTEGER DEFAULT 0,
  skill_independent_banking INTEGER DEFAULT 0,
  skill_insurance_knowledge INTEGER DEFAULT 0,
  skill_financial_products INTEGER DEFAULT 0,
  
  -- Banking Support
  has_bank_sakhi BOOLEAN,
  banking_support_person TEXT,
  banking_training_received BOOLEAN,
  has_account_officer BOOLEAN,
  ever_taken_bank_loan BOOLEAN,
  
  -- Business Activities
  has_business_activities BOOLEAN,
  individual_business_count INTEGER,
  individual_business_products TEXT[],
  family_business_count INTEGER,
  family_business_products TEXT[],
  working_women_count INTEGER,
  working_products TEXT[],
  business_category TEXT,
  past_business_nature TEXT,
  past_business_other TEXT,
  business_challenges1 TEXT,
  business_challenges2 TEXT,
  closure_reasons1 TEXT,
  closure_reasons2 TEXT,
  no_iga_reasons1 TEXT,
  no_iga_reasons2 TEXT,
  no_iga_other_reason TEXT,
  
  -- Additional JSON fields for complex data
  member_details JSONB DEFAULT '[]'::jsonb,
  loan_details JSONB DEFAULT '[]'::jsonb,
  business_details JSONB DEFAULT '[]'::jsonb,
  skill_requirements JSONB DEFAULT '[]'::jsonb,
  support_systems JSONB DEFAULT '{}'::jsonb,
  capacity_building JSONB DEFAULT '{}'::jsonb,
  technology_adoption JSONB DEFAULT '{}'::jsonb,
  social_impact JSONB DEFAULT '{}'::jsonb,
  crop_baseline JSONB DEFAULT '{}'::jsonb,
  community_survey JSONB DEFAULT '{}'::jsonb,
  license_survey JSONB DEFAULT '{}'::jsonb,
  educational_survey JSONB DEFAULT '{}'::jsonb,
  market_research JSONB DEFAULT '{}'::jsonb,
  financial_survey JSONB DEFAULT '{}'::jsonb,
  community_outreach JSONB DEFAULT '{}'::jsonb,
  scheme_survey JSONB DEFAULT '{}'::jsonb,
  livelihood_impact JSONB DEFAULT '{}'::jsonb
);

-- Enable RLS
ALTER TABLE public.baseline_surveys ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Baseline surveys readable by authenticated users"
  ON public.baseline_surveys
  FOR SELECT
  USING (true);

CREATE POLICY "Baseline surveys manageable by authorized staff"
  ON public.baseline_surveys
  FOR ALL
  USING (
    has_role(auth.uid(), 'ADMIN'::app_role) OR
    has_role(auth.uid(), 'PROJECT_MANAGER'::app_role) OR
    has_role(auth.uid(), 'WARD_COORDINATOR'::app_role) OR
    has_role(auth.uid(), 'CRP'::app_role)
  );

-- Create trigger for updated_at
CREATE TRIGGER update_baseline_surveys_updated_at
  BEFORE UPDATE ON public.baseline_surveys
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();