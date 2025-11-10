import { FileText, Download, Calendar, RefreshCw, Search, Filter, FileSpreadsheet } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { format, subMonths, startOfMonth, endOfMonth } from "date-fns";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { useState } from "react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";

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
  
  // Filter states
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedType, setSelectedType] = useState<string>("all");
  const [selectedMonth, setSelectedMonth] = useState<string>("all");
  const [selectedYear, setSelectedYear] = useState<string>(new Date().getFullYear().toString());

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

  // Filter reports based on search and filters
  const filteredReports = generatedReports?.filter((report) => {
    const matchesSearch = report.report_name.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === "all" || 
      reportTypes.find(rt => rt.type === report.report_type)?.category === selectedCategory;
    
    const matchesType = selectedType === "all" || report.report_type === selectedType;
    
    const reportDate = new Date(report.period_start);
    const matchesMonth = selectedMonth === "all" || 
      (reportDate.getMonth() + 1).toString() === selectedMonth;
    
    const matchesYear = selectedYear === "all" || 
      reportDate.getFullYear().toString() === selectedYear;
    
    return matchesSearch && matchesCategory && matchesType && matchesMonth && matchesYear;
  });

  // Get unique categories
  const categories = Array.from(new Set(reportTypes.map(rt => rt.category)));

  // Generate month options
  const months = [
    { value: "1", label: "January" },
    { value: "2", label: "February" },
    { value: "3", label: "March" },
    { value: "4", label: "April" },
    { value: "5", label: "May" },
    { value: "6", label: "June" },
    { value: "7", label: "July" },
    { value: "8", label: "August" },
    { value: "9", label: "September" },
    { value: "10", label: "October" },
    { value: "11", label: "November" },
    { value: "12", label: "December" },
  ];

  // Generate year options (last 5 years)
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 5 }, (_, i) => currentYear - i);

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

  // Helper function to format complex values for display
  const formatValueForDisplay = (value: any): string => {
    if (value === null || value === undefined) return '-';
    if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
      return String(value);
    }
    if (Array.isArray(value)) {
      // Format arrays as comma-separated values
      return value.map(v => formatValueForDisplay(v)).join(', ');
    }
    if (typeof value === 'object') {
      // Format objects as key: value pairs
      return Object.entries(value)
        .map(([k, v]) => `${k}: ${formatValueForDisplay(v)}`)
        .join(', ');
    }
    return String(value);
  };

  const handleDownloadPDF = (report: any) => {
    const doc = new jsPDF();
    
    // Header
    doc.setFontSize(20);
    doc.setTextColor(0, 71, 133); // NMMC Primary color
    doc.text(report.report_name, 14, 20);
    
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text(`Period: ${report.report_period}`, 14, 28);
    doc.text(`Generated: ${new Date(report.created_at).toLocaleDateString()}`, 14, 33);

    // Report Data as Tables
    const reportData = report.report_data;
    let startY = 45;

    if (Array.isArray(reportData)) {
      // If data is an array, create a table
      if (reportData.length > 0) {
        const columns = Object.keys(reportData[0]).map(key => ({
          header: key.replace(/_/g, ' ').toUpperCase(),
          dataKey: key
        }));

        autoTable(doc, {
          startY: startY,
          head: [columns.map(col => col.header)],
          body: reportData.map(row => columns.map(col => {
            const value = row[col.dataKey];
            return formatValueForDisplay(value);
          })),
          theme: 'striped',
          headStyles: { fillColor: [0, 71, 133], textColor: 255 },
          styles: { fontSize: 8, cellPadding: 2 },
          columnStyles: {},
          margin: { top: 45 }
        });
      }
    } else if (typeof reportData === 'object' && reportData !== null) {
      // If data is an object, iterate through sections
      Object.entries(reportData).forEach(([sectionKey, sectionValue], index) => {
        const sectionTitle = sectionKey.replace(/_/g, ' ').toUpperCase();
        
        // Add section title
        if (index > 0) startY += 10;
        doc.setFontSize(12);
        doc.setTextColor(0, 71, 133);
        doc.text(sectionTitle, 14, startY);
        startY += 7;

        if (Array.isArray(sectionValue) && sectionValue.length > 0) {
          // Array of objects - create a table
          const columns = Object.keys(sectionValue[0]).map(key => ({
            header: key.replace(/_/g, ' ').toUpperCase(),
            dataKey: key
          }));

          autoTable(doc, {
            startY: startY,
            head: [columns.map(col => col.header)],
            body: sectionValue.map(row => columns.map(col => {
              const value = row[col.dataKey];
              return formatValueForDisplay(value);
            })),
            theme: 'striped',
            headStyles: { fillColor: [0, 71, 133], textColor: 255 },
            styles: { fontSize: 8, cellPadding: 2 },
            margin: { left: 14 }
          });
          
          // Update startY for next section
          startY = (doc as any).lastAutoTable.finalY + 10;
        } else if (typeof sectionValue === 'object' && sectionValue !== null) {
          // Nested object - create key-value table
          const dataArray = Object.entries(sectionValue).map(([key, value]) => [
            key.replace(/_/g, ' ').toUpperCase(),
            formatValueForDisplay(value)
          ]);

          autoTable(doc, {
            startY: startY,
            body: dataArray,
            theme: 'striped',
            styles: { fontSize: 9, cellPadding: 3 },
            columnStyles: {
              0: { cellWidth: 80, fontStyle: 'bold', fillColor: [240, 240, 240] },
              1: { cellWidth: 'auto' }
            },
            margin: { left: 14 }
          });
          
          startY = (doc as any).lastAutoTable.finalY + 10;
        } else {
          // Simple value
          doc.setFontSize(9);
          doc.setTextColor(60);
          doc.text(formatValueForDisplay(sectionValue), 14, startY);
          startY += 7;
        }
      });
    }

    doc.save(`${report.report_name}_${report.report_period}.pdf`);
    toast({ title: "PDF Downloaded", description: "Report downloaded as PDF successfully" });
  };

  const handleDownloadExcel = (report: any) => {
    const reportData = report.report_data;
    const workbook = XLSX.utils.book_new();
    
    // Helper function to flatten nested data for Excel
    const flattenForExcel = (data: any): any[] => {
      if (Array.isArray(data)) {
        return data.map(row => {
          const flatRow: any = {};
          Object.entries(row).forEach(([key, value]) => {
            flatRow[key] = formatValueForDisplay(value);
          });
          return flatRow;
        });
      }
      return [data];
    };

    // Process report data
    if (Array.isArray(reportData)) {
      const flattened = flattenForExcel(reportData);
      const worksheet = XLSX.utils.json_to_sheet(flattened);
      XLSX.utils.book_append_sheet(workbook, worksheet, "Report Data");
    } else if (typeof reportData === 'object' && reportData !== null) {
      // Create separate sheets for each section
      Object.entries(reportData).forEach(([sectionKey, sectionValue]) => {
        const sheetName = sectionKey.substring(0, 31); // Excel sheet name limit
        
        if (Array.isArray(sectionValue) && sectionValue.length > 0) {
          const flattened = flattenForExcel(sectionValue);
          const worksheet = XLSX.utils.json_to_sheet(flattened);
          XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
        } else if (typeof sectionValue === 'object' && sectionValue !== null) {
          const kvData = Object.entries(sectionValue).map(([key, value]) => ({
            Metric: key.replace(/_/g, ' ').toUpperCase(),
            Value: formatValueForDisplay(value)
          }));
          const worksheet = XLSX.utils.json_to_sheet(kvData);
          XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
        } else {
          const worksheet = XLSX.utils.json_to_sheet([
            { Metric: sectionKey.replace(/_/g, ' ').toUpperCase(), Value: formatValueForDisplay(sectionValue) }
          ]);
          XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
        }
      });
    }
    
    // Add metadata sheet
    const metadata = [
      { Field: "Report Name", Value: report.report_name },
      { Field: "Period", Value: report.report_period },
      { Field: "Generated", Value: new Date(report.created_at).toLocaleDateString() },
      { Field: "Report Type", Value: report.report_type }
    ];
    const metaSheet = XLSX.utils.json_to_sheet(metadata);
    XLSX.utils.book_append_sheet(workbook, metaSheet, "Metadata");
    
    XLSX.writeFile(workbook, `${report.report_name}_${report.report_period}.xlsx`);
    toast({ title: "Excel Downloaded", description: "Report downloaded as Excel successfully" });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 md:ml-64">
          <div className="container py-8">
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="rounded-xl gradient-hero p-8 text-white shadow-primary mb-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold md:text-4xl" data-testid="text-reports-title">
            Reports & Analytics
          </h1>
          <p className="text-white/90 text-lg">
            Generate and download comprehensive reports for program monitoring
          </p>
        </div>
      </div>

      {/* Quick Report Generation */}
      <Card className="border-primary/20 shadow-primary">
        <CardHeader className="bg-gradient-to-br from-primary/5 to-accent/5">
          <CardTitle className="text-base text-primary flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Generate Monthly Reports
          </CardTitle>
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

      {/* Filters and Search */}
      <Card className="border-secondary/20 shadow-md">
        <CardHeader className="bg-gradient-to-br from-secondary/5 to-primary/5">
          <CardTitle className="text-base flex items-center gap-2 text-secondary">
            <Filter className="h-5 w-5" />
            Filter Reports
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search reports..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>

            {/* Category Filter */}
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger>
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent className="bg-background z-50">
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Report Type Filter */}
            <Select value={selectedType} onValueChange={setSelectedType}>
              <SelectTrigger>
                <SelectValue placeholder="All Types" />
              </SelectTrigger>
              <SelectContent className="bg-background z-50">
                <SelectItem value="all">All Types</SelectItem>
                {reportTypes.map((type) => (
                  <SelectItem key={type.type} value={type.type}>
                    {type.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Month Filter */}
            <Select value={selectedMonth} onValueChange={setSelectedMonth}>
              <SelectTrigger>
                <SelectValue placeholder="All Months" />
              </SelectTrigger>
              <SelectContent className="bg-background z-50">
                <SelectItem value="all">All Months</SelectItem>
                {months.map((month) => (
                  <SelectItem key={month.value} value={month.value}>
                    {month.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Year Filter */}
            <Select value={selectedYear} onValueChange={setSelectedYear}>
              <SelectTrigger>
                <SelectValue placeholder="Select Year" />
              </SelectTrigger>
              <SelectContent className="bg-background z-50">
                <SelectItem value="all">All Years</SelectItem>
                {years.map((year) => (
                  <SelectItem key={year} value={year.toString()}>
                    {year}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Clear Filters */}
          {(searchQuery || selectedCategory !== "all" || selectedType !== "all" || selectedMonth !== "all" || selectedYear !== new Date().getFullYear().toString()) && (
            <div className="mt-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("all");
                  setSelectedType("all");
                  setSelectedMonth("all");
                  setSelectedYear(new Date().getFullYear().toString());
                }}
              >
                Clear All Filters
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Generated Reports */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Generated Reports</h2>
          {filteredReports && (
            <Badge variant="secondary">
              {filteredReports.length} {filteredReports.length === 1 ? 'Report' : 'Reports'}
            </Badge>
          )}
        </div>
        
        {isLoading ? (
          <div className="text-center py-8 text-muted-foreground">Loading reports...</div>
        ) : filteredReports && filteredReports.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2">
            {filteredReports.map((report) => (
              <Card key={report.id} className="hover:shadow-primary transition-smooth border-l-4 border-l-primary/50">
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
                    <div className="flex gap-2">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleDownloadPDF(report)}
                      >
                        <FileText className="mr-2 h-4 w-4" />
                        PDF
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleDownloadExcel(report)}
                      >
                        <FileSpreadsheet className="mr-2 h-4 w-4" />
                        Excel
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="py-8 text-center text-muted-foreground">
              {generatedReports && generatedReports.length > 0 
                ? "No reports match your filters. Try adjusting your search criteria."
                : "No reports generated yet. Click on any report type above to generate your first report."}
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
