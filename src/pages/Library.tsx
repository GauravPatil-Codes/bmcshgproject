import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import {
  BookOpen,
  FileText,
  Video,
  Download,
  Search,
  Filter,
  FileSpreadsheet,
  GraduationCap,
  Scale,
  TrendingUp,
} from "lucide-react";

const Library = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const resources = {
    training: [
      { id: 1, title: "Panchasutra Training Module", type: "PDF", category: "Training", size: "2.4 MB", downloads: 156 },
      { id: 2, title: "Financial Literacy Course", type: "Video", category: "Training", size: "45 MB", downloads: 234 },
      { id: 3, title: "Digital Banking Guide", type: "PDF", category: "Training", size: "1.8 MB", downloads: 189 },
      { id: 4, title: "Entrepreneurship Workshop", type: "Video", category: "Training", size: "120 MB", downloads: 98 },
    ],
    legal: [
      { id: 5, title: "SHG Registration Guidelines", type: "PDF", category: "Legal", size: "3.2 MB", downloads: 267 },
      { id: 6, title: "Compliance Checklist 2024", type: "Excel", category: "Legal", size: "0.8 MB", downloads: 312 },
      { id: 7, title: "Banking Regulations for SHGs", type: "PDF", category: "Legal", size: "2.1 MB", downloads: 145 },
    ],
    templates: [
      { id: 8, title: "Meeting Minutes Template", type: "Excel", category: "Templates", size: "0.3 MB", downloads: 421 },
      { id: 9, title: "Financial Statement Format", type: "Excel", category: "Templates", size: "0.5 MB", downloads: 389 },
      { id: 10, title: "Loan Application Form", type: "PDF", category: "Templates", size: "0.4 MB", downloads: 278 },
      { id: 11, title: "Member Registration Form", type: "PDF", category: "Templates", size: "0.2 MB", downloads: 456 },
    ],
    bestPractices: [
      { id: 12, title: "Success Stories: Top 10 SHGs", type: "PDF", category: "Best Practices", size: "5.6 MB", downloads: 167 },
      { id: 13, title: "Leadership Case Studies", type: "Video", category: "Best Practices", size: "89 MB", downloads: 134 },
      { id: 14, title: "Income Generation Models", type: "PDF", category: "Best Practices", size: "3.4 MB", downloads: 201 },
    ],
  };

  const getIcon = (type: string) => {
    switch (type) {
      case "PDF": return <FileText className="h-5 w-5 text-red-500" />;
      case "Video": return <Video className="h-5 w-5 text-purple-500" />;
      case "Excel": return <FileSpreadsheet className="h-5 w-5 text-green-500" />;
      default: return <FileText className="h-5 w-5" />;
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Training": return <GraduationCap className="h-5 w-5" />;
      case "Legal": return <Scale className="h-5 w-5" />;
      case "Templates": return <FileSpreadsheet className="h-5 w-5" />;
      case "Best Practices": return <TrendingUp className="h-5 w-5" />;
      default: return <FileText className="h-5 w-5" />;
    }
  };

  const renderResourceList = (items: any[]) => (
    <div className="grid gap-4 md:grid-cols-2">
      {items
        .filter(item => item.title.toLowerCase().includes(searchQuery.toLowerCase()))
        .map((item) => (
          <Card key={item.id} className="hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  {getIcon(item.type)}
                  <div>
                    <CardTitle className="text-base">{item.title}</CardTitle>
                    <CardDescription className="text-sm mt-1">
                      {item.size} • {item.downloads} downloads
                    </CardDescription>
                  </div>
                </div>
                <Badge variant="secondary">{item.type}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full gap-2">
                <Download className="h-4 w-4" />
                Download
              </Button>
            </CardContent>
          </Card>
        ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 md:ml-64 p-6">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
              <BookOpen className="h-8 w-8 text-primary" />
              Resource Library
            </h1>
            <p className="text-muted-foreground mt-2">
              Access training materials, templates, and best practices
            </p>
          </div>

          <div className="mb-6 flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search resources..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button variant="outline" className="gap-2">
              <Filter className="h-4 w-4" />
              Filter
            </Button>
          </div>

          <div className="grid gap-4 md:grid-cols-4 mb-6">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <GraduationCap className="h-4 w-4 text-primary" />
                  Training
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{resources.training.length}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <Scale className="h-4 w-4 text-primary" />
                  Legal
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{resources.legal.length}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <FileSpreadsheet className="h-4 w-4 text-primary" />
                  Templates
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{resources.templates.length}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-primary" />
                  Best Practices
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{resources.bestPractices.length}</div>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="all" className="space-y-6">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="all">All Resources</TabsTrigger>
              <TabsTrigger value="training">Training</TabsTrigger>
              <TabsTrigger value="legal">Legal</TabsTrigger>
              <TabsTrigger value="templates">Templates</TabsTrigger>
              <TabsTrigger value="best">Best Practices</TabsTrigger>
            </TabsList>

            <TabsContent value="all">
              {renderResourceList([...resources.training, ...resources.legal, ...resources.templates, ...resources.bestPractices])}
            </TabsContent>
            <TabsContent value="training">
              {renderResourceList(resources.training)}
            </TabsContent>
            <TabsContent value="legal">
              {renderResourceList(resources.legal)}
            </TabsContent>
            <TabsContent value="templates">
              {renderResourceList(resources.templates)}
            </TabsContent>
            <TabsContent value="best">
              {renderResourceList(resources.bestPractices)}
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  );
};

export default Library;
