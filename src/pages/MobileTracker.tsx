import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Navigation, Activity, RefreshCw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const MobileTracker = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [status, setStatus] = useState<"OFFLINE" | "ACTIVE" | "ON_FIELD">("OFFLINE");
  const [tracking, setTracking] = useState(false);
  const [currentLocation, setCurrentLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [visitCount, setVisitCount] = useState(0);

  useEffect(() => {
    if (!user) return;

    // Fetch current status
    const fetchStatus = async () => {
      const { data } = await supabase
        .from('crp_locations')
        .select('status, daily_visits, current_location')
        .eq('user_id', user.id)
        .single();

      if (data) {
        setStatus(data.status as "OFFLINE" | "ACTIVE" | "ON_FIELD");
        setVisitCount(data.daily_visits || 0);
        if (data.current_location && typeof data.current_location === 'string') {
          // Parse location if exists
          const locationMatch = data.current_location.match(/POINT\(([^ ]+) ([^ ]+)\)/);
          if (locationMatch) {
            setCurrentLocation({
              lng: parseFloat(locationMatch[1]),
              lat: parseFloat(locationMatch[2]),
            });
          }
        }
      }
    };

    fetchStatus();
  }, [user]);

  const updateLocation = async () => {
    if (!user) return;

    if (!navigator.geolocation) {
      toast({
        title: "Error",
        description: "Geolocation is not supported by your browser",
        variant: "destructive",
      });
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        const locationPoint = `POINT(${longitude} ${latitude})`;

        const { error } = await supabase
          .from('crp_locations')
          .update({
            current_location: locationPoint,
            last_updated: new Date().toISOString(),
          })
          .eq('user_id', user.id);

        if (error) {
          toast({
            title: "Error",
            description: "Failed to update location",
            variant: "destructive",
          });
        } else {
          setCurrentLocation({ lat: latitude, lng: longitude });
          toast({
            title: "Success",
            description: "Location updated successfully",
          });
        }
      },
      (error) => {
        toast({
          title: "Error",
          description: "Failed to get your location",
          variant: "destructive",
        });
      }
    );
  };

  const toggleStatus = async (newStatus: "OFFLINE" | "ACTIVE" | "ON_FIELD") => {
    if (!user) return;

    const { error } = await supabase
      .from('crp_locations')
      .update({ status: newStatus })
      .eq('user_id', user.id);

    if (error) {
      toast({
        title: "Error",
        description: "Failed to update status",
        variant: "destructive",
      });
    } else {
      setStatus(newStatus);
      toast({
        title: "Status Updated",
        description: `You are now ${newStatus}`,
      });
    }
  };

  const incrementVisit = async () => {
    if (!user) return;

    const { error } = await supabase
      .from('crp_locations')
      .update({ daily_visits: visitCount + 1 })
      .eq('user_id', user.id);

    if (error) {
      toast({
        title: "Error",
        description: "Failed to log visit",
        variant: "destructive",
      });
    } else {
      setVisitCount(prev => prev + 1);
      toast({
        title: "Visit Logged",
        description: `Total visits today: ${visitCount + 1}`,
      });
    }
  };

  const startTracking = () => {
    setTracking(true);
    updateLocation();
    
    // Update location every 5 minutes
    const interval = setInterval(() => {
      updateLocation();
    }, 5 * 60 * 1000);

    return () => clearInterval(interval);
  };

  return (
    <div className="container max-w-2xl py-8 px-4">
      <div className="mb-6">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Navigation className="h-6 w-6" />
          Field Tracker
        </h1>
        <p className="text-muted-foreground mt-1">
          Track your field operations and location
        </p>
      </div>

      <div className="space-y-4">
        {/* Status Card */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Current Status</CardTitle>
            <CardDescription>Update your work status</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              <Badge variant={status === "ON_FIELD" ? "default" : "secondary"} className="text-lg py-1 px-3">
                {status}
              </Badge>
            </div>
            
            <div className="flex gap-2 flex-wrap">
              <Button
                variant={status === "OFFLINE" ? "default" : "outline"}
                size="sm"
                onClick={() => toggleStatus("OFFLINE")}
              >
                Offline
              </Button>
              <Button
                variant={status === "ACTIVE" ? "default" : "outline"}
                size="sm"
                onClick={() => toggleStatus("ACTIVE")}
              >
                Active
              </Button>
              <Button
                variant={status === "ON_FIELD" ? "default" : "outline"}
                size="sm"
                onClick={() => toggleStatus("ON_FIELD")}
              >
                On Field
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Location Card */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Location Tracking</CardTitle>
            <CardDescription>Share your real-time location</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {currentLocation ? (
              <div className="bg-muted p-3 rounded-lg">
                <p className="text-sm font-medium mb-1">Current Location:</p>
                <p className="text-xs text-muted-foreground">
                  Lat: {currentLocation.lat.toFixed(6)}, Lng: {currentLocation.lng.toFixed(6)}
                </p>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">No location data yet</p>
            )}

            <div className="flex gap-2">
              <Button onClick={updateLocation} className="flex-1">
                <MapPin className="mr-2 h-4 w-4" />
                Update Location
              </Button>
              {!tracking && (
                <Button onClick={startTracking} variant="outline">
                  <RefreshCw className="mr-2 h-4 w-4" />
                  Auto-Track
                </Button>
              )}
            </div>
            
            {tracking && (
              <p className="text-xs text-muted-foreground text-center">
                Auto-tracking enabled (updates every 5 minutes)
              </p>
            )}
          </CardContent>
        </Card>

        {/* Visit Counter */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Daily Visits</CardTitle>
            <CardDescription>Log your SHG visits</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center">
              <p className="text-4xl font-bold text-primary">{visitCount}</p>
              <p className="text-sm text-muted-foreground mt-1">Visits Today</p>
            </div>
            
            <Button onClick={incrementVisit} className="w-full" size="lg">
              Log Visit
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default MobileTracker;
