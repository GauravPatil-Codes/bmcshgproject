// import { useQuery } from "@tanstack/react-query";
// import { supabase } from "@/integrations/supabase/client";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Badge } from "@/components/ui/badge";
// import { Skeleton } from "@/components/ui/skeleton";
// import { Search, UserPlus, Edit } from "lucide-react";
// import { useState } from "react";

// interface MemberListProps {
//   shgId: string;
//   onEdit: (memberId: string) => void;
//   onAdd: () => void;
// }

// export const MemberList = ({ shgId, onEdit, onAdd }: MemberListProps) => {
//   const [searchTerm, setSearchTerm] = useState("");

//   const { data: members, isLoading } = useQuery({
//     queryKey: ["members", shgId],
//     queryFn: async () => {
//       const { data, error } = await supabase
//         .from("members")
//         .select("*")
//         .eq("shg_id", shgId)
//         .order("created_at", { ascending: false });

//       if (error) throw error;
//       return data;
//     },
//   });

//   const filteredMembers = members?.filter((member) =>
//     member.member_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     member.mobile_number?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     member.aadhaar_number?.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   if (isLoading) {
//     return (
//       <div className="space-y-4">
//         {[1, 2, 3].map((i) => (
//           <Skeleton key={i} className="h-32 w-full" />
//         ))}
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-4">
//       <div className="flex items-center justify-between gap-4">
//         <div className="relative flex-1">
//           <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
//           <Input
//             placeholder="Search members by name, mobile, or Aadhaar..."
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//             className="pl-10"
//           />
//         </div>
//         <Button onClick={onAdd} className="gap-2">
//           <UserPlus className="h-4 w-4" />
//           Add Member
//         </Button>
//       </div>

//       {filteredMembers && filteredMembers.length > 0 ? (
//         <div className="grid gap-4">
//           {filteredMembers.map((member) => (
//             <Card key={member.id}>
//               <CardHeader>
//                 <div className="flex items-start justify-between">
//                   <div className="space-y-1">
//                     <CardTitle className="text-lg">{member.member_name}</CardTitle>
//                     <div className="flex gap-2 text-sm text-muted-foreground">
//                       {member.role && (
//                         <Badge variant="outline">{member.role}</Badge>
//                       )}
//                       {member.active_status ? (
//                         <Badge variant="default">Active</Badge>
//                       ) : (
//                         <Badge variant="secondary">Inactive</Badge>
//                       )}
//                     </div>
//                   </div>
//                   <Button variant="outline" size="sm" onClick={() => onEdit(member.id)}>
//                     <Edit className="h-4 w-4 mr-2" />
//                     Edit
//                   </Button>
//                 </div>
//               </CardHeader>
//               <CardContent>
//                 <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
//                   <div>
//                     <p className="text-muted-foreground">Mobile</p>
//                     <p className="font-medium">{member.mobile_number || "N/A"}</p>
//                   </div>
//                   <div>
//                     <p className="text-muted-foreground">Aadhaar</p>
//                     <p className="font-medium">{member.aadhaar_number || "N/A"}</p>
//                   </div>
//                   <div>
//                     <p className="text-muted-foreground">Savings</p>
//                     <p className="font-medium">₹{member.savings_amount?.toLocaleString() || 0}</p>
//                   </div>
//                   <div>
//                     <p className="text-muted-foreground">Join Date</p>
//                     <p className="font-medium">
//                       {new Date(member.join_date).toLocaleDateString()}
//                     </p>
//                   </div>
//                 </div>
//               </CardContent>
//             </Card>
//           ))}
//         </div>
//       ) : (
//         <Card>
//           <CardContent className="flex flex-col items-center justify-center py-12">
//             <p className="text-muted-foreground">No members found</p>
//             <Button onClick={onAdd} variant="outline" className="mt-4 gap-2">
//               <UserPlus className="h-4 w-4" />
//               Add First Member
//             </Button>
//           </CardContent>
//         </Card>
//       )}
//     </div>
//   );
// };

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, UserPlus, Edit, Download } from "lucide-react";
import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Member {
  id: string;
  member_name: string;
  father_husband_name?: string;
  mobile_number?: string;
  shg?: string;
  aadhaar_number?: string;
  email_id?: string;
  date_of_birth?: string;
  address?: string;
  pincode?: string;
  join_date: string;
  role: "MEMBER" | "PRESIDENT" | "SECRETARY" | "TREASURER";
  active_status: boolean;
  education_level?: string;
  occupation?: string;
  family_size?: number;
  family_income?: number;
  savings_amount: number;
  loans_received: number;
  loans_repaid: number;
  poverty_status: "BPL" | "APL";
  zone: "ZONE1" | "ZONE2" | "ZONE3" | "ZONE4" | "ZONE5" | "ZONE6" | "ZONE7" | "ZONE8";
}

interface MemberTableProps {
  shgId?: string;
  onEdit: (memberId: string) => void;
  onAdd: () => void;
}

