import Hero from "./Hero";
import StatsGrid from "./StatsGrid";
import { getDashboardStats } from "@/lib/data/stats";
import {
  Activity,
  Trophy,
  Globe,
  Flag,
} from "lucide-react";

export default function Today() {
  const stats = getDashboardStats();
  <p className="text-white mt-6">
  Última maratón: {stats.ultimaMaraton?.nombre}
</p>
  console.log(stats);
  const dashboardStats = [
    {
      label: "Kilómetros",
      value: stats.totalKm.toLocaleString("es-ES", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }),
      icon: Activity,
      color: "orange" as const,
    },
    {
      label: "Carreras",
      value: stats.totalCarreras.toString(),
      icon: Flag,
      color: "blue" as const,
    },
    {
      label: "Países",
      value: stats.totalPaises.toString(),
      icon: Globe,
      color: "green" as const,
    },
    {
      label: "Maratones",
      value: stats.totalMaratones.toString(),
      icon: Trophy,
      color: "purple" as const,
    },
  ];

  return (
    <main className="mx-auto max-w-7xl px-6 py-6">
      <Hero />

      <div className="mt-12">
        <StatsGrid stats={dashboardStats} />
      </div>
    </main>
  );
}