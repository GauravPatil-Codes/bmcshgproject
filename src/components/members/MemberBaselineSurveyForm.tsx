import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

const memberBaselineSurveySchema = z.object({
  survey_date: z.string().optional(),
  family_size: z.number().optional(),
  family_income: z.number().optional(),
  family_expenses: z.number().optional(),
  housing_type: z.string().optional(),
  owns_house: z.boolean().optional(),
  monthly_household_income: z.number().optional(),
  primary_income_source: z.string().optional(),
  secondary_income_source: z.string().optional(),
  owns_land: z.boolean().optional(),
  land_size_acres: z.number().optional(),
  has_bank_account: z.boolean().optional(),
  bank_name: z.string().optional(),
  uses_digital_banking: z.boolean().optional(),
  has_insurance: z.boolean().optional(),
  has_pension_scheme: z.boolean().optional(),
  literacy_level: z.string().optional(),
  education_completed: z.string().optional(),
  interested_in_training: z.boolean().optional(),
  health_status: z.string().optional(),
  has_health_insurance: z.boolean().optional(),
  disability_status: z.string().optional(),
  currently_employed: z.boolean().optional(),
  employment_type: z.string().optional(),
  monthly_personal_income: z.number().optional(),
  has_business: z.boolean().optional(),
  business_type: z.string().optional(),
  business_monthly_income: z.number().optional(),
  interested_in_enterprise: z.boolean().optional(),
  owns_vehicle: z.boolean().optional(),
  has_smartphone: z.boolean().optional(),
  has_internet_access: z.boolean().optional(),
  saves_regularly: z.boolean().optional(),
  monthly_savings_amount: z.number().optional(),
  has_loans: z.boolean().optional(),
  total_loan_amount: z.number().optional(),
  years_in_shg: z.number().optional(),
  shg_position: z.string().optional(),
  attended_meetings_last_3months: z.number().optional(),
  taken_shg_loan: z.boolean().optional(),
  shg_loan_amount: z.number().optional(),
  shg_loan_purpose: z.string().optional(),
  aware_of_govt_schemes: z.boolean().optional(),
  future_goals: z.string().optional(),
  support_needed: z.string().optional(),
  remarks: z.string().optional(),
});

type MemberBaselineSurveyData = z.infer<typeof memberBaselineSurveySchema>;

interface MemberBaselineSurveyFormProps {
  memberId: string;
  onSuccess?: () => void;
}

