import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Loader2, Save, ArrowLeft, ArrowRight } from "lucide-react";
import { ExtendedSurveySection } from "./ExtendedSurveySection";

const baselineSurveySchema = z.object({
  // All baseline survey fields made optional for partial saves
  zone: z.string().optional(),
  ward: z.string().optional(),
  shg_name: z.string().optional(),
  shg_code: z.string().optional(),
  founder_president_name: z.string().optional(),
  address_line1: z.string().optional(),
  address_line2: z.string().optional(),
  mobile_no: z.string().optional(),
  survey_date: z.string().optional(),
  consent: z.boolean().optional(),
  surveyor_name: z.string().optional(),
  shg_status: z.string().optional(),
  ngo_help_revival: z.boolean().optional(),
  members_interested: z.boolean().optional(),
  is_registered: z.boolean().optional(),
  registered_with: z.string().optional(),
  formation_year: z.number().optional(),
  registration_year: z.number().optional(),
  registration_number: z.string().optional(),
  number_of_members: z.number().optional(),
  has_bank_account: z.boolean().optional(),
  bank_name: z.string().optional(),
  bank_account_number: z.string().optional(),
  current_savings_amount: z.number().optional(),
  meeting_frequency: z.string().optional(),
  has_business_activities: z.boolean().optional(),
  
  // Skill literacy counts (financial and digital literacy)
  skill_bank_account: z.number().optional(),
  skill_write_cheque: z.number().optional(),
  skill_atm_withdrawal: z.number().optional(),
  skill_net_banking: z.number().optional(),
  skill_personal_account: z.number().optional(),
  
  // Additional JSON fields for extended surveys
  member_details: z.any().optional(),
  loan_details: z.any().optional(),
  business_details: z.any().optional(),
  skill_requirements: z.any().optional(),
  support_systems: z.any().optional(),
  capacity_building: z.any().optional(),
  technology_adoption: z.any().optional(),
  social_impact: z.any().optional(),
  crop_baseline: z.any().optional(),
  community_survey: z.any().optional(),
  educational_survey: z.any().optional(),
  market_research: z.any().optional(),
  financial_survey: z.any().optional(),
  scheme_survey: z.any().optional(),
  livelihood_impact: z.any().optional(),
});

type BaselineSurveyData = z.infer<typeof baselineSurveySchema>;

interface BaselineSurveyFormProps {
  shgId: string;
  onSuccess?: () => void;
}

