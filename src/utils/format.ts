import type { PressureUnit, TemperatureUnit, WindUnit } from "@/types/weather";

export function formatTemperature(celsius: number, unit: TemperatureUnit, withUnit = true): string {
  const value = unit === "celsius" ? celsius : celsius * (9 / 5) + 32;
  return `${Math.round(value)}${withUnit ? "°" : ""}`;
}

export function formatWind(kmh: number, unit: WindUnit): string {
  const value = unit === "kmh" ? kmh : kmh * 0.621371;
  return `${Math.round(value)} ${unit === "kmh" ? "km/h" : "mph"}`;
}

export function formatPressure(hpa: number, unit: PressureUnit): string {
  const value = unit === "hpa" ? hpa : hpa * 0.750062;
  return `${Math.round(value)} ${unit === "hpa" ? "hPa" : "mmHg"}`;
}

export function formatVisibility(meters: number): string {
  const km = meters / 1000;
  return km >= 10 ? "10+ km" : `${km.toFixed(1)} km`;
}

/**
 * Open-Meteo returns timestamps as local wall-clock time for the requested
 * location (e.g. "2024-06-01T05:23") WITHOUT a UTC offset. If we let the
 * browser's Date constructor parse that string directly it gets interpreted
 * as the *browser's* local time, which silently shifts the displayed time
 * whenever the viewer isn't in the same timezone as the searched city.
 *
 * To avoid that, we parse the string manually and stash the numbers into a
 * "fake UTC" Date. As long as we always render it back out using the UTC
 * timezone, the displayed wall-clock values match exactly what the API
 * intended, no matter where the browser physically is.
 */
export function parseApiLocalTime(iso: string): Date {
  const match = iso.match(/(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2})(?::(\d{2}))?/);
  if (!match) return new Date(iso);
  const [, y, mo, d, h, mi, s] = match;
  return new Date(
    Date.UTC(Number(y), Number(mo) - 1, Number(d), Number(h), Number(mi), s ? Number(s) : 0)
  );
}

/** Returns the current instant re-expressed as a "fake UTC" Date matching the given IANA timezone's wall clock, comparable with parseApiLocalTime results. */
export function nowInTimezone(timezone: string): Date {
  try {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: timezone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    }).formatToParts(new Date());
    const get = (type: string) => Number(parts.find((p) => p.type === type)?.value ?? 0);
    return new Date(Date.UTC(get("year"), get("month") - 1, get("day"), get("hour") % 24, get("minute"), get("second")));
  } catch {
    return new Date();
  }
}

export function formatTime(iso: string): string {
  const date = parseApiLocalTime(iso);
  return date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "UTC",
  });
}

export function formatHour(iso: string): string {
  const date = parseApiLocalTime(iso);
  return date.toLocaleTimeString("en-US", {
    hour: "numeric",
    hour12: true,
    timeZone: "UTC",
  });
}

export function formatDay(iso: string, opts?: { short?: boolean }): string {
  const date = parseApiLocalTime(iso.length <= 10 ? `${iso}T00:00` : iso);
  return date.toLocaleDateString("en-US", { weekday: opts?.short ? "short" : "long", timeZone: "UTC" });
}

export function formatFullDate(iso: string): string {
  const date = parseApiLocalTime(iso);
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function isToday(iso: string, timezone?: string): boolean {
  const today = timezone ? nowInTimezone(timezone) : new Date();
  const date = parseApiLocalTime(iso.length <= 10 ? `${iso}T00:00` : iso);
  return (
    today.getUTCFullYear() === date.getUTCFullYear() &&
    today.getUTCMonth() === date.getUTCMonth() &&
    today.getUTCDate() === date.getUTCDate()
  );
}

export function minutesBetween(a: Date, b: Date): number {
  return Math.round((b.getTime() - a.getTime()) / 60000);
}

export function formatDuration(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h <= 0) return `${m}m`;
  return `${h}h ${m}m`;
}
