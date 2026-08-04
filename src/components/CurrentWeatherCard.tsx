import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect } from "react";
import { ArrowDown, ArrowUp, MapPin } from "lucide-react";
import { WeatherIcon, weatherLabel } from "@/components/WeatherIcon";
import { getWeatherInfo } from "@/utils/weatherCode";
import { formatTemperature, formatFullDate } from "@/utils/format";
import { useSettings } from "@/context/SettingsContext";
import type { CurrentWeather, GeoLocation } from "@/types/weather";

function AnimatedNumber({ value, unit }: { value: number; unit: "celsius" | "fahrenheit" }) {
  const motionVal = useMotionValue(0);
  const rounded = useTransform(motionVal, (v) => Math.round(v));
  const display = unit === "celsius" ? value : value * (9 / 5) + 32;

  useEffect(() => {
    const controls = animate(motionVal, display, { duration: 0.8, ease: "easeOut" });
    return controls.stop;
  }, [display, motionVal]);

  return <motion.span>{rounded}</motion.span>;
}

interface CurrentWeatherCardProps {
  current: CurrentWeather;
  location: GeoLocation;
  tempMax: number;
  tempMin: number;
}

export function CurrentWeatherCard({ current, location, tempMax, tempMin }: CurrentWeatherCardProps) {
  const { temperatureUnit } = useSettings();
  const { gradient } = getWeatherInfo(current.weatherCode, current.isDay);
  const label = weatherLabel(current.weatherCode, current.isDay);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${gradient} p-6 text-white shadow-xl shadow-blue-900/10 sm:p-8`}
    >
      <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-black/10 blur-3xl" />

      <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-1 flex items-center gap-1.5 text-white/85">
            <MapPin className="h-4 w-4" />
            <h1 className="text-lg font-semibold">
              {location.name}
              {location.admin1 && !location.name.includes(location.admin1) ? `, ${location.admin1}` : ""}
            </h1>
          </div>
          <p className="text-sm text-white/70">{formatFullDate(current.time)}</p>

          <div className="mt-4 flex items-end gap-3">
            <div className="flex items-start text-7xl font-bold leading-none tracking-tighter sm:text-8xl">
              <AnimatedNumber value={current.temperature} unit={temperatureUnit} />
              <span className="mt-2 text-3xl sm:text-4xl">°</span>
            </div>
          </div>
          <p className="mt-1 text-xl font-medium text-white/90">{label}</p>
          <p className="mt-1 text-sm text-white/70">
            Feels like {formatTemperature(current.apparentTemperature, temperatureUnit)}
          </p>

          <div className="mt-3 flex items-center gap-4 text-sm text-white/80">
            <span className="flex items-center gap-1">
              <ArrowUp className="h-3.5 w-3.5" /> {formatTemperature(tempMax, temperatureUnit)}
            </span>
            <span className="flex items-center gap-1">
              <ArrowDown className="h-3.5 w-3.5" /> {formatTemperature(tempMin, temperatureUnit)}
            </span>
          </div>
        </div>

        <div className="flex justify-center sm:block">
          <motion.div
            initial={{ scale: 0.8, opacity: 0, rotate: -8 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          >
            <WeatherIcon code={current.weatherCode} isDay={current.isDay} size={140} className="drop-shadow-lg" />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
