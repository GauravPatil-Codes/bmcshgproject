import { FileText, Download, Calendar } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";

export default function ReportsPage() {
  const reports = [
    {
      name: "Monthly SHG Performance Report",
      description: "Comprehensive analysis of SHG activities, savings, and compliance",
      lastGenerated: "2024-01-15",
      category: "Performance",
    },
    {
      name: "Financial Summary Report",
      description: "Budget utilization, RF disbursement, and savings analysis",
      lastGenerated: "2024-01-10",
      category: "Financial",
    },
    {
      name: "Training Completion Report",
      description: "Training sessions conducted, participants, and certifications issued",
      lastGenerated: "2024-01-12",
      category: "Training",
    },
    {
      name: "Federation Performance Dashboard",
      description: "ALF and CLF performance metrics and activities",
      lastGenerated: "2024-01-08",
      category: "Federation",
    },
    {
      name: "Geographic Analysis Report",
      description: "Ward-wise and zone-wise SHG distribution and performance",
      lastGenerated: "2024-01-14",
      category: "Geographic",
    },
    {
      name: "Program Progress Report",
      description: "36-month program milestone tracking and achievements",
      lastGenerated: "2024-01-11",
      category: "Program",
    },
  ];

  return (
        <div className="min-h-screen bg-background">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 md:ml-64">
          <div className="container py-8">
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight" data-testid="text-reports-title">
          Reports & Analytics
        </h1>
        <p className="text-muted-foreground mt-1">
          Generate and download comprehensive reports for program monitoring
        </p>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Generate New Report</CardTitle>
          <CardDescription>Create custom reports based on your requirements</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-3 flex-wrap">
            <Button data-testid="button-generate-monthly">
              <FileText className="mr-2 h-4 w-4" />
              Monthly Report
            </Button>
            <Button variant="outline" data-testid="button-generate-quarterly">
              <FileText className="mr-2 h-4 w-4" />
              Quarterly Report
            </Button>
            <Button variant="outline" data-testid="button-generate-annual">
              <FileText className="mr-2 h-4 w-4" />
              Annual Report
            </Button>
            <Button variant="outline" data-testid="button-custom-report">
              <Calendar className="mr-2 h-4 w-4" />
              Custom Date Range
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Available Reports */}
      <div className="grid gap-4 md:grid-cols-2">
        {reports.map((report, i) => (
          <Card key={i} className="hover-elevate" data-testid={`card-report-${i}`}>
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <CardTitle className="text-base mb-1">{report.name}</CardTitle>
                  <CardDescription className="text-sm">
                    {report.description}
                  </CardDescription>
                </div>
                <Badge variant="outline">{report.category}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4 inline mr-1" />
                  Last generated: {new Date(report.lastGenerated).toLocaleDateString()}
                </div>
                <Button variant="ghost" size="sm" data-testid={`button-download-${i}`}>
                  <Download className="mr-2 h-4 w-4" />
                  Download
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
    </div>
        </main>
      </div>
    </div>
  );
}
