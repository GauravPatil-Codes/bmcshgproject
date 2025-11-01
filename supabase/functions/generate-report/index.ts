import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.58.0';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface ReportRequest {
  reportType: string;
  periodStart: string;
  periodEnd: string;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    const { reportType, periodStart, periodEnd } = await req.json() as ReportRequest;

    console.log('Generating report:', { reportType, periodStart, periodEnd });

    let reportData: any = {};
    let reportName = '';

    const authHeader = req.headers.get('Authorization')!;
    const token = authHeader.replace('Bearer ', '');
    const { data: { user } } = await supabase.auth.getUser(token);

    if (!user) {
      throw new Error('Unauthorized');
    }

    // Check user role - only admins and project managers can generate reports
    const { data: roleData, error: roleError } = await supabase
      .from('user_roles')
      .select('role')
      .eq('user_id', user.id)
      .single();

    if (roleError || !roleData || !['ADMIN', 'PROJECT_MANAGER'].includes(roleData.role)) {
      console.error('Insufficient permissions for user:', user.id, 'Role:', roleData?.role);
      return new Response(
        JSON.stringify({ error: 'Insufficient permissions to generate reports' }),
        { status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log('User authorized to generate report:', user.id, 'Role:', roleData.role);

    switch (reportType) {
      case 'CRP_PERFORMANCE': {
        reportName = 'CRP Performance Report';
        const { data: crps } = await supabase
          .from('crp_locations')
          .select('*')
          .gte('updated_at', periodStart)
          .lte('updated_at', periodEnd);

        reportData = {
          totalCRPs: crps?.length || 0,
          activeCRPs: crps?.filter(c => c.status === 'ACTIVE').length || 0,
          totalVisits: crps?.reduce((sum, c) => sum + (c.daily_visits || 0), 0) || 0,
          zoneWiseBreakdown: crps?.reduce((acc: any, crp) => {
            acc[crp.zone] = (acc[crp.zone] || 0) + 1;
            return acc;
          }, {}),
          crpDetails: crps || []
        };
        break;
      }

      case 'WARD_HEAD_PERFORMANCE': {
        reportName = 'Ward Head Performance Report';
        const { data: wardHeads } = await supabase
          .from('ward_head_locations')
          .select('*')
          .gte('created_at', periodStart)
          .lte('created_at', periodEnd);

        reportData = {
          totalWardHeads: wardHeads?.length || 0,
          zoneWiseBreakdown: wardHeads?.reduce((acc: any, wh) => {
            acc[wh.zone] = (acc[wh.zone] || 0) + 1;
            return acc;
          }, {}),
          wardHeadDetails: wardHeads || []
        };
        break;
      }

      case 'SHG_PERFORMANCE': {
        reportName = 'Monthly SHG Performance Report';
        const { data: shgs } = await supabase
          .from('shgs')
          .select('*')
          .gte('updated_at', periodStart)
          .lte('updated_at', periodEnd);

        const totalSavings = shgs?.reduce((sum, shg) => sum + Number(shg.current_savings_amount || 0), 0) || 0;
        const avgSavings = shgs && shgs.length > 0 ? totalSavings / shgs.length : 0;

        reportData = {
          totalSHGs: shgs?.length || 0,
          activeSHGs: shgs?.filter(s => s.status === 'ACTIVE').length || 0,
          dormantSHGs: shgs?.filter(s => s.status === 'DORMANT').length || 0,
          totalSavings,
          avgSavings,
          totalRFReceived: shgs?.filter(s => s.revolving_fund_received).length || 0,
          zoneWiseBreakdown: shgs?.reduce((acc: any, shg) => {
            acc[shg.zone] = (acc[shg.zone] || 0) + 1;
            return acc;
          }, {}),
          shgDetails: shgs || []
        };
        break;
      }

      case 'FINANCIAL_SUMMARY': {
        reportName = 'Financial Summary Report';
        const { data: shgs } = await supabase
          .from('shgs')
          .select('*')
          .gte('updated_at', periodStart)
          .lte('updated_at', periodEnd);

        const totalSavings = shgs?.reduce((sum, shg) => sum + Number(shg.current_savings_amount || 0), 0) || 0;
        const totalRF = shgs?.reduce((sum, shg) => sum + Number(shg.rf_amount || 0), 0) || 0;
        const totalLoans = shgs?.reduce((sum, shg) => sum + Number(shg.bank_loan_amount || 0), 0) || 0;

        reportData = {
          totalSavings,
          totalRevolvingFund: totalRF,
          totalBankLoans: totalLoans,
          rfUtilizationAvg: shgs && shgs.length > 0 
            ? shgs.reduce((sum, s) => sum + Number(s.rf_utilization_percentage || 0), 0) / shgs.length 
            : 0,
          shgCount: shgs?.length || 0
        };
        break;
      }

      case 'BASELINE_SURVEY': {
        reportName = 'Baseline Survey Report';
        const { data: surveys } = await supabase
          .from('baseline_surveys')
          .select('*')
          .gte('created_at', periodStart)
          .lte('created_at', periodEnd);

        reportData = {
          totalSurveys: surveys?.length || 0,
          consentGiven: surveys?.filter(s => s.consent).length || 0,
          consentDenied: surveys?.filter(s => !s.consent).length || 0,
          zoneWiseBreakdown: surveys?.reduce((acc: any, survey) => {
            acc[survey.zone] = (acc[survey.zone] || 0) + 1;
            return acc;
          }, {}),
          surveyDetails: surveys || []
        };
        break;
      }

      case 'SHGS_SURVEYED': {
        reportName = 'SHGs Surveyed Report';
        const { data: surveys } = await supabase
          .from('baseline_surveys')
          .select('shg_id, shg_name, zone, ward, survey_date')
          .gte('survey_date', periodStart)
          .lte('survey_date', periodEnd);

        reportData = {
          totalSurveyed: surveys?.length || 0,
          surveyedSHGs: surveys || []
        };
        break;
      }

      case 'SHGS_CREATED': {
        reportName = 'SHGs Created Report';
        const { data: shgs } = await supabase
          .from('shgs')
          .select('*')
          .gte('created_at', periodStart)
          .lte('created_at', periodEnd);

        reportData = {
          totalCreated: shgs?.length || 0,
          zoneWiseBreakdown: shgs?.reduce((acc: any, shg) => {
            acc[shg.zone] = (acc[shg.zone] || 0) + 1;
            return acc;
          }, {}),
          registeredCount: shgs?.filter(s => s.registration_number).length || 0,
          newSHGs: shgs || []
        };
        break;
      }

      case 'MEMBERS_ADDED': {
        reportName = 'Members Added Report';
        const { data: members } = await supabase
          .from('members')
          .select('*, shgs(shg_name, zone, ward)')
          .gte('created_at', periodStart)
          .lte('created_at', periodEnd);

        reportData = {
          totalMembersAdded: members?.length || 0,
          shgWiseBreakdown: members?.reduce((acc: any, member: any) => {
            const shgName = member.shgs?.shg_name || 'Unknown';
            acc[shgName] = (acc[shgName] || 0) + 1;
            return acc;
          }, {}),
          memberDetails: members || []
        };
        break;
      }

      case 'TRAINING_COMPLETION': {
        reportName = 'Training Completion Report';
        const { data: trainings } = await supabase
          .from('training_sessions')
          .select('*')
          .gte('start_date', periodStart)
          .lte('end_date', periodEnd);

        reportData = {
          totalSessions: trainings?.length || 0,
          totalEnrolled: trainings?.reduce((sum, t) => sum + (t.participants_enrolled || 0), 0) || 0,
          totalCompleted: trainings?.reduce((sum, t) => sum + (t.participants_completed || 0), 0) || 0,
          certificationsIssued: trainings?.filter(t => t.certification_issued).length || 0,
          avgFeedbackScore: trainings && trainings.length > 0
            ? trainings.reduce((sum, t) => sum + Number(t.feedback_score || 0), 0) / trainings.length
            : 0,
          trainingDetails: trainings || []
        };
        break;
      }

      case 'FEDERATION_PERFORMANCE': {
        reportName = 'Federation Performance Report';
        const { data: alfs } = await supabase.from('alf').select('*');
        const { data: clfs } = await supabase.from('clf').select('*');

        reportData = {
          totalALFs: alfs?.length || 0,
          totalCLFs: clfs?.length || 0,
          alfDetails: alfs || [],
          clfDetails: clfs || []
        };
        break;
      }

      case 'GEOGRAPHIC_ANALYSIS': {
        reportName = 'Geographic Analysis Report';
        const { data: shgs } = await supabase
          .from('shgs')
          .select('zone, ward, status');

        reportData = {
          zoneWiseCount: shgs?.reduce((acc: any, shg) => {
            acc[shg.zone] = (acc[shg.zone] || 0) + 1;
            return acc;
          }, {}),
          wardWiseCount: shgs?.reduce((acc: any, shg) => {
            const key = `${shg.zone}-${shg.ward}`;
            acc[key] = (acc[key] || 0) + 1;
            return acc;
          }, {}),
          totalSHGs: shgs?.length || 0
        };
        break;
      }

      case 'PROGRAM_PROGRESS': {
        reportName = 'Program Progress Report';
        const { data: shgs } = await supabase.from('shgs').select('*');
        const { data: members } = await supabase.from('members').select('*');
        const { data: trainings } = await supabase.from('training_sessions').select('*');
        const { data: alfs } = await supabase.from('alf').select('*');

        reportData = {
          totalSHGs: shgs?.length || 0,
          activeSHGs: shgs?.filter(s => s.status === 'ACTIVE').length || 0,
          totalMembers: members?.length || 0,
          totalTrainings: trainings?.length || 0,
          totalALFs: alfs?.length || 0,
          ecommerceOnboarded: shgs?.filter(s => s.ecommerce_onboarded).length || 0,
          bankLinkages: shgs?.filter(s => s.bank_loan_amount && Number(s.bank_loan_amount) > 0).length || 0
        };
        break;
      }

      default:
        throw new Error('Invalid report type');
    }

    // Save the report
    const reportPeriod = `${periodStart.substring(0, 7)}`;
    const { data: savedReport, error: saveError } = await supabase
      .from('generated_reports')
      .insert({
        report_type: reportType,
        report_name: reportName,
        report_period: reportPeriod,
        period_start: periodStart,
        period_end: periodEnd,
        report_data: reportData,
        generated_by: user?.id
      })
      .select()
      .single();

    if (saveError) {
      console.error('Error saving report:', saveError);
      throw saveError;
    }

    console.log('Report generated successfully:', savedReport.id);

    return new Response(
      JSON.stringify({ success: true, report: savedReport }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error generating report:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    return new Response(
      JSON.stringify({ error: errorMessage }),
      { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});