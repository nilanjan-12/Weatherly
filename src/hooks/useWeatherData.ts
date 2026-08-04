import { useQuery } from "@tanstack/react-query";
import { fetchAirQuality, fetchWeather, searchCity } from "@/services/weatherApi";
import type { GeoLocation } from "@/types/weather";

export function useWeatherQuery(location: GeoLocation | null) {
  return useQuery({
    queryKey: ["weather", location?.latitude, location?.longitude],
    queryFn: () => fetchWeather(location!.latitude, location!.longitude),
    enabled: !!location,
    staleTime: 10 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    refetchOnWindowFocus: false,
  });
}

export function useAirQualityQuery(location: GeoLocation | null) {
  return useQuery({
    queryKey: ["aqi", location?.latitude, location?.longitude],
    queryFn: () => fetchAirQuality(location!.latitude, location!.longitude),
    enabled: !!location,
    staleTime: 30 * 60 * 1000,
    gcTime: 60 * 60 * 1000,
    refetchOnWindowFocus: false,
  });
}

export function useCitySearchQuery(query: string) {
  return useQuery({
    queryKey: ["search", query],
    queryFn: () => searchCity(query),
    enabled: query.trim().length > 1,
    staleTime: 24 * 60 * 60 * 1000,
    gcTime: 24 * 60 * 60 * 1000,
  });
}
