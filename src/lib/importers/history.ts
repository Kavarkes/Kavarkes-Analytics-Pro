import { Activity } from "./types";
import Papa from "papaparse";

function toNumber(value: string | undefined): number {
  if (!value) return 0;

  return Number(
    value
      .replace(/\./g, "")
      .replace(",", ".")
  );
}

export function importHistory(csv: string): Activity[] {

  const lineas = csv
    .split(/\r?\n/)
    .filter(linea => linea.trim() !== "");

  if (lineas.length < 2) {
    return [];
  }

  const headers = Papa.parse<string>(lineas[0]).data[0];

  const activities: Activity[] = [];

  for (let i = 1; i < lineas.length; i++) {

    let linea = lineas[i];

    if (
      linea.startsWith('"') &&
      linea.endsWith('"')
    ) {
      linea = linea.slice(1, -1);
    }

    linea = linea.replace(/""/g, '"');

    const values = Papa.parse<string>(linea).data[0];

    if (!values || values.length !== headers.length) {
      continue;
    }

    const row = Object.fromEntries(
      headers.map((header, index) => [
        header,
        values[index],
      ])
    ) as Record<string, string>;

    if (row["Tipo de actividad"] !== "Carrera") {
      continue;
    }

    const actividad: Activity = {

      fecha: row["Fecha"].split(" ")[0],

      fechaHora: row["Fecha"],

      deporte: "running",

      distanciaKm: toNumber(
        row["Distancia"]
      ),

      tiempoSegundos: 0,

      ritmoMedio: 0,

      calorias: toNumber(
        row["Calorías"]
      ),

      fcMedia: toNumber(
        row["Frecuencia cardiaca media"]
      ),

      fcMaxima: toNumber(
        row["FC máxima"]
      ),

    };

    activities.push(actividad);

  }

  return activities;

}