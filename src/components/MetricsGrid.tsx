import { motion } from "framer-motion";
import { Droplets, Wind, Gauge, Eye, Sun, Cloud, CloudRain, type LucideIcon } from "lucide-react";
import { formatPressure, formatVisibility, formatWind } from "@/utils/format";
import { useSettings } from "@/context/SettingsContext";
import type { CurrentWeather } from "@/types/weather";

function uvLabel(uv: number) {
  if (uv < 3) return "Low";
  if (uv < 6) return "Moderate";
  if (uv < 8) return "High";
  if (uv < 11) return "Very High";
  return "Extreme";
}

function MetricCard({
  icon: Icon,
  label,
  value,
  sub,
  delay,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  sub?: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.4, delay }}
      className="flex flex-col gap-3 rounded-2xl border border-slate-200/60 bg-white/70 p-4 shadow-sm backdrop-blur-md transition hover:shadow-md dark:border-white/5 dark:bg-white/5"
    >
      <div className="flex items-center gap-2 text-slate-400 dark:text-slate-500">
        <Icon className="h-4 w-4" />
        <span className="text-xs font-semibold uppercase tracking-wide">{label}</span>
      </div>
      <div>
        <p className="text-2xl font-bold text-slate-800 dark:text-white">{value}</p>
        {sub && <p className="mt-0.5 text-xs text-slate-400 dark:text-slate-500">{sub}</p>}
      </div>
    </motion.div>
  );
}

export function MetricsGrid({ current }: { current: CurrentWeather }) {
  const { windUnit, pressureUnit } = useSettings();

  return (
    <section>
      <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
        Today's Details
      </h2>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        <MetricCard icon={Droplets} label="Humidity" value={`${current.humidity}%`} delay={0} />
        <MetricCard
          icon={Wind}
          label="Wind"
          value={formatWind(current.windSpeed, windUnit)}
          sub={`Gusts ${formatWind(current.windGusts, windUnit)}`}
          delay={0.05}
        />
        <MetricCard icon={Gauge} label="Pressure" value={formatPressure(current.pressure, pressureUnit)} delay={0.1} />
        <MetricCard icon={Eye} label="Visibility" value={formatVisibility(current.visibility)} delay={0.15} />
        <MetricCard icon={Sun} label="UV Index" value={`${Math.round(current.uvIndex)}`} sub={uvLabel(current.uvIndex)} delay={0.2} />
        <MetricCard icon={Cloud} label="Cloud Cover" value={`${current.cloudCover}%`} delay={0.25} />
        <MetricCard icon={CloudRain} label="Precipitation" value={`${current.precipitation} mm`} delay={0.3} />
      </div>
    </section>
  );
}
