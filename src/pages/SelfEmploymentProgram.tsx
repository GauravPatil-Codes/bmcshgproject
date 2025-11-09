import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Users, TrendingUp, CheckCircle, Clock } from "lucide-react";
import { SEPEntrepreneurForm } from "@/components/sep/SEPEntrepreneurForm";
import { SEPEntrepreneurList } from "@/components/sep/SEPEntrepreneurList";

const SelfEmploymentProgram = () => {
  const [activeTab, setActiveTab] = useState("overview");

  const { data: stats } = useQuery({
    queryKey: ["sep-stats"],
    queryFn: async () => {
      const { data: entrepreneurs, error } = await supabase
        .from("sep_entrepreneurs")
        .select("*");

      if (error) throw error;

      const total = entrepreneurs?.length || 0;
      const active = entrepreneurs?.filter(e => e.status === "ACTIVE").length || 0;
      const graduated = entrepreneurs?.filter(e => e.status === "GRADUATED").length || 0;
      const seedGrantsApproved = entrepreneurs?.filter(e => e.seed_grant_status === "APPROVED" || e.seed_grant_status === "DISBURSED").length || 0;
      const dprCompleted = entrepreneurs?.filter(e => e.dpr_status === "COMPLETED" || e.dpr_status === "APPROVED").length || 0;
      const businessRegistered = entrepreneurs?.filter(e => e.business_registration_status === "COMPLETED").length || 0;

      return {
        total,
        active,
        graduated,
        seedGrantsApproved,
        dprCompleted,
        businessRegistered,
        target: 500,
        progress: Math.round((total / 500) * 100)
      };
    },
  });

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 md:ml-64">
          <div className="container py-8">
            {/* Hero Section */}
            <div className="mb-8 rounded-xl gradient-hero p-8 text-white shadow-primary">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <h1 className="text-3xl font-bold md:text-4xl">
                    Self-Employment Programme (SEP)
                  </h1>
                  <p className="mt-2 text-lg text-white/90">
                    Group Enterprise Cluster Support & Individual Entrepreneur Development
                  </p>
                </div>
                <div className="flex flex-col gap-2 text-right">
                  <div className="text-sm text-white/80">Target Achievement</div>
                  <div className="text-4xl font-bold">{stats?.progress || 0}%</div>
                  <div className="text-sm text-white/80">{stats?.total || 0} of {stats?.target || 500}</div>
                </div>
              </div>
            </div>

            {/* Key Metrics */}
            <div className="mb-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <Card className="border-l-4 border-l-primary shadow-primary hover:shadow-lg transition-smooth">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Total Entrepreneurs
                </CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats?.total || 0}</div>
                <p className="text-xs text-muted-foreground">
                  Target: {stats?.target || 500} ({stats?.progress || 0}%)
                </p>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-success shadow-md hover:shadow-lg transition-smooth">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Active Entrepreneurs
                </CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats?.active || 0}</div>
                <p className="text-xs text-muted-foreground">
                  Currently supported
                </p>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-secondary shadow-md hover:shadow-lg transition-smooth">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Seed Grants Approved
                </CardTitle>
                <CheckCircle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats?.seedGrantsApproved || 0}</div>
                <p className="text-xs text-muted-foreground">
                  Funding approved
                </p>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-accent shadow-md hover:shadow-lg transition-smooth">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Business Registered
                </CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats?.businessRegistered || 0}</div>
                <p className="text-xs text-muted-foreground">
                  Formally registered
                </p>
              </CardContent>
            </Card>
            </div>

            {/* Tabs Section */}
            <Card className="border-primary/20 shadow-lg">
              <CardContent className="pt-6">
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="grid w-full grid-cols-2 mb-6">
                  <TabsTrigger value="overview">Entrepreneurs List</TabsTrigger>
                  <TabsTrigger value="add">Add New Entrepreneur</TabsTrigger>
                </TabsList>

                <TabsContent value="overview">
                  <SEPEntrepreneurList />
                </TabsContent>

                <TabsContent value="add">
                  <SEPEntrepreneurForm onSuccess={() => setActiveTab("overview")} />
                </TabsContent>
              </Tabs>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
};

export default SelfEmploymentProgram;
