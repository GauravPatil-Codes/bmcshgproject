import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const wardHeadSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string()
    .min(12, "Password must be at least 12 characters")
    .regex(/[A-Z]/, "Must contain uppercase letter")
    .regex(/[a-z]/, "Must contain lowercase letter")
    .regex(/[0-9]/, "Must contain number")
    .regex(/[!@#$%^&*(),.?":{}|<>]/, "Must contain special character")
    .refine(
      val => !/^(Password|Admin|User|Test|Welcome|Nmmc)/i.test(val), 
      "Common passwords not allowed"
    ),
  contactNumber: z.string().regex(/^[6-9]\d{9}$/, "Invalid contact number"),
  zone: z.string().min(1, "Zone is required"),
  wardNumber: z.string().min(1, "Ward number is required"),
  officeLocation: z.string().min(5, "Office location is required"),
});

type WardHeadFormData = z.infer<typeof wardHeadSchema>;

interface WardHeadFormProps {
  onSuccess: () => void;
  onCancel: () => void;
}

export const WardHeadForm = ({ onSuccess, onCancel }: WardHeadFormProps) => {
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  
  const form = useForm<WardHeadFormData>({
    resolver: zodResolver(wardHeadSchema),
  });

  const onSubmit = async (data: WardHeadFormData) => {
    setLoading(true);
    try {
      // Parse and validate office location first
      const locationParts = data.officeLocation.split(',').map(s => s.trim());
      if (locationParts.length !== 2) {
        throw new Error("Office location must be in format: latitude, longitude");
      }
      
      const lat = parseFloat(locationParts[0]);
      const lng = parseFloat(locationParts[1]);
      
      if (isNaN(lat) || isNaN(lng)) {
        throw new Error("Invalid coordinates. Please enter valid latitude and longitude");
      }
      
      if (lat < -90 || lat > 90 || lng < -180 || lng > 180) {
        throw new Error("Coordinates out of range. Latitude: -90 to 90, Longitude: -180 to 180");
      }

      // Create auth user
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: data.email,
        password: data.password,
        options: {
          data: {
            full_name: data.fullName,
          },
        },
      });

      if (authError) throw authError;
      if (!authData.user) throw new Error("User creation failed");

      // Create profile
      const { error: profileError } = await supabase
        .from('profiles')
        .insert({
          id: authData.user.id,
          full_name: data.fullName,
          mobile_number: data.contactNumber,
          zone_assigned: data.zone,
          ward_assigned: data.wardNumber,
        });

      if (profileError) throw profileError;

      // Assign WARD_COORDINATOR role
      const { error: roleError } = await supabase
        .from('user_roles')
        .insert({
          user_id: authData.user.id,
          role: 'WARD_COORDINATOR',
        });

      if (roleError) throw roleError;

      // Create PostGIS POINT (note: PostGIS uses lng, lat order)
      const officePoint = `POINT(${lng} ${lat})`;

      // Create ward head location entry
      const { error: locationError } = await supabase
        .from('ward_head_locations')
        .insert({
          user_id: authData.user.id,
          name: data.fullName,
          contact_number: data.contactNumber,
          email: data.email,
          zone: data.zone,
          ward_number: data.wardNumber,
          office_location: officePoint,
        });

      if (locationError) throw locationError;

      toast({
        title: "Success",
        description: `Ward Head ${data.fullName} created successfully`,
      });

      onSuccess();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="fullName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Full Name</FormLabel>
                <FormControl>
                  <Input {...field} placeholder="Enter full name" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="contactNumber"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Contact Number</FormLabel>
                <FormControl>
                  <Input {...field} placeholder="9876543210" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input {...field} type="email" placeholder="wardhead@example.com" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <Input {...field} type="password" placeholder="••••••••" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="zone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Zone</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select zone" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {["Zone 1", "Zone 2", "Zone 3", "Zone 4", "Zone 5", "Zone 6", "Zone 7", "Zone 8"].map((zone) => (
                      <SelectItem key={zone} value={zone}>
                        {zone}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="wardNumber"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Ward Number</FormLabel>
                <FormControl>
                  <Input {...field} placeholder="Enter ward number" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="officeLocation"
            render={({ field }) => (
              <FormItem className="md:col-span-2">
                <FormLabel>Office Location (Latitude, Longitude)</FormLabel>
                <FormControl>
                  <Input {...field} placeholder="19.0330, 73.0297" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="flex gap-2 justify-end">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit" disabled={loading}>
            {loading ? "Creating..." : "Create Ward Head"}
          </Button>
        </div>
      </form>
    </Form>
  );
};
