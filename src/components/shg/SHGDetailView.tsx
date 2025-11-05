import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { MemberList } from "@/components/members/MemberList";
import { MemberForm } from "@/components/members/MemberForm";
import { BaselineSurveyForm } from "./BaselineSurveyForm";
import { LicenseList } from "@/components/compliance/LicenseList";
import { SHGIDCard } from "./SHGIDCard";
import { ArrowLeft, Edit, Users, Building2, TrendingUp, Award, CreditCard } from "lucide-react";
import { useState } from "react";

interface SHGDetailViewProps {
  shgId: string;
  onBack: () => void;
  onEdit: () => void;
}

export const SHGDetailView = ({ shgId, onBack, onEdit }: SHGDetailViewProps) => {
  const [isMemberFormOpen, setIsMemberFormOpen] = useState(false);
  const [editingMemberId, setEditingMemberId] = useState<string | null>(null);

  const { data: shg, isLoading } = useQuery({
    queryKey: ["shg", shgId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("shgs")
        .select("*")
        .eq("id", shgId)
        .single();

      if (error) throw error;
      return data;
    },
  });

  const { data: memberStats } = useQuery({
    queryKey: ["member-stats", shgId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("members")
        .select("savings_amount, loans_received, loans_repaid, active_status")
        .eq("shg_id", shgId);

      if (error) throw error;

      const totalMembers = data.length;
      const activeMembers = data.filter((m) => m.active_status).length;
      const totalSavings = data.reduce((sum, m) => sum + (m.savings_amount || 0), 0);
      const totalLoans = data.reduce((sum, m) => sum + (m.loans_received || 0), 0);

      return { totalMembers, activeMembers, totalSavings, totalLoans };
    },
  });

  const handleMemberEdit = (memberId: string) => {
    setEditingMemberId(memberId);
    setIsMemberFormOpen(true);
  };

  const handleAddMember = () => {
    setEditingMemberId(null);
    setIsMemberFormOpen(true);
  };

  const handleMemberFormClose = () => {
    setIsMemberFormOpen(false);
    setEditingMemberId(null);
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (!shg) {
    return <div>SHG not found</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold">{shg.shg_name}</h1>
            <p className="text-muted-foreground">{shg.shg_code}</p>
          </div>
        </div>
        <Button onClick={onEdit} className="gap-2">
          <Edit className="h-4 w-4" />
          Edit SHG
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Members</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{memberStats?.totalMembers || 0}</div>
            <p className="text-xs text-muted-foreground">
              {memberStats?.activeMembers || 0} active
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Savings</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ₹{memberStats?.totalSavings.toLocaleString() || 0}
            </div>
            <p className="text-xs text-muted-foreground">
              Current: ₹{shg.current_savings_amount?.toLocaleString() || 0}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Loans</CardTitle>
            <Building2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ₹{memberStats?.totalLoans.toLocaleString() || 0}
            </div>
            <p className="text-xs text-muted-foreground">From members</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Grading</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{shg.grading || "Not Graded"}</div>
            <p className="text-xs text-muted-foreground">
              Score: {shg.grading_score || "N/A"}
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="w-full">
            <TabsList className="flex flex-wrap h-auto gap-1">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="members">Members</TabsTrigger>
              <TabsTrigger value="financial">Financial</TabsTrigger>
              <TabsTrigger value="performance">Performance</TabsTrigger>
              <TabsTrigger value="idcard">
                <CreditCard className="h-4 w-4 mr-2" />
                ID Card
              </TabsTrigger>
              <TabsTrigger value="licenses">Licenses</TabsTrigger>
              <TabsTrigger value="baseline">Baseline Survey</TabsTrigger>
            </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Basic Information</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Zone</p>
                <p className="font-medium">{shg.zone}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Ward</p>
                <p className="font-medium">{shg.ward}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Formation Date</p>
                <p className="font-medium">
                  {new Date(shg.formation_date).toLocaleDateString()}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Status</p>
                <Badge>{shg.status}</Badge>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Registration Number</p>
                <p className="font-medium">{shg.registration_number || "N/A"}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Contact Phone</p>
                <p className="font-medium">{shg.contact_phone || "N/A"}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Leadership</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-3 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">President</p>
                <p className="font-medium">{shg.president_name || "N/A"}</p>
                <p className="text-xs text-muted-foreground">{shg.president_contact}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Secretary</p>
                <p className="font-medium">{shg.secretary_name || "N/A"}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Treasurer</p>
                <p className="font-medium">{shg.treasurer_name || "N/A"}</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="members">
          <MemberList
            shgId={shgId}
            onEdit={handleMemberEdit}
            onAdd={handleAddMember}
          />
        </TabsContent>

        <TabsContent value="financial" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Banking Details</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Bank Name</p>
                <p className="font-medium">{shg.bank_name || "N/A"}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Branch</p>
                <p className="font-medium">{shg.bank_branch || "N/A"}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Account Number</p>
                <p className="font-medium">{shg.bank_account_number || "N/A"}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">IFSC Code</p>
                <p className="font-medium">{shg.ifsc_code || "N/A"}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Financial Summary</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-3 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Current Savings</p>
                <p className="text-2xl font-bold">
                  ₹{shg.current_savings_amount?.toLocaleString() || 0}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">RF Amount</p>
                <p className="text-2xl font-bold">₹{shg.rf_amount?.toLocaleString() || 0}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Bank Loan</p>
                <p className="text-2xl font-bold">
                  ₹{shg.bank_loan_amount?.toLocaleString() || 0}
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Compliance Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span>Regular Meetings</span>
                <Badge variant={shg.regular_meetings_compliant ? "default" : "secondary"}>
                  {shg.regular_meetings_compliant ? "Compliant" : "Non-Compliant"}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span>Savings</span>
                <Badge variant={shg.savings_compliant ? "default" : "secondary"}>
                  {shg.savings_compliant ? "Compliant" : "Non-Compliant"}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span>Internal Lending</span>
                <Badge variant={shg.internal_lending_compliant ? "default" : "secondary"}>
                  {shg.internal_lending_compliant ? "Compliant" : "Non-Compliant"}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span>Bookkeeping</span>
                <Badge variant={shg.bookkeeping_compliant ? "default" : "secondary"}>
                  {shg.bookkeeping_compliant ? "Compliant" : "Non-Compliant"}
                </Badge>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Performance Metrics</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Meeting Attendance Rate</p>
                <p className="text-2xl font-bold">
                  {shg.meeting_attendance_rate || 0}%
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Employment Created</p>
                <p className="text-2xl font-bold">{shg.employment_created || 0}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Revenue Generated</p>
                <p className="text-2xl font-bold">
                  ₹{shg.revenue_generated?.toLocaleString() || 0}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">E-commerce Onboarded</p>
                <Badge variant={shg.ecommerce_onboarded ? "default" : "secondary"}>
                  {shg.ecommerce_onboarded ? "Yes" : "No"}
                </Badge>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="idcard" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>SHG ID Card</CardTitle>
            </CardHeader>
            <CardContent>
              <SHGIDCard
                shgId={shgId}
                shgName={shg.shg_name}
                shgCode={shg.shg_code}
                registrationNumber={shg.registration_number}
                presidentName={shg.president_name}
                zone={shg.zone}
                ward={shg.ward}
                formationDate={shg.formation_date}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="licenses" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Licenses & Certifications</CardTitle>
            </CardHeader>
            <CardContent>
              <LicenseList entityType="SHG" entityId={shgId} entityName={shg.shg_name} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="baseline" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Baseline Survey</CardTitle>
            </CardHeader>
            <CardContent>
              <BaselineSurveyForm shgId={shgId} />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Dialog open={isMemberFormOpen} onOpenChange={setIsMemberFormOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingMemberId ? "Edit Member" : "Add New Member"}
            </DialogTitle>
          </DialogHeader>
          <MemberForm
            shgId={shgId}
            memberId={editingMemberId}
            onSuccess={handleMemberFormClose}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
};
