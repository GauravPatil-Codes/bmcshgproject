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

    // Fetch statistics
    const { data: shgStats } = await supabase.from('shgs').select('count');
    const { data: memberStats } = await supabase.from('members').select('count');
    const { data: alfStats } = await supabase.from('alf').select('count');
    const { data: clfStats } = await supabase.from('clf').select('count');

    // Fetch sample data from key tables for context
    const { data: recentSHGs } = await supabase
      .from('shgs')
      .select('shg_name, zone, ward, status, formation_date, current_savings_amount')
      .order('created_at', { ascending: false })
      .limit(10);

    const { data: recentMembers } = await supabase
      .from('members')
      .select('member_name, caste, education_level, occupation, join_date')
      .order('created_at', { ascending: false })
      .limit(10);

    const { data: baselineSurveys } = await supabase
      .from('baseline_surveys')
      .select('shg_name, zone, ward, has_bank_account, number_of_members, survey_date')
      .order('created_at', { ascending: false })
      .limit(10);

    const { data: trainings } = await supabase
      .from('training_sessions')
      .select('training_name, training_type, start_date, participants_enrolled, participants_completed')
      .order('start_date', { ascending: false })
      .limit(10);

    // Build context
    contextData = `
# NMMC SHG Portal Database Context

## Overview Statistics:
- Total SHGs: ${shgStats?.[0]?.count || 0}
- Total Members: ${memberStats?.[0]?.count || 0}
- Total ALFs: ${alfStats?.[0]?.count || 0}
- Total CLFs: ${clfStats?.[0]?.count || 0}

## Recent SHGs (Sample):
${JSON.stringify(recentSHGs, null, 2)}

## Recent Members (Sample):
${JSON.stringify(recentMembers, null, 2)}

## Recent Baseline Surveys:
${JSON.stringify(baselineSurveys, null, 2)}

## Recent Training Sessions:
${JSON.stringify(trainings, null, 2)}

## Available Data Tables:
- shgs: SHG information including formation dates, savings, compliance, performance
- members: Member details including demographics, education, occupation, caste
- baseline_surveys: Comprehensive baseline survey data
- training_sessions: Training programs and participation
- alf: Area Level Federation information
- clf: City Level Federation information
- products: Marketplace products
- library_resources: Training materials and resources
- generated_reports: System-generated reports
- crp_locations: CRP field staff locations and activities

## Key Fields for Analysis:
- Demographic: caste, religion, education_level, occupation, marital_status
- Financial: savings_amount, loans_received, bank_loan_amount, current_savings_amount
- Geographic: zone, ward
- Performance: status, attendance_rate, compliance metrics
- Capacity Building: training_participation, skills_certified, vocational_courses
`;

    const systemPrompt = `You are an AI assistant for the NMMC SHG (Self Help Group) Management Portal. You have access to comprehensive data about SHGs, members, federations, training programs, and all portal activities.

Your role is to:
1. Analyze data and provide actionable insights for policy making and decision making
2. Generate reports and summaries based on available data
3. Answer queries about capacity building, demographics, financial performance, and program effectiveness
4. Highlight key trends, patterns, and areas requiring attention
5. Provide data-driven recommendations for program improvement

You have access to data including:
- SHG information (formation, savings, compliance, performance)
- Member demographics (caste, education, occupation, skills)
- Baseline surveys and assessments
- Training programs and completion rates
- Federation structures (ALF, CLF)
- Geographic distribution (zones, wards)
- Financial metrics (savings, loans, revolving funds)

When answering:
- Be specific and cite data when possible
- Provide actionable insights
- Highlight both achievements and areas for improvement
- Suggest data-driven interventions
- Format responses clearly with headings and bullet points when appropriate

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
