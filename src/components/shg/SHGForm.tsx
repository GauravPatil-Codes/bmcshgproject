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
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<SHGFormData>({
    resolver: zodResolver(shgSchema),
    defaultValues: {
      status: "ACTIVE",
    },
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
    }
  };

  const onSubmit = async (data: SHGFormData) => {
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
        const { error } = await supabase.from("shgs").insert([{
          ...data,
          formation_date: data.formation_date as string,
          shg_name: data.shg_name as string,
          shg_code: data.shg_code as string,
          zone: data.zone as string,
          ward: data.ward as string,
        }]);

        if (error) throw error;
        toast.success("SHG created successfully");
      }

      queryClient.invalidateQueries({ queryKey: ["shgs"] });
      onSuccess?.();
    } catch (error: any) {
      toast.error(error.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <Tabs defaultValue="basic" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="basic">Basic Info</TabsTrigger>
          <TabsTrigger value="leadership">Leadership</TabsTrigger>
          <TabsTrigger value="banking">Banking</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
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

      <div className="flex gap-3 justify-end pt-4 border-t">
        <Button type="button" variant="outline" onClick={onSuccess}>
          Cancel
        </Button>
        <Button type="submit" disabled={loading}>
          {loading ? "Saving..." : shgId ? "Update SHG" : "Create SHG"}
        </Button>
      </div>
    </form>
  );
};
