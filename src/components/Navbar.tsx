import { CloudSun } from "lucide-react";
import { SearchBar } from "@/components/SearchBar";
import { SettingsButton } from "@/components/SettingsPanel";
import type { GeoLocation } from "@/types/weather";

interface NavbarProps {
  onSelect: (loc: GeoLocation) => void;
  onLocate: () => void;
  locating: boolean;
  onOpenSettings: () => void;
}

export function Navbar({ onSelect, onLocate, locating, onOpenSettings }: NavbarProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/60 bg-white/70 backdrop-blur-xl dark:border-white/5 dark:bg-slate-950/70">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-4 px-4 py-3.5 sm:px-6">
        <a href="/" className="flex shrink-0 items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400 to-blue-600 shadow-md shadow-blue-500/30">
            <CloudSun className="h-5 w-5 text-white" />
          </div>
          <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">Weatherly</span>
        </a>

        <div className="order-3 w-full sm:order-2 sm:ml-auto sm:w-auto sm:flex-1 sm:max-w-md">
          <SearchBar onSelect={onSelect} onLocate={onLocate} locating={locating} />
        </div>

        <div className="order-2 ml-auto sm:order-3 sm:ml-0">
          <SettingsButton onClick={onOpenSettings} />
        </div>
      </div>
    </header>
  );
}
