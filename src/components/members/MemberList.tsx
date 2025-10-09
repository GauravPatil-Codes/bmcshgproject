import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Search, UserPlus, Edit, Download } from "lucide-react";
import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface MemberTableProps {
  shgId?: string;
  onEdit: (memberId: string) => void;
  onAdd: () => void;
}

export const MemberList = ({ shgId, onEdit, onAdd }: MemberTableProps) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [povertyFilter, setPovertyFilter] = useState<string>("all");
  const [roleFilter, setRoleFilter] = useState<string>("all");

  const { data: members, isLoading } = useQuery({
    queryKey: ["members", shgId],
    queryFn: async () => {
      let query = supabase
        .from("members")
        .select("*")
        .order("created_at", { ascending: false });

      if (shgId) {
        query = query.eq("shg_id", shgId);
      }

      const { data, error } = await query;
      if (error) throw error;
      return data;
    },
  });

  const filteredMembers = members?.filter((member) => {
    const matchesSearch =
      member.member_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.mobile_number?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.aadhaar_number?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesPoverty =
      povertyFilter === "all" || member.poverty_line_status === povertyFilter;
    
    const matchesRole =
      roleFilter === "all" || member.role === roleFilter;

    return matchesSearch && matchesPoverty && matchesRole;
  });

  const exportToCSV = () => {
    if (!filteredMembers) return;
    
    const headers = [
      "Name",
      "Father/Husband Name",
      "Mobile",
      "Aadhaar",
      "Email",
      "Role",
      "Poverty Status",
      "Savings",
      "Loans Received",
      "Loans Repaid",
      "Join Date",
    ];

    const csvData = filteredMembers.map((member) => [
      member.member_name,
      member.father_husband_name || "N/A",
      member.mobile_number || "N/A",
      member.aadhaar_number || "N/A",
      member.email_id || "N/A",
      member.role,
      member.poverty_line_status,
      member.savings_amount,
      member.loans_received,
      member.loans_repaid,
      new Date(member.join_date).toLocaleDateString(),
    ]);

    const csvContent = [
      headers.join(","),
      ...csvData.map((row) => row.map((field) => `"${field}"`).join(",")),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "members.csv";
    a.click();
    window.URL.revokeObjectURL(url);
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-32 w-full" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Member Search & Filters</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search members by name, mobile, or Aadhaar..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            <div className="flex flex-wrap gap-2 w-full sm:w-auto">
              <Select value={povertyFilter} onValueChange={setPovertyFilter}>
                <SelectTrigger className="w-full sm:w-[150px]">
                  <SelectValue placeholder="Poverty Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="APL">APL</SelectItem>
                  <SelectItem value="BPL">BPL</SelectItem>
                </SelectContent>
              </Select>

              <Select value={roleFilter} onValueChange={setRoleFilter}>
                <SelectTrigger className="w-full sm:w-[150px]">
                  <SelectValue placeholder="Role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Roles</SelectItem>
                  <SelectItem value="PRESIDENT">President</SelectItem>
                  <SelectItem value="SECRETARY">Secretary</SelectItem>
                  <SelectItem value="TREASURER">Treasurer</SelectItem>
                  <SelectItem value="MEMBER">Member</SelectItem>
                </SelectContent>
              </Select>

              <Button onClick={exportToCSV} variant="outline" size="sm" className="gap-2">
                <Download className="h-4 w-4" />
                Export
              </Button>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <div className="text-sm text-muted-foreground">
              {filteredMembers?.length || 0} members found
            </div>
            <Button onClick={onAdd} className="gap-2">
              <UserPlus className="h-4 w-4" />
              Add Member
            </Button>
          </div>
        </CardContent>
      </Card>

      {filteredMembers && filteredMembers.length > 0 ? (
        <div className="grid gap-4">
          {filteredMembers.map((member) => (
            <Card key={member.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-semibold">{member.member_name}</h3>
                      <Badge variant={member.active_status ? "default" : "secondary"}>
                        {member.active_status ? "Active" : "Inactive"}
                      </Badge>
                    </div>
                    <div className="flex gap-2 flex-wrap">
                      {member.role && (
                        <Badge variant="outline">{member.role}</Badge>
                      )}
                      {member.poverty_line_status && (
                        <Badge variant={member.poverty_line_status === "BPL" ? "destructive" : "secondary"}>
                          {member.poverty_line_status}
                        </Badge>
                      )}
                    </div>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => onEdit(member.id)}>
                    <Edit className="h-4 w-4 mr-2" />
                    Edit
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Mobile</p>
                    <p className="font-medium">{member.mobile_number || "N/A"}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Aadhaar</p>
                    <p className="font-medium">{member.aadhaar_number || "N/A"}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Savings</p>
                    <p className="font-medium">₹{member.savings_amount?.toLocaleString() || 0}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Join Date</p>
                    <p className="font-medium">
                      {new Date(member.join_date).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <p className="text-muted-foreground mb-4">No members found</p>
            <Button onClick={onAdd} variant="outline" className="gap-2">
              <UserPlus className="h-4 w-4" />
              Add First Member
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
