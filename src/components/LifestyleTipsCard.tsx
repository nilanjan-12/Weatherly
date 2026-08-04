import { motion } from "framer-motion";
import type { LifestyleTip } from "@/utils/lifestyleTips";

const severityStyles: Record<LifestyleTip["severity"], string> = {
  info: "bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-300",
  warning: "bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-300",
  danger: "bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-300",
};

export function LifestyleTipsCard({ tips }: { tips: LifestyleTip[] }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5 }}
      className="rounded-3xl border border-slate-200/60 bg-white/70 p-5 shadow-sm backdrop-blur-md dark:border-white/5 dark:bg-white/5"
    >
      <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
        Lifestyle Tips
      </h2>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {tips.map((tip, i) => (
          <motion.div
            key={tip.id}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: i * 0.05 }}
            className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-white/60 p-3.5 dark:border-white/5 dark:bg-white/5"
          >
            <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${severityStyles[tip.severity]}`}>
              <tip.icon className="h-4.5 w-4.5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-slate-800 dark:text-white">{tip.title}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{tip.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
