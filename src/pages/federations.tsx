import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Building2, TrendingUp, Plus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { KPICard } from "@/components/kpi-card";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import { supabase } from "@/integrations/supabase/client";
import { ALFForm } from "@/components/federations/ALFForm";
import { CLFForm } from "@/components/federations/CLFForm";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { StatsCard } from "@/components/dashboard/StatsCard";
// import type { ALF, CLF } from "@shared/schema";
type ALF = {
  id: number;
  alfCode: string;
  alfName: string;
  zone: string;
  performanceScore?: number;
  currentBalance?: string;
  active?: boolean;
};

type CLF = {
  id: number;
  clfName: string;
  registrationNumber?: string;
  formationDate?: string;
  presidentName?: string;
  performanceScore?: number;
  federationFund?: string;
};

export default function FederationsPage() {
  const [alfFormOpen, setAlfFormOpen] = useState(false);
  const [clfFormOpen, setClfFormOpen] = useState(false);

const { data: alfs, isLoading: alfsLoading } = useQuery<ALF[]>({
  queryKey: ["alfs"],
  queryFn: async () => {
    const { data, error } = await supabase.from("alf").select("*");
    if (error) throw error;
    return data.map((alf: any) => ({
      id: alf.id,
      alfCode: alf.alf_code,
      alfName: alf.alf_name,
      zone: alf.zone,
      performanceScore: alf.performance_score,
      currentBalance: alf.current_balance?.toString() || "0",
      active: true
    }));
  },
});

const { data: clfs, isLoading: clfsLoading } = useQuery<CLF[]>({
  queryKey: ["clfs"],
  queryFn: async () => {
    const { data, error } = await supabase.from("clf").select("*");
    if (error) throw error;
    return data.map((clf: any) => ({
      id: clf.id,
      clfName: clf.clf_name,
      registrationNumber: clf.registration_number,
      formationDate: clf.formation_date,
      presidentName: clf.president_name,
      performanceScore: clf.performance_score,
      federationFund: clf.current_balance?.toString() || "0"
    }));
  },
});

  const isLoading = alfsLoading || clfsLoading;

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-64" />
        <div className="grid gap-4 md:grid-cols-3">
          {[...Array(3)].map((_, i) => (
            <Skeleton key={i} className="h-32" />
          ))}
        </div>
        <Skeleton className="h-96" />
      </div>
    );
  }

  const alfsList = alfs || [];
  const clfsList = clfs || [];
  const activeALFs = alfsList.filter(alf => alf.active).length;
  const avgPerformance = alfsList.length > 0 
    ? Math.round(alfsList.reduce((sum, alf) => sum + (alf.performanceScore || 0), 0) / alfsList.length) 
    : 0;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 md:ml-64">
          <div className="container py-8">
            {/* Hero Section */}
            <div className="rounded-xl gradient-hero p-8 text-white shadow-primary mb-6">
              <div className="flex items-center gap-3">
                <Building2 className="h-10 w-10" />
                <div>
                  <h1 className="text-3xl font-bold md:text-4xl">
                    Federation Management
                  </h1>
                  <p className="text-white/90 text-lg mt-1">
                    Monitor and manage Area Level Federations (ALFs) and City Level Federation (CLF)
                  </p>
                </div>
              </div>
            </div>

    <div className="space-y-6">

      {/* Federation KPIs */}
      <div className="grid gap-4 md:grid-cols-3">
  <StatsCard
    title="Total ALFs"
    value={alfsList.length.toString()}
    subtitle={`${activeALFs} Active Federations`}
    icon={Building2}
    trend={{ value: 5, positive: true }}
    variant="default"
  />
  <StatsCard
    title="CLF Status"
    value={clfsList.length.toString()}
    subtitle="City Level Federation"
    icon={Building2}
    trend={{ value: 2, positive: true }}
    variant="success"
  />
  <StatsCard
    title="Average Performance"
    value={`${avgPerformance}%`}
    subtitle="Across all federations"
    icon={TrendingUp}
    trend={{ value: 5, positive: true }}
    variant="accent"
  />
