import { useEffect, useRef, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

interface LocationTrackingOptions {
  enabled: boolean;
  userId: string | null;
  updateInterval?: number; // in milliseconds, default 5 minutes
}

export const useLocationTracking = ({ 
  enabled, 
  userId,
  updateInterval = 5 * 60 * 1000 // 5 minutes
}: LocationTrackingOptions) => {
  const { toast } = useToast();
  const watchIdRef = useRef<number | null>(null);
  const intervalIdRef = useRef<NodeJS.Timeout | null>(null);
  const [isTracking, setIsTracking] = useState(false);
  const [lastLocation, setLastLocation] = useState<{ lat: number; lng: number } | null>(null);

  const updateLocation = async (latitude: number, longitude: number) => {
    if (!userId) return;

    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        console.error('No active session for location tracking');
        return;
      }

      const response = await supabase.functions.invoke('track-location', {
        body: { 
          latitude, 
          longitude,
          status: 'ON_FIELD'
        },
      });

      if (response.error) {
        console.error('Error updating location:', response.error);
      } else {
        setLastLocation({ lat: latitude, lng: longitude });
        console.log('Location updated successfully:', latitude, longitude);
      }
    } catch (error) {
      console.error('Failed to update location:', error);
    }
  };

  const startTracking = () => {
    if (!navigator.geolocation) {
      toast({
        title: 'Error',
        description: 'Geolocation is not supported by your browser',
        variant: 'destructive',
      });
      return;
    }

    if (isTracking) return;

    console.log('Starting location tracking...');
    setIsTracking(true);

    // Initial location update
    navigator.geolocation.getCurrentPosition(
      (position) => {
        updateLocation(position.coords.latitude, position.coords.longitude);
      },
      (error) => {
        console.error('Error getting initial location:', error);
        toast({
          title: 'Location Error',
          description: 'Failed to get your location. Please enable location services.',
          variant: 'destructive',
        });
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );

    // Continuous tracking with high accuracy
    watchIdRef.current = navigator.geolocation.watchPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        updateLocation(latitude, longitude);
      },
      (error) => {
        console.error('Watch position error:', error);
      },
      {
        enableHighAccuracy: true,
        timeout: 30000,
        maximumAge: 0,
      }
    );

    // Periodic updates as backup (every 5 minutes)
    intervalIdRef.current = setInterval(() => {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          updateLocation(position.coords.latitude, position.coords.longitude);
        },
        (error) => {
          console.error('Interval location update error:', error);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 60000,
        }
      );
    }, updateInterval);

    // Store tracking state in localStorage
    localStorage.setItem('location_tracking_active', 'true');
    localStorage.setItem('tracking_user_id', userId || '');
  };

  const stopTracking = async () => {
    console.log('Stopping location tracking...');
    
    if (watchIdRef.current !== null) {
      navigator.geolocation.clearWatch(watchIdRef.current);
      watchIdRef.current = null;
    }

    if (intervalIdRef.current !== null) {
      clearInterval(intervalIdRef.current);
      intervalIdRef.current = null;
    }

    // Update status to OFFLINE
    if (userId && lastLocation) {
      try {
        await supabase.functions.invoke('track-location', {
          body: { 
            latitude: lastLocation.lat, 
            longitude: lastLocation.lng,
            status: 'OFFLINE'
          },
        });
      } catch (error) {
        console.error('Error updating status to OFFLINE:', error);
      }
    }

    setIsTracking(false);
    localStorage.removeItem('location_tracking_active');
    localStorage.removeItem('tracking_user_id');
  };

  // Auto-start tracking on mount if enabled
  useEffect(() => {
    if (enabled && userId) {
      // Check if tracking was previously active
      const wasTracking = localStorage.getItem('location_tracking_active') === 'true';
      const previousUserId = localStorage.getItem('tracking_user_id');
      
      if (wasTracking && previousUserId === userId) {
        console.log('Resuming location tracking from previous session');
        startTracking();
      } else if (enabled) {
        startTracking();
      }
    }

    return () => {
      // Cleanup on unmount
      if (watchIdRef.current !== null) {
        navigator.geolocation.clearWatch(watchIdRef.current);
      }
      if (intervalIdRef.current !== null) {
        clearInterval(intervalIdRef.current);
      }
    };
  }, [enabled, userId]);

  // Handle page visibility changes
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        console.log('Page hidden, location tracking continues in background');
      } else {
        console.log('Page visible, location tracking active');
        // Trigger immediate update when page becomes visible
        if (isTracking && userId) {
          navigator.geolocation.getCurrentPosition(
            (position) => {
              updateLocation(position.coords.latitude, position.coords.longitude);
            },
            (error) => {
              console.error('Error on visibility change:', error);
            }
          );
        }
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [isTracking, userId]);

  // Handle beforeunload to ensure tracking continues
  useEffect(() => {
    const handleBeforeUnload = () => {
      // Keep tracking state in localStorage so it can resume
      if (isTracking) {
        localStorage.setItem('location_tracking_active', 'true');
        localStorage.setItem('tracking_user_id', userId || '');
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [isTracking, userId]);

  return {
    isTracking,
    lastLocation,
    startTracking,
    stopTracking,
  };
};
