// Mapbox configuration
// Note: Configure URL restrictions in your Mapbox dashboard to prevent token abuse
// Restrict to your production domain and localhost for development
export const MAPBOX_TOKEN = import.meta.env.VITE_MAPBOX_TOKEN || 'pk.eyJ1IjoiZ2F1cmF2LWNvZGVzIiwiYSI6ImNtZ2l2Z2tsNjBhcjkycnNoMW5pNTltamIifQ.bb2qbyo3aNJGyfmQlAYiRQ';

export const NAVI_MUMBAI_CENTER: [number, number] = [73.0297, 19.0330];
export const DEFAULT_ZOOM = 11.5;
export const MAP_STYLE = 'mapbox://styles/mapbox/light-v11';

export const MARKER_COLORS = {
  CRP: '#3b82f6', // blue
  WARD_HEAD: '#f59e0b', // amber
  PROJECT: '#10b981', // emerald
};
