import {
  Sun,
  Moon,
  CloudSun,
  CloudMoon,
  Cloudy,
  CloudFog,
  CloudDrizzle,
  CloudRain,
  CloudSnow,
  CloudLightning,
  CloudHail,
  type LucideIcon,
} from "lucide-react";

export interface WeatherCodeInfo {
  label: string;
  icon: LucideIcon;
  gradient: string;
}

export function getWeatherInfo(code: number, isDay: boolean): WeatherCodeInfo {
  const map: Record<number, { label: string; day: LucideIcon; night: LucideIcon; gradient: string }> = {
    0: { label: "Clear sky", day: Sun, night: Moon, gradient: "from-sky-400 via-sky-500 to-blue-600" },
    1: { label: "Mostly clear", day: CloudSun, night: CloudMoon, gradient: "from-sky-400 via-sky-500 to-blue-600" },
    2: { label: "Partly cloudy", day: CloudSun, night: CloudMoon, gradient: "from-slate-400 via-sky-500 to-blue-500" },
    3: { label: "Overcast", day: Cloudy, night: Cloudy, gradient: "from-slate-500 via-slate-600 to-slate-700" },
    45: { label: "Fog", day: CloudFog, night: CloudFog, gradient: "from-slate-400 via-slate-500 to-slate-600" },
    48: { label: "Rime fog", day: CloudFog, night: CloudFog, gradient: "from-slate-400 via-slate-500 to-slate-600" },
    51: { label: "Light drizzle", day: CloudDrizzle, night: CloudDrizzle, gradient: "from-sky-500 via-slate-500 to-slate-600" },
    53: { label: "Drizzle", day: CloudDrizzle, night: CloudDrizzle, gradient: "from-sky-500 via-slate-500 to-slate-600" },
    55: { label: "Dense drizzle", day: CloudDrizzle, night: CloudDrizzle, gradient: "from-sky-600 via-slate-600 to-slate-700" },
    56: { label: "Freezing drizzle", day: CloudDrizzle, night: CloudDrizzle, gradient: "from-sky-500 via-slate-500 to-slate-600" },
    57: { label: "Freezing drizzle", day: CloudDrizzle, night: CloudDrizzle, gradient: "from-sky-500 via-slate-500 to-slate-600" },
    61: { label: "Light rain", day: CloudRain, night: CloudRain, gradient: "from-slate-500 via-blue-600 to-slate-700" },
    63: { label: "Rain", day: CloudRain, night: CloudRain, gradient: "from-slate-600 via-blue-700 to-slate-800" },
    65: { label: "Heavy rain", day: CloudRain, night: CloudRain, gradient: "from-slate-700 via-blue-800 to-slate-900" },
    66: { label: "Freezing rain", day: CloudRain, night: CloudRain, gradient: "from-slate-600 via-blue-700 to-slate-800" },
    67: { label: "Freezing rain", day: CloudRain, night: CloudRain, gradient: "from-slate-600 via-blue-700 to-slate-800" },
    71: { label: "Light snow", day: CloudSnow, night: CloudSnow, gradient: "from-slate-300 via-sky-400 to-slate-500" },
    73: { label: "Snow", day: CloudSnow, night: CloudSnow, gradient: "from-slate-300 via-sky-400 to-slate-500" },
    75: { label: "Heavy snow", day: CloudSnow, night: CloudSnow, gradient: "from-slate-300 via-sky-400 to-slate-600" },
    77: { label: "Snow grains", day: CloudSnow, night: CloudSnow, gradient: "from-slate-300 via-sky-400 to-slate-500" },
    80: { label: "Light showers", day: CloudRain, night: CloudRain, gradient: "from-slate-500 via-blue-600 to-slate-700" },
    81: { label: "Showers", day: CloudRain, night: CloudRain, gradient: "from-slate-600 via-blue-700 to-slate-800" },
    82: { label: "Violent showers", day: CloudRain, night: CloudRain, gradient: "from-slate-700 via-blue-800 to-slate-900" },
    85: { label: "Snow showers", day: CloudSnow, night: CloudSnow, gradient: "from-slate-300 via-sky-400 to-slate-500" },
    86: { label: "Heavy snow showers", day: CloudSnow, night: CloudSnow, gradient: "from-slate-300 via-sky-400 to-slate-600" },
    95: { label: "Thunderstorm", day: CloudLightning, night: CloudLightning, gradient: "from-slate-700 via-indigo-800 to-slate-900" },
    96: { label: "Thunderstorm w/ hail", day: CloudHail, night: CloudHail, gradient: "from-slate-700 via-indigo-800 to-slate-900" },
    99: { label: "Thunderstorm w/ hail", day: CloudHail, night: CloudHail, gradient: "from-slate-700 via-indigo-800 to-slate-900" },
  };

  const entry = map[code] ?? map[3];
  return {
    label: entry.label,
    icon: isDay ? entry.day : entry.night,
    gradient: entry.gradient,
  };
}
