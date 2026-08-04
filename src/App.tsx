import { useEffect, useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AnimatePresence, motion } from "framer-motion";
import { SettingsProvider, useSettings } from "@/context/SettingsContext";
import { useAirQualityQuery, useWeatherQuery } from "@/hooks/useWeatherData";
import { useGeolocation } from "@/hooks/useGeolocation";
import { Navbar } from "@/components/Navbar";
import { SettingsPanel } from "@/components/SettingsPanel";
import { CurrentWeatherCard } from "@/components/CurrentWeatherCard";
import { HourlyForecastRow } from "@/components/HourlyForecastRow";
import { DailyForecastList } from "@/components/DailyForecastList";
import { MetricsGrid } from "@/components/MetricsGrid";
import { AqiCard } from "@/components/AqiCard";
import { SunPathCard } from "@/components/SunPathCard";
import { LifestyleTipsCard } from "@/components/LifestyleTipsCard";
import { Footer } from "@/components/Footer";
import { DashboardSkeleton, EmptyState, ErrorState, OfflineState } from "@/components/StatusStates";
import { getLifestyleTips } from "@/utils/lifestyleTips";
import type { GeoLocation } from "@/types/weather";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function Dashboard() {
  const { lastLocation, setLastLocation, addRecentSearch } = useSettings();
  const [location, setLocation] = useState<GeoLocation | null>(lastLocation);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const { locate, loading: locating, error: geoError, setError: setGeoError } = useGeolocation();

  const weatherQuery = useWeatherQuery(location);
  const aqiQuery = useAirQualityQuery(location);

  useEffect(() => {
    const goOnline = () => setIsOnline(true);
    const goOffline = () => setIsOnline(false);
    window.addEventListener("online", goOnline);
    window.addEventListener("offline", goOffline);
    return () => {
      window.removeEventListener("online", goOnline);
      window.removeEventListener("offline", goOffline);
    };
  }, []);

  useEffect(() => {
    if (!lastLocation) {
      locate().then((loc) => {
        if (loc) selectLocation(loc, false);
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function selectLocation(loc: GeoLocation, remember = true) {
    setLocation(loc);
    setLastLocation(loc);
    if (remember) addRecentSearch(loc);
  }

  async function handleLocate() {
    setGeoError(null);
    const loc = await locate();
    if (loc) selectLocation(loc, true);
  }

  const showEmpty = !location && !locating;
  const isLoading = !!location && (weatherQuery.isLoading || aqiQuery.isLoading);
  const hasCriticalError = !!location && weatherQuery.isError && !weatherQuery.data;

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 via-white to-slate-50 text-slate-900 transition-colors duration-300 dark:from-slate-950 dark:via-slate-950 dark:to-slate-900 dark:text-slate-100">
      <Navbar onSelect={(loc) => selectLocation(loc)} onLocate={handleLocate} locating={locating} onOpenSettings={() => setSettingsOpen(true)} />
      <SettingsPanel open={settingsOpen} onClose={() => setSettingsOpen(false)} />

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        {!isOnline && <OfflineState />}

        {geoError && !location && (
          <div className="mb-4">
            <ErrorState message={geoError} />
          </div>
        )}

        {showEmpty && isOnline && <EmptyState onLocate={handleLocate} />}

        {location && isLoading && <DashboardSkeleton />}

        {location && hasCriticalError && (
          <ErrorState
            message={weatherQuery.error instanceof Error ? weatherQuery.error.message : "Something went wrong."}
            onRetry={() => weatherQuery.refetch()}
          />
        )}

        <AnimatePresence mode="wait">
          {location && weatherQuery.data && !isLoading && (
            <motion.div
              key={location.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <CurrentWeatherCard
                current={weatherQuery.data.current}
                location={location}
                tempMax={weatherQuery.data.tempMaxToday}
                tempMin={weatherQuery.data.tempMinToday}
              />

              <HourlyForecastRow hourly={weatherQuery.data.hourly} />

              <MetricsGrid current={weatherQuery.data.current} />

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {aqiQuery.data ? (
                  <AqiCard aqi={aqiQuery.data} />
                ) : (
                  <div className="rounded-3xl border border-slate-200/60 bg-white/70 p-5 text-sm text-slate-400 shadow-sm dark:border-white/5 dark:bg-white/5">
                    Air quality data unavailable right now.
                  </div>
                )}
                <SunPathCard
                  sunrise={weatherQuery.data.todaySunrise}
                  sunset={weatherQuery.data.todaySunset}
                  timezone={weatherQuery.data.timezone}
                />
              </div>

              <LifestyleTipsCard
                tips={getLifestyleTips(weatherQuery.data.current, aqiQuery.data, weatherQuery.data.hourly)}
              />

              <DailyForecastList daily={weatherQuery.data.daily} timezone={weatherQuery.data.timezone} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <SettingsProvider>
        <Dashboard />
      </SettingsProvider>
    </QueryClientProvider>
  );
}
