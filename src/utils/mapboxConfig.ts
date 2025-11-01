// Mapbox configuration
// SECURITY: Mapbox token must be set via environment variable
// Configure URL restrictions in your Mapbox dashboard:
// 1. Go to https://account.mapbox.com/access-tokens/
// 2. Add URL restrictions for your domain and *.lovable.app
export const MAPBOX_TOKEN = import.meta.env.VITE_MAPBOX_TOKEN || '';

if (!MAPBOX_TOKEN) {
  console.warn('⚠️ VITE_MAPBOX_TOKEN is not set. Map features will not work.');
}

export const NAVI_MUMBAI_CENTER: [number, number] = [73.0297, 19.0330];
export const DEFAULT_ZOOM = 11.5;
export const MAP_STYLE = 'mapbox://styles/mapbox/light-v11';

export const MARKER_COLORS = {
  CRP: '#3b82f6', // blue
  WARD_HEAD: '#f59e0b', // amber
  PROJECT: '#10b981', // emerald
};
