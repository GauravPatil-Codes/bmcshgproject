import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Users, Search, FileText } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export const MemberDashboard = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [wardFilter, setWardFilter] = useState<string>("all");
  const [casteFilter, setCasteFilter] = useState<string>("all");
  const [povertyFilter, setPovertyFilter] = useState<string>("all");

  const { data: members, isLoading } = useQuery({
    queryKey: ["all-members"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("members")
        .select(`
          *,
          shgs!inner(shg_name, ward, zone)
        `)
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data;
    },
  });

  const filteredMembers = members?.filter((member: any) => {
    const matchesSearch =
      member.member_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.mobile_number?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesWard = wardFilter === "all" || member.shgs?.ward === wardFilter;
    const matchesCaste = casteFilter === "all" || member.caste === casteFilter;
    const matchesPoverty =
      povertyFilter === "all" || member.poverty_line_status === povertyFilter;

    return matchesSearch && matchesWard && matchesCaste && matchesPoverty;
  });

  // Calculate statistics
  const totalMembers = filteredMembers?.length || 0;
  const bplCount = filteredMembers?.filter((m: any) => m.poverty_line_status === "BPL").length || 0;
  const aplCount = filteredMembers?.filter((m: any) => m.poverty_line_status === "APL").length || 0;
  const totalSavings = filteredMembers?.reduce((sum: number, m: any) => sum + (m.savings_amount || 0), 0) || 0;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 md:ml-64">
          <div className="container py-8">
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl font-bold">Member Dashboard</h1>
                <p className="text-muted-foreground mt-1">
                  Comprehensive member data and baseline survey information
                </p>
              </div>

              {/* Statistics Cards */}
              <div className="grid gap-4 md:grid-cols-4">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Members</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{totalMembers}</div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">BPL Members</CardTitle>
                    <FileText className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{bplCount}</div>
                    <p className="text-xs text-muted-foreground">
                      {totalMembers > 0 ? ((bplCount / totalMembers) * 100).toFixed(1) : 0}% of total
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">APL Members</CardTitle>
                    <FileText className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{aplCount}</div>
                    <p className="text-xs text-muted-foreground">
                      {totalMembers > 0 ? ((aplCount / totalMembers) * 100).toFixed(1) : 0}% of total
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Savings</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">₹{totalSavings.toLocaleString()}</div>
                  </CardContent>
                </Card>
              </div>

              {/* Filters */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Search & Filters</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-5">
                    <div className="relative md:col-span-2">
                      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        placeholder="Search by name or mobile..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                      />
                    </div>

                    <Select value={wardFilter} onValueChange={setWardFilter}>
                      <SelectTrigger>
                        <SelectValue placeholder="Ward" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Wards</SelectItem>
                        {[...Array(20)].map((_, i) => (
                          <SelectItem key={i} value={`Ward ${i + 1}`}>
                            Ward {i + 1}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>

                    <Select value={casteFilter} onValueChange={setCasteFilter}>
                      <SelectTrigger>
                        <SelectValue placeholder="Caste" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Castes</SelectItem>
                        <SelectItem value="General">General</SelectItem>
                        <SelectItem value="OBC">OBC</SelectItem>
                        <SelectItem value="SC">SC</SelectItem>
                        <SelectItem value="ST">ST</SelectItem>
                      </SelectContent>
                    </Select>

                    <Select value={povertyFilter} onValueChange={setPovertyFilter}>
                      <SelectTrigger>
                        <SelectValue placeholder="APL/BPL" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All</SelectItem>
                        <SelectItem value="APL">APL</SelectItem>
                        <SelectItem value="BPL">BPL</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              {/* Member Data Table */}
              <Card>
                <CardHeader>
                  <CardTitle>Member Data</CardTitle>
                </CardHeader>
                <CardContent>
                  <Tabs defaultValue="list" className="w-full">
                    <TabsList>
                      <TabsTrigger value="list">List View</TabsTrigger>
                      <TabsTrigger value="baseline">Baseline Surveys</TabsTrigger>
                      <TabsTrigger value="skills">Skills Analysis</TabsTrigger>
                    </TabsList>

                    <TabsContent value="list" className="space-y-4 mt-4">
                      {isLoading ? (
                        <div className="text-center py-8">Loading...</div>
                      ) : filteredMembers && filteredMembers.length > 0 ? (
                        <div className="space-y-3">
                          {filteredMembers.map((member: any) => (
                            <div
                              key={member.id}
                              className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                            >
                              <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                  <h4 className="font-semibold">{member.member_name}</h4>
                                  <Badge variant="outline">{member.role}</Badge>
                                  <Badge
                                    variant={member.poverty_line_status === "BPL" ? "destructive" : "secondary"}
                                  >
                                    {member.poverty_line_status}
                                  </Badge>
                                </div>
                                <div className="text-sm text-muted-foreground">
                                  {member.shgs?.shg_name} • {member.shgs?.ward} • {member.caste}
                                </div>
                                <div className="text-sm">
                                  Savings: ₹{member.savings_amount?.toLocaleString() || 0} •
                                  Occupation: {member.occupation || "N/A"}
                                </div>
                              </div>
                              <Button variant="outline" size="sm">
                                View Details
                              </Button>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-8 text-muted-foreground">
                          No members found
                        </div>
                      )}
                    </TabsContent>

                    <TabsContent value="baseline" className="space-y-4 mt-4">
                      <div className="text-center py-12 text-muted-foreground">
                        <FileText className="h-12 w-12 mx-auto mb-4 text-muted-foreground/50" />
                        <h3 className="font-semibold mb-2">Baseline Survey Data</h3>
                        <p className="text-sm">
                          Baseline survey forms will be available here for member assessment and tracking
                        </p>
                      </div>
                    </TabsContent>

                    <TabsContent value="skills" className="space-y-4 mt-4">
                      <div className="text-center py-12 text-muted-foreground">
                        <FileText className="h-12 w-12 mx-auto mb-4 text-muted-foreground/50" />
                        <h3 className="font-semibold mb-2">Skills Analysis</h3>
                        <p className="text-sm">
                          Member skills, training participation, and certification data will be displayed here
                        </p>
                      </div>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};
