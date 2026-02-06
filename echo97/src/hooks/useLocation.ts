import { useState, useEffect } from 'react';
import { Geolocation } from '@capacitor/geolocation';
import { Location } from '../types';

export function useLocation() {
  const [location, setLocation] = useState<Location | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const getCurrentLocation = async () => {
    setLoading(true);
    setError(null);

    try {
      const position = await Geolocation.getCurrentPosition();
      const loc: Location = {
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        timestamp: new Date().toISOString(),
      };
      setLocation(loc);
    } catch (err) {
      setError('Unable to get location. Please check permissions.');
      console.error('Geolocation error:', err);
    } finally {
      setLoading(false);
    }
  };

  return {
    location,
    error,
    loading,
    getCurrentLocation,
  };
}