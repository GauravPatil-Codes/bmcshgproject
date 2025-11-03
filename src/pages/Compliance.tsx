import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Award, CheckCircle2, AlertCircle, FileCheck, Download, FileText, Calendar } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { LicenseList } from "@/components/compliance/LicenseList";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

const Compliance = () => {
  const [selectedEntity, setSelectedEntity] = useState<{ type: "SHG" | "MEMBER"; id: string; name: string } | null>(null);

  const { data: shgs, isLoading } = useQuery({
    queryKey: ["shgs-compliance"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("shgs")
        .select("*")
        .order("grading_score", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  const { data: licenses } = useQuery({
    queryKey: ["all-licenses"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("licenses")
        .select("*, shgs:entity_id(shg_name), members:entity_id(member_name)")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  const panchasutriCriteria = [
    { name: "Regular Meetings", key: "regular_meetings_compliant" },
    { name: "Savings Compliance", key: "savings_compliant" },
    { name: "Internal Lending", key: "internal_lending_compliant" },
    { name: "Loan Repayment", key: "loan_repayment_compliant" },
    { name: "Bookkeeping", key: "bookkeeping_compliant" },
  ];

  const getGradeColor = (grading: string | null) => {
    switch (grading?.toUpperCase()) {
      case "A": return "bg-green-500";
      case "B": return "bg-blue-500";
      case "C": return "bg-yellow-500";
      case "D": return "bg-orange-500";
      default: return "bg-muted";
    }
  };

  const calculateCompliance = (shg: any) => {
    const total = panchasutriCriteria.length;
    const compliant = panchasutriCriteria.filter(c => shg[c.key]).length;
    return Math.round((compliant / total) * 100);
  };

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
                <Award className="h-10 w-10" />
                <div>
                  <h1 className="text-3xl font-bold md:text-4xl">
                    Compliance Management
                  </h1>
                  <p className="text-white/90 text-lg mt-1">
                    Monitor Panchasutra compliance and SHG grading
                  </p>
                </div>
              </div>
            </div>

          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="grading">Grading Status</TabsTrigger>
              <TabsTrigger value="licenses">Licenses</TabsTrigger>
              <TabsTrigger value="audit">Audit Trail</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-4">
              <div className="grid gap-4 md:grid-cols-4">
                <Card className="border-l-4 border-l-success hover:shadow-md transition-smooth">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Total SHGs</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{shgs?.length || 0}</div>
                  </CardContent>
                </Card>
                <Card className="border-l-4 border-l-success hover:shadow-md transition-smooth">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Grade A</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-green-600">
                      {shgs?.filter(s => s.grading?.toUpperCase() === "A").length || 0}
                    </div>
                  </CardContent>
                </Card>
                <Card className="border-l-4 border-l-primary hover:shadow-md transition-smooth">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Fully Compliant</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-primary">
                      {shgs?.filter(s => calculateCompliance(s) === 100).length || 0}
                    </div>
                  </CardContent>
                </Card>
                <Card className="border-l-4 border-l-warning hover:shadow-md transition-smooth">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Needs Attention</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-orange-600">
                      {shgs?.filter(s => calculateCompliance(s) < 60).length || 0}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-secondary/20 shadow-md">
                <CardHeader className="bg-gradient-to-br from-secondary/5 to-primary/5">
                  <CardTitle className="text-secondary">Panchasutra Compliance Status</CardTitle>
                  <CardDescription>Track compliance across all criteria</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {isLoading ? (
                    <>
                      <Skeleton className="h-20 w-full" />
                      <Skeleton className="h-20 w-full" />
                    </>
                  ) : (
                    shgs?.slice(0, 10).map((shg) => (
                      <div key={shg.id} className="space-y-2 p-4 border rounded-lg">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <h3 className="font-semibold">{shg.shg_name}</h3>
                            <Badge className={getGradeColor(shg.grading)}>
                              Grade {shg.grading || "N/A"}
                            </Badge>
                          </div>
                          <span className="text-sm text-muted-foreground">
                            {calculateCompliance(shg)}% Compliant
                          </span>
                        </div>
                        <Progress value={calculateCompliance(shg)} className="h-2" />
                        <div className="flex flex-wrap gap-2 mt-2">
                          {panchasutriCriteria.map((criteria) => (
                            <Badge
                              key={criteria.key}
                              variant={shg[criteria.key] ? "default" : "secondary"}
                              className="flex items-center gap-1"
                            >
                              {shg[criteria.key] ? (
                                <CheckCircle2 className="h-3 w-3" />
                              ) : (
                                <AlertCircle className="h-3 w-3" />
                              )}
                              {criteria.name}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    ))
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="grading" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>SHG Grading Distribution</CardTitle>
                  <CardDescription>Performance grading across all SHGs</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-2">
                    {["A", "B", "C", "D"].map((grade) => {
                      const count = shgs?.filter(s => s.grading?.toUpperCase() === grade).length || 0;
                      const percentage = shgs ? Math.round((count / shgs.length) * 100) : 0;
                      return (
                        <div key={grade} className="p-4 border rounded-lg space-y-2">
                          <div className="flex items-center justify-between">
                            <h3 className="font-semibold flex items-center gap-2">
                              <span className={`w-3 h-3 rounded-full ${getGradeColor(grade)}`} />
                              Grade {grade}
                            </h3>
                            <span className="text-2xl font-bold">{count}</span>
                          </div>
                          <Progress value={percentage} className="h-2" />
                          <p className="text-sm text-muted-foreground">{percentage}% of total SHGs</p>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="licenses" className="space-y-4">
              <div className="grid gap-4 md:grid-cols-3">
                <Card className="border-l-4 border-l-primary">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Total Licenses</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{licenses?.length || 0}</div>
                  </CardContent>
                </Card>
                <Card className="border-l-4 border-l-success">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Active Licenses</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-green-600">
                      {licenses?.filter(l => l.license_status === "ACTIVE").length || 0}
                    </div>
                  </CardContent>
                </Card>
                <Card className="border-l-4 border-l-warning">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Expiring Soon</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-orange-600">
                      {licenses?.filter(l => {
                        if (!l.expiry_date) return false;
                        const daysUntilExpiry = Math.ceil((new Date(l.expiry_date).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
                        return daysUntilExpiry > 0 && daysUntilExpiry <= 30;
                      }).length || 0}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>License & Certification Overview</CardTitle>
                  <CardDescription>
                    View and manage licenses for all SHGs and members
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {isLoading ? (
                      <>
                        <Skeleton className="h-20 w-full" />
                        <Skeleton className="h-20 w-full" />
                      </>
                    ) : licenses && licenses.length > 0 ? (
                      licenses.map((license) => (
                        <div
                          key={license.id}
                          className="p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                        >
                          <div className="flex items-start justify-between">
                            <div className="space-y-1 flex-1">
                              <div className="flex items-center gap-2">
                                <FileText className="h-4 w-4 text-muted-foreground" />
                                <h4 className="font-semibold">
                                  {license.license_type.replace(/_/g, " ")}
                                </h4>
                                <Badge
                                  variant={
                                    license.license_status === "ACTIVE"
                                      ? "default"
                                      : license.license_status === "EXPIRED"
                                      ? "destructive"
                                      : "secondary"
                                  }
                                >
                                  {license.license_status}
                                </Badge>
                              </div>
                              <p className="text-sm text-muted-foreground">
                                {license.entity_type} • License #{license.license_number || "N/A"}
                              </p>
                              {license.expiry_date && (
                                <p className="text-sm flex items-center gap-1">
                                  <Calendar className="h-3 w-3" />
                                  Expires: {new Date(license.expiry_date).toLocaleDateString()}
                                </p>
                              )}
                            </div>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() =>
                                setSelectedEntity({
                                  type: license.entity_type as "SHG" | "MEMBER",
                                  id: license.entity_id,
                                  name: license.entity_type,
                                })
                              }
                            >
                              View Details
                            </Button>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-12 text-muted-foreground">
                        <FileText className="h-12 w-12 mx-auto mb-4 text-muted-foreground/50" />
                        <p>No licenses or certifications added yet</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="audit" className="space-y-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle>Audit Trail</CardTitle>
                    <CardDescription>Compliance verification history</CardDescription>
                  </div>
                  <Button variant="outline" className="gap-2">
                    <Download className="h-4 w-4" />
                    Export Report
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {shgs?.filter(s => s.last_grading_date).map((shg) => (
                      <div key={shg.id} className="flex items-start gap-4 p-4 border rounded-lg">
                        <FileCheck className="h-5 w-5 text-primary mt-1" />
                        <div className="flex-1">
                          <h3 className="font-semibold">{shg.shg_name}</h3>
                          <p className="text-sm text-muted-foreground">
                            Last graded: {new Date(shg.last_grading_date).toLocaleDateString()}
                          </p>
                          <div className="flex gap-2 mt-2">
                            <Badge className={getGradeColor(shg.grading)}>
                              Grade {shg.grading}
                            </Badge>
                            <Badge variant="outline">
                              Score: {shg.grading_score || 0}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
          </div>
        </main>
      </div>

      {/* License Detail Dialog */}
      <Dialog open={!!selectedEntity} onOpenChange={() => setSelectedEntity(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Licenses & Certifications</DialogTitle>
          </DialogHeader>
          {selectedEntity && (
            <LicenseList
              entityType={selectedEntity.type}
              entityId={selectedEntity.id}
              entityName={selectedEntity.name}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Compliance;
