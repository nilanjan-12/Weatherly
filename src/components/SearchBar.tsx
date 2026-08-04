import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, MapPin, Loader2, X, Clock } from "lucide-react";
import { useCitySearchQuery } from "@/hooks/useWeatherData";
import { useSettings } from "@/context/SettingsContext";
import type { GeoLocation } from "@/types/weather";

interface SearchBarProps {
  onSelect: (loc: GeoLocation) => void;
  onLocate: () => void;
  locating: boolean;
}

export function SearchBar({ onSelect, onLocate, locating }: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [debounced, setDebounced] = useState("");
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const { recentSearches, clearRecentSearches } = useSettings();

  useEffect(() => {
    const t = setTimeout(() => setDebounced(query), 300);
    return () => clearTimeout(t);
  }, [query]);

  const { data: results, isFetching } = useCitySearchQuery(debounced);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const handleSelect = (loc: GeoLocation) => {
    onSelect(loc);
    setQuery("");
    setDebounced("");
    setOpen(false);
  };

  const showRecent = open && !query && recentSearches.length > 0;
  const showResults = open && query.length > 1;

  return (
    <div ref={containerRef} className="relative w-full max-w-md">
      <div className="flex items-center gap-2 rounded-full border border-slate-200/70 bg-white/80 px-4 py-2.5 shadow-sm backdrop-blur-md transition focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-100 dark:border-white/10 dark:bg-white/5 dark:focus-within:ring-blue-500/20">
        <Search className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setOpen(true)}
          placeholder="Search for a city..."
          aria-label="Search for a city"
          className="w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400 dark:text-white dark:placeholder:text-slate-500"
        />
        {query && (
          <button aria-label="Clear search" onClick={() => setQuery("")} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
            <X className="h-4 w-4" />
          </button>
        )}
        <button
          onClick={onLocate}
          aria-label="Use current location"
          className="flex shrink-0 items-center justify-center rounded-full bg-blue-50 p-1.5 text-blue-500 transition hover:bg-blue-100 dark:bg-blue-500/10 dark:text-blue-300 dark:hover:bg-blue-500/20"
        >
          {locating ? <Loader2 className="h-4 w-4 animate-spin" /> : <MapPin className="h-4 w-4" />}
        </button>
      </div>

      <AnimatePresence>
        {(showRecent || showResults) && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="absolute left-0 right-0 top-full z-30 mt-2 max-h-80 overflow-y-auto rounded-2xl border border-slate-200/70 bg-white/95 p-2 shadow-xl backdrop-blur-md dark:border-white/10 dark:bg-slate-900/95"
          >
            {showRecent && (
              <div>
                <div className="flex items-center justify-between px-3 py-1.5">
                  <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">Recent</span>
                  <button onClick={clearRecentSearches} className="text-xs text-blue-500 hover:underline">
                    Clear
                  </button>
                </div>
                {recentSearches.map((loc) => (
                  <button
                    key={loc.id}
                    onClick={() => handleSelect(loc)}
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm hover:bg-slate-100 dark:hover:bg-white/10"
                  >
                    <Clock className="h-4 w-4 text-slate-400" />
                    <span className="text-slate-700 dark:text-slate-200">
                      {loc.name}
                      {loc.admin1 ? `, ${loc.admin1}` : ""} {loc.country ? `· ${loc.country}` : ""}
                    </span>
                  </button>
                ))}
              </div>
            )}

            {showResults && (
              <div>
                {isFetching && (
                  <div className="flex items-center gap-2 px-3 py-3 text-sm text-slate-400">
                    <Loader2 className="h-4 w-4 animate-spin" /> Searching...
                  </div>
                )}
                {!isFetching && results && results.length === 0 && (
                  <p className="px-3 py-3 text-sm text-slate-400">No location found.</p>
                )}
                {!isFetching &&
                  results?.map((loc) => (
                    <button
                      key={loc.id}
                      onClick={() => handleSelect(loc)}
                      className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm hover:bg-slate-100 dark:hover:bg-white/10"
                    >
                      <MapPin className="h-4 w-4 text-blue-400" />
                      <span className="text-slate-700 dark:text-slate-200">
                        {loc.name}
                        {loc.admin1 ? `, ${loc.admin1}` : ""} {loc.country ? `· ${loc.country}` : ""}
                      </span>
                    </button>
                  ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
