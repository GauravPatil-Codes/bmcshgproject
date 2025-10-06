import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Ward {
  id: number;
  name: string;
  zone: string;
  shgs: number;
  members: number;
  performance: "excellent" | "good" | "average" | "poor";
}

const wards: Ward[] = [
  { id: 1, name: "Ward 1 - Airoli", zone: "Zone A", shgs: 145, members: 2175, performance: "excellent" },
  { id: 2, name: "Ward 2 - Ghansoli", zone: "Zone A", shgs: 132, members: 1980, performance: "good" },
  { id: 3, name: "Ward 3 - Kopar Khairane", zone: "Zone B", shgs: 158, members: 2370, performance: "excellent" },
  { id: 4, name: "Ward 4 - Vashi", zone: "Zone B", shgs: 125, members: 1875, performance: "good" },
  { id: 5, name: "Ward 5 - Nerul", zone: "Zone C", shgs: 118, members: 1770, performance: "average" },
];

const performanceColors = {
  excellent: "bg-success text-success-foreground",
  good: "bg-secondary text-secondary-foreground",
  average: "bg-warning text-warning-foreground",
  poor: "bg-destructive text-destructive-foreground",
};

export const WardPerformance = () => {
  return (
    <Card className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <h3 className="text-lg font-semibold">Ward Performance</h3>
        <Badge variant="outline" className="text-xs">Top 5 Wards</Badge>
      </div>
      
      <div className="space-y-4">
        {wards.map((ward) => (
          <div 
            key={ward.id}
            className="group flex items-center justify-between rounded-lg border p-4 transition-smooth hover:border-primary hover:shadow-md"
          >
            <div className="flex-1">
              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold text-muted-foreground">#{ward.id}</span>
                <div>
                  <h4 className="font-medium">{ward.name}</h4>
                  <p className="text-sm text-muted-foreground">{ward.zone}</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-6">
              <div className="text-right">
                <p className="text-sm font-medium">{ward.shgs} SHGs</p>
                <p className="text-xs text-muted-foreground">{ward.members.toLocaleString()} Members</p>
              </div>
              <Badge className={performanceColors[ward.performance]}>
                {ward.performance}
              </Badge>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};
