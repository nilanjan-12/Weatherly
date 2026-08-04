import { AnimatePresence, motion } from "framer-motion";
import { Moon, Settings2, Sun, SunMoon, X } from "lucide-react";
import { useSettings } from "@/context/SettingsContext";
import type { PressureUnit, TemperatureUnit, ThemeMode, WindUnit } from "@/types/weather";

function OptionGroup<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
}) {
  return (
    <div>
      <p className="mb-2 text-sm font-medium text-slate-500 dark:text-slate-400">{label}</p>
      <div className="grid grid-cols-2 gap-2">
        {options.map((opt) => (
          <button
            key={opt.value}
            onClick={() => onChange(opt.value)}
            className={`rounded-xl border px-3 py-2 text-sm font-medium transition ${
              value === opt.value
                ? "border-blue-500 bg-blue-500 text-white shadow-sm shadow-blue-500/30"
                : "border-slate-200 bg-white text-slate-600 hover:border-blue-300 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function SettingsButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      aria-label="Open settings"
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200/70 bg-white/80 text-slate-500 shadow-sm backdrop-blur-md transition hover:text-blue-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
    >
      <Settings2 className="h-4.5 w-4.5" />
    </button>
  );
}

export function SettingsPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const settings = useSettings();

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 40 }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
            role="dialog"
            aria-label="Settings"
            className="fixed right-0 top-0 z-50 h-full w-full max-w-sm overflow-y-auto border-l border-slate-200 bg-white p-6 shadow-2xl dark:border-white/10 dark:bg-slate-900"
          >
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">Settings</h2>
              <button
                onClick={onClose}
                aria-label="Close settings"
                className="rounded-full p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-white/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-6">
              <OptionGroup<TemperatureUnit>
                label="Temperature Unit"
                value={settings.temperatureUnit}
                onChange={settings.setTemperatureUnit}
                options={[
                  { value: "celsius", label: "°C Celsius" },
                  { value: "fahrenheit", label: "°F Fahrenheit" },
                ]}
              />
              <OptionGroup<WindUnit>
                label="Wind Speed"
                value={settings.windUnit}
                onChange={settings.setWindUnit}
                options={[
                  { value: "kmh", label: "km/h" },
                  { value: "mph", label: "mph" },
                ]}
              />
              <OptionGroup<PressureUnit>
                label="Pressure"
                value={settings.pressureUnit}
                onChange={settings.setPressureUnit}
                options={[
                  { value: "hpa", label: "hPa" },
                  { value: "mmhg", label: "mmHg" },
                ]}
              />
              <div>
                <p className="mb-2 text-sm font-medium text-slate-500 dark:text-slate-400">Theme</p>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { value: "light", label: "Light", icon: Sun },
                      { value: "dark", label: "Dark", icon: Moon },
                      { value: "system", label: "System", icon: SunMoon },
                    ] as { value: ThemeMode; label: string; icon: typeof Sun }[]
                  ).map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => settings.setTheme(opt.value)}
                      className={`flex flex-col items-center gap-1.5 rounded-xl border px-3 py-3 text-xs font-medium transition ${
                        settings.theme === opt.value
                          ? "border-blue-500 bg-blue-500 text-white shadow-sm shadow-blue-500/30"
                          : "border-slate-200 bg-white text-slate-600 hover:border-blue-300 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                      }`}
                    >
                      <opt.icon className="h-4 w-4" />
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <p className="mt-8 text-xs leading-relaxed text-slate-400 dark:text-slate-500">
              Preferences are stored locally in your browser. Weatherly never sends your data anywhere except
              coordinates to the weather API when you use your location.
            </p>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
