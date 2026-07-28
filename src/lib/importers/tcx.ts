import { Activity } from "./types";

export function importTCX(xml: string): Activity {
  const activityMatch = xml.match(/<Activity[\s\S]*?<\/Activity>/);

  if (!activityMatch) {
    throw new Error("No se encontró ninguna actividad en el TCX.");
  }

  console.log("Actividad encontrada ✅");

  throw new Error("Siguiente paso: extraer datos");
}