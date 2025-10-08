import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Edit, Users, MapPin, Calendar, TrendingUp } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";
import { useState } from "react";

interface SHGListProps {
  onEdit: (shgId: string) => void;
  onView: (shgId: string) => void;
}

export const SHGList = ({ onEdit, onView }: SHGListProps) => {
  const [searchTerm, setSearchTerm] = useState("");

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

  const filteredSHGs = shgs?.filter(
    (shg) =>
      shg.shg_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      shg.shg_code?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      shg.zone?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      shg.ward?.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
      <div className="flex gap-4 items-center">
        <Input
          placeholder="Search by name, code, zone, or ward..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="max-w-md"
        />
        <div className="text-sm text-muted-foreground">
          {filteredSHGs?.length || 0} SHG{filteredSHGs?.length !== 1 ? "s" : ""} found
        </div>
      </div>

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

      {filteredSHGs?.length === 0 && (
        <Card className="p-8 text-center">
          <p className="text-muted-foreground">No SHGs found. Create your first SHG to get started.</p>
        </Card>
      )}
    </div>
  );
};
