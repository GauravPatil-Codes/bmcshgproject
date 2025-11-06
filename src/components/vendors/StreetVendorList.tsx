import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Loader2, Check, X } from "lucide-react";

export const StreetVendorList = () => {
  const { data: vendors, isLoading } = useQuery({
    queryKey: ["street-vendors"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("street_vendors")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data;
    },
  });

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive"> = {
      ACTIVE: "default",
      INACTIVE: "secondary",
      SUSPENDED: "destructive",
    };
    return <Badge variant={variants[status] || "default"}>{status}</Badge>;
  };

  const getLicenseBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "outline"> = {
      NOT_APPLIED: "secondary",
      APPLIED: "outline",
      APPROVED: "outline",
      ISSUED: "default",
    };
    return <Badge variant={variants[status] || "default"}>{status.replace("_", " ")}</Badge>;
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (!vendors || vendors.length === 0) {
    return (
      <Card className="p-8 text-center">
        <p className="text-muted-foreground">No vendors registered yet</p>
      </Card>
    );
  }

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Vendor ID</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Mobile</TableHead>
            <TableHead>Business Type</TableHead>
            <TableHead>Vending Zone</TableHead>
            <TableHead>QR Code</TableHead>
            <TableHead>License</TableHead>
            <TableHead>Ward</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {vendors.map((vendor) => (
            <TableRow key={vendor.id}>
              <TableCell className="font-medium">{vendor.vendor_id_card}</TableCell>
              <TableCell>{vendor.vendor_name}</TableCell>
              <TableCell>{vendor.mobile}</TableCell>
              <TableCell>{vendor.business_type}</TableCell>
              <TableCell>{vendor.vending_zone}</TableCell>
              <TableCell>
                {vendor.qr_code_enabled ? (
                  <Check className="h-4 w-4 text-success" />
                ) : (
                  <X className="h-4 w-4 text-muted-foreground" />
                )}
              </TableCell>
              <TableCell>{getLicenseBadge(vendor.license_status)}</TableCell>
              <TableCell>{vendor.ward_id}</TableCell>
              <TableCell>{getStatusBadge(vendor.status)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};
