import React, { useEffect } from 'react';
import { Map, MapMarker, MapPopup, MapTileLayer, MapZoomControl } from '@/components/ui/map';
import { useLocation } from '../../hooks/useLocation';

export const LocationView: React.FC = () => {
  const { location, error, loading, getCurrentLocation } = useLocation();

  useEffect(() => {
    getCurrentLocation();
    // Auto-refresh every 30 seconds
    const interval = setInterval(() => {
      getCurrentLocation();
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-semibold text-echo-text">
            Patient Location
          </h2>
          <p className="text-sm text-echo-textMuted mt-1">
            Real-time location tracking with OpenStreetMap
          </p>
        </div>
        <button
          onClick={getCurrentLocation}
          disabled={loading}
          className="bg-echo-primary text-white px-6 py-2 rounded-lg font-medium hover:bg-echo-primary/90 disabled:opacity-50 transition-colors"
        >
          {loading ? 'Loading...' : 'Refresh Location'}
        </button>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
          <p className="text-red-700 font-medium">{error}</p>
          <p className="text-sm text-red-600 mt-1">
            Location permission may be disabled. Please enable in device settings.
          </p>
        </div>
      )}

      {location && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          {/* Shadcn Map Component */}
          <div className="h-96 relative">
            <Map center={[location.latitude, location.longitude]} key={`${location.latitude}-${location.longitude}`}>
              <MapTileLayer />
              <MapZoomControl />
              <MapMarker position={[location.latitude, location.longitude]}>
                <MapPopup>
                  <div className="text-center p-2">
                    <p className="font-semibold text-echo-text mb-1">Patient Location</p>
                    <p className="text-xs text-echo-textMuted">
                      Last updated: {new Date(location.timestamp).toLocaleTimeString()}
                    </p>
                  </div>
                </MapPopup>
              </MapMarker>
            </Map>
          </div>

          {/* Location details */}
          <div className="p-6 bg-gray-50">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-sm font-semibold text-echo-text mb-1">Coordinates</h3>
                <p className="text-xs text-echo-textMuted">Click marker on map for info</p>
              </div>
              <div className="flex gap-2">
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${location.latitude},${location.longitude}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm bg-echo-primary text-white px-4 py-2 rounded-lg hover:bg-echo-primary/90 transition-colors"
                >
                  Google Maps
                </a>
                <a
                  href={`https://maps.apple.com/?q=${location.latitude},${location.longitude}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm bg-gray-700 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors"
                >
                  Apple Maps
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="bg-white p-3 rounded-lg">
                <span className="text-echo-text/60 block mb-1">Latitude</span>
                <span className="font-mono font-medium text-echo-text">{location.latitude.toFixed(6)}</span>
              </div>
              <div className="bg-white p-3 rounded-lg">
                <span className="text-echo-text/60 block mb-1">Longitude</span>
                <span className="font-mono font-medium text-echo-text">{location.longitude.toFixed(6)}</span>
              </div>
              <div className="col-span-2 bg-white p-3 rounded-lg">
                <span className="text-echo-text/60 block mb-1">Last updated</span>
                <span className="text-echo-text">
                  {new Date(location.timestamp).toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {!location && !error && !loading && (
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-12 text-center">
          <div className="w-20 h-20 mx-auto mb-4 bg-echo-primary/10 rounded-full flex items-center justify-center">
            <svg className="w-10 h-10 text-echo-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <p className="text-echo-textMuted mb-2">No location data available</p>
          <p className="text-sm text-echo-textMuted">
            Click "Refresh Location" to get current patient location
          </p>
        </div>
      )}
    </div>
  );
};