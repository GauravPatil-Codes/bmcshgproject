import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Navigation, Activity, RefreshCw, LogOut } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useLocationTracking } from "@/hooks/useLocationTracking";
import { useNavigate } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";

const MobileTracker = () => {
  const { user, signOut } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [status, setStatus] = useState<"OFFLINE" | "ACTIVE" | "ON_FIELD">("OFFLINE");
  const [visitCount, setVisitCount] = useState(0);

  // Initialize location tracking hook
  const { isTracking, lastLocation, startTracking, stopTracking } = useLocationTracking({
    enabled: status !== "OFFLINE",
    userId: user?.id || null,
    updateInterval: 5 * 60 * 1000, // Update every 5 minutes
  });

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
        const currentStatus = data.status as "OFFLINE" | "ACTIVE" | "ON_FIELD";
        setStatus(currentStatus);
        setVisitCount(data.daily_visits || 0);
      }
    };

    fetchStatus();
  }, [user]);

  const handleLogout = async () => {
    try {
      // Stop tracking before logout
      await stopTracking();
      
      // Update status to OFFLINE
      if (user) {
        await supabase
          .from('crp_locations')
          .update({ status: 'OFFLINE' })
          .eq('user_id', user.id);
      }

      // Sign out
      await signOut();
      navigate('/login');
    } catch (error) {
      console.error('Error during logout:', error);
      toast({
        title: "Error",
        description: "Failed to logout properly",
        variant: "destructive",
      });
    }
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
      
      // Start or stop tracking based on status
      if (newStatus === "OFFLINE") {
        await stopTracking();
      } else if (!isTracking) {
        startTracking();
      }

      toast({
        title: "Status Updated",
        description: `You are now ${newStatus}. ${newStatus !== "OFFLINE" ? "Location tracking active." : "Location tracking stopped."}`,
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


  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 md:ml-64">
          <div className="container py-8">
            {/* Hero Section */}
            <div className="rounded-xl gradient-hero p-8 text-white shadow-primary mb-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Navigation className="h-10 w-10" />
                  <div>
                    <h1 className="text-3xl font-bold md:text-4xl">
                      Field Tracker
                    </h1>
                    <p className="text-white/90 text-lg mt-1">
                      Track your field operations and location
                    </p>
                  </div>
                </div>
                <Button variant="destructive" onClick={handleLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </Button>
              </div>
            </div>

            <div className="max-w-2xl space-y-4">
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
              <Card className="border-secondary/20 shadow-md">
                <CardHeader className="bg-gradient-to-br from-secondary/5 to-primary/5">
                  <CardTitle className="text-lg text-secondary">Location Tracking</CardTitle>
                  <CardDescription>
                    {isTracking ? "Your location is being tracked automatically" : "Location tracking is inactive"}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-muted">
                    <div>
                      <p className="text-sm font-medium mb-1">Tracking Status</p>
                      <Badge variant={isTracking ? "default" : "secondary"} className="text-xs">
                        {isTracking ? "Active - Auto-updating every 5 min" : "Inactive"}
                      </Badge>
                    </div>
                    <Activity className={`h-8 w-8 ${isTracking ? 'text-primary animate-pulse' : 'text-muted-foreground'}`} />
                  </div>

                  {lastLocation && (
                    <div className="bg-muted p-3 rounded-lg">
                      <p className="text-sm font-medium mb-1">Last Known Location:</p>
                      <p className="text-xs text-muted-foreground">
                        Lat: {lastLocation.lat.toFixed(6)}, Lng: {lastLocation.lng.toFixed(6)}
                      </p>
                    </div>
                  )}

                  {!isTracking && status !== "OFFLINE" && (
                    <div className="bg-yellow-50 border border-yellow-200 p-3 rounded-lg">
                      <p className="text-xs text-yellow-800">
                        ⚠️ Your status is {status} but location tracking is not active. 
                        Change your status to start tracking.
                      </p>
                    </div>
                  )}

                  {isTracking && (
                    <div className="bg-green-50 border border-green-200 p-3 rounded-lg">
                      <p className="text-xs text-green-800">
                        ✓ Background tracking active. Your location will update even when this app is minimized or closed.
                        Tracking will stop when you set status to OFFLINE or logout.
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Visit Counter */}
              <Card className="border-accent/20 shadow-accent">
                <CardHeader className="bg-gradient-to-br from-accent/5 to-primary/5">
                  <CardTitle className="text-lg text-accent">Daily Visits</CardTitle>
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
        </main>
      </div>
    </div>
  );
};

export default MobileTracker;
