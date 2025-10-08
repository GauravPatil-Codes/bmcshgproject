// /* eslint-disable @typescript-eslint/no-explicit-any */
// import { useEffect, useState } from "react";
// import { useForm } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { z } from "zod";
// import { supabase } from "@/integrations/supabase/client";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { toast } from "sonner";
// import { useQueryClient } from "@tanstack/react-query";

// const shgSchema = z.object({
//   shg_name: z.string().min(1, "SHG name is required").max(200),
//   shg_code: z.string().min(1, "SHG code is required").max(50),
//   zone: z.string().min(1, "Zone is required"),
//   ward: z.string().min(1, "Ward is required"),
//   formation_date: z.string().min(1, "Formation date is required"),
//   status: z.enum(["ACTIVE", "INACTIVE", "DORMANT", "REVIVED"]).default("ACTIVE"),
//   registration_number: z.string().optional(),
//   registration_date: z.string().optional(),
//   address: z.string().optional(),
//   pincode: z.string().max(6).optional(),
//   president_name: z.string().optional(),
//   president_contact: z.string().max(15).optional(),
//   secretary_name: z.string().optional(),
//   treasurer_name: z.string().optional(),
//   bank_account_number: z.string().optional(),
//   bank_name: z.string().optional(),
//   bank_branch: z.string().optional(),
//   ifsc_code: z.string().max(11).optional(),
//   current_savings_amount: z.number().optional(),
//   grading: z.string().optional(),
// });

// type SHGFormData = z.infer<typeof shgSchema>;

// interface SHGFormProps {
//   shgId?: string | null;
//   onSuccess?: () => void;
// }

// export const SHGForm = ({ shgId, onSuccess }: SHGFormProps) => {
//   const [loading, setLoading] = useState(false);
//   const queryClient = useQueryClient();

//   const {
//     register,
//     handleSubmit,
//     setValue,
//     watch,
//     formState: { errors },
//   } = useForm<SHGFormData>({
//     resolver: zodResolver(shgSchema),
//     defaultValues: {
//       status: "ACTIVE",
//     },
//   });

//   const status = watch("status");

//   useEffect(() => {
//     if (shgId) {
//       loadSHG();
//     }
//   }, [shgId]);

//   const loadSHG = async () => {
//     const { data, error } = await supabase
//       .from("shgs")
//       .select("*")
//       .eq("id", shgId)
//       .single();

//     if (error) {
//       toast.error("Failed to load SHG details");
//       return;
//     }

//     if (data) {
//       Object.keys(data).forEach((key) => {
//         if (key === "current_savings_amount" && data[key]) {
//           setValue(key as any, Number(data[key]));
//         } else if (data[key] !== null) {
//           setValue(key as any, data[key]);
//         }
//       });
//     }
//   };

//   const onSubmit = async (data: SHGFormData) => {
//     setLoading(true);

//     try {
//       if (shgId) {
//         const { error } = await supabase
//           .from("shgs")
//           .update(data)
//           .eq("id", shgId);

//         if (error) throw error;
//         toast.success("SHG updated successfully");
//       } else {
//         const { error } = await supabase.from("shgs").insert([{
//           ...data,
//           formation_date: data.formation_date as string,
//           shg_name: data.shg_name as string,
//           shg_code: data.shg_code as string,
//           zone: data.zone as string,
//           ward: data.ward as string,
//         }]);

//         if (error) throw error;
//         toast.success("SHG created successfully");
//       }

//       queryClient.invalidateQueries({ queryKey: ["shgs"] });
//       onSuccess?.();
//     } catch (error: any) {
//       toast.error(error.message || "An error occurred");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
//       <Tabs defaultValue="basic" className="w-full">
//         <TabsList className="grid w-full grid-cols-4">
//           <TabsTrigger value="basic">Basic Info</TabsTrigger>
//           <TabsTrigger value="leadership">Leadership</TabsTrigger>
//           <TabsTrigger value="banking">Banking</TabsTrigger>
//           <TabsTrigger value="performance">Performance</TabsTrigger>
//         </TabsList>

