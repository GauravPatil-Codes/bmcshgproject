// import { useForm } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { z } from "zod";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { supabase } from "@/integrations/supabase/client";
// import { useQueryClient } from "@tanstack/react-query";
// import { toast } from "sonner";
// import { useEffect, useState } from "react";
// import { Loader2 } from "lucide-react";

// const memberSchema = z.object({
//   member_name: z.string().min(1, "Member name is required"),
//   father_husband_name: z.string().optional(),
//   aadhaar_number: z.string().length(12, "Aadhaar must be 12 digits").optional().or(z.literal("")),
//   mobile_number: z.string().min(10, "Mobile must be at least 10 digits").optional().or(z.literal("")),
//   email_id: z.string().email().optional().or(z.literal("")),
//   date_of_birth: z.string().optional(),
//   address: z.string().optional(),
//   pincode: z.string().optional(),
//   join_date: z.string().min(1, "Join date is required"),
//   role: z.enum(["MEMBER", "PRESIDENT", "SECRETARY", "TREASURER"]).default("MEMBER"),
//   active_status: z.boolean().default(true),
//   education_level: z.string().optional(),
//   occupation: z.string().optional(),
//   family_size: z.number().optional(),
//   family_income: z.number().optional(),
//   savings_amount: z.number().default(0),
//   loans_received: z.number().default(0),
//   loans_repaid: z.number().default(0),
// });

// type MemberFormData = z.infer<typeof memberSchema>;

// interface MemberFormProps {
//   shgId: string;
//   memberId?: string | null;
//   onSuccess: () => void;
// }

// export const MemberForm = ({ shgId, memberId, onSuccess }: MemberFormProps) => {
//   const [loading, setLoading] = useState(false);
//   const queryClient = useQueryClient();

//   const form = useForm<MemberFormData>({
//     resolver: zodResolver(memberSchema),
//     defaultValues: {
//       member_name: "",
//       join_date: new Date().toISOString().split("T")[0],
//       role: "MEMBER",
//       active_status: true,
//       savings_amount: 0,
//       loans_received: 0,
//       loans_repaid: 0,
//     },
//   });

//   useEffect(() => {
//     if (memberId) {
//       loadMember();
//     }
//   }, [memberId]);

//   const loadMember = async () => {
//     if (!memberId) return;

//     const { data, error } = await supabase
//       .from("members")
//       .select("*")
//       .eq("id", memberId)
//       .single();

//     if (error) {
//       toast.error("Failed to load member details");
//       return;
//     }

//     if (data) {
//       form.reset({
//         ...data,
//         date_of_birth: data.date_of_birth || "",
//         join_date: data.join_date,
//         aadhaar_number: data.aadhaar_number || "",
//         mobile_number: data.mobile_number || "",
//         email_id: data.email_id || "",
//         father_husband_name: data.father_husband_name || "",
//         address: data.address || "",
//         pincode: data.pincode || "",
//         education_level: data.education_level || "",
//         occupation: data.occupation || "",
//       });
//     }
//   };

//   const onSubmit = async (data: MemberFormData) => {
//     setLoading(true);

//     try {
//       const memberData: any = {
//         ...data,
//         shg_id: shgId,
//         join_date: data.join_date,
//         aadhaar_number: data.aadhaar_number || null,
//         mobile_number: data.mobile_number || null,
//         email_id: data.email_id || null,
//         date_of_birth: data.date_of_birth || null,
//         family_size: data.family_size || null,
//         family_income: data.family_income || null,
//       };

//       if (memberId) {
//         const { error } = await supabase
//           .from("members")
//           .update(memberData)
//           .eq("id", memberId);

//         if (error) throw error;
//         toast.success("Member updated successfully");
//       } else {
//         const { error } = await supabase.from("members").insert([memberData]);

//         if (error) throw error;
//         toast.success("Member added successfully");
//       }

//       queryClient.invalidateQueries({ queryKey: ["members"] });
//       onSuccess();
//     } catch (error: any) {
//       toast.error(error.message || "An error occurred");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
//       <Tabs defaultValue="basic" className="w-full">
//         <TabsList className="grid w-full grid-cols-3">
//           <TabsTrigger value="basic">Basic Info</TabsTrigger>
//           <TabsTrigger value="personal">Personal Details</TabsTrigger>
//           <TabsTrigger value="financial">Financial</TabsTrigger>
//         </TabsList>

