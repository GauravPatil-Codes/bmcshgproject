-- Create CRP locations table
CREATE TABLE public.crp_locations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  mobile_number TEXT,
  zone TEXT NOT NULL,
  ward TEXT,
  current_location POINT,
  last_updated TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  status TEXT DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE', 'ON_FIELD', 'OFFLINE')),
  daily_visits INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create ward head locations table
CREATE TABLE public.ward_head_locations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  zone TEXT NOT NULL,
  ward_number TEXT NOT NULL UNIQUE,
  office_location POINT NOT NULL,
  contact_number TEXT,
  email TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add columns to shgs table for project tracking
ALTER TABLE public.shgs 
ADD COLUMN IF NOT EXISTS project_status TEXT CHECK (project_status IN ('ACTIVE', 'PLANNED', 'COMPLETED')),
ADD COLUMN IF NOT EXISTS project_type TEXT CHECK (project_type IN ('LIVELIHOOD', 'ENTERPRISE', 'TRAINING')),
ADD COLUMN IF NOT EXISTS project_name TEXT;

-- Enable RLS
ALTER TABLE public.crp_locations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ward_head_locations ENABLE ROW LEVEL SECURITY;

-- RLS Policies for crp_locations
CREATE POLICY "CRP locations readable by authenticated users"
  ON public.crp_locations FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "CRP locations manageable by admins and managers"
  ON public.crp_locations FOR ALL
  TO authenticated
  USING (has_role(auth.uid(), 'ADMIN'::app_role) OR has_role(auth.uid(), 'PROJECT_MANAGER'::app_role))
  WITH CHECK (has_role(auth.uid(), 'ADMIN'::app_role) OR has_role(auth.uid(), 'PROJECT_MANAGER'::app_role));

-- RLS Policies for ward_head_locations
CREATE POLICY "Ward head locations readable by authenticated users"
  ON public.ward_head_locations FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Ward head locations manageable by admins"
  ON public.ward_head_locations FOR ALL
  TO authenticated
  USING (has_role(auth.uid(), 'ADMIN'::app_role))
  WITH CHECK (has_role(auth.uid(), 'ADMIN'::app_role));

-- Create triggers for updated_at
CREATE TRIGGER update_crp_locations_updated_at
  BEFORE UPDATE ON public.crp_locations
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_ward_head_locations_updated_at
  BEFORE UPDATE ON public.ward_head_locations
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Enable Realtime
ALTER PUBLICATION supabase_realtime ADD TABLE public.crp_locations;
ALTER PUBLICATION supabase_realtime ADD TABLE public.ward_head_locations;

-- Insert dummy data for 56 CRPs across 8 zones (7 per zone)
-- Zone 1: Airoli
INSERT INTO public.crp_locations (name, mobile_number, zone, ward, current_location, status, daily_visits) VALUES
('Priya Sharma', '9876543210', 'Zone 1', 'Airoli', POINT(72.9982, 19.1568), 'ON_FIELD', 4),
('Anjali Desai', '9876543211', 'Zone 1', 'Airoli', POINT(73.0012, 19.1545), 'ON_FIELD', 3),
('Meera Patil', '9876543212', 'Zone 1', 'Airoli', POINT(72.9995, 19.1590), 'ACTIVE', 5),
('Sunita Kulkarni', '9876543213', 'Zone 1', 'Airoli', POINT(73.0025, 19.1575), 'ON_FIELD', 2),
('Kavita Joshi', '9876543214', 'Zone 1', 'Airoli', POINT(72.9970, 19.1555), 'ON_FIELD', 6),
('Neha Rane', '9876543215', 'Zone 1', 'Airoli', POINT(73.0005, 19.1580), 'ACTIVE', 4),
('Pooja More', '9876543216', 'Zone 1', 'Airoli', POINT(72.9988, 19.1560), 'ON_FIELD', 3);

