import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Loader2 } from "lucide-react";

export const SEPEntrepreneurList = () => {
  const { data: entrepreneurs, isLoading } = useQuery({
    queryKey: ["sep-entrepreneurs"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("sep_entrepreneurs")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data;
    },
  });

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "outline"> = {
      ACTIVE: "default",
      INACTIVE: "secondary",
      GRADUATED: "outline",
    };
    return <Badge variant={variants[status] || "default"}>{status}</Badge>;
  };

  const getDPRBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "outline"> = {
      NOT_STARTED: "secondary",
      IN_PROGRESS: "outline",
      COMPLETED: "default",
      APPROVED: "default",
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

  if (!entrepreneurs || entrepreneurs.length === 0) {
    return (
      <Card className="p-8 text-center">
        <p className="text-muted-foreground">No entrepreneurs registered yet</p>
      </Card>
    );
  }

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Mobile</TableHead>
            <TableHead>Support Type</TableHead>
            <TableHead>Enterprise Type</TableHead>
            <TableHead>DPR Status</TableHead>
            <TableHead>Ward</TableHead>
            <TableHead>Zone</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {entrepreneurs.map((entrepreneur) => (
            <TableRow key={entrepreneur.id}>
              <TableCell className="font-medium">{entrepreneur.entrepreneur_name}</TableCell>
              <TableCell>{entrepreneur.mobile}</TableCell>
              <TableCell>
                <Badge variant="outline">
                  {entrepreneur.support_type.replace("_", " ")}
                </Badge>
              </TableCell>
              <TableCell>{entrepreneur.enterprise_type}</TableCell>
              <TableCell>{getDPRBadge(entrepreneur.dpr_status)}</TableCell>
              <TableCell>{entrepreneur.ward_id}</TableCell>
              <TableCell>{entrepreneur.zone_id}</TableCell>
              <TableCell>{getStatusBadge(entrepreneur.status)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};
