import { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { supabase } from '@/integrations/supabase/client';
import { MAPBOX_TOKEN, NAVI_MUMBAI_CENTER, DEFAULT_ZOOM, MAP_STYLE } from '@/utils/mapboxConfig';
import { LocationLegend } from './LocationLegend';
import { useToast } from '@/hooks/use-toast';

interface MarkerData {
  id: string;
  lat: number;
  lng: number;
  type: 'crp' | 'ward' | 'project';
  name: string;
  details: any;
}

export const LiveLocationMap = () => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const markers = useRef<Map<string, mapboxgl.Marker>>(new Map());
  const { toast } = useToast();
  
  const [showCRPs, setShowCRPs] = useState(true);
  const [showWardHeads, setShowWardHeads] = useState(true);
  const [showProjects, setShowProjects] = useState(true);
  const [mapLoaded, setMapLoaded] = useState(false);

  useEffect(() => {
    if (!mapContainer.current || map.current) return;

    try {
      mapboxgl.accessToken = MAPBOX_TOKEN;
      
      map.current = new mapboxgl.Map({
        container: mapContainer.current,
        style: MAP_STYLE,
        center: NAVI_MUMBAI_CENTER,
        zoom: DEFAULT_ZOOM,
      });

      map.current.addControl(new mapboxgl.NavigationControl(), 'top-left');
      map.current.addControl(new mapboxgl.FullscreenControl(), 'top-left');

      map.current.on('load', () => {
        setMapLoaded(true);
        console.log('Map loaded successfully');
      });

    } catch (error) {
      console.error('Error initializing map:', error);
      toast({
        title: "Map Error",
        description: "Please configure your Mapbox access token",
        variant: "destructive",
      });
    }

    return () => {
      map.current?.remove();
    };
  }, []);

  useEffect(() => {
    if (!map.current || !mapLoaded) return;

    const loadMarkers = async () => {
      // Fetch CRPs
      const { data: crps } = await supabase
        .from('crp_locations')
        .select('*')
        .not('current_location', 'is', null);

      // Fetch Ward Heads
      const { data: wards } = await supabase
        .from('ward_head_locations')
        .select('*');

      // Fetch Active Projects
      const { data: projects } = await supabase
        .from('shgs')
        .select('*')
        .eq('project_status', 'ACTIVE')
        .not('geo_coordinates', 'is', null);

      // Clear existing markers
      markers.current.forEach(marker => marker.remove());
      markers.current.clear();

      // Add CRP markers
      if (showCRPs && crps) {
        crps.forEach(crp => {
          if (crp.current_location && typeof crp.current_location === 'string') {
            const coords = parsePoint(crp.current_location);
            if (coords) {
              const el = createMarkerElement('crp', crp.status);
              const marker = new mapboxgl.Marker(el)
                .setLngLat([coords.lng, coords.lat])
                .setPopup(new mapboxgl.Popup().setHTML(`
                  <div class="p-2">
                    <h3 class="font-bold">${crp.name}</h3>
                    <p class="text-sm">Zone: ${crp.zone}</p>
                    <p class="text-sm">Status: ${crp.status}</p>
                    <p class="text-sm">Daily Visits: ${crp.daily_visits}</p>
                    <p class="text-xs text-muted-foreground">Contact: ${crp.mobile_number || 'N/A'}</p>
                  </div>
                `))
                .addTo(map.current!);
              
              markers.current.set(`crp-${crp.id}`, marker);
            }
          }
        });
      }

      // Add Ward Head markers
      if (showWardHeads && wards) {
        wards.forEach(ward => {
          if (ward.office_location && typeof ward.office_location === 'string') {
            const coords = parsePoint(ward.office_location);
            if (coords) {
              const el = createMarkerElement('ward');
              const marker = new mapboxgl.Marker(el)
                .setLngLat([coords.lng, coords.lat])
                .setPopup(new mapboxgl.Popup().setHTML(`
                  <div class="p-2">
                    <h3 class="font-bold">${ward.name}</h3>
                    <p class="text-sm">Ward: ${ward.ward_number}</p>
                    <p class="text-sm">Zone: ${ward.zone}</p>
                    <p class="text-xs text-muted-foreground">Contact: ${ward.contact_number}</p>
                    <p class="text-xs text-muted-foreground">Email: ${ward.email}</p>
                  </div>
                `))
                .addTo(map.current!);
              
              markers.current.set(`ward-${ward.id}`, marker);
            }
          }
        });
      }

      // Add Project markers
      if (showProjects && projects) {
        projects.forEach(project => {
          if (project.geo_coordinates && typeof project.geo_coordinates === 'string') {
            const coords = parsePoint(project.geo_coordinates);
            if (coords) {
              const el = createMarkerElement('project');
              const marker = new mapboxgl.Marker(el)
                .setLngLat([coords.lng, coords.lat])
                .setPopup(new mapboxgl.Popup().setHTML(`
                  <div class="p-2">
                    <h3 class="font-bold">${project.shg_name}</h3>
                    <p class="text-sm">Project: ${project.project_name || 'N/A'}</p>
                    <p class="text-sm">Type: ${project.project_type}</p>
                    <p class="text-sm">Zone: ${project.zone}</p>
                    <p class="text-xs text-muted-foreground">Ward: ${project.ward}</p>
                  </div>
                `))
                .addTo(map.current!);
              
              markers.current.set(`project-${project.id}`, marker);
            }
          }
        });
      }
    };

    loadMarkers();

    // Subscribe to real-time updates
    const channel = supabase
      .channel('location-updates')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'crp_locations' }, loadMarkers)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'ward_head_locations' }, loadMarkers)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'shgs' }, loadMarkers)
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [showCRPs, showWardHeads, showProjects, mapLoaded]);

  const parsePoint = (pointStr: string): { lat: number; lng: number } | null => {
    try {
      const match = pointStr.match(/\(([^,]+),([^)]+)\)/);
      if (match) {
        return {
          lng: parseFloat(match[1]),
          lat: parseFloat(match[2]),
        };
      }
    } catch (error) {
      console.error('Error parsing point:', error);
    }
    return null;
  };

  const createMarkerElement = (type: 'crp' | 'ward' | 'project', status?: string) => {
    const el = document.createElement('div');
    el.className = 'marker-container';
    
    if (type === 'crp') {
      el.innerHTML = `
        <div class="relative">
          <div class="absolute inset-0 bg-primary rounded-full animate-ping opacity-75"></div>
          <div class="relative w-4 h-4 bg-primary rounded-full border-2 border-background shadow-lg ${status === 'ON_FIELD' ? 'ring-2 ring-success' : ''}"></div>
        </div>
      `;
    } else if (type === 'ward') {
      el.innerHTML = `
        <div class="relative">
          <svg class="w-6 h-6 text-warning fill-current drop-shadow-lg" viewBox="0 0 24 24">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
          </svg>
        </div>
      `;
    } else {
      el.innerHTML = `
        <div class="relative">
          <div class="absolute inset-0 bg-success rounded opacity-20 animate-pulse"></div>
          <svg class="w-5 h-5 text-success drop-shadow-lg" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"/>
          </svg>
        </div>
      `;
    }
    
    return el;
  };

  return (
    <div className="relative w-full h-full">
      <div ref={mapContainer} className="absolute inset-0" />
      <LocationLegend
        showCRPs={showCRPs}
        showWardHeads={showWardHeads}
        showProjects={showProjects}
        onToggleCRPs={setShowCRPs}
        onToggleWardHeads={setShowWardHeads}
        onToggleProjects={setShowProjects}
      />
    </div>
  );
};