//         <TabsContent value="basic" className="space-y-4 mt-4">
//           <div className="grid grid-cols-2 gap-4">
//             <div className="space-y-2">
//               <Label htmlFor="shg_name">SHG Name *</Label>
//               <Input id="shg_name" {...register("shg_name")} />
//               {errors.shg_name && (
//                 <p className="text-sm text-destructive">{errors.shg_name.message}</p>
//               )}
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="shg_code">SHG Code *</Label>
//               <Input id="shg_code" {...register("shg_code")} />
//               {errors.shg_code && (
//                 <p className="text-sm text-destructive">{errors.shg_code.message}</p>
//               )}
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="zone">Zone *</Label>
//               <Input id="zone" {...register("zone")} placeholder="e.g., Zone 1" />
//               {errors.zone && (
//                 <p className="text-sm text-destructive">{errors.zone.message}</p>
//               )}
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="ward">Ward *</Label>
//               <Input id="ward" {...register("ward")} placeholder="e.g., Ward A" />
//               {errors.ward && (
//                 <p className="text-sm text-destructive">{errors.ward.message}</p>
//               )}
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="formation_date">Formation Date *</Label>
//               <Input id="formation_date" type="date" {...register("formation_date")} />
//               {errors.formation_date && (
//                 <p className="text-sm text-destructive">{errors.formation_date.message}</p>
//               )}
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="status">Status *</Label>
//               <Select value={status} onValueChange={(value) => setValue("status", value as any)}>
//                 <SelectTrigger>
//                   <SelectValue />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value="ACTIVE">Active</SelectItem>
//                   <SelectItem value="INACTIVE">Inactive</SelectItem>
//                   <SelectItem value="DORMANT">Dormant</SelectItem>
//                   <SelectItem value="REVIVED">Revived</SelectItem>
//                 </SelectContent>
//               </Select>
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="registration_number">Registration Number</Label>
//               <Input id="registration_number" {...register("registration_number")} />
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="registration_date">Registration Date</Label>
//               <Input id="registration_date" type="date" {...register("registration_date")} />
//             </div>

//             <div className="space-y-2 col-span-2">
//               <Label htmlFor="address">Address</Label>
//               <Input id="address" {...register("address")} />
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="pincode">Pincode</Label>
//               <Input id="pincode" {...register("pincode")} maxLength={6} />
//             </div>
//           </div>
//         </TabsContent>

//         <TabsContent value="leadership" className="space-y-4 mt-4">
//           <div className="grid grid-cols-2 gap-4">
//             <div className="space-y-2">
//               <Label htmlFor="president_name">President Name</Label>
//               <Input id="president_name" {...register("president_name")} />
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="president_contact">President Contact</Label>
//               <Input id="president_contact" {...register("president_contact")} maxLength={15} />
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="secretary_name">Secretary Name</Label>
//               <Input id="secretary_name" {...register("secretary_name")} />
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="treasurer_name">Treasurer Name</Label>
//               <Input id="treasurer_name" {...register("treasurer_name")} />
//             </div>
//           </div>
//         </TabsContent>

//         <TabsContent value="banking" className="space-y-4 mt-4">
//           <div className="grid grid-cols-2 gap-4">
//             <div className="space-y-2">
//               <Label htmlFor="bank_name">Bank Name</Label>
//               <Input id="bank_name" {...register("bank_name")} />
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="bank_branch">Bank Branch</Label>
//               <Input id="bank_branch" {...register("bank_branch")} />
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="bank_account_number">Account Number</Label>
//               <Input id="bank_account_number" {...register("bank_account_number")} />
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="ifsc_code">IFSC Code</Label>
//               <Input id="ifsc_code" {...register("ifsc_code")} maxLength={11} />
//             </div>
//           </div>
//         </TabsContent>

//         <TabsContent value="performance" className="space-y-4 mt-4">
//           <div className="grid grid-cols-2 gap-4">
//             <div className="space-y-2">
//               <Label htmlFor="current_savings_amount">Current Savings (₹)</Label>
//               <Input
//                 id="current_savings_amount"
//                 type="number"
//                 step="0.01"
//                 {...register("current_savings_amount", { valueAsNumber: true })}
//               />
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="grading">Grading</Label>
//               <Select onValueChange={(value) => setValue("grading", value)}>
//                 <SelectTrigger>
//                   <SelectValue placeholder="Select grade" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value="A">Grade A</SelectItem>
//                   <SelectItem value="B">Grade B</SelectItem>
//                   <SelectItem value="C">Grade C</SelectItem>
//                   <SelectItem value="D">Grade D</SelectItem>
//                 </SelectContent>
//               </Select>
//             </div>
//           </div>
//         </TabsContent>
//       </Tabs>

