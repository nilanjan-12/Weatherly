import { createContext, useContext, useEffect, useMemo, type ReactNode } from "react";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import type { GeoLocation, PressureUnit, Settings, TemperatureUnit, ThemeMode, WindUnit } from "@/types/weather";

interface SettingsContextValue extends Settings {
  setTemperatureUnit: (unit: TemperatureUnit) => void;
  setWindUnit: (unit: WindUnit) => void;
  setPressureUnit: (unit: PressureUnit) => void;
  setTheme: (mode: ThemeMode) => void;
  resolvedTheme: "light" | "dark";
  recentSearches: GeoLocation[];
  addRecentSearch: (loc: GeoLocation) => void;
  clearRecentSearches: () => void;
  lastLocation: GeoLocation | null;
  setLastLocation: (loc: GeoLocation | null) => void;
}

const SettingsContext = createContext<SettingsContextValue | null>(null);

function getSystemTheme(): "light" | "dark" {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [temperatureUnit, setTemperatureUnit] = useLocalStorage<TemperatureUnit>("weatherly:tempUnit", "celsius");
  const [windUnit, setWindUnit] = useLocalStorage<WindUnit>("weatherly:windUnit", "kmh");
  const [pressureUnit, setPressureUnit] = useLocalStorage<PressureUnit>("weatherly:pressureUnit", "hpa");
  const [theme, setTheme] = useLocalStorage<ThemeMode>("weatherly:theme", "system");
  const [recentSearches, setRecentSearches] = useLocalStorage<GeoLocation[]>("weatherly:recentSearches", []);
  const [lastLocation, setLastLocation] = useLocalStorage<GeoLocation | null>("weatherly:lastLocation", null);

  const resolvedTheme = useMemo<"light" | "dark">(() => {
    if (theme === "system") return getSystemTheme();
    return theme;
  }, [theme]);

  useEffect(() => {
    const root = document.documentElement;
    if (resolvedTheme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [resolvedTheme]);

  useEffect(() => {
    if (theme !== "system") return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = () => {
      document.documentElement.classList.toggle("dark", mq.matches);
    };
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, [theme]);

  const addRecentSearch = (loc: GeoLocation) => {
    setRecentSearches((prev) => {
      const filtered = prev.filter((p) => p.id !== loc.id);
      return [loc, ...filtered].slice(0, 6);
    });
  };

  const clearRecentSearches = () => setRecentSearches([]);

  const value: SettingsContextValue = {
    temperatureUnit,
    windUnit,
    pressureUnit,
    theme,
    setTemperatureUnit,
    setWindUnit,
    setPressureUnit,
    setTheme,
    resolvedTheme,
    recentSearches,
    addRecentSearch,
    clearRecentSearches,
    lastLocation,
    setLastLocation,
  };

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error("useSettings must be used within SettingsProvider");
  return ctx;
}
