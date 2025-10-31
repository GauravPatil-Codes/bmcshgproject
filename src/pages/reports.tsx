import { FileText, Download, Calendar, RefreshCw } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { format, subMonths, startOfMonth, endOfMonth } from "date-fns";

const reportTypes = [
  { type: 'CRP_PERFORMANCE', name: 'CRP Performance Report', category: 'Performance' },
  { type: 'WARD_HEAD_PERFORMANCE', name: 'Ward Head Performance Report', category: 'Performance' },
  { type: 'SHG_PERFORMANCE', name: 'Monthly SHG Performance Report', category: 'Performance' },
  { type: 'FINANCIAL_SUMMARY', name: 'Financial Summary Report', category: 'Financial' },
  { type: 'BASELINE_SURVEY', name: 'Baseline Survey Report', category: 'Survey' },
  { type: 'SHGS_SURVEYED', name: 'SHGs Surveyed Report', category: 'Survey' },
  { type: 'SHGS_CREATED', name: 'SHGs Created Report', category: 'Creation' },
  { type: 'MEMBERS_ADDED', name: 'Members Added Report', category: 'Creation' },
  { type: 'TRAINING_COMPLETION', name: 'Training Completion Report', category: 'Training' },
  { type: 'FEDERATION_PERFORMANCE', name: 'Federation Performance Report', category: 'Federation' },
  { type: 'GEOGRAPHIC_ANALYSIS', name: 'Geographic Analysis Report', category: 'Geographic' },
  { type: 'PROGRAM_PROGRESS', name: 'Program Progress Report', category: 'Program' },
];

export default function ReportsPage() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch all generated reports
  const { data: generatedReports, isLoading } = useQuery({
    queryKey: ['generated-reports'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('generated_reports')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data;
    }
  });

  // Generate report mutation
  const generateReport = useMutation({
    mutationFn: async ({ reportType, periodStart, periodEnd }: { 
      reportType: string; 
      periodStart: string; 
      periodEnd: string; 
    }) => {
      const { data: { session } } = await supabase.auth.getSession();
      
      const response = await supabase.functions.invoke('generate-report', {
        body: { reportType, periodStart, periodEnd },
        headers: {
          Authorization: `Bearer ${session?.access_token}`
        }
      });

      if (response.error) throw response.error;
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['generated-reports'] });
      toast({
        title: "Report Generated",
        description: "Your report has been generated successfully."
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to generate report",
        variant: "destructive"
      });
    }
  });

  const handleGenerateMonthly = (reportType: string) => {
    const now = new Date();
    const lastMonth = subMonths(now, 1);
    const periodStart = format(startOfMonth(lastMonth), 'yyyy-MM-dd');
    const periodEnd = format(endOfMonth(lastMonth), 'yyyy-MM-dd');

    generateReport.mutate({ reportType, periodStart, periodEnd });
  };

  const handleDownloadReport = (report: any) => {
    const dataStr = JSON.stringify(report.report_data, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${report.report_name}_${report.report_period}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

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

      {/* Quick Report Generation */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Generate Monthly Reports</CardTitle>
          <CardDescription>Generate reports for the previous month automatically</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {reportTypes.map((reportType) => (
              <Button
                key={reportType.type}
                variant="outline"
                onClick={() => handleGenerateMonthly(reportType.type)}
                disabled={generateReport.isPending}
                className="justify-start"
              >
                {generateReport.isPending ? (
                  <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <FileText className="mr-2 h-4 w-4" />
                )}
                {reportType.name}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Generated Reports */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Generated Reports</h2>
        {isLoading ? (
          <div className="text-center py-8 text-muted-foreground">Loading reports...</div>
        ) : generatedReports && generatedReports.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2">
            {generatedReports.map((report) => (
              <Card key={report.id} className="hover-elevate">
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <CardTitle className="text-base mb-1">{report.report_name}</CardTitle>
                      <CardDescription className="text-sm">
                        Period: {report.report_period}
                      </CardDescription>
                    </div>
                    <Badge variant="outline">
                      {reportTypes.find(rt => rt.type === report.report_type)?.category || 'General'}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4 inline mr-1" />
                      Generated: {new Date(report.created_at).toLocaleDateString()}
                    </div>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => handleDownloadReport(report)}
                    >
                      <Download className="mr-2 h-4 w-4" />
                      Download
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="py-8 text-center text-muted-foreground">
              No reports generated yet. Click on any report type above to generate your first report.
            </CardContent>
          </Card>
        )}
      </div>
    </div>
    </div>
        </main>
      </div>
    </div>
  );
}
