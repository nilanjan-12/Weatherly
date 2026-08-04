import { useState } from "react";
import { reverseGeocode } from "@/services/weatherApi";
import type { GeoLocation } from "@/types/weather";

export function useGeolocation() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const locate = (): Promise<GeoLocation | null> => {
    return new Promise((resolve) => {
      if (!("geolocation" in navigator)) {
        setError("Geolocation is not supported by your browser.");
        resolve(null);
        return;
      }
      setLoading(true);
      setError(null);
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          try {
            const loc = await reverseGeocode(pos.coords.latitude, pos.coords.longitude);
            resolve(loc);
          } catch {
            resolve({
              id: `${pos.coords.latitude},${pos.coords.longitude}`,
              name: "Current Location",
              latitude: pos.coords.latitude,
              longitude: pos.coords.longitude,
            });
          } finally {
            setLoading(false);
          }
        },
        (err) => {
          setLoading(false);
          if (err.code === err.PERMISSION_DENIED) {
            setError("Location access denied. Search for a city instead.");
          } else {
            setError("Unable to retrieve your location.");
          }
          resolve(null);
        },
        { enableHighAccuracy: false, timeout: 10000, maximumAge: 5 * 60 * 1000 }
      );
    });
  };

  return { locate, loading, error, setError };
}
