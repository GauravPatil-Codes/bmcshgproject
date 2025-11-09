import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Store, TrendingUp, QrCode, Award } from "lucide-react";
import { StreetVendorForm } from "@/components/vendors/StreetVendorForm";
import { StreetVendorList } from "@/components/vendors/StreetVendorList";

const StreetVendorsProgram = () => {
  const [activeTab, setActiveTab] = useState("overview");

  const { data: stats } = useQuery({
    queryKey: ["vendor-stats"],
    queryFn: async () => {
      const { data: vendors, error } = await supabase
        .from("street_vendors")
        .select("*");

      if (error) throw error;

      const total = vendors?.length || 0;
      const active = vendors?.filter(v => v.status === "ACTIVE").length || 0;
      const qrEnabled = vendors?.filter(v => v.qr_code_enabled).length || 0;
      const licensed = vendors?.filter(v => v.license_status === "ISSUED").length || 0;
      const trainingCompleted = vendors?.filter(v => v.hygiene_training_completed && v.customer_service_training_completed).length || 0;
      const avgDailyIncome = vendors?.reduce((sum, v) => sum + (Number(v.daily_income_estimate) || 0), 0) / (total || 1);

      return {
        total,
        active,
        qrEnabled,
        licensed,
        trainingCompleted,
        avgDailyIncome: Math.round(avgDailyIncome),
        target: 5000,
        progress: Math.round((total / 5000) * 100)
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
                    Street Vendors & Hawkers Development Programme
                  </h1>
                  <p className="mt-2 text-lg text-white/90">
                    Formalization & Digital Empowerment of Informal Street Vendors
                  </p>
                </div>
                <div className="flex flex-col gap-2 text-right">
                  <div className="text-sm text-white/80">Target Achievement</div>
                  <div className="text-4xl font-bold">{stats?.progress || 0}%</div>
                  <div className="text-sm text-white/80">{stats?.total || 0} of {stats?.target || 5000}</div>
                </div>
              </div>
            </div>

            {/* Key Metrics */}
            <div className="mb-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <Card className="border-l-4 border-l-primary shadow-primary hover:shadow-lg transition-smooth">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Total Vendors
                </CardTitle>
                <Store className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats?.total || 0}</div>
                <p className="text-xs text-muted-foreground">
                  Target: {stats?.target || 5000} ({stats?.progress || 0}%)
                </p>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-success shadow-md hover:shadow-lg transition-smooth">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  QR Code Enabled
                </CardTitle>
                <QrCode className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats?.qrEnabled || 0}</div>
                <p className="text-xs text-muted-foreground">
                  Digital payments active
                </p>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-secondary shadow-md hover:shadow-lg transition-smooth">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Licensed Vendors
                </CardTitle>
                <Award className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats?.licensed || 0}</div>
                <p className="text-xs text-muted-foreground">
                  Formalized vendors
                </p>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-accent shadow-md hover:shadow-lg transition-smooth">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Avg Daily Income
                </CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">₹{stats?.avgDailyIncome || 0}</div>
                <p className="text-xs text-muted-foreground">
                  Per vendor estimate
                </p>
              </CardContent>
            </Card>
            </div>

            {/* Tabs Section */}
            <Card className="border-primary/20 shadow-lg">
              <CardContent className="pt-6">
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="grid w-full grid-cols-2 mb-6">
                  <TabsTrigger value="overview">Vendors List</TabsTrigger>
                  <TabsTrigger value="add">Add New Vendor</TabsTrigger>
                </TabsList>

                <TabsContent value="overview">
                  <StreetVendorList />
                </TabsContent>

                <TabsContent value="add">
                  <StreetVendorForm onSuccess={() => setActiveTab("overview")} />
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

export default StreetVendorsProgram;
