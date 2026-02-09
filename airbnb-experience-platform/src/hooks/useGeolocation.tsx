import { useState, useEffect } from "react";

export interface GeolocationCoordinates {
  latitude: number;
  longitude: number;
  accuracy: number;
}

interface UseGeolocationState {
  coordinates: GeolocationCoordinates | null;
  loading: boolean;
  error: Error | null;
}

export function useGeolocation() {
  const [state, setState] = useState<UseGeolocationState>({
    coordinates: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    if (!navigator.geolocation) {
      setState({
        coordinates: null,
        loading: false,
        error: new Error("Geolocation is not supported by this browser"),
      });
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setState({
          coordinates: {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy,
          },
          loading: false,
          error: null,
        });
      },
      (error) => {
        setState({
          coordinates: null,
          loading: false,
          error: new Error(
            error.code === 1
              ? "Permission denied"
              : error.code === 2
              ? "Position unavailable"
              : "Timeout"
          ),
        });
      }
    );
  }, []);

  return state;
}
