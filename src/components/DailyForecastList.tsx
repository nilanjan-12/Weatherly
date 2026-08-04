import { motion } from "framer-motion";
import { Droplet } from "lucide-react";
import { WeatherIcon, weatherLabel } from "@/components/WeatherIcon";
import { formatDay, formatTemperature, isToday } from "@/utils/format";
import { useSettings } from "@/context/SettingsContext";
import type { DailyForecast } from "@/types/weather";

export function DailyForecastList({ daily, timezone }: { daily: DailyForecast[]; timezone: string }) {
  const { temperatureUnit } = useSettings();
  const allTemps = daily.flatMap((d) => [d.tempMax, d.tempMin]);
  const min = Math.min(...allTemps);
  const max = Math.max(...allTemps);
  const range = Math.max(max - min, 1);

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5 }}
      className="rounded-3xl border border-slate-200/60 bg-white/70 p-5 shadow-sm backdrop-blur-md dark:border-white/5 dark:bg-white/5"
    >
      <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
        7-Day Forecast
      </h2>
      <div className="divide-y divide-slate-100 dark:divide-white/5">
        {daily.map((d) => {
          const leftPct = ((d.tempMin - min) / range) * 100;
          const widthPct = ((d.tempMax - d.tempMin) / range) * 100;
          return (
            <div key={d.date} className="grid grid-cols-[70px_28px_1fr_auto] items-center gap-3 py-3 sm:grid-cols-[110px_28px_1fr_auto] sm:gap-4">
              <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                {isToday(d.date, timezone) ? "Today" : formatDay(d.date, { short: true })}
              </span>
              <WeatherIcon code={d.weatherCode} isDay={true} size={22} className="text-blue-500 dark:text-blue-300" />
              <div className="flex items-center gap-3">
                <span className="w-9 text-right text-sm text-slate-400">{formatTemperature(d.tempMin, temperatureUnit)}</span>
                <div className="relative h-1.5 flex-1 rounded-full bg-slate-100 dark:bg-white/10">
                  <div
                    className="absolute h-1.5 rounded-full bg-gradient-to-r from-sky-400 to-orange-400"
                    style={{ left: `${leftPct}%`, width: `${Math.max(widthPct, 8)}%` }}
                  />
                </div>
                <span className="w-9 text-sm font-semibold text-slate-700 dark:text-slate-200">
                  {formatTemperature(d.tempMax, temperatureUnit)}
                </span>
              </div>
              <div className="hidden items-center gap-1 text-xs font-medium text-sky-500 dark:text-sky-300 sm:flex" title={weatherLabel(d.weatherCode, true)}>
                <Droplet className="h-3 w-3" /> {d.precipitationProbabilityMax}%
              </div>
            </div>
          );
        })}
      </div>
    </motion.section>
  );
}