-- Zone 2: Vashi
INSERT INTO public.crp_locations (name, mobile_number, zone, ward, current_location, status, daily_visits) VALUES
('Rekha Nair', '9876543220', 'Zone 2', 'Vashi', POINT(73.0078, 19.0760), 'ON_FIELD', 5),
('Deepa Menon', '9876543221', 'Zone 2', 'Vashi', POINT(73.0098, 19.0742), 'ON_FIELD', 4),
('Vaishali Shah', '9876543222', 'Zone 2', 'Vashi', POINT(73.0065, 19.0775), 'ACTIVE', 3),
('Smita Ghosh', '9876543223', 'Zone 2', 'Vashi', POINT(73.0110, 19.0755), 'ON_FIELD', 6),
('Lata Pandey', '9876543224', 'Zone 2', 'Vashi', POINT(73.0088, 19.0768), 'ON_FIELD', 5),
('Mangala Iyer', '9876543225', 'Zone 2', 'Vashi', POINT(73.0055, 19.0750), 'ACTIVE', 4),
('Pushpa Reddy', '9876543226', 'Zone 2', 'Vashi', POINT(73.0102, 19.0770), 'ON_FIELD', 3);

-- Zone 3: Nerul
INSERT INTO public.crp_locations (name, mobile_number, zone, ward, current_location, status, daily_visits) VALUES
('Sarita Sawant', '9876543230', 'Zone 3', 'Nerul', POINT(73.0198, 19.0330), 'ON_FIELD', 4),
('Madhuri Kadam', '9876543231', 'Zone 3', 'Nerul', POINT(73.0210, 19.0315), 'ON_FIELD', 5),
('Vidya Bhosale', '9876543232', 'Zone 3', 'Nerul', POINT(73.0185, 19.0345), 'ACTIVE', 3),
('Asha Pawar', '9876543233', 'Zone 3', 'Nerul', POINT(73.0222, 19.0328), 'ON_FIELD', 6),
('Geeta Shinde', '9876543234', 'Zone 3', 'Nerul', POINT(73.0205, 19.0338), 'ON_FIELD', 4),
('Suman Jadhav', '9876543235', 'Zone 3', 'Nerul', POINT(73.0192, 19.0322), 'ACTIVE', 5),
('Vandana Gaikwad', '9876543236', 'Zone 3', 'Nerul', POINT(73.0215, 19.0335), 'ON_FIELD', 3);

-- Zone 4: Belapur
INSERT INTO public.crp_locations (name, mobile_number, zone, ward, current_location, status, daily_visits) VALUES
('Uma Deshmukh', '9876543240', 'Zone 4', 'Belapur', POINT(73.0398, 19.0158), 'ON_FIELD', 5),
('Rohini Kale', '9876543241', 'Zone 4', 'Belapur', POINT(73.0410, 19.0142), 'ON_FIELD', 4),
('Shobha Mane', '9876543242', 'Zone 4', 'Belapur', POINT(73.0385, 19.0175), 'ACTIVE', 3),
('Jyoti Salvi', '9876543243', 'Zone 4', 'Belapur', POINT(73.0422, 19.0155), 'ON_FIELD', 6),
('Pratima Raut', '9876543244', 'Zone 4', 'Belapur', POINT(73.0405, 19.0168), 'ON_FIELD', 5),
('Nanda Thorat', '9876543245', 'Zone 4', 'Belapur', POINT(73.0392, 19.0148), 'ACTIVE', 4),
('Lalita Yadav', '9876543246', 'Zone 4', 'Belapur', POINT(73.0415, 19.0162), 'ON_FIELD', 3);

-- Zone 5: Kharghar
INSERT INTO public.crp_locations (name, mobile_number, zone, ward, current_location, status, daily_visits) VALUES
('Kiran Nikam', '9876543250', 'Zone 5', 'Kharghar', POINT(73.0678, 19.0433), 'ON_FIELD', 4),
('Savita Bhoir', '9876543251', 'Zone 5', 'Kharghar', POINT(73.0690, 19.0418), 'ON_FIELD', 5),
('Urmila Chavan', '9876543252', 'Zone 5', 'Kharghar', POINT(73.0665, 19.0448), 'ACTIVE', 3),
('Bharati Kamble', '9876543253', 'Zone 5', 'Kharghar', POINT(73.0702, 19.0428), 'ON_FIELD', 6),
('Shakuntala Sonar', '9876543254', 'Zone 5', 'Kharghar', POINT(73.0685, 19.0440), 'ON_FIELD', 4),
('Indira Shelke', '9876543255', 'Zone 5', 'Kharghar', POINT(73.0672, 19.0422), 'ACTIVE', 5),
('Leela Ghatge', '9876543256', 'Zone 5', 'Kharghar', POINT(73.0695, 19.0435), 'ON_FIELD', 3);

