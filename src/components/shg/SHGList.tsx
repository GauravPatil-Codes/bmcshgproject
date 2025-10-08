// import { useQuery } from "@tanstack/react-query";
// import { supabase } from "@/integrations/supabase/client";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Badge } from "@/components/ui/badge";
// import { Button } from "@/components/ui/button";
// import { Edit, Users, MapPin, Calendar, TrendingUp } from "lucide-react";
// import { Skeleton } from "@/components/ui/skeleton";
// import { Input } from "@/components/ui/input";
// import { useState } from "react";

// interface SHGListProps {
//   onEdit: (shgId: string) => void;
//   onView: (shgId: string) => void;
// }

// export const SHGList = ({ onEdit, onView }: SHGListProps) => {
//   const [searchTerm, setSearchTerm] = useState("");

//   const { data: shgs, isLoading } = useQuery({
//     queryKey: ["shgs"],
//     queryFn: async () => {
//       const { data, error } = await supabase
//         .from("shgs")
//         .select("*")
//         .order("created_at", { ascending: false });

//       if (error) throw error;
//       return data;
//     },
//   });

//   const filteredSHGs = shgs?.filter(
//     (shg) =>
//       shg.shg_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       shg.shg_code?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       shg.zone?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       shg.ward?.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   if (isLoading) {
//     return (
//       <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
//         {[1, 2, 3, 4, 5, 6].map((i) => (
//           <Card key={i}>
//             <CardHeader>
//               <Skeleton className="h-6 w-3/4" />
//               <Skeleton className="h-4 w-1/2" />
//             </CardHeader>
//             <CardContent>
//               <Skeleton className="h-20 w-full" />
//             </CardContent>
//           </Card>
//         ))}
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-6">
//       <div className="flex gap-4 items-center">
//         <Input
//           placeholder="Search by name, code, zone, or ward..."
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//           className="max-w-md"
//         />
//         <div className="text-sm text-muted-foreground">
//           {filteredSHGs?.length || 0} SHG{filteredSHGs?.length !== 1 ? "s" : ""} found
//         </div>
//       </div>

//       <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
//         {filteredSHGs?.map((shg) => (
//           <Card key={shg.id} className="hover:shadow-lg transition-smooth">
//             <CardHeader>
//               <div className="flex items-start justify-between">
//                 <div className="flex-1">
//                   <CardTitle className="text-lg">{shg.shg_name}</CardTitle>
//                   <p className="text-sm text-muted-foreground mt-1">
//                     Code: {shg.shg_code}
//                   </p>
//                 </div>
//                 <Badge
//                   variant={shg.status === "ACTIVE" ? "default" : "secondary"}
//                 >
//                   {shg.status}
//                 </Badge>
//               </div>
//             </CardHeader>
//             <CardContent className="space-y-3">
//               <div className="flex items-center gap-2 text-sm">
//                 <MapPin className="h-4 w-4 text-muted-foreground" />
//                 <span>Zone {shg.zone}, Ward {shg.ward}</span>
//               </div>
//               <div className="flex items-center gap-2 text-sm">
//                 <Calendar className="h-4 w-4 text-muted-foreground" />
//                 <span>
//                   Formed: {new Date(shg.formation_date).toLocaleDateString()}
//                 </span>
//               </div>
//               {shg.current_savings_amount && (
//                 <div className="flex items-center gap-2 text-sm">
//                   <TrendingUp className="h-4 w-4 text-success" />
//                   <span>Savings: ₹{Number(shg.current_savings_amount).toLocaleString()}</span>
//                 </div>
//               )}
//               <div className="flex items-center gap-2 text-sm">
//                 <Users className="h-4 w-4 text-muted-foreground" />
//                 <span>Grade: {shg.grading || "Not graded"}</span>
//               </div>
//               <div className="flex gap-2">
//                 <Button
//                   variant="outline"
//                   size="sm"
//                   className="flex-1 gap-2"
//                   onClick={() => onView(shg.id)}
//                 >
//                   View Details
//                 </Button>
//                 <Button
//                   variant="outline"
//                   size="sm"
//                   onClick={() => onEdit(shg.id)}
//                 >
//                   <Edit className="h-4 w-4" />
//                 </Button>
//               </div>
//             </CardContent>
//           </Card>
//         ))}
//       </div>

