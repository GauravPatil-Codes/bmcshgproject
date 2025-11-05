import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, Edit, Phone, Mail, MapPin, IndianRupee, Briefcase, GraduationCap, CreditCard } from "lucide-react";
import { BaselineSurveyForm } from "@/components/shg/BaselineSurveyForm";
import { MemberBaselineSurveyForm } from "@/components/members/MemberBaselineSurveyForm";
import { LicenseList } from "@/components/compliance/LicenseList";
import { MemberIDCard } from "./MemberIDCard";

interface MemberDetailViewProps {
  memberId: string;
  onBack: () => void;
  onEdit: (memberId: string) => void;
}

export const MemberDetailView = ({ memberId, onBack, onEdit }: MemberDetailViewProps) => {
  const { data: member, isLoading } = useQuery({
    queryKey: ["member-detail", memberId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("members")
        .select(`
          *,
          shgs:shg_id (
            id,
            shg_name,
            shg_code,
            zone,
            ward,
            registration_number
          )
        `)
        .eq("id", memberId)
        .single();

      if (error) throw error;
      return data;
    },
  });

  const { data: baselineSurvey } = useQuery({
    queryKey: ["baseline-survey", member?.shg_id],
    queryFn: async () => {
      if (!member?.shg_id) return null;
      const { data, error } = await supabase
        .from("baseline_surveys")
        .select("*")
        .eq("shg_id", member.shg_id)
        .maybeSingle();

      if (error) throw error;
      return data;
    },
    enabled: !!member?.shg_id,
  });

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (!member) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-12">
          <p className="text-muted-foreground mb-4">Member not found</p>
          <Button onClick={onBack} variant="outline">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to List
          </Button>
        </CardContent>
      </Card>
    );
  }

  const shg = member.shgs as any;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Button onClick={onBack} variant="outline" size="sm">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Members
        </Button>
        <Button onClick={() => onEdit(memberId)} size="sm">
          <Edit className="mr-2 h-4 w-4" />
          Edit Member
        </Button>
      </div>

      {/* Member Header Card */}
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="text-2xl">{member.member_name}</CardTitle>
              <p className="text-muted-foreground mt-1">
                {member.father_husband_name && `S/D/W: ${member.father_husband_name}`}
              </p>
            </div>
            <div className="flex gap-2">
              <Badge variant={member.active_status ? "default" : "secondary"}>
                {member.active_status ? "Active" : "Inactive"}
              </Badge>
              {member.role && <Badge variant="outline">{member.role}</Badge>}
              {member.poverty_line_status && (
                <Badge variant={member.poverty_line_status === "BPL" ? "destructive" : "secondary"}>
                  {member.poverty_line_status}
                </Badge>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center gap-2 text-sm">
              <Phone className="h-4 w-4 text-muted-foreground" />
              <span>{member.mobile_number || "N/A"}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Mail className="h-4 w-4 text-muted-foreground" />
              <span>{member.email_id || "N/A"}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <span>{member.address || "N/A"}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Savings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <IndianRupee className="h-5 w-5 text-primary" />
              <span className="text-2xl font-bold">
                {member.savings_amount?.toLocaleString() || 0}
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Loans Received</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <IndianRupee className="h-5 w-5 text-green-600" />
              <span className="text-2xl font-bold">
                {member.loans_received?.toLocaleString() || 0}
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Loans Repaid</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <IndianRupee className="h-5 w-5 text-blue-600" />
              <span className="text-2xl font-bold">
                {member.loans_repaid?.toLocaleString() || 0}
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Attendance Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-bold">
              {member.attendance_rate ? `${member.attendance_rate}%` : "N/A"}
            </span>
          </CardContent>
        </Card>
      </div>

      {/* Tabbed Content */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="flex flex-wrap h-auto gap-1">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="personal">Personal Info</TabsTrigger>
          <TabsTrigger value="financial">Financial</TabsTrigger>
          <TabsTrigger value="skills">Skills & Training</TabsTrigger>
          <TabsTrigger value="idcard">
            <CreditCard className="h-4 w-4 mr-2" />
            ID Card
          </TabsTrigger>
          <TabsTrigger value="licenses">Licenses</TabsTrigger>
          <TabsTrigger value="member-survey">Member Survey</TabsTrigger>
          <TabsTrigger value="baseline">SHG Survey</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>SHG Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">SHG Name</p>
                  <p className="font-medium">{shg?.shg_name || "N/A"}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">SHG Code</p>
                  <p className="font-medium">{shg?.shg_code || "N/A"}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Zone</p>
                  <p className="font-medium">{shg?.zone || "N/A"}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Ward</p>
                  <p className="font-medium">{shg?.ward || "N/A"}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Registration Number</p>
                  <p className="font-medium">{shg?.registration_number || "N/A"}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Join Date</p>
                  <p className="font-medium">
                    {new Date(member.join_date).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="personal" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Personal Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Aadhaar Number</p>
                  <p className="font-medium">{member.aadhaar_number || "N/A"}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Date of Birth</p>
                  <p className="font-medium">
                    {member.date_of_birth ? new Date(member.date_of_birth).toLocaleDateString() : "N/A"}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Caste</p>
                  <p className="font-medium">{member.caste || "N/A"}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Religion</p>
                  <p className="font-medium">{member.religion || "N/A"}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Marital Status</p>
                  <p className="font-medium">{member.marital_status || "N/A"}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Family Size</p>
                  <p className="font-medium">{member.family_size || "N/A"}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Education Level</p>
                  <p className="font-medium">{member.education_level || "N/A"}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Disability Status</p>
                  <p className="font-medium">{member.disability_status || "N/A"}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Android Phone Available</p>
                  <p className="font-medium">{member.android_phone_available ? "Yes" : "No"}</p>
                </div>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Address</p>
                <p className="font-medium">{member.address || "N/A"}</p>
                <p className="text-sm text-muted-foreground mt-1">Pincode: {member.pincode || "N/A"}</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="financial" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Financial Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Occupation</p>
                  <p className="font-medium">{member.occupation || "N/A"}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Income Source</p>
                  <p className="font-medium">{member.income_source || "N/A"}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Family Income</p>
                  <p className="font-medium">₹{member.family_income?.toLocaleString() || "N/A"}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Employment Status</p>
                  <p className="font-medium">{member.employment_status || "N/A"}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Business Type</p>
                  <p className="font-medium">{member.business_type || "N/A"}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Individual Business</p>
                  <p className="font-medium">{member.individual_business || "N/A"}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Business Revenue</p>
                  <p className="font-medium">₹{member.business_revenue?.toLocaleString() || "N/A"}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Financial Literacy Level</p>
                  <p className="font-medium">{member.financial_literacy_level || "N/A"}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="skills" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Skills & Training</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Digital Literacy Level</p>
                  <p className="font-medium">{member.digital_literacy_level || "N/A"}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Digital Skill Score</p>
                  <p className="font-medium">{member.digital_skill_score || "N/A"}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Financial Literacy Score</p>
                  <p className="font-medium">{member.financial_literacy_score || "N/A"}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Baseline Survey Completed</p>
                  <p className="font-medium">{member.baseline_survey_completed ? "Yes" : "No"}</p>
                </div>
              </div>
              
              {member.skill_set && member.skill_set.length > 0 && (
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Skill Set</p>
                  <div className="flex flex-wrap gap-2">
                    {member.skill_set.map((skill: string, index: number) => (
                      <Badge key={index} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {member.training_participation && member.training_participation.length > 0 && (
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Training Participation</p>
                  <div className="flex flex-wrap gap-2">
                    {member.training_participation.map((training: string, index: number) => (
                      <Badge key={index} variant="outline">
                        <GraduationCap className="h-3 w-3 mr-1" />
                        {training}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {member.skills_certified && member.skills_certified.length > 0 && (
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Certified Skills</p>
                  <div className="flex flex-wrap gap-2">
                    {member.skills_certified.map((skill: string, index: number) => (
                      <Badge key={index} variant="default">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {member.vocational_courses && member.vocational_courses.length > 0 && (
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Vocational Courses</p>
                  <div className="flex flex-wrap gap-2">
                    {member.vocational_courses.map((course: string, index: number) => (
                      <Badge key={index} variant="secondary">
                        {course}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="idcard" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Member ID Card</CardTitle>
            </CardHeader>
            <CardContent>
              <MemberIDCard
                memberId={memberId}
                memberName={member.member_name}
                shgName={shg?.shg_name || "N/A"}
                aadhaarNumber={member.aadhaar_number}
                mobileNumber={member.mobile_number}
                memberRole={member.role}
                joinDate={member.join_date}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="licenses" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Member Licenses & Certifications</CardTitle>
            </CardHeader>
            <CardContent>
              <LicenseList entityType="MEMBER" entityId={memberId} entityName={member.member_name} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="member-survey" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Member Baseline Survey</CardTitle>
            </CardHeader>
            <CardContent>
              <MemberBaselineSurveyForm memberId={memberId} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="baseline" className="space-y-4">
          {member.shg_id ? (
            <Card>
              <CardHeader>
                <CardTitle>SHG Baseline Survey</CardTitle>
              </CardHeader>
              <CardContent>
                <BaselineSurveyForm shgId={member.shg_id} />
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="py-12 text-center">
                <p className="text-muted-foreground">Member is not associated with an SHG</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};