//         <TabsContent value="basic" className="space-y-4">
//           <div className="grid grid-cols-2 gap-4">
//             <div className="space-y-2">
//               <Label htmlFor="member_name">Member Name *</Label>
//               <Input id="member_name" {...form.register("member_name")} />
//               {form.formState.errors.member_name && (
//                 <p className="text-sm text-destructive">{form.formState.errors.member_name.message}</p>
//               )}
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="father_husband_name">Father/Husband Name</Label>
//               <Input id="father_husband_name" {...form.register("father_husband_name")} />
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="mobile_number">Mobile Number</Label>
//               <Input id="mobile_number" {...form.register("mobile_number")} />
//               {form.formState.errors.mobile_number && (
//                 <p className="text-sm text-destructive">{form.formState.errors.mobile_number.message}</p>
//               )}
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="email_id">Email</Label>
//               <Input id="email_id" type="email" {...form.register("email_id")} />
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="aadhaar_number">Aadhaar Number</Label>
//               <Input id="aadhaar_number" {...form.register("aadhaar_number")} />
//               {form.formState.errors.aadhaar_number && (
//                 <p className="text-sm text-destructive">{form.formState.errors.aadhaar_number.message}</p>
//               )}
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="join_date">Join Date *</Label>
//               <Input id="join_date" type="date" {...form.register("join_date")} />
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="role">Role</Label>
//               <Select
//                 value={form.watch("role")}
//                 onValueChange={(value) => form.setValue("role", value as any)}
//               >
//                 <SelectTrigger>
//                   <SelectValue />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value="MEMBER">Member</SelectItem>
//                   <SelectItem value="PRESIDENT">President</SelectItem>
//                   <SelectItem value="SECRETARY">Secretary</SelectItem>
//                   <SelectItem value="TREASURER">Treasurer</SelectItem>
//                 </SelectContent>
//               </Select>
//             </div>
//           </div>
//         </TabsContent>

//         <TabsContent value="personal" className="space-y-4">
//           <div className="grid grid-cols-2 gap-4">
//             <div className="space-y-2">
//               <Label htmlFor="date_of_birth">Date of Birth</Label>
//               <Input id="date_of_birth" type="date" {...form.register("date_of_birth")} />
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="education_level">Education Level</Label>
//               <Input id="education_level" {...form.register("education_level")} />
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="occupation">Occupation</Label>
//               <Input id="occupation" {...form.register("occupation")} />
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="family_size">Family Size</Label>
//               <Input
//                 id="family_size"
//                 type="number"
//                 {...form.register("family_size", { valueAsNumber: true })}
//               />
//             </div>

//             <div className="space-y-2 col-span-2">
//               <Label htmlFor="address">Address</Label>
//               <Input id="address" {...form.register("address")} />
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="pincode">Pincode</Label>
//               <Input id="pincode" {...form.register("pincode")} />
//             </div>
//           </div>
//         </TabsContent>

//         <TabsContent value="financial" className="space-y-4">
//           <div className="grid grid-cols-2 gap-4">
//             <div className="space-y-2">
//               <Label htmlFor="family_income">Family Income (₹)</Label>
//               <Input
//                 id="family_income"
//                 type="number"
//                 {...form.register("family_income", { valueAsNumber: true })}
//               />
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="savings_amount">Savings Amount (₹)</Label>
//               <Input
//                 id="savings_amount"
//                 type="number"
//                 {...form.register("savings_amount", { valueAsNumber: true })}
//               />
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="loans_received">Loans Received (₹)</Label>
//               <Input
//                 id="loans_received"
//                 type="number"
//                 {...form.register("loans_received", { valueAsNumber: true })}
//               />
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="loans_repaid">Loans Repaid (₹)</Label>
//               <Input
//                 id="loans_repaid"
//                 type="number"
//                 {...form.register("loans_repaid", { valueAsNumber: true })}
//               />
//             </div>
//           </div>
//         </TabsContent>
//       </Tabs>

//       <div className="flex justify-end gap-2 pt-4 border-t">
//         <Button type="button" variant="outline" onClick={onSuccess}>
//           Cancel
//         </Button>
//         <Button type="submit" disabled={loading}>
//           {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
//           {memberId ? "Update Member" : "Add Member"}
//         </Button>
//       </div>
//     </form>
//   );
// };