export const MemberList = ({ shgId, onEdit, onAdd }: MemberTableProps) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [povertyFilter, setPovertyFilter] = useState<string>("all");
  const [zoneFilter, setZoneFilter] = useState<string>("all");
  const [viewMode, setViewMode] = useState<"table" | "cards">("cards");

  // Static dummy data with 3 entries
  const dummyMembers: Member[] = [
    {
      id: "1",
      member_name: "Priya Sharma",
      father_husband_name: "Rajesh Sharma",
      mobile_number: "9876543210",
      aadhaar_number: "123456789012",
      shg: "Asha Mahila Bachat Gat",
      email_id: "priya.sharma@example.com",
      date_of_birth: "1990-05-15",
      address: "123 Main Street, Mumbai",
      pincode: "400001",
      join_date: "2023-01-15",
      role: "PRESIDENT",
      active_status: true,
      education_level: "Graduate",
      occupation: "Tailor",
      family_size: 4,
      family_income: 25000,
      savings_amount: 5000,
      loans_received: 20000,
      loans_repaid: 15000,
      poverty_status: "APL",
      zone: "ZONE2",
    },
    {
      id: "2",
      member_name: "Anita Patel",
      father_husband_name: "Mahesh Patel",
      mobile_number: "8765432109",
      aadhaar_number: "234567890123",
      shg: "Gaytri Mahila Bachat Gat",
      email_id: "anita.patel@example.com",
      date_of_birth: "1985-08-22",
      address: "456 Oak Avenue, Delhi",
      pincode: "110001",
      join_date: "2023-02-10",
      role: "SECRETARY",
      active_status: true,
      education_level: "Post Graduate",
      occupation: "Teacher",
      family_size: 3,
      family_income: 35000,
      savings_amount: 7500,
      loans_received: 15000,
      loans_repaid: 10000,
      poverty_status: "APL",
      zone: "ZONE1",
    },
    {
      id: "3",
      member_name: "Sunita Devi",
      father_husband_name: "Ramesh Kumar",
      shg: "Sakhi Mahila Bachat Gat",
      mobile_number: "7654321098",
      aadhaar_number: "345678901234",
      email_id: "sunita.devi@example.com",
      date_of_birth: "1988-12-10",
      address: "789 Pine Road, Bangalore",
      pincode: "560001",
      join_date: "2023-03-05",
      role: "MEMBER",
      active_status: false,
      education_level: "High School",
      occupation: "Artisan",
      family_size: 5,
      family_income: 18000,
      savings_amount: 3000,
      loans_received: 10000,
      loans_repaid: 5000,
      poverty_status: "BPL",
      zone: "ZONE4",
    },
    {
      id: "4",
      member_name: "Rina Das",
      father_husband_name: "Amit Das",
      mobile_number: "6543210987",
      aadhaar_number: "456789012345",
      shg: "Usha Mahila Bachat Gat",
      email_id: "rina.das@example.com",
      date_of_birth: "1992-03-20",
      address: "321 Elm Street, Kolkata",
      pincode: "700001",
      join_date: "2023-04-12",
      role: "TREASURER",
      active_status: true,
      education_level: "Graduate",
      occupation: "Shopkeeper",
      family_size: 4,
      family_income: 22000,
      savings_amount: 6000,
      loans_received: 18000,
      loans_repaid: 12000,
      poverty_status: "BPL",
      zone: "ZONE3",
    },
  ];

  const filteredMembers = dummyMembers.filter((member) => {
    const matchesSearch =
      member.member_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.mobile_number?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.aadhaar_number?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesPoverty =
      povertyFilter === "all" || member.poverty_status === povertyFilter;
    const matchesZone = zoneFilter === "all" || member.zone === zoneFilter;

    return matchesSearch && matchesPoverty && matchesZone;
  });

  const exportToCSV = () => {
    const headers = [
      "Name",
      "Father/Husband Name",
      "Mobile",
      "Aadhaar",
      "SHG",
      "Email",
      "Role",
      "Poverty Status",
      "Zone",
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
      member.shg || "N/A",
      member.email_id || "N/A",
      member.role,
      member.poverty_status,
      member.zone,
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

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Member Search & Filters</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="relative flex-1 w-full sm:w-auto">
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
                <SelectTrigger className="w-full sm:w-[180px]">
                  <SelectValue placeholder="Poverty Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Poverty Status</SelectItem>
                  <SelectItem value="APL">Above Poverty Line</SelectItem>
                  <SelectItem value="BPL">Below Poverty Line</SelectItem>
                </SelectContent>
              </Select>

              <Select value={zoneFilter} onValueChange={setZoneFilter}>
                <SelectTrigger className="w-full sm:w-[180px]">
                  <SelectValue placeholder="Zone" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Zones</SelectItem>
                  <SelectItem value="NORTH">Zone 1</SelectItem>
                  <SelectItem value="SOUTH">Zone 2</SelectItem>
                  <SelectItem value="EAST">Zone 3</SelectItem>
                  <SelectItem value="WEST">Zone 4</SelectItem>
                  <SelectItem value="WEST">Zone 5</SelectItem>
                  <SelectItem value="WEST">Zone 6</SelectItem>
                  <SelectItem value="WEST">Zone 7</SelectItem>
                  <SelectItem value="WEST">Zone 8</SelectItem>
                </SelectContent>
              </Select>

              <div className="flex gap-2">
                <Button
                  variant={viewMode === "table" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("table")}
                >
                  Table
                </Button>
                <Button
                  variant={viewMode === "cards" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("cards")}
                >
                  Cards
                </Button>
              </div>

              <Button onClick={exportToCSV} variant="outline" className="gap-2">
                <Download className="h-4 w-4" />
                Export CSV
              </Button>
            </div>
          </div>

          {/* Optional: Add action buttons section if you want them separated */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <div className="text-sm text-muted-foreground">
              {filteredMembers.length} members found
            </div>
            {/* <Button onClick={onAdd} className="gap-2">
              <UserPlus className="h-4 w-4" />
              Add Member
            </Button> */}
          </div>
        </CardContent>
      </Card>
      {filteredMembers.length > 0 ? (
        viewMode === "table" ? (
          <div className="border rounded-lg">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-muted/50">
                  <th className="text-left p-4 font-medium">Member Info</th>
                  <th className="text-left p-4 font-medium">Contact</th>
                  <th className="text-left p-4 font-medium">SHG</th>
                  <th className="text-left p-4 font-medium">Status</th>
                  <th className="text-left p-4 font-medium">Financial</th>
                  <th className="text-left p-4 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredMembers.map((member) => (
                  <tr key={member.id} className="border-b hover:bg-muted/50">
                    <td className="p-2">
                      <div className="space-y-1">
                        <p className="font-medium">{member.member_name}</p>
                        <p className="text-sm text-muted-foreground">
                          {member.father_husband_name || "N/A"}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Joined:{" "}
                          {new Date(member.join_date).toLocaleDateString()}
                        </p>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="space-y-1">
                        <p className="font-medium">
                          {member.mobile_number || "N/A"}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {member.email_id || "N/A"}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Aadhaar: {member.aadhaar_number || "N/A"}
                        </p>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="space-y-1">
                        <p className="font-medium">{member.shg || "N/A"}</p>
                        {/* <Badge
                          variant={
                            member.poverty_status === "BPL"
                              ? "secondary"
                              : "default"
                          }
                          className="text-xs"
                        >
                          {member.poverty_status}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          {member.zone}
                        </Badge> */}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="space-y-2">
                        <Badge variant="outline" className="capitalize">
                          {member.role.toLowerCase()}
                        </Badge>
                        
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="space-y-1">
                        <p className="text-sm">
                          Savings:{" "}
                          <span className="font-medium">
                            ₹{member.savings_amount.toLocaleString()}
                          </span>
                        </p>
                        <p className="text-sm">
                          Loans:{" "}
                          <span className="font-medium">
                            ₹{member.loans_received.toLocaleString()}
                          </span>
                        </p>
                        <p className="text-sm">
                          Repaid:{" "}
                          <span className="font-medium">
                            ₹{member.loans_repaid.toLocaleString()}
                          </span>
                        </p>
                      </div>
                    </td>
                    <td className="p-4">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onEdit(member.id)}
                      >
                        <Edit className="h-4 w-4 mr-2" />
                        Edit
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredMembers.map((member) => (
              <Card
                key={member.id}
                className="hover:shadow-md transition-shadow"
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <CardTitle className="text-lg">
                        {member.member_name}
                      </CardTitle>
                      
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="space-y-2">
                    {/* <div>
                      <p className="text-sm text-muted-foreground">Father/Husband</p>
                      <p className="font-medium">{member.father_husband_name || "N/A"}</p>
                    </div> */}
                    <div>
                      <p className="text-sm text-muted-foreground">SHG</p>
                      <p className="font-medium">{member.shg || "N/A"}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <p className="text-sm text-muted-foreground">Mobile</p>
                        <p className="font-medium text-sm">
                          {member.mobile_number || "N/A"}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Aadhaar</p>
                        <p className="font-medium text-sm">
                          {member.aadhaar_number || "N/A"}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="border-t pt-3">
                    <p className="text-sm font-medium mb-2">
                      Financial Summary
                    </p>
                    <div className="grid grid-cols-3 gap-2 text-center">
                      <div>
                        <p className="text-xs text-muted-foreground">Savings</p>
                        <p className="font-medium text-sm">
                          ₹{member.savings_amount.toLocaleString()}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Loans</p>
                        <p className="font-medium text-sm">
                          ₹{member.loans_received.toLocaleString()}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Repaid</p>
                        <p className="font-medium text-sm">
                          ₹{member.loans_repaid.toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-2">
                    <p className="text-xs text-muted-foreground">
                      Joined: {new Date(member.join_date).toLocaleDateString()}
                    </p>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onEdit(member.id)}
                    >
                      <Edit className="h-3 w-3 mr-1" />
                      Edit
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )
      ) : (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <p className="text-muted-foreground">No members found</p>
            <Button onClick={onAdd} variant="outline" className="mt-4 gap-2">
              <UserPlus className="h-4 w-4" />
              Add First Member
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
