import { motion } from "framer-motion";
import { Sunrise, Sunset } from "lucide-react";
import { formatDuration, formatTime, minutesBetween, nowInTimezone, parseApiLocalTime } from "@/utils/format";

interface SunPathCardProps {
  sunrise: string;
  sunset: string;
  timezone: string;
}

export function SunPathCard({ sunrise, sunset, timezone }: SunPathCardProps) {
  const now = nowInTimezone(timezone);
  const sunriseDate = parseApiLocalTime(sunrise);
  const sunsetDate = parseApiLocalTime(sunset);
  const totalDaylight = minutesBetween(sunriseDate, sunsetDate);
  const elapsed = minutesBetween(sunriseDate, now);
  const progress = Math.min(1, Math.max(0, elapsed / Math.max(totalDaylight, 1)));
  const isDaytime = now >= sunriseDate && now <= sunsetDate;
  const remaining = isDaytime ? Math.max(totalDaylight - elapsed, 0) : 0;

  const angle = Math.PI * (1 - progress);
  const cx = 100;
  const cy = 90;
  const r = 78;
  const sunX = cx - r * Math.cos(angle);
  const sunY = cy - r * Math.sin(angle);

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5 }}
      className="rounded-3xl border border-slate-200/60 bg-white/70 p-5 shadow-sm backdrop-blur-md dark:border-white/5 dark:bg-white/5"
    >
      <h2 className="mb-1 text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
        Sunrise &amp; Sunset
      </h2>
      {isDaytime && (
        <p className="text-xs text-slate-400">{formatDuration(remaining)} of daylight remaining</p>
      )}

      <div className="relative mt-2 flex justify-center">
        <svg viewBox="0 0 200 100" className="w-full max-w-[220px]">
          <path d="M 22 90 A 78 78 0 0 1 178 90" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="4 5" className="text-slate-200 dark:text-white/10" />
          {isDaytime && (
            <motion.circle
              cx={sunX}
              cy={sunY}
              r="7"
              className="fill-amber-400"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
            />
          )}
          <circle cx="22" cy="90" r="3" className="fill-slate-300 dark:fill-white/30" />
          <circle cx="178" cy="90" r="3" className="fill-slate-300 dark:fill-white/30" />
        </svg>
      </div>

      <div className="mt-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sunrise className="h-5 w-5 text-amber-400" />
          <div>
            <p className="text-xs text-slate-400">Sunrise</p>
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">{formatTime(sunrise)}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="text-right">
            <p className="text-xs text-slate-400">Sunset</p>
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">{formatTime(sunset)}</p>
          </div>
          <Sunset className="h-5 w-5 text-orange-500" />
        </div>
      </div>
    </motion.section>
  );
}
