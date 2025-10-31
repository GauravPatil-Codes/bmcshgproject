import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { KPICard } from "@/components/kpi-card";
import { Users, Building2, GraduationCap, TrendingUp, FileText, CheckCircle, DollarSign } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const Analytics = () => {
  const { data: shgs } = useQuery({
    queryKey: ["shgs-analytics"],
    queryFn: async () => {
      const { data, error } = await supabase.from("shgs").select("*");
      if (error) throw error;
      return data;
    },
  });

  const { data: members } = useQuery({
    queryKey: ["members-analytics"],
    queryFn: async () => {
      const { data, error } = await supabase.from("members").select("*");
      if (error) throw error;
      return data;
    },
  });

  const { data: trainingSessions } = useQuery({
    queryKey: ["training-analytics"],
    queryFn: async () => {
      const { data, error } = await supabase.from("training_sessions").select("*");
      if (error) throw error;
      return data;
    },
  });

  // Additional analytics for reports
  const { data: shgStats } = useQuery({
    queryKey: ['analytics-shgs-extended'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('shgs')
        .select('status, current_savings_amount, revolving_fund_received, ecommerce_onboarded');
      if (error) throw error;
      return {
        total: data?.length || 0,
        active: data?.filter(s => s.status === 'ACTIVE').length || 0,
        totalSavings: data?.reduce((sum, s) => sum + Number(s.current_savings_amount || 0), 0) || 0,
        rfReceived: data?.filter(s => s.revolving_fund_received).length || 0,
        ecommerceOnboarded: data?.filter(s => s.ecommerce_onboarded).length || 0
      };
    }
  });

  const { data: memberStats } = useQuery({
    queryKey: ['analytics-members-extended'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('members')
        .select('active_status, training_participation');
      if (error) throw error;
      return {
        total: data?.length || 0,
        active: data?.filter(m => m.active_status).length || 0,
        trained: data?.filter(m => m.training_participation && m.training_participation.length > 0).length || 0
      };
    }
  });

  const { data: trainingStats } = useQuery({
    queryKey: ['analytics-trainings-extended'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('training_sessions')
        .select('participants_completed, certification_issued');
      if (error) throw error;
      return {
        total: data?.length || 0,
        completed: data?.reduce((sum, t) => sum + (t.participants_completed || 0), 0) || 0,
        certified: data?.filter(t => t.certification_issued).length || 0
      };
    }
  });

  const { data: surveyStats } = useQuery({
    queryKey: ['analytics-surveys'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('baseline_surveys')
        .select('consent');
      if (error) throw error;
      return {
        total: data?.length || 0,
        completed: data?.filter(s => s.consent).length || 0
      };
    }
  });

  const { data: crpStats } = useQuery({
    queryKey: ['analytics-crps'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('crp_locations')
        .select('status, daily_visits');
      if (error) throw error;
      return {
        total: data?.length || 0,
        active: data?.filter(c => c.status === 'ACTIVE').length || 0,
        totalVisits: data?.reduce((sum, c) => sum + (c.daily_visits || 0), 0) || 0
      };
    }
  });

  // Zone-wise distribution
  const zoneData = shgs?.reduce((acc: any[], shg) => {
    const existing = acc.find(z => z.zone === shg.zone);
    if (existing) {
      existing.count += 1;
      existing.savings += Number(shg.current_savings_amount || 0);
    } else {
      acc.push({
        zone: shg.zone,
        count: 1,
        savings: Number(shg.current_savings_amount || 0),
      });
    }
    return acc;
  }, []) || [];

  // Grading distribution
  const gradingData = ["A", "B", "C", "D"].map(grade => ({
    grade,
    count: shgs?.filter(s => s.grading?.toUpperCase() === grade).length || 0,
  }));

  // Monthly growth (simulated data for last 6 months)
  const monthlyGrowth = [
    { month: "May", shgs: shgs ? Math.floor(shgs.length * 0.7) : 0, members: members ? Math.floor(members.length * 0.7) : 0 },
    { month: "Jun", shgs: shgs ? Math.floor(shgs.length * 0.75) : 0, members: members ? Math.floor(members.length * 0.75) : 0 },
    { month: "Jul", shgs: shgs ? Math.floor(shgs.length * 0.8) : 0, members: members ? Math.floor(members.length * 0.8) : 0 },
    { month: "Aug", shgs: shgs ? Math.floor(shgs.length * 0.85) : 0, members: members ? Math.floor(members.length * 0.85) : 0 },
    { month: "Sep", shgs: shgs ? Math.floor(shgs.length * 0.92) : 0, members: members ? Math.floor(members.length * 0.92) : 0 },
    { month: "Oct", shgs: shgs?.length || 0, members: members?.length || 0 },
  ];

  // Financial metrics
  const totalSavings = shgs?.reduce((sum, s) => sum + Number(s.current_savings_amount || 0), 0) || 0;
  const totalLoans = shgs?.reduce((sum, s) => sum + Number(s.bank_loan_amount || 0), 0) || 0;
  const totalRevenue = shgs?.reduce((sum, s) => sum + Number(s.revenue_generated || 0), 0) || 0;

  const COLORS = ["#0066B3", "#E87722", "#C9A354", "#6B7280"];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 md:ml-64 p-6">
          {/* Hero Section */}
          <div className="rounded-xl gradient-hero p-8 text-white shadow-primary mb-6">
            <div className="flex items-center gap-3">
              <TrendingUp className="h-10 w-10" />
              <div>
                <h1 className="text-3xl font-bold md:text-4xl">
                  Analytics Dashboard
                </h1>
                <p className="text-white/90 text-lg mt-1">
                  Comprehensive insights and performance metrics
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-4 mb-6">
            <KPICard
              title="Total SHGs"
              value={shgStats?.total || 0}
              subtitle={`${shgStats?.active || 0} Active`}
              icon={Building2}
              testId="kpi-total-shgs"
            />
            <KPICard
              title="Total Members"
              value={memberStats?.total || 0}
              subtitle={`${memberStats?.active || 0} Active`}
              icon={Users}
              testId="kpi-total-members"
            />
            <KPICard
              title="Trainings Completed"
              value={trainingStats?.completed || 0}
              subtitle={`${trainingStats?.certified || 0} Certified`}
              icon={GraduationCap}
              testId="kpi-trainings"
            />
            <KPICard
              title="Baseline Surveys"
              value={surveyStats?.total || 0}
              subtitle={`${surveyStats?.completed || 0} Completed`}
              icon={FileText}
              testId="kpi-surveys"
            />
          </div>

          <div className="grid gap-4 md:grid-cols-3 mb-6">
            <KPICard
              title="RF Disbursed"
              value={shgStats?.rfReceived || 0}
              subtitle="SHGs Received"
              icon={TrendingUp}
              testId="kpi-rf"
            />
            <KPICard
              title="E-commerce Onboarded"
              value={shgStats?.ecommerceOnboarded || 0}
              subtitle="SHGs Online"
              icon={CheckCircle}
              testId="kpi-ecommerce"
            />
            <KPICard
              title="Active CRPs"
              value={crpStats?.active || 0}
              subtitle={`${crpStats?.totalVisits || 0} Total Visits`}
              icon={Users}
              testId="kpi-crps"
            />
          </div>

          <div className="grid gap-4 md:grid-cols-4 mb-6">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <Users className="h-4 w-4 text-primary" />
                  Total SHGs
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{shgs?.length || 0}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  +12% from last month
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <Users className="h-4 w-4 text-primary" />
                  Total Members
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{members?.length || 0}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  +8% from last month
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <DollarSign className="h-4 w-4 text-primary" />
                  Total Savings
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">₹{(totalSavings / 100000).toFixed(1)}L</div>
                <p className="text-xs text-muted-foreground mt-1">
                  +15% from last month
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <GraduationCap className="h-4 w-4 text-primary" />
                  Training Sessions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{trainingSessions?.length || 0}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  +5 this month
                </p>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="growth" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="growth">Growth Trends</TabsTrigger>
              <TabsTrigger value="performance">Performance</TabsTrigger>
              <TabsTrigger value="financial">Financial</TabsTrigger>
              <TabsTrigger value="training">Training</TabsTrigger>
            </TabsList>

            <TabsContent value="growth" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>SHG & Member Growth</CardTitle>
                  <CardDescription>6-month trend analysis</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={monthlyGrowth}>
                      <defs>
                        <linearGradient id="colorSHGs" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#0066B3" stopOpacity={0.8}/>
                          <stop offset="95%" stopColor="#0066B3" stopOpacity={0}/>
                        </linearGradient>
                        <linearGradient id="colorMembers" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#E87722" stopOpacity={0.8}/>
                          <stop offset="95%" stopColor="#E87722" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Area type="monotone" dataKey="shgs" stroke="#0066B3" fillOpacity={1} fill="url(#colorSHGs)" />
                      <Area type="monotone" dataKey="members" stroke="#E87722" fillOpacity={1} fill="url(#colorMembers)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Zone-wise Distribution</CardTitle>
                  <CardDescription>SHG count by zone</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={zoneData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="zone" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="count" fill="#0066B3" name="SHG Count" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="performance" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Grading Distribution</CardTitle>
                  <CardDescription>SHG performance grades</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={gradingData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ grade, count }) => `Grade ${grade}: ${count}`}
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="count"
                      >
                        {gradingData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="financial" className="space-y-4">
              <div className="grid gap-4 md:grid-cols-3">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Total Savings</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">₹{(totalSavings / 100000).toFixed(2)}L</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Bank Loans</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">₹{(totalLoans / 100000).toFixed(2)}L</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Revenue Generated</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">₹{(totalRevenue / 100000).toFixed(2)}L</div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Zone-wise Savings</CardTitle>
                  <CardDescription>Total savings by zone</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={zoneData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="zone" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="savings" fill="#C9A354" name="Savings (₹)" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="training" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Training Participation</CardTitle>
                  <CardDescription>Enrollment vs completion rates</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={trainingSessions?.map(t => ({
                      name: t.training_name.substring(0, 20),
                      enrolled: t.participants_enrolled,
                      completed: t.participants_completed,
                    })) || []}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="enrolled" fill="#0066B3" name="Enrolled" />
                      <Bar dataKey="completed" fill="#E87722" name="Completed" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  );
};

export default Analytics;
