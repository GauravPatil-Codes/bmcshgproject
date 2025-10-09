import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Phone, MapPin } from "lucide-react";

interface CRPLocation {
  id: string;
  name: string;
  mobile_number: string | null;
  zone: string;
  ward: string | null;
  status: string;
  daily_visits: number;
  last_updated: string;
}

interface CRPActivityPanelProps {
  onCRPClick: (lat: number, lng: number) => void;
}

export const CRPActivityPanel = ({ onCRPClick }: CRPActivityPanelProps) => {
  const [crps, setCrps] = useState<CRPLocation[]>([]);

  useEffect(() => {
    const fetchCRPs = async () => {
      const { data } = await supabase
        .from('crp_locations')
        .select('*')
        .order('status', { ascending: false })
        .order('daily_visits', { ascending: false });
      
      if (data) setCrps(data);
    };

    fetchCRPs();

    const channel = supabase
      .channel('crp-activity')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'crp_locations' }, fetchCRPs)
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ON_FIELD':
        return 'bg-success text-success-foreground';
      case 'ACTIVE':
        return 'bg-primary text-primary-foreground';
      case 'OFFLINE':
        return 'bg-muted text-muted-foreground';
      default:
        return 'bg-muted';
    }
  };

  return (
    <div className="p-4">
      <h3 className="font-semibold text-sm text-muted-foreground mb-3">CRP Activity</h3>
      <ScrollArea className="h-[400px]">
        <div className="space-y-2">
          {crps.map((crp) => (
            <div
              key={crp.id}
              className="p-3 rounded-lg bg-card border border-border hover:border-primary transition-colors cursor-pointer"
            >
              <div className="flex items-start justify-between mb-2">
                <div>
                  <p className="font-medium text-sm">{crp.name}</p>
                  <p className="text-xs text-muted-foreground">{crp.zone}</p>
                </div>
                <Badge className={getStatusColor(crp.status)} variant="secondary">
                  {crp.status}
                </Badge>
              </div>
              
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Phone className="h-3 w-3" />
                  {crp.mobile_number}
                </div>
                <div className="flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  {crp.daily_visits} visits
                </div>
              </div>
              
              <p className="text-xs text-muted-foreground mt-1">
                Last update: {new Date(crp.last_updated).toLocaleTimeString()}
              </p>
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
};
