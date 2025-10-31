import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

interface FieldStaffListProps {
  type: "CRP" | "WARD_HEAD";
  refreshKey: number;
}

interface StaffMember {
  id: string;
  name: string;
  mobile_number?: string;
  contact_number?: string;
  zone: string;
  ward?: string | null;
  ward_number?: string;
  status?: string;
  email?: string;
  last_updated?: string;
}

export const FieldStaffList = ({ type, refreshKey }: FieldStaffListProps) => {
  const [staff, setStaff] = useState<StaffMember[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStaff = async () => {
      setLoading(true);
      
      if (type === "CRP") {
        const { data } = await supabase
          .from('crp_locations')
          .select('*')
          .order('created_at', { ascending: false });
        
        if (data) setStaff(data);
      } else {
        const { data } = await supabase
          .from('ward_head_locations')
          .select('*')
          .order('created_at', { ascending: false });
        
        if (data) setStaff(data);
      }
      
      setLoading(false);
    };

    fetchStaff();
  }, [type, refreshKey]);

  if (loading) {
    return (
      <div className="space-y-2">
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
      </div>
    );
  }

  if (staff.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        No {type === "CRP" ? "CRPs" : "Ward Heads"} found. Create one to get started.
      </div>
    );
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Mobile</TableHead>
          {type === "WARD_HEAD" && <TableHead>Email</TableHead>}
          <TableHead>Zone</TableHead>
          <TableHead>Ward</TableHead>
          {type === "CRP" && <TableHead>Status</TableHead>}
        </TableRow>
      </TableHeader>
      <TableBody>
        {staff.map((member) => (
          <TableRow key={member.id}>
            <TableCell className="font-medium">{member.name}</TableCell>
            <TableCell>{member.mobile_number || member.contact_number || "N/A"}</TableCell>
            {type === "WARD_HEAD" && <TableCell>{member.email || "N/A"}</TableCell>}
            <TableCell>{member.zone}</TableCell>
            <TableCell>{member.ward || member.ward_number || "N/A"}</TableCell>
            {type === "CRP" && (
              <TableCell>
                <Badge 
                  variant={member.status === "ON_FIELD" ? "default" : "secondary"}
                >
                  {member.status || "OFFLINE"}
                </Badge>
              </TableCell>
            )}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};
