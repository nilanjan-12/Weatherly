import { motion } from "framer-motion";
import { getAqiCategory, aqiPercent } from "@/utils/aqi";
import type { AirQuality } from "@/types/weather";

export function AqiCard({ aqi }: { aqi: AirQuality }) {
  const category = getAqiCategory(aqi.usAqi);
  const pct = aqiPercent(aqi.usAqi);

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5 }}
      className="flex flex-col rounded-3xl border border-slate-200/60 bg-white/70 p-5 shadow-sm backdrop-blur-md dark:border-white/5 dark:bg-white/5"
    >
      <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
        Air Quality
      </h2>

      <div className="flex items-center gap-4">
        <div>
          <p className="text-4xl font-bold text-slate-800 dark:text-white">{Math.round(aqi.usAqi)}</p>
          <p className={`text-sm font-semibold ${category.textColor}`}>{category.label}</p>
        </div>
        <div className="ml-auto h-2.5 flex-1 max-w-[140px] overflow-hidden rounded-full bg-slate-100 dark:bg-white/10">
          <motion.div
            className={`h-full rounded-full ${category.bg}`}
            initial={{ width: 0 }}
            whileInView={{ width: `${pct}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
        </div>
      </div>

      <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">{category.description}</p>

      <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4 dark:border-white/5">
        <div>
          <p className="text-xs text-slate-400">PM2.5</p>
          <p className="text-base font-semibold text-slate-700 dark:text-slate-200">{aqi.pm25.toFixed(1)} µg/m³</p>
        </div>
        <div>
          <p className="text-xs text-slate-400">PM10</p>
          <p className="text-base font-semibold text-slate-700 dark:text-slate-200">{aqi.pm10.toFixed(1)} µg/m³</p>
        </div>
        <div>
          <p className="text-xs text-slate-400">Ozone (O₃)</p>
          <p className="text-base font-semibold text-slate-700 dark:text-slate-200">{aqi.ozone.toFixed(0)} µg/m³</p>
        </div>
        <div>
          <p className="text-xs text-slate-400">NO₂</p>
          <p className="text-base font-semibold text-slate-700 dark:text-slate-200">{aqi.nitrogenDioxide.toFixed(0)} µg/m³</p>
        </div>
      </div>
    </motion.section>
  );
}