//       {filteredSHGs?.length === 0 && (
//         <Card className="p-8 text-center">
//           <p className="text-muted-foreground">No SHGs found. Create your first SHG to get started.</p>
//         </Card>
//       )}
//     </div>
//   );
// };

import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Edit, Users, MapPin, Calendar, TrendingUp, Download } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

interface SHGListProps {
  onEdit: (shgId: string) => void;
  onView: (shgId: string) => void;
  onAddNew: () => void;
}

// Predefined Mumbai zones
// const MUMBAI_ZONES = [
//   "Andheri East",
//   "Andheri West",
//   "Thane",
//   "Bandra",
//   "Dadar",
//   "Churchgate",
//   "Colaba",
//   "Juhu",
//   "Santacruz",
//   "Goregaon",
//   "Malad",
//   "Kandivali",
//   "Borivali",
//   "Dahisar",
//   "Chembur",
//   "Ghatkopar",
//   "Kurla",
//   "Sion",
//   "Matunga",
//   "Byculla",
//   "Mazgaon",
//   "Fort"
// ];

// Dummy data for demonstration
const DUMMY_SHG_DATA = [
  {
    id: "1",
    shg_name: "Asha Mahila Bachat Gat",
    shg_code: "SHG001",
    zone: "Zone 1",
    ward: "12",
    status: "ACTIVE",
    formation_date: "2023-01-15",
    current_savings_amount: 125000,
    grading: "A"
  },
  {
    id: "2",
    shg_name: "Gaytri Mahila Bachat Gat",
    shg_code: "SHG002",
    zone: "Zone 2",
    ward: "8",
    status: "ACTIVE",
    formation_date: "2022-08-22",
    current_savings_amount: 89000,
    grading: "B+"
  },
  {
    id: "3",
    shg_name: "Sakhi Mahila Bachat Gat",
    shg_code: "SHG003",
    zone: "Zone 3",
    ward: "15",
    status: "ACTIVE",
    formation_date: "2021-11-05",
    current_savings_amount: 45350,
    grading: "C"
  }
];