/* eslint-disable @typescript-eslint/no-explicit-any */

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { supabase } from "@/integrations/supabase/client";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";

const memberSchema = z.object({
  member_name: z.string().min(1, "Member name is required"),
  father_husband_name: z.string().optional(),
  aadhaar_number: z.string().length(12, "Aadhaar must be 12 digits").optional().or(z.literal("")),
  mobile_number: z.string().min(10, "Mobile must be at least 10 digits").optional().or(z.literal("")),
  email_id: z.string().email().optional().or(z.literal("")),
  date_of_birth: z.string().optional(),
  address: z.string().optional(),
  pincode: z.string().optional(),
  join_date: z.string().min(1, "Join date is required"),
  role: z.enum(["MEMBER", "PRESIDENT", "SECRETARY", "TREASURER"]).default("MEMBER"),
  active_status: z.boolean().default(true),
  education_level: z.string().optional(),
  occupation: z.string().optional(),
  family_size: z.number().optional(),
  family_income: z.number().optional(),
  savings_amount: z.number().default(0),
  loans_received: z.number().default(0),
  loans_repaid: z.number().default(0),
});

type MemberFormData = z.infer<typeof memberSchema>;

interface MemberFormProps {
  shgId: string;
  memberId?: string | null;
  onSuccess: () => void;
  onSubmit?: (data: MemberFormData) => Promise<void>;
}

