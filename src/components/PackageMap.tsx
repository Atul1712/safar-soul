import { useEffect, useRef, useState, useCallback } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { MapPin, AlertCircle } from 'lucide-react';

// Disable server-side rendering for mapbox-gl
if (typeof window !== 'undefined') {
  mapboxgl.accessToken = '';
}

interface Location {
  name: string;
  coordinates: [number, number];
  type: 'destination' | 'highlight';
  description?: string;
}

interface PackageMapProps {
  locations: Location[];
  packageTitle: string;
  className?: string;
  height?: string;
  showControls?: boolean;
}

const PackageMap = ({
  locations,
  packageTitle,
  className = "",
  height = "500px",
  showControls = true
}: PackageMapProps) => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const [mapboxToken, setMapboxToken] = useState('');
  const [isMapReady, setIsMapReady] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Handle client-side rendering
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Validate coordinates
  const validateCoordinates = useCallback((coords: [number, number]): boolean => {
    return Array.isArray(coords) &&
           coords.length === 2 &&
           typeof coords[0] === 'number' &&
           typeof coords[1] === 'number' &&
           coords[0] >= -180 &&
           coords[0] <= 180 &&
           coords[1] >= -90 &&
           coords[1] <= 90;
  }, []);

  const initializeMap = useCallback(async () => {
    if (!mapContainer.current || !mapboxToken || !isClient) return;

    setIsLoading(true);
    setError(null);

    try {
      // Validate token format
      if (!mapboxToken.startsWith('pk.')) {
        throw new Error('Invalid Mapbox token format');
      }

      // Validate locations
      const validLocations = locations.filter(loc => validateCoordinates(loc.coordinates));
      if (validLocations.length === 0) {
        throw new Error('No valid locations provided');
      }

      // Set token
      mapboxgl.accessToken = mapboxToken;

      // Calculate center point from valid locations
      const avgLng = validLocations.reduce((sum, loc) => sum + loc.coordinates[0], 0) / validLocations.length;
      const avgLat = validLocations.reduce((sum, loc) => sum + loc.coordinates[1], 0) / validLocations.length;

      // Create map
      map.current = new mapboxgl.Map({
        container: mapContainer.current,
        style: 'mapbox://styles/mapbox/streets-v12',
        center: [avgLng, avgLat],
        zoom: 10,
        attributionControl: false,
      });

      // Add attribution control
      map.current.addControl(
        new mapboxgl.AttributionControl({
          compact: true
        }),
        'bottom-left'
      );

      if (showControls) {
        map.current.addControl(
          new mapboxgl.NavigationControl(),
          'top-right'
        );

        map.current.addControl(
          new mapboxgl.ScaleControl({
            maxWidth: 80,
            unit: 'metric'
          }),
          'bottom-left'
        );
      }

      // Wait for map to load before adding markers
      map.current.on('load', () => {
        if (!map.current) return;

        // Add markers for each valid location
        validLocations.forEach((location, index) => {
          if (!map.current) return;

          // Create custom marker element
          const el = document.createElement('div');
          el.className = `custom-marker-${location.type}`;
          el.style.width = '32px';
          el.style.height = '32px';
          el.style.borderRadius = '50%';
          el.style.backgroundColor = location.type === 'destination' ?
            'hsl(var(--primary))' : 'hsl(var(--secondary))';
          el.style.border = '3px solid white';
          el.style.boxShadow = '0 2px 8px rgba(0,0,0,0.3)';
          el.style.cursor = 'pointer';
          el.style.display = 'flex';
          el.style.alignItems = 'center';
          el.style.justifyContent = 'center';
          el.style.color = 'white';
          el.style.fontWeight = 'bold';
          el.style.fontSize = '14px';
          el.innerHTML = `${index + 1}`;

          // Add hover effect
          el.addEventListener('mouseenter', () => {
            el.style.transform = 'scale(1.1)';
            el.style.transition = 'transform 0.2s';
          });

          el.addEventListener('mouseleave', () => {
            el.style.transform = 'scale(1)';
          });

          // Create popup content
          const popupContent = `
            <div style="padding: 8px; max-width: 200px;">
              <strong>${location.name}</strong><br/>
              <small style="color: #666;">${location.type}</small>
              ${location.description ? `<br/><small>${location.description}</small>` : ''}
            </div>
          `;

          // Add marker to map
          new mapboxgl.Marker(el)
            .setLngLat(location.coordinates)
            .setPopup(
              new mapboxgl.Popup({
                offset: 25,
                closeButton: false,
                maxWidth: '200px'
              }).setHTML(popupContent)
            )
            .addTo(map.current);
        });

        // Fit map to show all markers
        if (validLocations.length > 1) {
          const bounds = new mapboxgl.LngLatBounds();
          validLocations.forEach(loc => bounds.extend(loc.coordinates));
          map.current.fitBounds(bounds, {
            padding: { top: 50, bottom: 50, left: 50, right: 50 },
            maxZoom: 14
          });
        }

        setIsMapReady(true);
        setIsLoading(false);
      });

      map.current.on('error', (e) => {
        setError(e.error?.message || 'Map initialization failed');
        setIsLoading(false);
      });

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to initialize map';
      setError(errorMessage);
      setIsLoading(false);
      console.error('Error initializing map:', error);
    }
  }, [mapboxToken, locations, isClient, validateCoordinates, showControls]);

  // Cleanup
  useEffect(() => {
    return () => {
      if (map.current) {
        map.current.remove();
        map.current = null;
      }
    };
  }, []);

  // Don't render on server-side
  if (!isClient) {
    return (
      <div className={`flex items-center justify-center border border-gray-200 rounded-lg ${className}`} style={{ height }}>
        <div className="text-center">
          <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
          <p className="text-muted-foreground">Loading interactive map...</p>
        </div>
      </div>
    );
  }

  if (!isMapReady) {
    return (
      <Card className={`border-gray-200 ${className}`}>
        <CardContent className="p-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="h-5 w-5 text-primary" />
              <h3 className="text-lg font-semibold text-foreground">Interactive Map</h3>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Enter your Mapbox public token to view an interactive map of your journey.
              Get your free token at <a
                href="https://mapbox.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                mapbox.com
              </a>
            </p>
            {error && (
              <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
                <AlertCircle className="h-4 w-4 text-red-500" />
                <p className="text-sm text-red-700">{error}</p>
              </div>
            )}
            <div className="flex gap-2">
              <Input
                type="text"
                placeholder="pk.eyJ1IjoidXNlcm5hbWUiLCJhIjoiY2x5e..."
                value={mapboxToken}
                onChange={(e) => setMapboxToken(e.target.value)}
                className="flex-1"
                disabled={isLoading}
              />
              <Button
                onClick={initializeMap}
                disabled={!mapboxToken || isLoading}
              >
                {isLoading ? 'Loading...' : 'Load Map'}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className={`space-y-4 ${className}`}>
      <div
        ref={mapContainer}
        className="w-full rounded-xl overflow-hidden border border-gray-200 shadow-lg"
        style={{ height }}
        data-testid="package-map"
      />
      <div className="flex flex-wrap gap-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full" style={{ backgroundColor: 'hsl(var(--primary))' }} />
          <span className="text-muted-foreground">Main Destinations</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full" style={{ backgroundColor: 'hsl(var(--secondary))' }} />
          <span className="text-muted-foreground">Highlights</span>
        </div>
      </div>
    </div>
  );
};

// Add display name for debugging
PackageMap.displayName = "PackageMap";

export default PackageMap;