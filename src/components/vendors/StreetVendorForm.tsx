import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

const vendorSchema = z.object({
  vendor_name: z.string().min(2, "Name must be at least 2 characters"),
  mobile: z.string().regex(/^\+91[6-9]\d{9}$/, "Invalid mobile number format (+91XXXXXXXXXX)"),
  email: z.string().email().optional().or(z.literal("")),
  aadhaar: z.string().regex(/^\d{12}$/, "Aadhaar must be 12 digits").optional().or(z.literal("")),
  business_type: z.string().min(2, "Business type is required"),
  product_category: z.string().min(2, "Product category is required"),
  vending_zone: z.string().min(1, "Vending zone is required"),
  vending_location: z.string().min(2, "Vending location is required"),
  ward_id: z.string().min(1, "Ward is required"),
  zone_id: z.string().min(1, "Zone is required"),
  daily_income_estimate: z.string().optional(),
  qr_code_enabled: z.boolean().optional(),
});

type VendorFormData = z.infer<typeof vendorSchema>;

interface StreetVendorFormProps {
  onSuccess?: () => void;
}

export const StreetVendorForm = ({ onSuccess }: StreetVendorFormProps) => {
  const [loading, setLoading] = useState(false);
  const [qrEnabled, setQrEnabled] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset, setValue } = useForm<VendorFormData>({
    resolver: zodResolver(vendorSchema),
  });

  const generateVendorId = () => {
    const prefix = "SV";
    const random = Math.random().toString(36).substring(2, 8).toUpperCase();
    return `${prefix}-${random}`;
  };

  const onSubmit = async (data: VendorFormData) => {
    setLoading(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Not authenticated");

      const vendorIdCard = generateVendorId();

      const { error } = await supabase.from("street_vendors").insert({
        vendor_id_card: vendorIdCard,
        vendor_name: data.vendor_name,
        mobile: data.mobile,
        email: data.email || null,
        aadhaar: data.aadhaar || null,
        business_type: data.business_type,
        product_category: data.product_category,
        vending_zone: data.vending_zone,
        vending_location: data.vending_location,
        ward_id: data.ward_id,
        zone_id: data.zone_id,
        daily_income_estimate: data.daily_income_estimate ? parseFloat(data.daily_income_estimate) : null,
        qr_code_enabled: qrEnabled,
        qr_code_id: qrEnabled ? `QR-${vendorIdCard}` : null,
        created_by: user.id,
      });

      if (error) throw error;

      toast.success("Vendor added successfully");
      reset();
      setQrEnabled(false);
      onSuccess?.();
    } catch (error: any) {
      toast.error(error.message || "Failed to add vendor");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-2xl">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="vendor_name">Vendor Name *</Label>
          <Input
            id="vendor_name"
            {...register("vendor_name")}
            placeholder="Enter full name"
          />
          {errors.vendor_name && (
            <p className="text-sm text-destructive">{errors.vendor_name.message}</p>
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
          <Label htmlFor="aadhaar">Aadhaar Number</Label>
          <Input
            id="aadhaar"
            {...register("aadhaar")}
            placeholder="12-digit Aadhaar"
            maxLength={12}
          />
          {errors.aadhaar && (
            <p className="text-sm text-destructive">{errors.aadhaar.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="business_type">Business Type *</Label>
          <Input
            id="business_type"
            {...register("business_type")}
            placeholder="e.g., Food Vendor, Fruit Seller"
          />
          {errors.business_type && (
            <p className="text-sm text-destructive">{errors.business_type.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="product_category">Product Category *</Label>
          <Input
            id="product_category"
            {...register("product_category")}
            placeholder="e.g., Vegetables, Snacks"
          />
          {errors.product_category && (
            <p className="text-sm text-destructive">{errors.product_category.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="vending_zone">Vending Zone *</Label>
          <Input
            id="vending_zone"
            {...register("vending_zone")}
            placeholder="Enter vending zone"
          />
          {errors.vending_zone && (
            <p className="text-sm text-destructive">{errors.vending_zone.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="vending_location">Vending Location *</Label>
          <Input
            id="vending_location"
            {...register("vending_location")}
            placeholder="Specific location/address"
          />
          {errors.vending_location && (
            <p className="text-sm text-destructive">{errors.vending_location.message}</p>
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
          <Label htmlFor="daily_income_estimate">Daily Income Estimate (₹)</Label>
          <Input
            id="daily_income_estimate"
            type="number"
            step="0.01"
            {...register("daily_income_estimate")}
            placeholder="Estimated daily income"
          />
        </div>

        <div className="space-y-2 flex items-end">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="qr_code_enabled"
              checked={qrEnabled}
              onCheckedChange={(checked) => setQrEnabled(checked as boolean)}
            />
            <Label htmlFor="qr_code_enabled" className="text-sm font-normal">
              Enable QR Code Payment
            </Label>
          </div>
        </div>
      </div>

      <Button type="submit" disabled={loading}>
        {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        Add Vendor
      </Button>
    </form>
  );
};