export const BaselineSurveyForm = ({ shgId, onSuccess }: BaselineSurveyFormProps) => {
  const [loading, setLoading] = useState(false);
  const [surveyId, setSurveyId] = useState<string | null>(null);
  const [currentTab, setCurrentTab] = useState("header");
  const [shgData, setShgData] = useState<any>(null);

  const form = useForm<BaselineSurveyData>({
    resolver: zodResolver(baselineSurveySchema),
    defaultValues: {},
  });

  useEffect(() => {
    loadSHGData();
    loadSurvey();
  }, [shgId]);

  const loadSHGData = async () => {
    try {
      const { data, error } = await supabase
        .from("shgs")
        .select("*")
        .eq("id", shgId)
        .single();

      if (error) throw error;
      
      if (data) {
        setShgData(data);
        // Auto-populate form fields from SHG data
        form.setValue("zone", data.zone || "");
        form.setValue("ward", data.ward || "");
        form.setValue("shg_name", data.shg_name || "");
        form.setValue("shg_code", data.shg_code || "");
        form.setValue("address_line1", data.address || "");
        form.setValue("mobile_no", data.contact_phone || "");
        form.setValue("is_registered", !!data.registration_number);
        form.setValue("registered_with", data.registration_number ? "Yes" : "");
        form.setValue("registration_number", data.registration_number || "");
        form.setValue("has_bank_account", !!data.bank_account_number);
        form.setValue("bank_name", data.bank_name || "");
        form.setValue("bank_account_number", data.bank_account_number || "");
        form.setValue("current_savings_amount", data.current_savings_amount || 0);
        
        if (data.formation_date) {
          form.setValue("formation_year", new Date(data.formation_date).getFullYear());
        }
        if (data.registration_date) {
          form.setValue("registration_year", new Date(data.registration_date).getFullYear());
        }
      }
    } catch (error: any) {
      console.error("Error loading SHG data:", error);
    }
  };

  const loadSurvey = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from("baseline_surveys")
        .select("*")
        .eq("shg_id", shgId)
        .maybeSingle();

      if (error) throw error;

      if (data) {
        setSurveyId(data.id);
        // Only override form values if survey data exists
        form.reset(data);
      }
    } catch (error: any) {
      console.error("Error loading survey:", error);
      toast.error("Failed to load survey data");
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (data: BaselineSurveyData) => {
    try {
      setLoading(true);
      
      // Clean up the data - convert empty strings to null for numeric fields
      const cleanedData = {
        ...data,
        formation_year: data.formation_year || null,
        registration_year: data.registration_year || null,
        number_of_members: data.number_of_members || null,
        current_savings_amount: data.current_savings_amount || null,
        skill_bank_account: data.skill_bank_account || 0,
        skill_write_cheque: data.skill_write_cheque || 0,
        skill_atm_withdrawal: data.skill_atm_withdrawal || 0,
        skill_net_banking: data.skill_net_banking || 0,
        skill_personal_account: data.skill_personal_account || 0,
      };
      
      if (surveyId) {
        const { error } = await supabase
          .from("baseline_surveys")
          .update(cleanedData)
          .eq("id", surveyId);

        if (error) throw error;
        toast.success("Survey updated successfully");
      } else {
        const { data: newSurvey, error } = await supabase
          .from("baseline_surveys")
          .insert({ ...cleanedData, shg_id: shgId })
          .select()
          .single();

        if (error) throw error;
        setSurveyId(newSurvey.id);
        toast.success("Survey created successfully");
      }

      if (onSuccess) onSuccess();
    } catch (error: any) {
      console.error("Error saving survey:", error);
      toast.error(`Failed to save survey: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  if (loading && !surveyId) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
      {shgData && (
        <div className="bg-primary/5 p-4 rounded-lg border border-primary/20 mb-4">
          <p className="text-sm text-muted-foreground">Baseline Survey for:</p>
          <p className="text-lg font-semibold text-primary">{shgData.shg_name}</p>
          <p className="text-sm text-muted-foreground mt-1">
            Zone: {shgData.zone} | Ward: {shgData.ward}
          </p>
        </div>
      )}
      
      <Tabs value={currentTab} onValueChange={setCurrentTab}>
        <TabsList className="grid grid-cols-7 w-full">
          <TabsTrigger value="header">Header</TabsTrigger>
          <TabsTrigger value="status">Status</TabsTrigger>
          <TabsTrigger value="registration">Registration</TabsTrigger>
          <TabsTrigger value="banking">Banking</TabsTrigger>
          <TabsTrigger value="activities">Activities</TabsTrigger>
          <TabsTrigger value="literacy">Literacy</TabsTrigger>
          <TabsTrigger value="extended">Extended</TabsTrigger>
        </TabsList>

        <TabsContent value="header" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Header Information</CardTitle>
              <CardDescription>Basic survey identification details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="zone">Zone</Label>
                  <Input
                    id="zone"
                    {...form.register("zone")}
                    placeholder="Enter zone"
                    disabled
                    className="bg-muted"
                  />
                </div>
                <div>
                  <Label htmlFor="ward">Ward</Label>
                  <Input
                    id="ward"
                    {...form.register("ward")}
                    placeholder="Enter ward"
                    disabled
                    className="bg-muted"
                  />
                </div>
                <div>
                  <Label htmlFor="shg_name">Name of SHG</Label>
                  <Input
                    id="shg_name"
                    {...form.register("shg_name")}
                    placeholder="Enter SHG name"
                    disabled
                    className="bg-muted"
                  />
                </div>
                <div>
                  <Label htmlFor="shg_code">SHG Code</Label>
                  <Input
                    id="shg_code"
                    {...form.register("shg_code")}
                    placeholder="Enter SHG code"
                    disabled
                    className="bg-muted"
                  />
                </div>
                <div>
                  <Label htmlFor="founder_president_name">Name of Founder/President</Label>
                  <Input
                    id="founder_president_name"
                    {...form.register("founder_president_name")}
                    placeholder="Enter name"
                  />
                </div>
                <div>
                  <Label htmlFor="mobile_no">Mobile No</Label>
                  <Input
                    id="mobile_no"
                    {...form.register("mobile_no")}
                    placeholder="Enter mobile number"
                  />
                </div>
                <div>
                  <Label htmlFor="address_line1">Address Line 1</Label>
                  <Input
                    id="address_line1"
                    {...form.register("address_line1")}
                    placeholder="Enter address"
                  />
                </div>
                <div>
                  <Label htmlFor="address_line2">Address Line 2</Label>
                  <Input
                    id="address_line2"
                    {...form.register("address_line2")}
                    placeholder="Enter address"
                  />
                </div>
                <div>
                  <Label htmlFor="survey_date">Date of Survey</Label>
                  <Input
                    id="survey_date"
                    type="date"
                    {...form.register("survey_date")}
                  />
                </div>
                <div>
                  <Label htmlFor="surveyor_name">Full Name of the Surveyor</Label>
                  <Input
                    id="surveyor_name"
                    {...form.register("surveyor_name")}
                    placeholder="Enter surveyor name"
                  />
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="consent"
                  checked={form.watch("consent") || false}
                  onCheckedChange={(checked) => form.setValue("consent", checked as boolean)}
                />
                <Label htmlFor="consent">Consent Given</Label>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="status" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>SHG Status</CardTitle>
              <CardDescription>Current status and activity information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="shg_status">Status of SHG</Label>
                <Select
                  value={form.watch("shg_status")}
                  onValueChange={(value) => form.setValue("shg_status", value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ACTIVE">Active</SelectItem>
                    <SelectItem value="INACTIVE">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="ngo_help_revival"
                  checked={form.watch("ngo_help_revival") || false}
                  onCheckedChange={(checked) => form.setValue("ngo_help_revival", checked as boolean)}
                />
                <Label htmlFor="ngo_help_revival">Did Any Organization/NGO Help You Revive the Group?</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="members_interested"
                  checked={form.watch("members_interested") || false}
                  onCheckedChange={(checked) => form.setValue("members_interested", checked as boolean)}
                />
                <Label htmlFor="members_interested">Are You and Your Group Members Interested?</Label>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="registration" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Registration & Basic Info</CardTitle>
              <CardDescription>SHG registration details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="is_registered"
                  checked={form.watch("is_registered") || false}
                  onCheckedChange={(checked) => form.setValue("is_registered", checked as boolean)}
                />
                <Label htmlFor="is_registered">Is the SHG registered?</Label>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="registered_with">Registered With</Label>
                  <Input
                    id="registered_with"
                    {...form.register("registered_with")}
                    placeholder="Organization name"
                  />
                </div>
                <div>
                  <Label htmlFor="formation_year">Formation Year</Label>
                  <Input
                    id="formation_year"
                    type="number"
                    {...form.register("formation_year", { valueAsNumber: true })}
                    placeholder="YYYY"
                  />
                </div>
                <div>
                  <Label htmlFor="registration_year">Registration Year</Label>
                  <Input
                    id="registration_year"
                    type="number"
                    {...form.register("registration_year", { valueAsNumber: true })}
                    placeholder="YYYY"
                  />
                </div>
                <div>
                  <Label htmlFor="registration_number">Registration Number</Label>
                  <Input
                    id="registration_number"
                    {...form.register("registration_number")}
                    placeholder="Enter registration number"
                  />
                </div>
                <div>
                  <Label htmlFor="number_of_members">Number of Members</Label>
                  <Input
                    id="number_of_members"
                    type="number"
                    {...form.register("number_of_members", { valueAsNumber: true })}
                    placeholder="Total members"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="banking" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Banking Information</CardTitle>
              <CardDescription>Bank account and financial details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="has_bank_account"
                  checked={form.watch("has_bank_account") || false}
                  onCheckedChange={(checked) => form.setValue("has_bank_account", checked as boolean)}
                />
                <Label htmlFor="has_bank_account">Does the SHG have a bank account?</Label>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="bank_name">Bank Name</Label>
                  <Input
                    id="bank_name"
                    {...form.register("bank_name")}
                    placeholder="Enter bank name"
                  />
                </div>
                <div>
                  <Label htmlFor="bank_account_number">Account Number</Label>
                  <Input
                    id="bank_account_number"
                    {...form.register("bank_account_number")}
                    placeholder="Enter account number"
                  />
                </div>
                <div>
                  <Label htmlFor="current_savings_amount">Current Savings Amount (₹)</Label>
                  <Input
                    id="current_savings_amount"
                    type="number"
                    {...form.register("current_savings_amount", { valueAsNumber: true })}
                    placeholder="Enter amount"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="activities" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Group Activities</CardTitle>
              <CardDescription>Meeting and business activities</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="meeting_frequency">Meeting Frequency</Label>
                <Select
                  value={form.watch("meeting_frequency")}
                  onValueChange={(value) => form.setValue("meeting_frequency", value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select frequency" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="WEEKLY">Weekly</SelectItem>
                    <SelectItem value="MONTHLY">Monthly</SelectItem>
                    <SelectItem value="OTHERS">Others</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="has_business_activities"
                  checked={form.watch("has_business_activities") || false}
                  onCheckedChange={(checked) => form.setValue("has_business_activities", checked as boolean)}
                />
                <Label htmlFor="has_business_activities">Does your SHG engage in any business activities?</Label>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="literacy" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Financial & Digital Literacy</CardTitle>
              <CardDescription>Number of members with each skill/knowledge</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="skill_bank_account">Can fill bank account form</Label>
                  <Input
                    id="skill_bank_account"
                    type="number"
                    {...form.register("skill_bank_account", { valueAsNumber: true })}
                    placeholder="Number of members"
                  />
                </div>
                <div>
                  <Label htmlFor="skill_write_cheque">Can write a cheque</Label>
                  <Input
                    id="skill_write_cheque"
                    type="number"
                    {...form.register("skill_write_cheque", { valueAsNumber: true })}
                    placeholder="Number of members"
                  />
                </div>
                <div>
                  <Label htmlFor="skill_atm_withdrawal">Can withdraw from ATM</Label>
                  <Input
                    id="skill_atm_withdrawal"
                    type="number"
                    {...form.register("skill_atm_withdrawal", { valueAsNumber: true })}
                    placeholder="Number of members"
                  />
                </div>
                <div>
                  <Label htmlFor="skill_net_banking">Know about net banking</Label>
                  <Input
                    id="skill_net_banking"
                    type="number"
                    {...form.register("skill_net_banking", { valueAsNumber: true })}
                    placeholder="Number of members"
                  />
                </div>
                <div>
                  <Label htmlFor="skill_personal_account">Have personal bank account</Label>
                  <Input
                    id="skill_personal_account"
                    type="number"
                    {...form.register("skill_personal_account", { valueAsNumber: true })}
                    placeholder="Number of members"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="extended" className="space-y-4">
          <ExtendedSurveySection form={form} />
        </TabsContent>
      </Tabs>

      <div className="flex justify-between items-center pt-4 border-t">
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            const tabs = ["header", "status", "registration", "banking", "activities", "literacy", "extended"];
            const currentIndex = tabs.indexOf(currentTab);
            if (currentIndex > 0) setCurrentTab(tabs[currentIndex - 1]);
          }}
          disabled={currentTab === "header"}
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Previous
        </Button>
        
        <div className="flex gap-2">
          <Button type="submit" disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save className="h-4 w-4 mr-2" />
                Save Survey
              </>
            )}
          </Button>
          
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              const tabs = ["header", "status", "registration", "banking", "activities", "literacy", "extended"];
              const currentIndex = tabs.indexOf(currentTab);
              if (currentIndex < tabs.length - 1) setCurrentTab(tabs[currentIndex + 1]);
            }}
            disabled={currentTab === "extended"}
          >
            Next
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </div>
    </form>
  );
};
