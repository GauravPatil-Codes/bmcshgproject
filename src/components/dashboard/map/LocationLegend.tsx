import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Users, Star, Building2 } from "lucide-react";
import { Switch } from "@/components/ui/switch";

interface LocationLegendProps {
  showCRPs: boolean;
  showWardHeads: boolean;
  showProjects: boolean;
  onToggleCRPs: (show: boolean) => void;
  onToggleWardHeads: (show: boolean) => void;
  onToggleProjects: (show: boolean) => void;
}

export const LocationLegend = ({
  showCRPs,
  showWardHeads,
  showProjects,
  onToggleCRPs,
  onToggleWardHeads,
  onToggleProjects,
}: LocationLegendProps) => {
  return (
    <Card className="absolute top-4 right-4 z-10 backdrop-blur-md bg-background/80 shadow-lg">
      <CardContent className="p-4 space-y-3">
        <h3 className="text-sm font-semibold mb-2">Map Legend</h3>
        
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-primary animate-pulse" />
            <span className="text-xs">CRPs</span>
          </div>
          <Switch checked={showCRPs} onCheckedChange={onToggleCRPs} />
        </div>

        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Star className="w-3 h-3 text-warning fill-warning" />
            <span className="text-xs">Ward Heads</span>
          </div>
          <Switch checked={showWardHeads} onCheckedChange={onToggleWardHeads} />
        </div>

        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Building2 className="w-3 h-3 text-success" />
            <span className="text-xs">Active Projects</span>
          </div>
          <Switch checked={showProjects} onCheckedChange={onToggleProjects} />
        </div>
      </CardContent>
    </Card>
  );
};
