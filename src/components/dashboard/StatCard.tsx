import { LucideIcon } from "lucide-react";

type StatCardProps = {
  label: string;
  value: string;
  icon: LucideIcon;
  color: "orange" | "blue" | "green" | "purple";
};

const colorStyles = {
  orange: {
    icon: "text-orange-500",
    border: "group-hover:border-orange-500",
    glow: "group-hover:shadow-orange-500/30",
    card: "hover:border-orange-500/60 hover:shadow-orange-500/20",
  },
  blue: {
    icon: "text-sky-500",
    border: "group-hover:border-sky-500",
    glow: "group-hover:shadow-sky-500/30",
    card: "hover:border-sky-500/60 hover:shadow-sky-500/20",
  },
  green: {
    icon: "text-emerald-500",
    border: "group-hover:border-emerald-500",
    glow: "group-hover:shadow-emerald-500/30",
    card: "hover:border-emerald-500/60 hover:shadow-emerald-500/20",
  },
  purple: {
    icon: "text-violet-500",
    border: "group-hover:border-violet-500",
    glow: "group-hover:shadow-violet-500/30",
    card: "hover:border-violet-500/50 hover:shadow-violet-500/30",
  },
  rose: {
  card: "hover:border-rose-600/60 hover:shadow-rose-600/20",
  border: "group-hover:border-rose-600",
  icon: "text-rose-600",
  glow: "group-hover:shadow-rose-500/30",
},
} as const;

export default function StatCard({
  label,
  value,
  icon: Icon,
  color,
}: StatCardProps) {

const styles = colorStyles[color];

  return (
    <div
      className={`
        group
        rounded-3xl
        border
        border-zinc-800
        bg-gradient-to-b
        from-zinc-800/90
        to-zinc-900
        backdrop-blur-md
        p-6
        shadow-lg
        shadow-black/20
        transition-all
        duration-300
        hover:-translate-y-1
        hover:shadow-xl
        ${styles.card}
      `}
    >
      <div
        className={`
          mb-6
          flex
          h-12
          w-12
          items-center
          justify-center
          rounded-xl
          border
          border-zinc-700
          bg-zinc-800/80
          transition-all
          duration-300
          group-hover:scale-110
          group-hover:shadow-lg
          ${styles.border}
          ${styles.glow}
          
        `}
      >
        <Icon
  size={24}
  className={styles.icon}
/>
      </div>

      <p className="text-sm text-zinc-400">{label}</p>

      <h3 className="mt-2 text-3xl font-bold tracking-tight text-white">
        {value}
      </h3>
    </div>
  );
}