import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, MapPin, Building2, Activity } from "lucide-react";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export const LocationStats = () => {
  const [stats, setStats] = useState({
    activeCRPs: 0,
    onFieldCRPs: 0,
    wardHeads: 0,
    activeProjects: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      const [crpResult, wardResult, projectResult] = await Promise.all([
        supabase.from('crp_locations').select('status', { count: 'exact' }),
        supabase.from('ward_head_locations').select('*', { count: 'exact' }),
        supabase.from('shgs').select('*', { count: 'exact' }).eq('project_status', 'ACTIVE'),
      ]);

      const onFieldCount = crpResult.data?.filter(c => c.status === 'ON_FIELD').length || 0;
      
      setStats({
        activeCRPs: crpResult.count || 0,
        onFieldCRPs: onFieldCount,
        wardHeads: wardResult.count || 0,
        activeProjects: projectResult.count || 0,
      });
    };

    fetchStats();

    // Subscribe to real-time updates
    const channel = supabase
      .channel('location-stats')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'crp_locations' }, fetchStats)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'shgs' }, fetchStats)
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return (
    <div className="p-4 space-y-4 border-b border-border">
      <h3 className="font-semibold text-sm text-muted-foreground">Live Statistics</h3>
      
      <div className="grid grid-cols-2 gap-3">
        <Card className="bg-primary/5 border-primary/20">
          <CardContent className="p-3">
            <div className="flex items-center gap-2 mb-1">
              <Users className="h-4 w-4 text-primary" />
              <span className="text-xs text-muted-foreground">Total CRPs</span>
            </div>
            <p className="text-2xl font-bold text-primary">{stats.activeCRPs}</p>
          </CardContent>
        </Card>

        <Card className="bg-success/5 border-success/20">
          <CardContent className="p-3">
            <div className="flex items-center gap-2 mb-1">
              <Activity className="h-4 w-4 text-success" />
              <span className="text-xs text-muted-foreground">On Field</span>
            </div>
            <p className="text-2xl font-bold text-success">{stats.onFieldCRPs}</p>
          </CardContent>
        </Card>

        <Card className="bg-warning/5 border-warning/20">
          <CardContent className="p-3">
            <div className="flex items-center gap-2 mb-1">
              <MapPin className="h-4 w-4 text-warning" />
              <span className="text-xs text-muted-foreground">Ward Heads</span>
            </div>
            <p className="text-2xl font-bold text-warning">{stats.wardHeads}</p>
          </CardContent>
        </Card>

        <Card className="bg-accent/5 border-accent/20">
          <CardContent className="p-3">
            <div className="flex items-center gap-2 mb-1">
              <Building2 className="h-4 w-4 text-accent" />
              <span className="text-xs text-muted-foreground">Projects</span>
            </div>
            <p className="text-2xl font-bold text-accent">{stats.activeProjects}</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
