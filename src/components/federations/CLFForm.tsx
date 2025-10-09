import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";

const clfSchema = z.object({
  clf_code: z.string().min(1, "CLF Code is required"),
  clf_name: z.string().min(1, "CLF Name is required"),
  registration_number: z.string().optional(),
  formation_date: z.string().min(1, "Formation date is required"),
  registration_date: z.string().optional(),
  president_name: z.string().optional(),
  president_contact: z.string().optional(),
  secretary_name: z.string().optional(),
  treasurer_name: z.string().optional(),
  bank_account_number: z.string().optional(),
  bank_name: z.string().optional(),
  bank_branch: z.string().optional(),
  ifsc_code: z.string().optional(),
  current_balance: z.string().optional(),
  performance_score: z.string().optional(),
});

type CLFFormValues = z.infer<typeof clfSchema>;

interface CLFFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CLFForm({ open, onOpenChange }: CLFFormProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<CLFFormValues>({
    resolver: zodResolver(clfSchema),
    defaultValues: {
      clf_code: "",
      clf_name: "",
      registration_number: "",
      formation_date: "",
      registration_date: "",
      president_name: "",
      president_contact: "",
      secretary_name: "",
      treasurer_name: "",
      bank_account_number: "",
      bank_name: "",
      bank_branch: "",
      ifsc_code: "",
      current_balance: "0",
      performance_score: "0",
    },
  });

  const onSubmit = async (data: CLFFormValues) => {
    try {
      const { error } = await supabase.from("clf").insert([
        {
          clf_code: data.clf_code,
          clf_name: data.clf_name,
          formation_date: data.formation_date,
          registration_number: data.registration_number || null,
          registration_date: data.registration_date || null,
          president_name: data.president_name || null,
          president_contact: data.president_contact || null,
          secretary_name: data.secretary_name || null,
          treasurer_name: data.treasurer_name || null,
          bank_account_number: data.bank_account_number || null,
          bank_name: data.bank_name || null,
          bank_branch: data.bank_branch || null,
          ifsc_code: data.ifsc_code || null,
          current_balance: data.current_balance ? parseFloat(data.current_balance) : 0,
          performance_score: data.performance_score ? parseInt(data.performance_score) : null,
        },
      ]);

      if (error) throw error;

      toast({
        title: "Success",
        description: "CLF created successfully",
      });

      queryClient.invalidateQueries({ queryKey: ["clfs"] });
      form.reset();
      onOpenChange(false);
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Create New CLF</DialogTitle>
          <DialogDescription>
            Add a new City Level Federation to the system
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="clf_code"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>CLF Code *</FormLabel>
                    <FormControl>
                      <Input placeholder="CLF001" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="clf_name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>CLF Name *</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter CLF name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="registration_number"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Registration Number</FormLabel>
                    <FormControl>
                      <Input placeholder="REG-2024-001" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="formation_date"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Formation Date *</FormLabel>
                    <FormControl>
                      <Input type="date" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="registration_date"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Registration Date</FormLabel>
                    <FormControl>
                      <Input type="date" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="president_name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>President Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Full name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="president_contact"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>President Contact</FormLabel>
                    <FormControl>
                      <Input placeholder="Mobile number" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="secretary_name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Secretary Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Full name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="treasurer_name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Treasurer Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Full name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="bank_name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Bank Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Bank name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="bank_account_number"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Account Number</FormLabel>
                    <FormControl>
                      <Input placeholder="Account number" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="bank_branch"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Branch</FormLabel>
                    <FormControl>
                      <Input placeholder="Branch name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="ifsc_code"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>IFSC Code</FormLabel>
                    <FormControl>
                      <Input placeholder="IFSC code" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="current_balance"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Current Balance (₹)</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="0" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="performance_score"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Performance Score (%)</FormLabel>
                    <FormControl>
                      <Input type="number" min="0" max="100" placeholder="0" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                Cancel
              </Button>
              <Button type="submit">Create CLF</Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
