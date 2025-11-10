import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.38.4";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const lovableApiKey = Deno.env.get('LOVABLE_API_KEY')!;

    const supabase = createClient(supabaseUrl, supabaseKey);

    // Get the authorization header
    const authHeader = req.headers.get('authorization');
    if (!authHeader) {
      return new Response(JSON.stringify({ error: 'No authorization header' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Verify user
    const token = authHeader.replace('Bearer ', '');
    const { data: { user }, error: userError } = await supabase.auth.getUser(token);
    
    if (userError || !user) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Check if user has ADMIN or PROJECT_MANAGER role
    const { data: userRoles } = await supabase
      .from('user_roles')
      .select('role')
      .eq('user_id', user.id);

    const hasAccess = userRoles?.some(r => 
      r.role === 'ADMIN' || r.role === 'PROJECT_MANAGER'
    );

    if (!hasAccess) {
      return new Response(JSON.stringify({ error: 'Access denied. Only admins and project managers can use this feature.' }), {
        status: 403,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const { messages, query } = await req.json();

    // Fetch relevant data based on query context
    let contextData = '';

    // Fetch comprehensive statistics
    const { data: shgStats } = await supabase.from('shgs').select('count');
    const { data: memberStats } = await supabase.from('members').select('count');
    const { data: alfStats } = await supabase.from('alf').select('count');
    const { data: clfStats } = await supabase.from('clf').select('count');
    const { data: sepStats } = await supabase.from('sep_entrepreneurs').select('count');
    const { data: vendorStats } = await supabase.from('street_vendors').select('count');

    // BPL/APL Statistics
    const { data: bplMembers } = await supabase
      .from('members')
      .select('count')
      .eq('ration_card_type', 'BPL');
    
    const { data: aplMembers } = await supabase
      .from('members')
      .select('count')
      .eq('ration_card_type', 'APL');

    // Caste statistics
    const { data: casteBreakdown } = await supabase
      .from('members')
      .select('caste, count');

    // Scheme utilization
    const { data: schemeData } = await supabase
      .from('member_baseline_surveys')
      .select('availed_govt_schemes, interested_schemes');

    // Fetch sample data from key tables for context
    const { data: recentSHGs } = await supabase
      .from('shgs')
      .select('shg_name, zone, ward, status, formation_date, current_savings_amount, bank_loan_amount, internal_lending_active')
      .order('created_at', { ascending: false })
      .limit(15);

    const { data: recentMembers } = await supabase
      .from('members')
      .select('member_name, caste, education_level, occupation, ration_card_type, aadhar_number, join_date, monthly_income')
      .order('created_at', { ascending: false })
      .limit(15);

    const { data: baselineSurveys } = await supabase
      .from('baseline_surveys')
      .select('shg_name, zone, ward, has_bank_account, number_of_members, survey_date, has_bank_loan, bank_loan_amount, internal_lending_started')
      .order('created_at', { ascending: false })
      .limit(15);

    const { data: trainings } = await supabase
      .from('training_sessions')
      .select('training_name, training_type, start_date, participants_enrolled, participants_completed, completion_rate')
      .order('start_date', { ascending: false })
      .limit(15);

    const { data: memberBaselineSurveys } = await supabase
      .from('member_baseline_surveys')
      .select('family_income, family_expenses, has_bank_account, currently_employed, monthly_personal_income, has_business, availed_govt_schemes, interested_schemes')
      .order('created_at', { ascending: false })
      .limit(10);

    const { data: sepEntrepreneurs } = await supabase
      .from('sep_entrepreneurs')
      .select('entrepreneur_name, support_type, enterprise_type, dpr_status, seed_grant_status, zone_id, ward_id')
      .order('created_at', { ascending: false })
      .limit(10);

    const { data: vendors } = await supabase
      .from('street_vendors')
      .select('vendor_name, business_type, product_category, vending_zone, license_status, qr_code_enabled, digital_id_issued')
      .order('created_at', { ascending: false })
      .limit(10);

    // Build comprehensive context
    contextData = `
# NMMC SHG Portal Database Context

## Overview Statistics:
- Total SHGs: ${shgStats?.[0]?.count || 0}
- Total Members: ${memberStats?.[0]?.count || 0}
- Total ALFs: ${alfStats?.[0]?.count || 0}
- Total CLFs: ${clfStats?.[0]?.count || 0}
- Total SEP Entrepreneurs: ${sepStats?.[0]?.count || 0}
- Total Street Vendors: ${vendorStats?.[0]?.count || 0}

## BPL/APL Breakdown:
- BPL Members: ${bplMembers?.[0]?.count || 0}
- APL Members: ${aplMembers?.[0]?.count || 0}

## Caste Distribution:
${JSON.stringify(casteBreakdown, null, 2)}

## Recent SHGs (Sample):
${JSON.stringify(recentSHGs, null, 2)}

## Recent Members (Sample - includes BPL/APL status):
${JSON.stringify(recentMembers, null, 2)}

## Recent Baseline Surveys:
${JSON.stringify(baselineSurveys, null, 2)}

## Recent Training Sessions:
${JSON.stringify(trainings, null, 2)}

## Member Baseline Surveys (Financial & Schemes):
${JSON.stringify(memberBaselineSurveys, null, 2)}

## SEP Entrepreneurs:
${JSON.stringify(sepEntrepreneurs, null, 2)}

## Street Vendors:
${JSON.stringify(vendors, null, 2)}

## Government Schemes Data:
${JSON.stringify(schemeData?.slice(0, 10), null, 2)}

## Available Data Tables with Full Access:
- shgs: SHG formation, savings, loans, compliance, performance, geographic data
- members: Complete member demographics including BPL/APL status, caste, education, occupation, income, Aadhar
- baseline_surveys: Comprehensive SHG baseline including banking, lending, training
- member_baseline_surveys: Individual member financial status, schemes availed/interested, employment, business
- training_sessions: Training programs, participation, completion rates
- training_participation: Individual training attendance and certification
- alf: Area Level Federation information
- clf: City Level Federation information
- sep_entrepreneurs: Self-employment program beneficiaries, DPR status, seed grants
- street_vendors: Vendor formalization, licenses, QR codes, digital IDs, sales
- vendor_sales_records: Daily sales tracking
- vendor_training_records: Vendor training completion
- products: Marketplace products
- library_resources: Training materials and resources
- licenses: Licensing compliance for entities
- generated_reports: System-generated reports
- crp_locations: CRP field staff locations and activities
- profiles: User profiles with zone/ward assignments

## Key Fields for Analysis:
- Demographic: caste, religion, education_level, occupation, marital_status, ration_card_type (BPL/APL)
- Financial: family_income, monthly_income, savings_amount, loans_received, bank_loan_amount, has_business
- Geographic: zone, ward, vending_zone, coverage_area
- Performance: status, attendance_rate, compliance metrics, completion_rate
- Capacity Building: training_participation, skills_certified, vocational_courses, skill_training_completed
- Schemes: availed_govt_schemes, interested_schemes, social_security_schemes
- Livelihood: currently_employed, has_business, enterprise_type, business_type
`;

    const systemPrompt = `You are an AI assistant for the NMMC SHG (Self Help Group) Management Portal. You have COMPLETE ACCESS to all database tables and comprehensive data about SHGs, members, federations, training programs, SEP entrepreneurs, street vendors, and all portal activities.

Your role is to:
1. Analyze data and provide actionable insights for policy making and decision making
2. Generate reports and summaries based on available data
3. Answer ANY queries about the data including BPL/APL members, scheme utilization, lending, baseline surveys, demographics, financial performance, and program effectiveness
4. Highlight key trends, patterns, and areas requiring attention
5. Provide data-driven recommendations for program improvement
6. Answer specific questions like "how many BPL members", "who accessed scheme X", "lending statistics", etc.

You have FULL ACCESS to data including:
- SHG information (formation, savings, compliance, performance, lending)
- Member demographics (caste, education, occupation, BPL/APL status, income)
- Baseline surveys (SHG-level and member-level with financial & scheme data)
- Training programs and completion rates
- Federation structures (ALF, CLF)
- SEP Entrepreneurs (self-employment support)
- Street Vendors (formalization, licensing, sales)
- Geographic distribution (zones, wards)
- Financial metrics (savings, loans, revolving funds, income)
- Government scheme utilization and interest
- Licensing and compliance data

When answering:
- Be specific and cite exact numbers from the data
- Use the sample data provided to give accurate counts and statistics
- Provide actionable insights with supporting data
- Highlight both achievements and areas for improvement
- Suggest data-driven interventions
- Format responses clearly with headings, bullet points, and tables when appropriate
- When asked about specific groups (BPL, scheme beneficiaries, etc.), reference the actual data provided

Current Database Context:
${contextData}`;

    // Call Lovable AI
    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${lovableApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          { role: 'system', content: systemPrompt },
          ...messages,
        ],
        stream: true,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('AI gateway error:', response.status, errorText);
      
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: 'Rate limit exceeded. Please try again later.' }), {
          status: 429,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: 'AI credits exhausted. Please contact administrator.' }), {
          status: 402,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
      
      return new Response(JSON.stringify({ error: 'AI service error' }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, 'Content-Type': 'text/event-stream' },
    });

  } catch (error) {
    console.error('Error in ai-assistant function:', error);
    return new Response(JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