-- Zone 6: Kopar Khairane
INSERT INTO public.crp_locations (name, mobile_number, zone, ward, current_location, status, daily_visits) VALUES
('Alka Wagh', '9876543260', 'Zone 6', 'Kopar Khairane', POINT(73.0098, 19.1035), 'ON_FIELD', 5),
('Sulabha Shirke', '9876543261', 'Zone 6', 'Kopar Khairane', POINT(73.0110, 19.1020), 'ON_FIELD', 4),
('Sulochana Dhage', '9876543262', 'Zone 6', 'Kopar Khairane', POINT(73.0085, 19.1050), 'ACTIVE', 3),
('Tara Bhosle', '9876543263', 'Zone 6', 'Kopar Khairane', POINT(73.0122, 19.1030), 'ON_FIELD', 6),
('Nalini Deo', '9876543264', 'Zone 6', 'Kopar Khairane', POINT(73.0105, 19.1042), 'ON_FIELD', 5),
('Jayashree Dixit', '9876543265', 'Zone 6', 'Kopar Khairane', POINT(73.0092, 19.1025), 'ACTIVE', 4),
('Sharda Kulkarni', '9876543266', 'Zone 6', 'Kopar Khairane', POINT(73.0115, 19.1038), 'ON_FIELD', 3);

-- Zone 7: Ghansoli
INSERT INTO public.crp_locations (name, mobile_number, zone, ward, current_location, status, daily_visits) VALUES
('Ranjana Lele', '9876543270', 'Zone 7', 'Ghansoli', POINT(72.9958, 19.1218), 'ON_FIELD', 4),
('Shobhana Phadke', '9876543271', 'Zone 7', 'Ghansoli', POINT(72.9970, 19.1202), 'ON_FIELD', 5),
('Kusum Jog', '9876543272', 'Zone 7', 'Ghansoli', POINT(72.9945, 19.1235), 'ACTIVE', 3),
('Anita Oak', '9876543273', 'Zone 7', 'Ghansoli', POINT(72.9982, 19.1212), 'ON_FIELD', 6),
('Rajeshwari Gokhale', '9876543274', 'Zone 7', 'Ghansoli', POINT(72.9965, 19.1228), 'ON_FIELD', 4),
('Sandhya Paranjpe', '9876543275', 'Zone 7', 'Ghansoli', POINT(72.9952, 19.1208), 'ACTIVE', 5),
('Medha Gadkari', '9876543276', 'Zone 7', 'Ghansoli', POINT(72.9975, 19.1222), 'ON_FIELD', 3);

-- Zone 8: Turbhe
INSERT INTO public.crp_locations (name, mobile_number, zone, ward, current_location, status, daily_visits) VALUES
('Vidya Deshpande', '9876543280', 'Zone 8', 'Turbhe', POINT(73.0198, 19.0698), 'ON_FIELD', 5),
('Usha Kelkar', '9876543281', 'Zone 8', 'Turbhe', POINT(73.0210, 19.0682), 'ON_FIELD', 4),
('Sadhana Prabhu', '9876543282', 'Zone 8', 'Turbhe', POINT(73.0185, 19.0715), 'ACTIVE', 3),
('Prema Ranade', '9876543283', 'Zone 8', 'Turbhe', POINT(73.0222, 19.0692), 'ON_FIELD', 6),
('Vasanti Limaye', '9876543284', 'Zone 8', 'Turbhe', POINT(73.0205, 19.0705), 'ON_FIELD', 5),
('Chhaya Thakur', '9876543285', 'Zone 8', 'Turbhe', POINT(73.0192, 19.0688), 'ACTIVE', 4),
('Manjusha Joglekar', '9876543286', 'Zone 8', 'Turbhe', POINT(73.0215, 19.0700), 'ON_FIELD', 3);