</div>

      {/* Federation Tabs */}
      <Tabs defaultValue="alfs" className="space-y-4">
        <TabsList>
          <TabsTrigger value="alfs" data-testid="tab-alfs">
            Area Level Federations ({alfsList.length})
          </TabsTrigger>
          <TabsTrigger value="clf" data-testid="tab-clf">
            City Level Federation ({clfsList.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="alfs" className="space-y-4">
          <Card className="border-primary/20 shadow-primary">
            <CardHeader className="bg-gradient-to-br from-primary/5 to-accent/5">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>ALF Performance Overview</CardTitle>
                  <CardDescription>Track performance metrics across all Area Level Federations</CardDescription>
                </div>
                <Button onClick={() => setAlfFormOpen(true)} className="gap-2 bg-accent hover:bg-accent/90">
                  <Plus className="h-4 w-4" />
                  Add ALF
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ALF Code</TableHead>
                      <TableHead>ALF Name</TableHead>
                      <TableHead>Zone</TableHead>
                      <TableHead>SHGs Covered</TableHead>
                      <TableHead>Performance Score</TableHead>
                      <TableHead>Balance (₹)</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {alfsList.map((alf) => (
                      <TableRow key={alf.id} className="hover-elevate" data-testid={`row-alf-${alf.id}`}>
                        <TableCell className="text-sm">{alf.alfCode}</TableCell>
                        <TableCell className="font-medium">{alf.alfName}</TableCell>
                        <TableCell>{alf.zone}</TableCell>
                        <TableCell className="">--</TableCell>
                        <TableCell>
                          <span className="">{alf.performanceScore || 0}%</span>
                        </TableCell>
                        <TableCell className="">
                          {alf.currentBalance ? parseFloat(alf.currentBalance).toLocaleString() : "0"}
                        </TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="sm" data-testid={`button-view-alf-${alf.id}`}>
                            View Details
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="clf" className="space-y-4">
          <Card className="border-secondary/20 shadow-md">
            <CardHeader className="bg-gradient-to-br from-secondary/5 to-primary/5">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>City Level Federation Overview</CardTitle>
                  <CardDescription>Monitor CLF performance and activities</CardDescription>
                </div>
                <Button onClick={() => setClfFormOpen(true)} className="gap-2 bg-accent hover:bg-accent/90">
                  <Plus className="h-4 w-4" />
                  Add CLF
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>CLF Name</TableHead>
                      <TableHead>Registration No.</TableHead>
                      <TableHead>Formation Date</TableHead>
                      <TableHead>President</TableHead>
                      <TableHead>Performance Score</TableHead>
                      <TableHead>Federation Fund (₹)</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {clfsList.map((clf) => (
                      <TableRow key={clf.id} className="hover-elevate" data-testid={`row-clf-${clf.id}`}>
                        <TableCell className="font-medium">{clf.clfName}</TableCell>
                        <TableCell className=" text-sm">{clf.registrationNumber || "--"}</TableCell>
                        <TableCell className="text-sm">
                          {clf.formationDate ? new Date(clf.formationDate).toLocaleDateString() : "--"}
                        </TableCell>
                        <TableCell>{clf.presidentName || "--"}</TableCell>
                        <TableCell>
                          <span className="">{clf.performanceScore || 0}%</span>
                        </TableCell>
                        <TableCell className="">
                          {clf.federationFund ? parseFloat(clf.federationFund).toLocaleString() : "0"}
                        </TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="sm" data-testid={`button-view-clf-${clf.id}`}>
                            View Details
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
    </div>
    </main>
    </div>
    <ALFForm open={alfFormOpen} onOpenChange={setAlfFormOpen} />
    <CLFForm open={clfFormOpen} onOpenChange={setClfFormOpen} />
    </div>  );
}
