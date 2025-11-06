import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

const entrepreneurSchema = z.object({
  entrepreneur_name: z.string().min(2, "Name must be at least 2 characters"),
  mobile: z.string().regex(/^\+91[6-9]\d{9}$/, "Invalid mobile number format (+91XXXXXXXXXX)"),
  email: z.string().email().optional().or(z.literal("")),
  support_type: z.enum(["GROUP_ENTERPRISE", "INDIVIDUAL_ENTREPRENEUR"]),
  enterprise_type: z.string().min(2, "Enterprise type is required"),
  ward_id: z.string().min(1, "Ward is required"),
  zone_id: z.string().min(1, "Zone is required"),
  seed_grant_amount: z.string().optional(),
  bank_name: z.string().optional(),
  bank_account: z.string().optional(),
});

type EntrepreneurFormData = z.infer<typeof entrepreneurSchema>;

interface SEPEntrepreneurFormProps {
  onSuccess?: () => void;
}

export const SEPEntrepreneurForm = ({ onSuccess }: SEPEntrepreneurFormProps) => {
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset, setValue, watch } = useForm<EntrepreneurFormData>({
    resolver: zodResolver(entrepreneurSchema),
  });

  const onSubmit = async (data: EntrepreneurFormData) => {
    setLoading(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Not authenticated");

      const { error } = await supabase.from("sep_entrepreneurs").insert({
        entrepreneur_name: data.entrepreneur_name,
        mobile: data.mobile,
        email: data.email || null,
        support_type: data.support_type,
        enterprise_type: data.enterprise_type,
        ward_id: data.ward_id,
        zone_id: data.zone_id,
        seed_grant_amount: data.seed_grant_amount ? parseFloat(data.seed_grant_amount) : null,
        bank_name: data.bank_name || null,
        bank_account: data.bank_account || null,
        created_by: user.id,
      });

      if (error) throw error;

      toast.success("Entrepreneur added successfully");
      reset();
      onSuccess?.();
    } catch (error: any) {
      toast.error(error.message || "Failed to add entrepreneur");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-2xl">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="entrepreneur_name">Entrepreneur Name *</Label>
          <Input
            id="entrepreneur_name"
            {...register("entrepreneur_name")}
            placeholder="Enter full name"
          />
          {errors.entrepreneur_name && (
            <p className="text-sm text-destructive">{errors.entrepreneur_name.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="mobile">Mobile Number *</Label>
          <Input
            id="mobile"
            {...register("mobile")}
            placeholder="+91XXXXXXXXXX"
          />
          {errors.mobile && (
            <p className="text-sm text-destructive">{errors.mobile.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            {...register("email")}
            placeholder="email@example.com"
          />
          {errors.email && (
            <p className="text-sm text-destructive">{errors.email.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="support_type">Support Type *</Label>
          <Select onValueChange={(value) => setValue("support_type", value as any)}>
            <SelectTrigger>
              <SelectValue placeholder="Select support type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="GROUP_ENTERPRISE">Group Enterprise</SelectItem>
              <SelectItem value="INDIVIDUAL_ENTREPRENEUR">Individual Entrepreneur</SelectItem>
            </SelectContent>
          </Select>
          {errors.support_type && (
            <p className="text-sm text-destructive">{errors.support_type.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="enterprise_type">Enterprise Type *</Label>
          <Input
            id="enterprise_type"
            {...register("enterprise_type")}
            placeholder="e.g., Tailoring, Food Processing"
          />
          {errors.enterprise_type && (
            <p className="text-sm text-destructive">{errors.enterprise_type.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="ward_id">Ward *</Label>
          <Input
            id="ward_id"
            {...register("ward_id")}
            placeholder="Enter ward number"
          />
          {errors.ward_id && (
            <p className="text-sm text-destructive">{errors.ward_id.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="zone_id">Zone *</Label>
          <Input
            id="zone_id"
            {...register("zone_id")}
            placeholder="Enter zone"
          />
          {errors.zone_id && (
            <p className="text-sm text-destructive">{errors.zone_id.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="seed_grant_amount">Seed Grant Amount (₹)</Label>
          <Input
            id="seed_grant_amount"
            type="number"
            step="0.01"
            {...register("seed_grant_amount")}
            placeholder="Enter amount"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="bank_name">Bank Name</Label>
          <Input
            id="bank_name"
            {...register("bank_name")}
            placeholder="Enter bank name"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="bank_account">Bank Account Number</Label>
          <Input
            id="bank_account"
            {...register("bank_account")}
            placeholder="Enter account number"
          />
        </div>
      </div>

      <Button type="submit" disabled={loading}>
        {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        Add Entrepreneur
      </Button>
    </form>
  );
};
