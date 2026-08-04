import type { AirQuality, CurrentWeather, DailyForecast, GeoLocation, HourlyForecast, WeatherBundle } from "@/types/weather";

const GEOCODE_URL = "https://geocoding-api.open-meteo.com/v1/search";
const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";
const AIR_QUALITY_URL = "https://air-quality-api.open-meteo.com/v1/air-quality";
const REVERSE_GEOCODE_URL = "https://nominatim.openstreetmap.org/reverse";

export class WeatherApiError extends Error {}

export async function searchCity(query: string): Promise<GeoLocation[]> {
  if (!query.trim()) return [];
  const url = new URL(GEOCODE_URL);
  url.searchParams.set("name", query);
  url.searchParams.set("count", "8");
  url.searchParams.set("language", "en");
  url.searchParams.set("format", "json");

  const res = await fetch(url.toString());
  if (!res.ok) throw new WeatherApiError("Unable to search for cities right now.");
  const data = await res.json();
  if (!data.results) return [];

  return data.results.map(
    (r: {
      id: number;
      name: string;
      admin1?: string;
      country?: string;
      country_code?: string;
      latitude: number;
      longitude: number;
      timezone?: string;
    }) => ({
      id: String(r.id),
      name: r.name,
      admin1: r.admin1,
      country: r.country,
      countryCode: r.country_code,
      latitude: r.latitude,
      longitude: r.longitude,
      timezone: r.timezone,
    })
  );
}

export async function reverseGeocode(lat: number, lon: number): Promise<GeoLocation> {
  const url = new URL(REVERSE_GEOCODE_URL);
  url.searchParams.set("lat", String(lat));
  url.searchParams.set("lon", String(lon));
  url.searchParams.set("format", "json");
  url.searchParams.set("zoom", "10");

  try {
    const res = await fetch(url.toString(), {
      headers: { Accept: "application/json" },
    });
    if (!res.ok) throw new Error("reverse geocode failed");
    const data = await res.json();
    const address = data.address ?? {};
    const name =
      address.city ??
      address.town ??
      address.village ??
      address.county ??
      address.state ??
      data.name ??
      "Current Location";
    return {
      id: `${lat},${lon}`,
      name,
      admin1: address.state,
      country: address.country,
      countryCode: address.country_code,
      latitude: lat,
      longitude: lon,
    };
  } catch {
    return {
      id: `${lat},${lon}`,
      name: "Current Location",
      latitude: lat,
      longitude: lon,
    };
  }
}

export async function fetchWeather(lat: number, lon: number): Promise<WeatherBundle> {
  const url = new URL(FORECAST_URL);
  url.searchParams.set("latitude", String(lat));
  url.searchParams.set("longitude", String(lon));
  url.searchParams.set(
    "current",
    [
      "temperature_2m",
      "relative_humidity_2m",
      "apparent_temperature",
      "is_day",
      "precipitation",
      "weather_code",
      "cloud_cover",
      "pressure_msl",
      "wind_speed_10m",
      "wind_direction_10m",
      "wind_gusts_10m",
    ].join(",")
  );
  url.searchParams.set(
    "hourly",
    ["temperature_2m", "precipitation_probability", "weather_code", "wind_speed_10m", "visibility", "uv_index", "is_day"].join(",")
  );
  url.searchParams.set(
    "daily",
    [
      "weather_code",
      "temperature_2m_max",
      "temperature_2m_min",
      "sunrise",
      "sunset",
      "uv_index_max",
      "precipitation_probability_max",
      "wind_speed_10m_max",
    ].join(",")
  );
  url.searchParams.set("timezone", "auto");
  url.searchParams.set("forecast_days", "7");

  const res = await fetch(url.toString());
  if (!res.ok) throw new WeatherApiError("Unable to load weather data right now.");
  const data = await res.json();

  const timezone: string = data.timezone;
  const nowIndex = findClosestIndex(data.hourly.time, data.current.time);

  const current: CurrentWeather = {
    temperature: data.current.temperature_2m,
    apparentTemperature: data.current.apparent_temperature,
    weatherCode: data.current.weather_code,
    isDay: data.current.is_day === 1,
    humidity: data.current.relative_humidity_2m,
    pressure: data.current.pressure_msl,
    visibility: data.hourly.visibility?.[nowIndex] ?? 10000,
    windSpeed: data.current.wind_speed_10m,
    windDirection: data.current.wind_direction_10m,
    windGusts: data.current.wind_gusts_10m,
    cloudCover: data.current.cloud_cover,
    precipitation: data.current.precipitation,
    uvIndex: data.hourly.uv_index?.[nowIndex] ?? 0,
    time: data.current.time,
  };

  const hourly: HourlyForecast[] = data.hourly.time
    .map((time: string, i: number) => ({
      time,
      temperature: data.hourly.temperature_2m[i],
      precipitationProbability: data.hourly.precipitation_probability[i],
      weatherCode: data.hourly.weather_code[i],
      windSpeed: data.hourly.wind_speed_10m[i],
      isDay: data.hourly.is_day[i] === 1,
    }))
    .filter((_: unknown, i: number) => i >= nowIndex)
    .slice(0, 24);

  const daily: DailyForecast[] = data.daily.time.map((date: string, i: number) => ({
    date,
    tempMax: data.daily.temperature_2m_max[i],
    tempMin: data.daily.temperature_2m_min[i],
    weatherCode: data.daily.weather_code[i],
    precipitationProbabilityMax: data.daily.precipitation_probability_max[i],
    sunrise: data.daily.sunrise[i],
    sunset: data.daily.sunset[i],
    uvIndexMax: data.daily.uv_index_max[i],
    windSpeedMax: data.daily.wind_speed_10m_max[i],
  }));

  return {
    timezone,
    current,
    hourly,
    daily,
    todaySunrise: daily[0]?.sunrise,
    todaySunset: daily[0]?.sunset,
    tempMaxToday: daily[0]?.tempMax,
    tempMinToday: daily[0]?.tempMin,
  };
}

export async function fetchAirQuality(lat: number, lon: number): Promise<AirQuality> {
  const url = new URL(AIR_QUALITY_URL);
  url.searchParams.set("latitude", String(lat));
  url.searchParams.set("longitude", String(lon));
  url.searchParams.set("current", ["us_aqi", "european_aqi", "pm10", "pm2_5", "ozone", "nitrogen_dioxide", "sulphur_dioxide", "carbon_monoxide"].join(","));
  url.searchParams.set("timezone", "auto");

  const res = await fetch(url.toString());
  if (!res.ok) throw new WeatherApiError("Unable to load air quality data right now.");
  const data = await res.json();

  return {
    aqi: data.current.european_aqi ?? 0,
    usAqi: data.current.us_aqi ?? 0,
    pm25: data.current.pm2_5 ?? 0,
    pm10: data.current.pm10 ?? 0,
    ozone: data.current.ozone ?? 0,
    nitrogenDioxide: data.current.nitrogen_dioxide ?? 0,
    sulphurDioxide: data.current.sulphur_dioxide ?? 0,
    carbonMonoxide: data.current.carbon_monoxide ?? 0,
  };
}

function findClosestIndex(times: string[], target: string): number {
  const targetTime = new Date(target).getTime();
  let closest = 0;
  let closestDiff = Infinity;
  for (let i = 0; i < times.length; i++) {
    const diff = Math.abs(new Date(times[i]).getTime() - targetTime);
    if (diff < closestDiff) {
      closestDiff = diff;
      closest = i;
    }
  }
  return closest;
}
