import Hero from "./Hero";
import StatsGrid from "./StatsGrid";
import WorldFootprint from "./WorldFootprint";
import { getDashboardStats } from "@/lib/Data/stats";
import {
  Activity,
  Trophy,
  Globe,
  Flag,
} from "lucide-react";

export default function Today() {
  const stats = getDashboardStats();

  console.log("CIUDADES KAP:", stats.ciudades.slice(0, 5));

  console.log(stats);
  const dashboardStats = [
    {
      label: "Kilómetros",
      value: Math.round(stats.totalKm).toLocaleString("es-ES"),
      icon: Activity,
      color: "orange" as const,
    },
    {
      label: "Carreras",
      value: stats.totalCarreras.toString(),
      icon: Flag,
      color: "rose" as const,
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

<p className="text-white mt-2">
  Última maratón: {stats.ultimaMaraton?.nombre}
</p>

      <div className="mt-6">
        <StatsGrid stats={dashboardStats} />
      </div>
      <div className="mt-12">
  <WorldFootprint />
</div>
    </main>
  );
}