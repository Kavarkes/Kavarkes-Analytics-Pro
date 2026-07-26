import { getGarminStats } from "./garmin";
import { getCarrerasStats } from "./carreras";
import { getMaratonesStats, type Maraton } from "./maratones";

export type DashboardStats = {
  totalKm: number;
  totalCarreras: number;
  totalMaratones: number;
  totalPaises: number;
  ultimaMaraton?: Maraton;
};

export function getDashboardStats(): DashboardStats {

  const garmin = getGarminStats();
  const carreras = getCarrerasStats();
  const maratones = getMaratonesStats();

  return {
  totalKm: garmin.totalKm,
  totalCarreras: carreras.totalCarreras,
  totalMaratones: maratones.totalMaratones,
  totalPaises: carreras.totalPaises,
  ultimaMaraton: maratones.maratones.at(-1),
};
  };
