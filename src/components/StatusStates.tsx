import { motion } from "framer-motion";
import { AlertTriangle, CloudOff, MapPin, RefreshCw } from "lucide-react";

export function CardSkeleton({ className = "" }: { className?: string }) {
  return (
    <div className={`animate-pulse rounded-3xl bg-white/60 p-6 dark:bg-white/5 ${className}`}>
      <div className="mb-4 h-4 w-1/3 rounded-full bg-slate-200 dark:bg-white/10" />
      <div className="h-10 w-2/3 rounded-full bg-slate-200 dark:bg-white/10" />
      <div className="mt-4 h-3 w-1/2 rounded-full bg-slate-200 dark:bg-white/10" />
    </div>
  );
}

export function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      <CardSkeleton className="h-64" />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <CardSkeleton className="h-40 lg:col-span-2" />
        <CardSkeleton className="h-40" />
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <CardSkeleton key={i} className="h-28" />
        ))}
      </div>
    </div>
  );
}

export function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto flex max-w-md flex-col items-center gap-4 rounded-3xl border border-red-200/60 bg-red-50/80 p-10 text-center dark:border-red-500/20 dark:bg-red-500/10"
    >
      <AlertTriangle className="h-10 w-10 text-red-500" />
      <p className="text-base font-medium text-red-700 dark:text-red-300">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="inline-flex items-center gap-2 rounded-full bg-red-500 px-5 py-2 text-sm font-semibold text-white transition hover:bg-red-600"
        >
          <RefreshCw className="h-4 w-4" /> Try again
        </button>
      )}
    </motion.div>
  );
}

export function OfflineState() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-4 rounded-3xl border border-slate-200 bg-white/80 p-10 text-center dark:border-white/10 dark:bg-white/5">
      <CloudOff className="h-10 w-10 text-slate-400" />
      <p className="text-base font-medium text-slate-600 dark:text-slate-300">
        You're offline. Showing the last cached weather data.
      </p>
    </div>
  );
}

export function EmptyState({ onLocate }: { onLocate: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto flex max-w-lg flex-col items-center gap-5 rounded-3xl border border-slate-200 bg-white/80 p-12 text-center shadow-sm dark:border-white/10 dark:bg-white/5"
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400 to-blue-600 shadow-lg shadow-sky-500/30">
        <MapPin className="h-8 w-8 text-white" />
      </div>
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Find your weather</h2>
        <p className="mt-1 text-slate-500 dark:text-slate-400">
          Search for a city above or use your current location to get started.
        </p>
      </div>
      <button
        onClick={onLocate}
        className="inline-flex items-center gap-2 rounded-full bg-blue-500 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/30 transition hover:bg-blue-600"
      >
        <MapPin className="h-4 w-4" /> Use current location
      </button>
    </motion.div>
  );
}
