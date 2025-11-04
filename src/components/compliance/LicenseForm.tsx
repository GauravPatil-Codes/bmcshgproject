import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { useState } from "react";
import { Loader2 } from "lucide-react";

const licenseSchema = z.object({
  license_type: z.string().min(1, "License type is required"),
  license_number: z.string().optional(),
  license_status: z.string().min(1, "Status is required"),
  issue_date: z.string().optional(),
  expiry_date: z.string().optional(),
  issuing_authority: z.string().optional(),
  product_category: z.string().optional(),
  remarks: z.string().optional(),
});

type LicenseFormData = z.infer<typeof licenseSchema>;

interface LicenseFormProps {
  entityType: "SHG" | "MEMBER";
  entityId: string;
  existingLicense?: any;
  onSuccess?: () => void;
  onCancel?: () => void;
}

const licenseTypes = [
  { value: "FSSAI", label: "FSSAI License" },
  { value: "GST", label: "GST Registration" },
  { value: "SHOP_ACT", label: "Shop Act License" },
  { value: "HANDLOOM_MARK", label: "Handloom Mark" },
  { value: "TEXTILE_WASHING_FASTNESS", label: "Textile - Washing Fastness Test" },
  { value: "TEXTILE_COLOR_FASTNESS", label: "Textile - Color Fastness Test" },
  { value: "COSMETICS_PH_BALANCE", label: "Cosmetics - pH Balance Test" },
  { value: "SOAP_PH_BALANCE", label: "Soap - pH Balance Test" },
  { value: "ISI_CERTIFICATION", label: "ISI Certification" },
  { value: "ORGANIC_CERTIFICATION", label: "Organic Certification" },
  { value: "TRADEMARK", label: "Trademark Registration" },
  { value: "MSME_REGISTRATION", label: "MSME Registration" },
  { value: "POLLUTION_CONTROL", label: "Pollution Control Clearance" },
  { value: "FIRE_SAFETY", label: "Fire Safety Certificate" },
  { value: "OTHER", label: "Other" },
];

const statusOptions = [
  { value: "ACTIVE", label: "Active" },
  { value: "EXPIRED", label: "Expired" },
  { value: "PENDING", label: "Pending" },
  { value: "REJECTED", label: "Rejected" },
  { value: "NOT_APPLIED", label: "Not Applied" },
];

export const LicenseForm = ({
  entityType,
  entityId,
  existingLicense,
  onSuccess,
  onCancel,
}: LicenseFormProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<LicenseFormData>({
    resolver: zodResolver(licenseSchema),
    defaultValues: existingLicense || {
      license_status: "NOT_APPLIED",
    },
  });

  const onSubmit = async (data: LicenseFormData) => {
    setIsSubmitting(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("User not authenticated");

      const licenseData = {
        entity_type: entityType,
        entity_id: entityId,
        license_type: data.license_type as any,
        license_number: data.license_number || null,
        license_status: data.license_status as any,
        issue_date: data.issue_date || null,
        expiry_date: data.expiry_date || null,
        issuing_authority: data.issuing_authority || null,
        product_category: data.product_category || null,
        remarks: data.remarks || null,
        created_by: user.id,
      };

      if (existingLicense) {
        const { error } = await supabase
          .from("licenses")
          .update(licenseData)
          .eq("id", existingLicense.id);

        if (error) throw error;
        toast.success("License updated successfully");
      } else {
        const { error } = await supabase
          .from("licenses")
          .insert([licenseData]);

        if (error) throw error;
        toast.success("License added successfully");
      }

      onSuccess?.();
    } catch (error: any) {
      console.error("Error saving license:", error);
      toast.error(error.message || "Failed to save license");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="license_type">License Type *</Label>
        <Select
          value={watch("license_type")}
          onValueChange={(value) => setValue("license_type", value)}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select license type" />
          </SelectTrigger>
          <SelectContent>
            {licenseTypes.map((type) => (
              <SelectItem key={type.value} value={type.value}>
                {type.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.license_type && (
          <p className="text-sm text-destructive">{errors.license_type.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="license_status">Status *</Label>
        <Select
          value={watch("license_status")}
          onValueChange={(value) => setValue("license_status", value)}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select status" />
          </SelectTrigger>
          <SelectContent>
            {statusOptions.map((status) => (
              <SelectItem key={status.value} value={status.value}>
                {status.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.license_status && (
          <p className="text-sm text-destructive">{errors.license_status.message}</p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="license_number">License Number</Label>
          <Input {...register("license_number")} placeholder="Enter license number" />
        </div>

        <div className="space-y-2">
          <Label htmlFor="product_category">Product Category</Label>
          <Input {...register("product_category")} placeholder="E.g., Textiles, Cosmetics" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="issue_date">Issue Date</Label>
          <Input type="date" {...register("issue_date")} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="expiry_date">Expiry Date</Label>
          <Input type="date" {...register("expiry_date")} />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="issuing_authority">Issuing Authority</Label>
        <Input {...register("issuing_authority")} placeholder="Enter issuing authority" />
      </div>

      <div className="space-y-2">
        <Label htmlFor="remarks">Remarks</Label>
        <Textarea {...register("remarks")} placeholder="Additional notes or comments" rows={3} />
      </div>

      <div className="flex gap-2 justify-end">
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        )}
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {existingLicense ? "Update License" : "Add License"}
        </Button>
      </div>
    </form>
  );
};