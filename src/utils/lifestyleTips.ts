import { Droplets, Sun, Snowflake, Wind, Eye, ShieldAlert, Umbrella, type LucideIcon } from "lucide-react";
import type { CurrentWeather, AirQuality, HourlyForecast } from "@/types/weather";

export interface LifestyleTip {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
  severity: "info" | "warning" | "danger";
}

export function getLifestyleTips(
  current: CurrentWeather,
  aqi: AirQuality | undefined,
  nextHours: HourlyForecast[]
): LifestyleTip[] {
  const tips: LifestyleTip[] = [];
  const maxRainChance = nextHours.slice(0, 6).reduce((max, h) => Math.max(max, h.precipitationProbability), 0);

  if (current.uvIndex >= 8) {
    tips.push({
      id: "uv",
      icon: Sun,
      title: "High UV exposure",
      description: "Wear sunscreen and limit direct sun exposure during peak hours.",
      severity: "warning",
    });
  }

  if (current.temperature >= 35) {
    tips.push({
      id: "heat",
      icon: Droplets,
      title: "Extreme heat",
      description: "Stay hydrated and avoid prolonged outdoor activity.",
      severity: "danger",
    });
  } else if (current.temperature <= 5) {
    tips.push({
      id: "cold",
      icon: Snowflake,
      title: "Cold conditions",
      description: "Wear warm clothing and protect exposed skin.",
      severity: "warning",
    });
  }

  if (current.humidity >= 80) {
    tips.push({
      id: "humidity",
      icon: Droplets,
      title: "High humidity",
      description: "Expect muggy conditions and drink extra water.",
      severity: "info",
    });
  }

  if (current.windSpeed >= 30) {
    tips.push({
      id: "wind",
      icon: Wind,
      title: "Strong winds",
      description: "Secure loose items and be cautious when cycling.",
      severity: "warning",
    });
  }

  if (current.visibility <= 2000) {
    tips.push({
      id: "visibility",
      icon: Eye,
      title: "Low visibility",
      description: "Drive carefully and use lights if necessary.",
      severity: "warning",
    });
  }

  if (aqi) {
    if (aqi.usAqi >= 150) {
      tips.push({
        id: "aqi-danger",
        icon: ShieldAlert,
        title: "Poor air quality",
        description: "Avoid strenuous outdoor activities and consider wearing a mask.",
        severity: "danger",
      });
    } else if (aqi.usAqi >= 100) {
      tips.push({
        id: "aqi-warning",
        icon: ShieldAlert,
        title: "Moderate air quality",
        description: "Sensitive groups should reduce outdoor exertion.",
        severity: "warning",
      });
    }
  }

  if (maxRainChance >= 70) {
    tips.push({
      id: "rain",
      icon: Umbrella,
      title: "Rain expected",
      description: "Carry an umbrella or rain jacket for the next few hours.",
      severity: "info",
    });
  }

  if (tips.length === 0) {
    tips.push({
      id: "great",
      icon: Sun,
      title: "Great conditions",
      description: "Weather looks pleasant. Enjoy your day outdoors!",
      severity: "info",
    });
  }

  return tips;
}
