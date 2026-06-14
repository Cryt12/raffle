import { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

interface StatCardProps {
  label: string;
  value: string;
  detail?: string;
  icon: LucideIcon;
  accent?: "gold" | "aqua" | "coral";
}

const accentClasses = {
  gold: "text-gold-400",
  aqua: "text-aqua",
  coral: "text-coral",
};

export const StatCard = ({ label, value, detail, icon: Icon, accent = "gold" }: StatCardProps) => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="panel p-5 sm:p-6"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">{label}</p>
          <p className="mt-4 text-3xl font-black text-slate-100 sm:text-4xl">{value}</p>
        </div>
        <Icon className={`h-6 w-6 ${accentClasses[accent]}`} />
      </div>
      {detail ? <p className="mt-3 text-sm text-slate-400">{detail}</p> : null}
    </motion.section>
  );
};
