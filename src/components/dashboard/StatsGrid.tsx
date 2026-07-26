import StatCard from "./StatCard";

export default function StatsGrid({ stats }: StatsGridProps) {

type StatsGridProps = {
  stats: {
    label: string;
    value: string;
    icon: LucideIcon;
    color: "orange" | "blue" | "green" | "purple";
  }[];
};

return (
  <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
    {stats.map((stat) => (
  <StatCard
  key={stat.label}
  label={stat.label}
  value={stat.value}
  icon={stat.icon}
  color={stat.color}
/>
))}
  </section>
);
}