//       <div className="flex gap-3 justify-end pt-4 border-t">
//         <Button type="button" variant="outline" onClick={onSuccess}>
//           Cancel
//         </Button>
//         <Button type="submit" disabled={loading}>
//           {loading ? "Saving..." : shgId ? "Update SHG" : "Create SHG"}
//         </Button>
//       </div>
//     </form>
//   );
// };



/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";

const shgSchema = z.object({
  shg_name: z.string().min(1, "SHG name is required").max(200),
  shg_code: z.string().min(1, "SHG code is required").max(50),
  zone: z.string().min(1, "Zone is required"),
  ward: z.string().min(1, "Ward is required"),
  formation_date: z.string().min(1, "Formation date is required"),
  status: z.enum(["ACTIVE", "INACTIVE", "DORMANT", "REVIVED"]).default("ACTIVE"),
  registration_number: z.string().optional(),
  registration_date: z.string().optional(),
  address: z.string().optional(),
  pincode: z.string().max(6).optional(),
  president_name: z.string().optional(),
  president_contact: z.string().max(15).optional(),
  secretary_name: z.string().optional(),
  treasurer_name: z.string().optional(),
  bank_account_number: z.string().optional(),
  bank_name: z.string().optional(),
  bank_branch: z.string().optional(),
  ifsc_code: z.string().max(11).optional(),
  current_savings_amount: z.number().optional(),
  grading: z.string().optional(),
});

type SHGFormData = z.infer<typeof shgSchema>;

interface SHGFormProps {
  shgId?: string | null;
  onSuccess?: () => void;
}

