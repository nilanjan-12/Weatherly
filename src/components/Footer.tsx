export function Footer() {
  return (
    <footer className="mx-auto mt-10 max-w-6xl px-4 pb-10 pt-6 text-center text-xs text-slate-400 dark:text-slate-500 sm:px-6">
      <p>
        Weather data provided by{" "}
        <a href="https://open-meteo.com" target="_blank" rel="noreferrer" className="underline hover:text-blue-500">
          Open-Meteo
        </a>
        . Location lookups by Open-Meteo Geocoding &amp; OpenStreetMap Nominatim.
      </p>
      <p className="mt-1">Built with React, Tailwind CSS &amp; Framer Motion — no API keys, no accounts, no cost.</p>
    </footer>
  );
}