-- Insert 8 Ward Head locations (one per zone)
INSERT INTO public.ward_head_locations (name, zone, ward_number, office_location, contact_number, email) VALUES
('Ramesh Kumar', 'Zone 1', 'WH-01', POINT(73.0000, 19.1570), '9988776655', 'ramesh.kumar@nmmc.gov.in'),
('Suresh Patil', 'Zone 2', 'WH-02', POINT(73.0080, 19.0760), '9988776656', 'suresh.patil@nmmc.gov.in'),
('Mahesh Jadhav', 'Zone 3', 'WH-03', POINT(73.0200, 19.0330), '9988776657', 'mahesh.jadhav@nmmc.gov.in'),
('Ganesh Pawar', 'Zone 4', 'WH-04', POINT(73.0400, 19.0160), '9988776658', 'ganesh.pawar@nmmc.gov.in'),
('Rajesh Kamble', 'Zone 5', 'WH-05', POINT(73.0680, 19.0430), '9988776659', 'rajesh.kamble@nmmc.gov.in'),
('Dinesh Wagh', 'Zone 6', 'WH-06', POINT(73.0100, 19.1035), '9988776660', 'dinesh.wagh@nmmc.gov.in'),
('Nilesh Kulkarni', 'Zone 7', 'WH-07', POINT(72.9960, 19.1220), '9988776661', 'nilesh.kulkarni@nmmc.gov.in'),
('Prakash Desai', 'Zone 8', 'WH-08', POINT(73.0200, 19.0700), '9988776662', 'prakash.desai@nmmc.gov.in');

-- Update 20 existing SHGs with active livelihood project data
UPDATE public.shgs 
SET 
  project_status = 'ACTIVE',
  project_type = CASE 
    WHEN random() < 0.4 THEN 'LIVELIHOOD'
    WHEN random() < 0.7 THEN 'ENTERPRISE'
    ELSE 'TRAINING'
  END,
  project_name = CASE 
    WHEN random() < 0.2 THEN 'Tailoring & Embroidery Center'
    WHEN random() < 0.4 THEN 'Food Processing Unit'
    WHEN random() < 0.6 THEN 'Handicraft Production'
    WHEN random() < 0.8 THEN 'Organic Farming Collective'
    ELSE 'Beauty & Wellness Center'
  END,
  geo_coordinates = CASE zone
    WHEN 'Zone 1' THEN POINT(73.0000 + (random() * 0.004 - 0.002), 19.1570 + (random() * 0.004 - 0.002))
    WHEN 'Zone 2' THEN POINT(73.0080 + (random() * 0.004 - 0.002), 19.0760 + (random() * 0.004 - 0.002))
    WHEN 'Zone 3' THEN POINT(73.0200 + (random() * 0.004 - 0.002), 19.0330 + (random() * 0.004 - 0.002))
    WHEN 'Zone 4' THEN POINT(73.0400 + (random() * 0.004 - 0.002), 19.0160 + (random() * 0.004 - 0.002))
    WHEN 'Zone 5' THEN POINT(73.0680 + (random() * 0.004 - 0.002), 19.0430 + (random() * 0.004 - 0.002))
    WHEN 'Zone 6' THEN POINT(73.0100 + (random() * 0.004 - 0.002), 19.1035 + (random() * 0.004 - 0.002))
    WHEN 'Zone 7' THEN POINT(72.9960 + (random() * 0.004 - 0.002), 19.1220 + (random() * 0.004 - 0.002))
    ELSE POINT(73.0200 + (random() * 0.004 - 0.002), 19.0700 + (random() * 0.004 - 0.002))
  END
WHERE id IN (
  SELECT id FROM public.shgs 
  WHERE status = 'ACTIVE'
  ORDER BY random()
  LIMIT 20
);