export const SHGForm = ({ shgId, onSuccess }: SHGFormProps) => {
  const [loading, setLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState("basic");
  const [completedSteps, setCompletedSteps] = useState<string[]>([]);
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    trigger,
    formState: { errors },
  } = useForm<SHGFormData>({
    resolver: zodResolver(shgSchema),
    defaultValues: {
      status: "ACTIVE",
    },
    mode: "onChange",
  });

  const status = watch("status");

  useEffect(() => {
    if (shgId) {
      loadSHG();
    }
  }, [shgId]);

  const loadSHG = async () => {
    const { data, error } = await supabase
      .from("shgs")
      .select("*")
      .eq("id", shgId)
      .single();

    if (error) {
      toast.error("Failed to load SHG details");
      return;
    }

    if (data) {
      Object.keys(data).forEach((key) => {
        if (key === "current_savings_amount" && data[key]) {
          setValue(key as any, Number(data[key]));
        } else if (data[key] !== null) {
          setValue(key as any, data[key]);
        }
      });
      // Mark all steps as completed when editing existing SHG
      setCompletedSteps(["basic", "leadership", "banking", "performance"]);
    }
  };

  // Validate current step fields
  const validateCurrentStep = async (): Promise<boolean> => {
    const fieldsToValidate = getStepFields(currentStep);
    
    let result = true;
    
    // Only validate if there are required fields for this step
    if (fieldsToValidate.length > 0) {
      result = await trigger(fieldsToValidate as any);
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
        return ["shg_name", "shg_code", "zone", "ward", "formation_date"];
      case "leadership":
        return []; // No required fields
      case "banking":
        return []; // No required fields
      case "performance":
        return []; // No required fields
      default:
        return [];
    }
  };

  const handleNext = async () => {
    const isValid = await validateCurrentStep();
    
    if (isValid) {
      const steps = ["basic", "leadership", "banking", "performance"];
      const currentIndex = steps.indexOf(currentStep);
      if (currentIndex < steps.length - 1) {
        const nextStep = steps[currentIndex + 1];
        setCurrentStep(nextStep);
        
        // Auto-mark optional steps as completed when navigating to them
        if ((nextStep === "leadership" || nextStep === "banking" || nextStep === "performance") && 
            !completedSteps.includes(nextStep)) {
          setCompletedSteps(prev => [...prev, nextStep]);
        }
      }
    }
  };

  const handlePrevious = () => {
    const steps = ["basic", "leadership", "banking", "performance"];
    const currentIndex = steps.indexOf(currentStep);
    if (currentIndex > 0) {
      setCurrentStep(steps[currentIndex - 1]);
    }
  };

  const handleTabChange = async (value: string) => {
    const isValid = await validateCurrentStep();
    if (isValid) {
      setCurrentStep(value);
      
      // Auto-mark optional steps as completed when navigating to them
      if ((value === "leadership" || value === "banking" || value === "performance") && 
          !completedSteps.includes(value)) {
        setCompletedSteps(prev => [...prev, value]);
      }
    }
  };

  const onSubmit = async (data: SHGFormData) => {
    // Final validation before submit
    const isValid = await trigger();
    if (!isValid) {
      toast.error("Please fix validation errors before submitting");
      return;
    }

    setLoading(true);

    try {
      if (shgId) {
        const { error } = await supabase
          .from("shgs")
          .update(data)
          .eq("id", shgId);

        if (error) throw error;
        toast.success("SHG updated successfully");
      } else {
        // Only include fields that actually exist in the shgs table
        const insertData = {
          shg_name: data.shg_name,
          shg_code: data.shg_code,
          zone: data.zone,
          ward: data.ward,
          formation_date: data.formation_date,
          status: data.status,
          registration_number: data.registration_number || null,
          registration_date: data.registration_date || null,
          address: data.address || null,
          pincode: data.pincode || null,
          president_name: data.president_name || null,
          president_contact: data.president_contact || null,
          secretary_name: data.secretary_name || null,
          treasurer_name: data.treasurer_name || null,
          bank_account_number: data.bank_account_number || null,
          bank_name: data.bank_name || null,
          bank_branch: data.bank_branch || null,
          ifsc_code: data.ifsc_code || null,
          current_savings_amount: data.current_savings_amount || null,
          grading: data.grading || null,
        };

        const { error } = await supabase.from("shgs").insert([insertData]);

        if (error) {
          console.error('Supabase error:', error);
          // More specific error handling
          if (error.code === '42501') {
            throw new Error("Permission denied. Please check if RLS policies allow SHG creation.");
          } else if (error.code === '23505') {
            throw new Error("SHG code already exists. Please use a unique code.");
          }
          throw error;
        }
        toast.success("SHG created successfully");
      }

      queryClient.invalidateQueries({ queryKey: ["shgs"] });
      onSuccess?.();
    } catch (error: any) {
      console.error('SHG creation error:', error);
      
      // Specific error messages
      if (error.message.includes('row-level security policy')) {
        toast.error("Row-level security policy violation. Please contact administrator to check RLS policies.");
      } else if (error.message.includes('JWT')) {
        toast.error("Authentication error. Please log in again.");
      } else if (error.message.includes('permission')) {
        toast.error("You don't have permission to perform this action.");
      } else {
        toast.error(error.message || "An error occurred while saving SHG");
      }
    } finally {
      setLoading(false);
    }
  };

  // Check if all steps are completed
  const isFormComplete = completedSteps.includes("basic") && 
                        completedSteps.includes("leadership") && 
                        completedSteps.includes("banking") && 
                        completedSteps.includes("performance");

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <Tabs value={currentStep} onValueChange={handleTabChange} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger 
            value="basic" 
            className={completedSteps.includes("basic") ? "bg-green-50 text-green-700 border-green-200" : ""}
          >
            Basic Info {completedSteps.includes("basic") && "✓"}
          </TabsTrigger>
          <TabsTrigger 
            value="leadership" 
            className={completedSteps.includes("leadership") ? "bg-green-50 text-green-700 border-green-200" : ""}
          >
            Leadership {completedSteps.includes("leadership") && "✓"}
          </TabsTrigger>
          <TabsTrigger 
            value="banking" 
            className={completedSteps.includes("banking") ? "bg-green-50 text-green-700 border-green-200" : ""}
          >
            Banking {completedSteps.includes("banking") && "✓"}
          </TabsTrigger>
          <TabsTrigger 
            value="performance" 
            className={completedSteps.includes("performance") ? "bg-green-50 text-green-700 border-green-200" : ""}
          >
            Performance {completedSteps.includes("performance") && "✓"}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="basic" className="space-y-4 mt-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="shg_name">SHG Name *</Label>
              <Input id="shg_name" {...register("shg_name")} />
              {errors.shg_name && (
                <p className="text-sm text-destructive">{errors.shg_name.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="shg_code">SHG Code *</Label>
              <Input id="shg_code" {...register("shg_code")} />
              {errors.shg_code && (
                <p className="text-sm text-destructive">{errors.shg_code.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="zone">Zone *</Label>
              <Input id="zone" {...register("zone")} placeholder="e.g., Zone 1" />
              {errors.zone && (
                <p className="text-sm text-destructive">{errors.zone.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="ward">Ward *</Label>
              <Input id="ward" {...register("ward")} placeholder="e.g., Ward A" />
              {errors.ward && (
                <p className="text-sm text-destructive">{errors.ward.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="formation_date">Formation Date *</Label>
              <Input id="formation_date" type="date" {...register("formation_date")} />
              {errors.formation_date && (
                <p className="text-sm text-destructive">{errors.formation_date.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="status">Status *</Label>
              <Select value={status} onValueChange={(value) => setValue("status", value as any)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ACTIVE">Active</SelectItem>
                  <SelectItem value="INACTIVE">Inactive</SelectItem>
                  <SelectItem value="DORMANT">Dormant</SelectItem>
                  <SelectItem value="REVIVED">Revived</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="registration_number">Registration Number</Label>
              <Input id="registration_number" {...register("registration_number")} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="registration_date">Registration Date</Label>
              <Input id="registration_date" type="date" {...register("registration_date")} />
            </div>

            <div className="space-y-2 col-span-2">
              <Label htmlFor="address">Address</Label>
              <Input id="address" {...register("address")} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="pincode">Pincode</Label>
              <Input id="pincode" {...register("pincode")} maxLength={6} />
            </div>
          </div>
        </TabsContent>

        <TabsContent value="leadership" className="space-y-4 mt-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="president_name">President Name</Label>
              <Input id="president_name" {...register("president_name")} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="president_contact">President Contact</Label>
              <Input id="president_contact" {...register("president_contact")} maxLength={15} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="secretary_name">Secretary Name</Label>
              <Input id="secretary_name" {...register("secretary_name")} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="treasurer_name">Treasurer Name</Label>
              <Input id="treasurer_name" {...register("treasurer_name")} />
            </div>
          </div>
        </TabsContent>

        <TabsContent value="banking" className="space-y-4 mt-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="bank_name">Bank Name</Label>
              <Input id="bank_name" {...register("bank_name")} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="bank_branch">Bank Branch</Label>
              <Input id="bank_branch" {...register("bank_branch")} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="bank_account_number">Account Number</Label>
              <Input id="bank_account_number" {...register("bank_account_number")} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="ifsc_code">IFSC Code</Label>
              <Input id="ifsc_code" {...register("ifsc_code")} maxLength={11} />
            </div>
          </div>
        </TabsContent>

        <TabsContent value="performance" className="space-y-4 mt-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="current_savings_amount">Current Savings (₹)</Label>
              <Input
                id="current_savings_amount"
                type="number"
                step="0.01"
                {...register("current_savings_amount", { valueAsNumber: true })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="grading">Grading</Label>
              <Select onValueChange={(value) => setValue("grading", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select grade" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="A">Grade A</SelectItem>
                  <SelectItem value="B">Grade B</SelectItem>
                  <SelectItem value="C">Grade C</SelectItem>
                  <SelectItem value="D">Grade D</SelectItem>
                </SelectContent>
              </Select>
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
          
          {currentStep !== "performance" ? (
            <Button type="button" onClick={handleNext}>
              Next
            </Button>
          ) : (
            <Button 
              type="submit" 
              disabled={loading || !isFormComplete}
              className={!isFormComplete ? "opacity-50 cursor-not-allowed" : ""}
            >
              {loading ? "Saving..." : shgId ? "Update SHG" : "Create SHG"}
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