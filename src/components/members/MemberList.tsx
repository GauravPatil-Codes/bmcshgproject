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
import { Search, UserPlus, Edit } from "lucide-react";
import { useState } from "react";

interface Member {
  id: string;
  member_name: string;
  father_husband_name?: string;
  mobile_number?: string;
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
}

interface MemberTableProps {
  onEdit: (memberId: string) => void;
  onAdd: () => void;
}

export const MemberList = ({ onEdit, onAdd }: MemberTableProps) => {
  const [searchTerm, setSearchTerm] = useState("");

  // Static dummy data with 3 entries
  const dummyMembers: Member[] = [
    {
      id: "1",
      member_name: "Priya Sharma",
      father_husband_name: "Rajesh Sharma",
      mobile_number: "9876543210",
      aadhaar_number: "123456789012",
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
    },
    {
      id: "2",
      member_name: "Anita Patel",
      father_husband_name: "Mahesh Patel",
      mobile_number: "8765432109",
      aadhaar_number: "234567890123",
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
    },
    {
      id: "3",
      member_name: "Sunita Devi",
      father_husband_name: "Ramesh Kumar",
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
    },
  ];

  const filteredMembers = dummyMembers.filter((member) =>
    member.member_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.mobile_number?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.aadhaar_number?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search members by name, mobile, or Aadhaar..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button onClick={onAdd} className="gap-2">
          <UserPlus className="h-4 w-4" />
          Add Member
        </Button>
      </div>

      {filteredMembers.length > 0 ? (
        <div className="border rounded-lg">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-muted/50">
                <th className="text-left p-4 font-medium">Member Info</th>
                <th className="text-left p-4 font-medium">Contact</th>
                <th className="text-left p-4 font-medium">Role </th>
                <th className="text-left p-4 font-medium">Financial</th>
                <th className="text-left p-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredMembers.map((member) => (
                <tr key={member.id} className="border-b hover:bg-muted/50">
                  <td className="p-4">
                    <div className="space-y-1">
                      <p className="font-medium">{member.member_name}</p>
                      <p className="text-sm text-muted-foreground">
                        {member.father_husband_name || "N/A"}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Joined: {new Date(member.join_date).toLocaleDateString()}
                      </p>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="space-y-1">
                      <p className="font-medium">{member.mobile_number || "N/A"}</p>
                      <p className="text-sm text-muted-foreground">
                        {member.email_id || "N/A"}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Aadhaar: {member.aadhaar_number || "N/A"}
                      </p>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="space-y-2">
                      <Badge variant="outline" className="capitalize">
                        {member.role.toLowerCase()}
                      </Badge>
                      {/* {member.active_status ? (
                        <Badge variant="default" className="ml-1">Active</Badge>
                      ) : (
                        <Badge variant="secondary" className="ml-1">Inactive</Badge>
                      )} */}
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="space-y-1">
                      <p className="text-sm">
                        Savings: <span className="font-medium">₹{member.savings_amount.toLocaleString()}</span>
                      </p>
                      <p className="text-sm">
                        Loans: <span className="font-medium">₹{member.loans_received.toLocaleString()}</span>
                      </p>
                      <p className="text-sm">
                        Repaid: <span className="font-medium">₹{member.loans_repaid.toLocaleString()}</span>
                      </p>
                    </div>
                  </td>
                  <td className="p-4">
                    <Button variant="outline" size="sm" onClick={() => onEdit(member.id)}>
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