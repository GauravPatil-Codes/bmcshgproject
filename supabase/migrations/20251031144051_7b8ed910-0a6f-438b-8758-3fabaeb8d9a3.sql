-- Create enum for report types
CREATE TYPE public.report_type AS ENUM (
  'CRP_PERFORMANCE',
  'WARD_HEAD_PERFORMANCE',
  'SHG_PERFORMANCE',
  'FINANCIAL_SUMMARY',
  'BASELINE_SURVEY',
  'SHGS_SURVEYED',
  'SHGS_CREATED',
  'MEMBERS_ADDED',
  'TRAINING_COMPLETION',
  'FEDERATION_PERFORMANCE',
  'GEOGRAPHIC_ANALYSIS',
  'PROGRAM_PROGRESS'
);

-- Create generated_reports table
CREATE TABLE public.generated_reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  report_type report_type NOT NULL,
  report_name TEXT NOT NULL,
  report_period TEXT NOT NULL, -- e.g., "2024-01", "2024-Q1"
  period_start DATE NOT NULL,
  period_end DATE NOT NULL,
  report_data JSONB NOT NULL,
  file_url TEXT,
  generated_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.generated_reports ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Generated reports readable by authenticated users"
  ON public.generated_reports
  FOR SELECT
  USING (true);

CREATE POLICY "Generated reports manageable by authorized staff"
  ON public.generated_reports
  FOR ALL
  USING (
    has_role(auth.uid(), 'ADMIN'::app_role) OR 
    has_role(auth.uid(), 'PROJECT_MANAGER'::app_role)
  );

-- Create indexes
CREATE INDEX idx_generated_reports_type ON public.generated_reports(report_type);
CREATE INDEX idx_generated_reports_period ON public.generated_reports(period_start, period_end);
CREATE INDEX idx_generated_reports_created ON public.generated_reports(created_at DESC);

-- Create trigger for updated_at
CREATE TRIGGER update_generated_reports_updated_at
  BEFORE UPDATE ON public.generated_reports
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();