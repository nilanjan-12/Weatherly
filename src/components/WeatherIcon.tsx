import { getWeatherInfo } from "@/utils/weatherCode";
import { cn } from "@/utils/cn";

interface WeatherIconProps {
  code: number;
  isDay: boolean;
  className?: string;
  size?: number;
}

export function WeatherIcon({ code, isDay, className, size = 24 }: WeatherIconProps) {
  const { icon: Icon } = getWeatherInfo(code, isDay);
  return <Icon size={size} className={cn(className)} strokeWidth={1.75} />;
}

export function weatherLabel(code: number, isDay: boolean) {
  return getWeatherInfo(code, isDay).label;
}