export const SHGList = ({ onEdit, onView, onAddNew }: SHGListProps) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [zoneFilter, setZoneFilter] = useState<string>("all");
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");

  const { data: shgs, isLoading } = useQuery({
    queryKey: ["shgs"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("shgs")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data;
    },
  });

  // Use dummy data if no real data exists
  const displayData = shgs && shgs.length > 0 ? shgs : DUMMY_SHG_DATA;

  // Get unique zones from data for filter dropdown, fallback to predefined zones
  const zonesFromData = Array.from(new Set(displayData?.map(shg => shg.zone).filter(Boolean))) as string[];

  const filteredSHGs = displayData?.filter((shg) => {
    const matchesSearch = 
      shg.shg_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      shg.shg_code?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      shg.zone?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      shg.ward?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === "all" || shg.status === statusFilter;
    const matchesZone = zoneFilter === "all" || shg.zone === zoneFilter;

    return matchesSearch && matchesStatus && matchesZone;
  });

  const handleExport = () => {
    const dataToExport = filteredSHGs?.map(shg => ({
      Name: shg.shg_name,
      Code: shg.shg_code,
      Zone: shg.zone,
      Ward: shg.ward,
      Status: shg.status,
      'Formation Date': shg.formation_date,
      'Current Savings': shg.current_savings_amount,
      Grading: shg.grading
    }));

    const csvContent = "data:text/csv;charset=utf-8," 
      + [Object.keys(dataToExport[0] || {}).join(",")]
      .concat(dataToExport?.map(row => Object.values(row).join(",")) || [])
      .join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "shg_export.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (isLoading) {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <Card key={i}>
            <CardHeader>
              <Skeleton className="h-6 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-20 w-full" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex items-center justify-between">
        {/* <div>
          <h1 className="text-3xl font-bold">SHG Management</h1>
          <p className="text-muted-foreground mt-1">
            Manage and monitor all {filteredSHGs?.length || 0} Self Help Groups
          </p>
        </div> */}
        {/* <Button onClick={onAddNew} className="gap-2">
          + Add New SHG
        </Button> */}
      </div>

      {/* Search & Filters Section */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Search & Filters</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Search by SHG name or code</label>
              <Input
                placeholder="Search SHGs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Status</label>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="All Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="ACTIVE">Active</SelectItem>
                  <SelectItem value="INACTIVE">Inactive</SelectItem>
                  <SelectItem value="DORMANT">Dormant</SelectItem>
                  <SelectItem value="REVIVED">Revived</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Zone</label>
              <Select value={zoneFilter} onValueChange={setZoneFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="All Zones" />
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
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Actions</label>
              <div className="flex gap-2">
                <Button 
                  variant={viewMode === "cards" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("cards")}
                >
                  Cards
                </Button>
                <Button 
                  variant={viewMode === "table" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("table")}
                >
                  Table
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  className="gap-2"
                  onClick={handleExport}
                >
                  <Download className="h-4 w-4" />
                  Export
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Table View */}
      {viewMode === "table" && (
        <Card>
          <CardHeader>
            <CardTitle>SHG List - Table View</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>SHG Name</TableHead>
                  <TableHead>Code</TableHead>
                  <TableHead>Zone</TableHead>
                  <TableHead>Ward</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Formation Date</TableHead>
                  <TableHead>Savings (₹)</TableHead>
                  <TableHead>Grade</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredSHGs?.map((shg) => (
                  <TableRow key={shg.id}>
                    <TableCell className="font-medium">{shg.shg_name}</TableCell>
                    <TableCell>{shg.shg_code}</TableCell>
                    <TableCell>{shg.zone}</TableCell>
                    <TableCell>{shg.ward}</TableCell>
                    <TableCell>
                      <Badge variant={shg.status === "ACTIVE" ? "default" : "secondary"}>
                        {shg.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {new Date(shg.formation_date).toLocaleDateString()}
                    </TableCell>
                    <TableCell>
                      {shg.current_savings_amount ? 
                        `₹${Number(shg.current_savings_amount).toLocaleString()}` : 
                        '₹0'
                      }
                    </TableCell>
                    <TableCell>{shg.grading || "Not graded"}</TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => onView(shg.id)}
                        >
                          View
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => onEdit(shg.id)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      {/* Card View */}
      {viewMode === "cards" && (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredSHGs?.map((shg) => (
            <Card key={shg.id} className="hover:shadow-lg transition-smooth">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg">{shg.shg_name}</CardTitle>
                    <p className="text-sm text-muted-foreground mt-1">
                      Code: {shg.shg_code}
                    </p>
                  </div>
                  <Badge
                    variant={shg.status === "ACTIVE" ? "default" : "secondary"}
                  >
                    {shg.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span>Zone {shg.zone}, Ward {shg.ward}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span>
                    Formed: {new Date(shg.formation_date).toLocaleDateString()}
                  </span>
                </div>
                {shg.current_savings_amount && (
                  <div className="flex items-center gap-2 text-sm">
                    <TrendingUp className="h-4 w-4 text-success" />
                    <span>Savings: ₹{Number(shg.current_savings_amount).toLocaleString()}</span>
                  </div>
                )}
                <div className="flex items-center gap-2 text-sm">
                  <Users className="h-4 w-4 text-muted-foreground" />
                  <span>Grade: {shg.grading || "Not graded"}</span>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 gap-2"
                    onClick={() => onView(shg.id)}
                  >
                    View Details
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onEdit(shg.id)}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {filteredSHGs?.length === 0 && (
        <Card className="p-8 text-center">
          <p className="text-muted-foreground">No SHGs found. Create your first SHG to get started.</p>
        </Card>
      )}
    </div>
  );
};