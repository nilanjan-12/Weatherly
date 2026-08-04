import { motion } from "framer-motion";
import { Droplet } from "lucide-react";
import { WeatherIcon } from "@/components/WeatherIcon";
import { formatHour, formatTemperature } from "@/utils/format";
import { useSettings } from "@/context/SettingsContext";
import type { HourlyForecast } from "@/types/weather";

export function HourlyForecastRow({ hourly }: { hourly: HourlyForecast[] }) {
  const { temperatureUnit } = useSettings();

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5 }}
      className="rounded-3xl border border-slate-200/60 bg-white/70 p-5 shadow-sm backdrop-blur-md dark:border-white/5 dark:bg-white/5"
    >
      <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
        Hourly Forecast
      </h2>
      <div className="scrollbar-thin -mx-1 flex gap-3 overflow-x-auto px-1 pb-2">
        {hourly.map((h, i) => (
          <div
            key={h.time}
            className="flex min-w-[76px] flex-col items-center gap-2 rounded-2xl border border-slate-100 bg-white/80 px-3 py-4 text-center shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-white/5 dark:bg-white/5"
          >
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {i === 0 ? "Now" : formatHour(h.time)}
            </span>
            <WeatherIcon code={h.weatherCode} isDay={h.isDay} size={28} className="text-blue-500 dark:text-blue-300" />
            <span className="text-base font-bold text-slate-800 dark:text-white">
              {formatTemperature(h.temperature, temperatureUnit)}
            </span>
            <span className="flex items-center gap-0.5 text-[11px] font-medium text-sky-500 dark:text-sky-300">
              <Droplet className="h-3 w-3" /> {h.precipitationProbability}%
            </span>
          </div>
        ))}
      </div>
    </motion.section>
  );
}