export const MemberForm = ({ shgId, memberId, onSuccess, onSubmit }: MemberFormProps) => {
  const [loading, setLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState("basic");
  const [completedSteps, setCompletedSteps] = useState<string[]>([]);
  const [shgName, setShgName] = useState<string>("");
  const queryClient = useQueryClient();

  const form = useForm<MemberFormData>({
    resolver: zodResolver(memberSchema),
    defaultValues: {
      member_name: "",
      join_date: new Date().toISOString().split("T")[0],
      role: "MEMBER",
      active_status: true,
      savings_amount: 0,
      loans_received: 0,
      loans_repaid: 0,
    },
    mode: "onChange",
  });

  useEffect(() => {
    if (memberId) {
      loadMember();
    }
    if (shgId) {
      loadSHGDetails();
    }
  }, [memberId, shgId]);

  const loadSHGDetails = async () => {
    try {
      const { data, error } = await supabase
        .from("shgs")
        .select("shg_name, shg_code, zone, ward")
        .eq("id", shgId)
        .single();

      if (error) throw error;
      if (data) {
        setShgName(data.shg_name);
      }
    } catch (error) {
      console.error("Error loading SHG details:", error);
    }
  };

  const loadMember = async () => {
    if (!memberId) return;

    if (onSubmit) {
      return;
    }

    const { data, error } = await supabase
      .from("members")
      .select("*")
      .eq("id", memberId)
      .single();

    if (error) {
      toast.error("Failed to load member details");
      return;
    }

    if (data) {
      form.reset({
        ...data,
        date_of_birth: data.date_of_birth || "",
        join_date: data.join_date,
        aadhaar_number: data.aadhaar_number || "",
        mobile_number: data.mobile_number || "",
        email_id: data.email_id || "",
        father_husband_name: data.father_husband_name || "",
        address: data.address || "",
        pincode: data.pincode || "",
        education_level: data.education_level || "",
        occupation: data.occupation || "",
      });
      // Mark all steps as completed when editing existing member
      setCompletedSteps(["basic", "personal", "financial"]);
    }
  };

  // Validate current step fields
  const validateCurrentStep = async (): Promise<boolean> => {
    const fieldsToValidate = getStepFields(currentStep);
    
    let result = true;
    
    // Only validate if there are required fields for this step
    if (fieldsToValidate.length > 0) {
      result = await form.trigger(fieldsToValidate as any);
    }
    
    if (result) {
      // Mark step as completed if not already
      if (!completedSteps.includes(currentStep)) {
        setCompletedSteps(prev => [...prev, currentStep]);
      }
    } else {
      // Remove from completed steps if validation fails
      setCompletedSteps(prev => prev.filter(step => step !== currentStep));
    }
    
    return result;
  };

  // Get required fields for each step
  const getStepFields = (step: string): string[] => {
    switch (step) {
      case "basic":
        return ["member_name", "join_date"];
      case "personal":
        return []; // No required fields for personal step
      case "financial":
        return []; // No required fields for financial step
      default:
        return [];
    }
  };

  const handleNext = async () => {
    const isValid = await validateCurrentStep();
    
    if (isValid) {
      const steps = ["basic", "personal", "financial"];
      const currentIndex = steps.indexOf(currentStep);
      if (currentIndex < steps.length - 1) {
        setCurrentStep(steps[currentIndex + 1]);
        
        // Auto-mark personal and financial steps as completed since they have no required fields
        const nextStep = steps[currentIndex + 1];
        if ((nextStep === "personal" || nextStep === "financial") && !completedSteps.includes(nextStep)) {
          setCompletedSteps(prev => [...prev, nextStep]);
        }
      }
    }
  };

  const handlePrevious = () => {
    const steps = ["basic", "personal", "financial"];
    const currentIndex = steps.indexOf(currentStep);
    if (currentIndex > 0) {
      setCurrentStep(steps[currentIndex - 1]);
    }
  };

  const handleTabChange = async (value: string) => {
    const isValid = await validateCurrentStep();
    if (isValid) {
      setCurrentStep(value);
      
      // Auto-mark personal and financial steps as completed when navigating to them
      if ((value === "personal" || value === "financial") && !completedSteps.includes(value)) {
        setCompletedSteps(prev => [...prev, value]);
      }
    }
  };

  const handleSubmit = async (data: MemberFormData) => {
    // Final validation before submit
    const isValid = await form.trigger();
    if (!isValid) {
      toast.error("Please fix validation errors before submitting");
      return;
    }

    setLoading(true);

    try {
      if (onSubmit) {
        await onSubmit(data);
        toast.success(memberId ? "Member updated successfully" : "Member added successfully");
      } else {
        const memberData: any = {
          ...data,
          shg_id: shgId,
          join_date: data.join_date,
          aadhaar_number: data.aadhaar_number || null,
          mobile_number: data.mobile_number || null,
          email_id: data.email_id || null,
          date_of_birth: data.date_of_birth || null,
          family_size: data.family_size || null,
          family_income: data.family_income || null,
        };

        if (memberId) {
          const { error } = await supabase
            .from("members")
            .update(memberData)
            .eq("id", memberId);

          if (error) throw error;
          toast.success("Member updated successfully");
        } else {
          const { error } = await supabase.from("members").insert([memberData]);

          if (error) throw error;
          toast.success("Member added successfully");
        }

        queryClient.invalidateQueries({ queryKey: ["members"] });
      }
      
      onSuccess();
    } catch (error: any) {
      toast.error(error.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  // Check if all steps are completed
  const isFormComplete = completedSteps.includes("basic") && 
                        completedSteps.includes("personal") && 
                        completedSteps.includes("financial");

  // Check if current step is valid
  const isCurrentStepValid = async (): Promise<boolean> => {
    const fieldsToValidate = getStepFields(currentStep);
    if (fieldsToValidate.length === 0) return true;
    return await form.trigger(fieldsToValidate as any);
  };

  return (
    <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
      {shgName && (
        <div className="bg-primary/5 p-4 rounded-lg border border-primary/20">
          <p className="text-sm text-muted-foreground">Adding member to SHG:</p>
          <p className="text-lg font-semibold text-primary">{shgName}</p>
        </div>
      )}
      
      <Tabs value={currentStep} onValueChange={handleTabChange} className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger 
            value="basic" 
            className={completedSteps.includes("basic") ? "bg-green-50 text-green-700 border-green-200" : ""}
          >
            Basic Info {completedSteps.includes("basic") && "✓"}
          </TabsTrigger>
          <TabsTrigger 
            value="personal" 
            className={completedSteps.includes("personal") ? "bg-green-50 text-green-700 border-green-200" : ""}
          >
            Personal Details {completedSteps.includes("personal") && "✓"}
          </TabsTrigger>
          <TabsTrigger 
            value="financial" 
            className={completedSteps.includes("financial") ? "bg-green-50 text-green-700 border-green-200" : ""}
          >
            Financial {completedSteps.includes("financial") && "✓"}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="basic" className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="member_name">Member Name *</Label>
              <Input id="member_name" {...form.register("member_name")} />
              {form.formState.errors.member_name && (
                <p className="text-sm text-destructive">{form.formState.errors.member_name.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="father_husband_name">Father/Husband Name</Label>
              <Input id="father_husband_name" {...form.register("father_husband_name")} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="mobile_number">Mobile Number</Label>
              <Input id="mobile_number" {...form.register("mobile_number")} />
              {form.formState.errors.mobile_number && (
                <p className="text-sm text-destructive">{form.formState.errors.mobile_number.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="email_id">Email</Label>
              <Input id="email_id" type="email" {...form.register("email_id")} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="aadhaar_number">Aadhaar Number</Label>
              <Input id="aadhaar_number" {...form.register("aadhaar_number")} />
              {form.formState.errors.aadhaar_number && (
                <p className="text-sm text-destructive">{form.formState.errors.aadhaar_number.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="join_date">Join Date *</Label>
              <Input id="join_date" type="date" {...form.register("join_date")} />
              {form.formState.errors.join_date && (
                <p className="text-sm text-destructive">{form.formState.errors.join_date.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="role">Role</Label>
              <Select
                value={form.watch("role")}
                onValueChange={(value) => form.setValue("role", value as any)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="MEMBER">Member</SelectItem>
                  <SelectItem value="PRESIDENT">President</SelectItem>
                  <SelectItem value="SECRETARY">Secretary</SelectItem>
                  <SelectItem value="TREASURER">Treasurer</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="personal" className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="date_of_birth">Date of Birth</Label>
              <Input id="date_of_birth" type="date" {...form.register("date_of_birth")} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="education_level">Education Level</Label>
              <Input id="education_level" {...form.register("education_level")} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="occupation">Occupation</Label>
              <Input id="occupation" {...form.register("occupation")} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="family_size">Family Size</Label>
              <Input
                id="family_size"
                type="number"
                {...form.register("family_size", { valueAsNumber: true })}
              />
            </div>

            <div className="space-y-2 col-span-2">
              <Label htmlFor="address">Address</Label>
              <Input id="address" {...form.register("address")} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="pincode">Pincode</Label>
              <Input id="pincode" {...form.register("pincode")} />
            </div>
          </div>
        </TabsContent>

        <TabsContent value="financial" className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="family_income">Family Income (₹)</Label>
              <Input
                id="family_income"
                type="number"
                {...form.register("family_income", { valueAsNumber: true })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="savings_amount">Savings Amount (₹)</Label>
              <Input
                id="savings_amount"
                type="number"
                {...form.register("savings_amount", { valueAsNumber: true })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="loans_received">Loans Received (₹)</Label>
              <Input
                id="loans_received"
                type="number"
                {...form.register("loans_received", { valueAsNumber: true })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="loans_repaid">Loans Repaid (₹)</Label>
              <Input
                id="loans_repaid"
                type="number"
                {...form.register("loans_repaid", { valueAsNumber: true })}
              />
            </div>
          </div>
        </TabsContent>
      </Tabs>

      <div className="flex justify-between gap-2 pt-4 border-t">
        <div>
          {currentStep !== "basic" && (
            <Button type="button" variant="outline" onClick={handlePrevious}>
              Previous
            </Button>
          )}
        </div>
        
        <div className="flex gap-2">
          <Button type="button" variant="outline" onClick={onSuccess}>
            Cancel
          </Button>
          
          {currentStep !== "financial" ? (
            <Button type="button" onClick={handleNext}>
              Next
            </Button>
          ) : (
            <Button 
              type="submit" 
              disabled={loading || !isFormComplete}
              className={!isFormComplete ? "opacity-50 cursor-not-allowed" : ""}
            >
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {memberId ? "Update Member" : "Add Member"}
            </Button>
          )}
        </div>
      </div>

      {/* Debug info - remove in production */}
      {process.env.NODE_ENV === 'development' && (
        <div className="text-xs text-gray-500 p-2 bg-gray-100 rounded">
          Completed Steps: {completedSteps.join(", ")} | Form Complete: {isFormComplete ? "Yes" : "No"}
        </div>
      )}
    </form>
  );
};