export const MemberBaselineSurveyForm = ({ memberId, onSuccess }: MemberBaselineSurveyFormProps) => {
  const [loading, setLoading] = useState(true);
  const [surveyId, setSurveyId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState("personal");
  const [memberData, setMemberData] = useState<any>(null);
  const [shgData, setShgData] = useState<any>(null);

  const { register, handleSubmit, reset, formState: { errors, isSubmitting }, watch, setValue } = useForm<MemberBaselineSurveyData>({
    resolver: zodResolver(memberBaselineSurveySchema),
  });

  useEffect(() => {
    loadMemberAndSHGData();
    loadSurvey();
  }, [memberId]);

  const loadMemberAndSHGData = async () => {
    try {
      // Load member data
      const { data: member, error: memberError } = await supabase
        .from("members")
        .select(`
          *,
          shgs:shg_id (
            shg_name,
            shg_code,
            zone,
            ward
          )
        `)
        .eq("id", memberId)
        .single();

      if (memberError) throw memberError;
      
      if (member) {
        setMemberData(member);
        setShgData(member.shgs);
        
        // Auto-populate from member data
        setValue("family_size", member.family_size || undefined);
        setValue("family_income", member.family_income || undefined);
        setValue("education_completed", member.education_level || "");
        setValue("monthly_personal_income", member.family_income || undefined);
      }
    } catch (error) {
      console.error("Error loading member/SHG data:", error);
    }
  };

  const loadSurvey = async () => {
    try {
      const { data, error } = await supabase
        .from("member_baseline_surveys")
        .select("*")
        .eq("member_id", memberId)
        .single();

      if (error && error.code !== "PGRST116") {
        console.error("Error loading survey:", error);
        toast.error("Failed to load baseline survey");
      } else if (data) {
        setSurveyId(data.id);
        reset(data);
      }
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (data: MemberBaselineSurveyData) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      // Clean up data - convert empty strings and undefined to null for numeric fields
      const surveyData = {
        ...data,
        member_id: memberId,
        surveyed_by: user?.id || null,
        family_size: data.family_size || null,
        family_income: data.family_income || null,
        family_expenses: data.family_expenses || null,
        monthly_household_income: data.monthly_household_income || null,
        land_size_acres: data.land_size_acres || null,
        monthly_personal_income: data.monthly_personal_income || null,
        business_monthly_income: data.business_monthly_income || null,
        monthly_savings_amount: data.monthly_savings_amount || null,
        total_loan_amount: data.total_loan_amount || null,
        years_in_shg: data.years_in_shg || null,
        attended_meetings_last_3months: data.attended_meetings_last_3months || null,
        shg_loan_amount: data.shg_loan_amount || null,
      };

      if (surveyId) {
        const { error } = await supabase
          .from("member_baseline_surveys")
          .update(surveyData)
          .eq("id", surveyId);

        if (error) throw error;
        toast.success("Baseline survey updated successfully");
      } else {
        const { data: newSurvey, error } = await supabase
          .from("member_baseline_surveys")
          .insert(surveyData)
          .select()
          .single();

        if (error) throw error;
        setSurveyId(newSurvey.id);
        toast.success("Baseline survey created successfully");
      }

      if (onSuccess) onSuccess();
    } catch (error: any) {
      console.error("Error saving survey:", error);
      toast.error(`Failed to save baseline survey: ${error.message}`);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center p-8">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {memberData && shgData && (
        <div className="bg-primary/5 p-4 rounded-lg border border-primary/20 mb-4">
          <p className="text-sm text-muted-foreground">Member Baseline Survey for:</p>
          <p className="text-lg font-semibold text-primary">{memberData.member_name}</p>
          <p className="text-sm text-muted-foreground mt-1">
            SHG: {shgData.shg_name} | Zone: {shgData.zone} | Ward: {shgData.ward}
          </p>
        </div>
      )}
      
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="personal">Personal</TabsTrigger>
          <TabsTrigger value="economic">Economic</TabsTrigger>
          <TabsTrigger value="financial">Financial</TabsTrigger>
          <TabsTrigger value="skills">Skills</TabsTrigger>
          <TabsTrigger value="shg">SHG</TabsTrigger>
        </TabsList>

        <TabsContent value="personal" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Personal & Family Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="survey_date">Survey Date</Label>
                  <Input id="survey_date" type="date" {...register("survey_date")} />
                </div>
                <div>
                  <Label htmlFor="family_size">Family Size</Label>
                  <Input 
                    id="family_size" 
                    type="number" 
                    {...register("family_size", { valueAsNumber: true })} 
                  />
                </div>
                <div>
                  <Label htmlFor="family_income">Family Income (₹)</Label>
                  <Input 
                    id="family_income" 
                    type="number" 
                    {...register("family_income", { valueAsNumber: true })} 
                  />
                </div>
                <div>
                  <Label htmlFor="family_expenses">Family Expenses (₹)</Label>
                  <Input 
                    id="family_expenses" 
                    type="number" 
                    {...register("family_expenses", { valueAsNumber: true })} 
                  />
                </div>
                <div>
                  <Label htmlFor="housing_type">Housing Type</Label>
                  <Select onValueChange={(value) => setValue("housing_type", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select housing type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="owned">Owned</SelectItem>
                      <SelectItem value="rented">Rented</SelectItem>
                      <SelectItem value="shared">Shared</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center space-x-2 pt-6">
                  <Checkbox 
                    id="owns_house" 
                    onCheckedChange={(checked) => setValue("owns_house", checked as boolean)}
                  />
                  <Label htmlFor="owns_house">Owns House</Label>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Health Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="health_status">Overall Health Status</Label>
                  <Select onValueChange={(value) => setValue("health_status", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="excellent">Excellent</SelectItem>
                      <SelectItem value="good">Good</SelectItem>
                      <SelectItem value="fair">Fair</SelectItem>
                      <SelectItem value="poor">Poor</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center space-x-2 pt-6">
                  <Checkbox 
                    id="has_health_insurance" 
                    onCheckedChange={(checked) => setValue("has_health_insurance", checked as boolean)}
                  />
                  <Label htmlFor="has_health_insurance">Has Health Insurance</Label>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="economic" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Economic Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="monthly_household_income">Monthly Household Income (₹)</Label>
                  <Input 
                    id="monthly_household_income" 
                    type="number" 
                    {...register("monthly_household_income", { valueAsNumber: true })} 
                  />
                </div>
                <div>
                  <Label htmlFor="primary_income_source">Primary Income Source</Label>
                  <Input id="primary_income_source" {...register("primary_income_source")} />
                </div>
                <div>
                  <Label htmlFor="secondary_income_source">Secondary Income Source</Label>
                  <Input id="secondary_income_source" {...register("secondary_income_source")} />
                </div>
                <div className="flex items-center space-x-2 pt-6">
                  <Checkbox 
                    id="owns_land" 
                    onCheckedChange={(checked) => setValue("owns_land", checked as boolean)}
                  />
                  <Label htmlFor="owns_land">Owns Land</Label>
                </div>
                {watch("owns_land") && (
                  <div>
                    <Label htmlFor="land_size_acres">Land Size (Acres)</Label>
                    <Input 
                      id="land_size_acres" 
                      type="number" 
                      step="0.01"
                      {...register("land_size_acres", { valueAsNumber: true })} 
                    />
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Employment & Enterprise</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="currently_employed" 
                    onCheckedChange={(checked) => setValue("currently_employed", checked as boolean)}
                  />
                  <Label htmlFor="currently_employed">Currently Employed</Label>
                </div>
                {watch("currently_employed") && (
                  <>
                    <div>
                      <Label htmlFor="employment_type">Employment Type</Label>
                      <Input id="employment_type" {...register("employment_type")} />
                    </div>
                    <div>
                      <Label htmlFor="monthly_personal_income">Monthly Personal Income (₹)</Label>
                      <Input 
                        id="monthly_personal_income" 
                        type="number" 
                        {...register("monthly_personal_income", { valueAsNumber: true })} 
                      />
                    </div>
                  </>
                )}
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="has_business" 
                    onCheckedChange={(checked) => setValue("has_business", checked as boolean)}
                  />
                  <Label htmlFor="has_business">Has Business</Label>
                </div>
                {watch("has_business") && (
                  <>
                    <div>
                      <Label htmlFor="business_type">Business Type</Label>
                      <Input id="business_type" {...register("business_type")} />
                    </div>
                    <div>
                      <Label htmlFor="business_monthly_income">Business Monthly Income (₹)</Label>
                      <Input 
                        id="business_monthly_income" 
                        type="number" 
                        {...register("business_monthly_income", { valueAsNumber: true })} 
                      />
                    </div>
                  </>
                )}
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="interested_in_enterprise" 
                    onCheckedChange={(checked) => setValue("interested_in_enterprise", checked as boolean)}
                  />
                  <Label htmlFor="interested_in_enterprise">Interested in Enterprise</Label>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="financial" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Financial Inclusion</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="has_bank_account" 
                    onCheckedChange={(checked) => setValue("has_bank_account", checked as boolean)}
                  />
                  <Label htmlFor="has_bank_account">Has Bank Account</Label>
                </div>
                {watch("has_bank_account") && (
                  <div>
                    <Label htmlFor="bank_name">Bank Name</Label>
                    <Input id="bank_name" {...register("bank_name")} />
                  </div>
                )}
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="uses_digital_banking" 
                    onCheckedChange={(checked) => setValue("uses_digital_banking", checked as boolean)}
                  />
                  <Label htmlFor="uses_digital_banking">Uses Digital Banking</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="has_insurance" 
                    onCheckedChange={(checked) => setValue("has_insurance", checked as boolean)}
                  />
                  <Label htmlFor="has_insurance">Has Insurance</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="has_pension_scheme" 
                    onCheckedChange={(checked) => setValue("has_pension_scheme", checked as boolean)}
                  />
                  <Label htmlFor="has_pension_scheme">Has Pension Scheme</Label>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Savings & Loans</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="saves_regularly" 
                    onCheckedChange={(checked) => setValue("saves_regularly", checked as boolean)}
                  />
                  <Label htmlFor="saves_regularly">Saves Regularly</Label>
                </div>
                {watch("saves_regularly") && (
                  <div>
                    <Label htmlFor="monthly_savings_amount">Monthly Savings Amount (₹)</Label>
                    <Input 
                      id="monthly_savings_amount" 
                      type="number" 
                      {...register("monthly_savings_amount", { valueAsNumber: true })} 
                    />
                  </div>
                )}
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="has_loans" 
                    onCheckedChange={(checked) => setValue("has_loans", checked as boolean)}
                  />
                  <Label htmlFor="has_loans">Has Loans</Label>
                </div>
                {watch("has_loans") && (
                  <div>
                    <Label htmlFor="total_loan_amount">Total Loan Amount (₹)</Label>
                    <Input 
                      id="total_loan_amount" 
                      type="number" 
                      {...register("total_loan_amount", { valueAsNumber: true })} 
                    />
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Assets</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="owns_vehicle" 
                    onCheckedChange={(checked) => setValue("owns_vehicle", checked as boolean)}
                  />
                  <Label htmlFor="owns_vehicle">Owns Vehicle</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="has_smartphone" 
                    onCheckedChange={(checked) => setValue("has_smartphone", checked as boolean)}
                  />
                  <Label htmlFor="has_smartphone">Has Smartphone</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="has_internet_access" 
                    onCheckedChange={(checked) => setValue("has_internet_access", checked as boolean)}
                  />
                  <Label htmlFor="has_internet_access">Has Internet Access</Label>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="skills" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Education & Skills</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="literacy_level">Literacy Level</Label>
                  <Select onValueChange={(value) => setValue("literacy_level", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="illiterate">Illiterate</SelectItem>
                      <SelectItem value="basic">Basic</SelectItem>
                      <SelectItem value="intermediate">Intermediate</SelectItem>
                      <SelectItem value="advanced">Advanced</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="education_completed">Education Completed</Label>
                  <Input id="education_completed" {...register("education_completed")} />
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="interested_in_training" 
                    onCheckedChange={(checked) => setValue("interested_in_training", checked as boolean)}
                  />
                  <Label htmlFor="interested_in_training">Interested in Training</Label>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="shg" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>SHG Participation</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="years_in_shg">Years in SHG</Label>
                  <Input 
                    id="years_in_shg" 
                    type="number" 
                    {...register("years_in_shg", { valueAsNumber: true })} 
                  />
                </div>
                <div>
                  <Label htmlFor="shg_position">Position in SHG</Label>
                  <Input id="shg_position" {...register("shg_position")} />
                </div>
                <div>
                  <Label htmlFor="attended_meetings_last_3months">Meetings Attended (Last 3 Months)</Label>
                  <Input 
                    id="attended_meetings_last_3months" 
                    type="number" 
                    {...register("attended_meetings_last_3months", { valueAsNumber: true })} 
                  />
                </div>
                <div className="flex items-center space-x-2 pt-6">
                  <Checkbox 
                    id="taken_shg_loan" 
                    onCheckedChange={(checked) => setValue("taken_shg_loan", checked as boolean)}
                  />
                  <Label htmlFor="taken_shg_loan">Taken SHG Loan</Label>
                </div>
                {watch("taken_shg_loan") && (
                  <>
                    <div>
                      <Label htmlFor="shg_loan_amount">SHG Loan Amount (₹)</Label>
                      <Input 
                        id="shg_loan_amount" 
                        type="number" 
                        {...register("shg_loan_amount", { valueAsNumber: true })} 
                      />
                    </div>
                    <div>
                      <Label htmlFor="shg_loan_purpose">Loan Purpose</Label>
                      <Input id="shg_loan_purpose" {...register("shg_loan_purpose")} />
                    </div>
                  </>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Government Schemes & Aspirations</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 gap-4">
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="aware_of_govt_schemes" 
                    onCheckedChange={(checked) => setValue("aware_of_govt_schemes", checked as boolean)}
                  />
                  <Label htmlFor="aware_of_govt_schemes">Aware of Government Schemes</Label>
                </div>
                <div>
                  <Label htmlFor="future_goals">Future Goals & Aspirations</Label>
                  <Textarea id="future_goals" {...register("future_goals")} rows={3} />
                </div>
                <div>
                  <Label htmlFor="support_needed">Support Needed</Label>
                  <Textarea id="support_needed" {...register("support_needed")} rows={3} />
                </div>
                <div>
                  <Label htmlFor="remarks">Additional Remarks</Label>
                  <Textarea id="remarks" {...register("remarks")} rows={3} />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="flex justify-between">
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            const tabs = ["personal", "economic", "financial", "skills", "shg"];
            const currentIndex = tabs.indexOf(activeTab);
            if (currentIndex > 0) setActiveTab(tabs[currentIndex - 1]);
          }}
          disabled={activeTab === "personal"}
        >
          Previous
        </Button>
        <div className="flex gap-2">
          {activeTab !== "shg" ? (
            <Button
              type="button"
              onClick={() => {
                const tabs = ["personal", "economic", "financial", "skills", "shg"];
                const currentIndex = tabs.indexOf(activeTab);
                if (currentIndex < tabs.length - 1) setActiveTab(tabs[currentIndex + 1]);
              }}
            >
              Next
            </Button>
          ) : (
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                "Save Survey"
              )}
            </Button>
          )}
        </div>
      </div>
    </form>
  );
};
