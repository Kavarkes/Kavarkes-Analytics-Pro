import { getGarminStats } from "./garmin";
import { getCarrerasStats, getCiudadesStats, type CiudadStats } from "./carreras";
import { getMaratonesStats, type Maraton } from "./maratones";

export type DashboardStats = {
  totalKm: number;
  totalCarreras: number;
  totalMaratones: number;
  totalPaises: number;
  totalCiudades: number;
  ciudades: CiudadStats[];
  ultimaMaraton?: Maraton;
};

export function getDashboardStats(): DashboardStats {

  const garmin = getGarminStats();
  const carreras = getCarrerasStats();
  const maratones = getMaratonesStats();
  const ciudades = getCiudadesStats();

  return {
  totalKm: garmin.totalKm,
  totalCarreras: carreras.totalCarreras,
  totalMaratones: maratones.totalMaratones,
  totalPaises: carreras.totalPaises,
  totalCiudades: carreras.totalCiudades,
  ciudades,
  ultimaMaraton: maratones.maratones.at(-1),
  
};
  };
