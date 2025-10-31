import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useState } from "react";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { ResourceForm } from "@/components/library/ResourceForm";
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
  Plus,
  ExternalLink,
} from "lucide-react";

const Library = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isAddResourceOpen, setIsAddResourceOpen] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: allResources = [], isLoading } = useQuery({
    queryKey: ["library-resources", searchQuery],
    queryFn: async () => {
      let query = supabase
        .from("library_resources")
        .select("*")
        .eq("is_active", true)
        .order("is_featured", { ascending: false })
        .order("created_at", { ascending: false });

      if (searchQuery) {
        query = query.or(
          `title.ilike.%${searchQuery}%,description.ilike.%${searchQuery}%`
        );
      }

      const { data, error } = await query;
      if (error) throw error;
      return data;
    },
  });

  const incrementDownloadMutation = useMutation({
    mutationFn: async (resourceId: string) => {
      const resource = allResources.find((r) => r.id === resourceId);
      if (!resource) return;

      const { error } = await supabase
        .from("library_resources")
        .update({ downloads_count: (resource.downloads_count || 0) + 1 })
        .eq("id", resourceId);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["library-resources"] });
    },
  });

  const handleDownload = (resource: any) => {
    incrementDownloadMutation.mutate(resource.id);
    
    const url = resource.file_url || resource.video_url || resource.external_link;
    if (url) {
      window.open(url, "_blank");
    }
  };

  const handleResourceAdded = () => {
    setIsAddResourceOpen(false);
    queryClient.invalidateQueries({ queryKey: ["library-resources"] });
    toast({
      title: "Resource added successfully",
    });
  };

  const resources = {
    training: allResources.filter((r) => r.category === "Training"),
    legal: allResources.filter((r) => r.category === "Legal"),
    templates: allResources.filter((r) => r.category === "Templates"),
    bestPractices: allResources.filter((r) => r.category === "Best Practices"),
  };

  const getIcon = (type: string) => {
    switch (type) {
      case "PDF": return <FileText className="h-5 w-5 text-red-500" />;
      case "Video": return <Video className="h-5 w-5 text-purple-500" />;
      case "Excel": return <FileSpreadsheet className="h-5 w-5 text-green-500" />;
      case "Word": return <FileText className="h-5 w-5 text-blue-500" />;
      case "PowerPoint": return <FileText className="h-5 w-5 text-orange-500" />;
      case "Link": return <ExternalLink className="h-5 w-5 text-primary" />;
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

  const renderResourceList = (items: any[]) => {
    if (isLoading) {
      return (
        <div className="text-center py-12">
          <p className="text-muted-foreground">Loading resources...</p>
        </div>
      );
    }

    if (items.length === 0) {
      return (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No resources found</p>
        </div>
      );
    }

    return (
      <div className="grid gap-4 md:grid-cols-2">
        {items.map((item) => (
          <Card key={item.id} className="hover-elevate border-accent/20 shadow-md border-l-4 border-l-accent/50 bg-gradient-to-br from-card to-card/50">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3 flex-1">
                  {getIcon(item.resource_type)}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <CardTitle className="text-base truncate">
                        {item.title}
                      </CardTitle>
                      {item.is_featured && (
                        <Badge variant="default" className="text-xs">Featured</Badge>
                      )}
                    </div>
                    <CardDescription className="text-sm mt-1">
                      {item.file_size && `${item.file_size} • `}
                      {item.downloads_count || 0} downloads
                      {item.duration && ` • ${item.duration}`}
                    </CardDescription>
                    {item.description && (
                      <p className="text-xs text-muted-foreground mt-2 line-clamp-2">
                        {item.description}
                      </p>
                    )}
                  </div>
                </div>
                <Badge variant="secondary">{item.resource_type}</Badge>
              </div>
              {item.tags && item.tags.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-2">
                  {item.tags.slice(0, 3).map((tag: string, i: number) => (
                    <Badge key={i} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              )}
            </CardHeader>
            <CardContent>
              <Button 
                variant="outline" 
                className="w-full gap-2"
                onClick={() => handleDownload(item)}
              >
                {item.resource_type === "Video" || item.video_url ? (
                  <>
                    <ExternalLink className="h-4 w-4" />
                    Watch Video
                  </>
                ) : item.resource_type === "Link" || item.external_link ? (
                  <>
                    <ExternalLink className="h-4 w-4" />
                    Open Link
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4" />
                    Download
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 md:ml-64">
          {/* Hero Section */}
          <div className="relative bg-gradient-to-br from-primary via-primary/90 to-secondary text-white py-12 px-6 mb-8 overflow-hidden">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMtMy4zMTQgMC02IDIuNjg2LTYgNnMyLjY4NiA2IDYgNiA2LTIuNjg2IDYtNi0yLjY4Ni02LTYtNnptMC0xOGMtMy4zMTQgMC02IDIuNjg2LTYgNnMyLjY4NiA2IDYgNiA2LTIuNjg2IDYtNi0yLjY4Ni02LTYtNnoiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLW9wYWNpdHk9Ii4xIiBzdHJva2Utd2lkdGg9IjIiLz48L2c+PC9zdmc+')] opacity-10"></div>
            <div className="relative max-w-7xl mx-auto">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-4xl font-bold tracking-tight mb-2 flex items-center gap-3">
                    <BookOpen className="h-10 w-10" />
                    Resource Library
                  </h1>
                  <p className="text-white/90 text-lg max-w-2xl">
                    Access training materials, templates, and best practices
                  </p>
                </div>
                <Button 
                  onClick={() => setIsAddResourceOpen(true)}
                  size="lg"
                  className="bg-white text-primary hover:bg-white/90 shadow-lg"
                >
                  <Plus className="mr-2 h-5 w-5" />
                  Add Resource
                </Button>
              </div>
            </div>
          </div>

          <div className="px-6 pb-6">
            <div className="space-y-6">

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
                <Card className="border-primary/20 shadow-md hover-elevate">
                  <CardHeader className="pb-2 bg-gradient-to-br from-primary/10 to-transparent">
                    <CardTitle className="text-sm font-medium flex items-center gap-2">
                      <GraduationCap className="h-4 w-4 text-primary" />
                      Training
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-primary">{resources.training.length}</div>
                  </CardContent>
                </Card>
                <Card className="border-accent/20 shadow-md hover-elevate">
                  <CardHeader className="pb-2 bg-gradient-to-br from-accent/10 to-transparent">
                    <CardTitle className="text-sm font-medium flex items-center gap-2">
                      <Scale className="h-4 w-4 text-accent" />
                      Legal
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-accent">{resources.legal.length}</div>
                  </CardContent>
                </Card>
                <Card className="border-secondary/20 shadow-md hover-elevate">
                  <CardHeader className="pb-2 bg-gradient-to-br from-secondary/10 to-transparent">
                    <CardTitle className="text-sm font-medium flex items-center gap-2">
                      <FileSpreadsheet className="h-4 w-4 text-secondary" />
                      Templates
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-secondary">{resources.templates.length}</div>
                  </CardContent>
                </Card>
                <Card className="border-warning/20 shadow-md hover-elevate">
                  <CardHeader className="pb-2 bg-gradient-to-br from-warning/10 to-transparent">
                    <CardTitle className="text-sm font-medium flex items-center gap-2">
                      <TrendingUp className="h-4 w-4 text-warning" />
                      Best Practices
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-warning">{resources.bestPractices.length}</div>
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

              {/* Add Resource Dialog */}
              <Dialog open={isAddResourceOpen} onOpenChange={setIsAddResourceOpen}>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Add New Resource</DialogTitle>
              </DialogHeader>
              <ResourceForm onSuccess={handleResourceAdded} />
            </DialogContent>
              </Dialog>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Library;
