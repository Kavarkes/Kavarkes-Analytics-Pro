import { Activity } from "./types";
import Papa from "papaparse";


export function importHistory(csv: string): Activity[] {

    const csvLimpio = csv
        .split("\n")
        .map((linea, index) => {

            if (index === 0) {
                return linea.replace(/^"|"$/g, "");
            }

            return linea.replace(/^"|"$/g, "");

    })
    .join("\n");


console.log(
  "TOTAL LINEAS CSV:",
  csv.split("\n").length
);

  const resultado = Papa.parse(csvLimpio, {
    header: true,
    skipEmptyLines: true,
  });


  const activities: Activity[] = [];


  for (const row of resultado.data as any[]) {


    const tipo = String(
      row["Tipo de actividad"] ?? ""
    )
      .replace(/"/g, "")
      .trim();


    if (tipo !== "Carrera") {
      continue;
    }


    const distanciaKm = Number(
      String(row["Distancia"] ?? "0")
        .replace(",", ".")
    );


    const fechaHora = String(
      row["Fecha"] ?? ""
    );


    const actividad: Activity = {

      fecha: fechaHora.split(" ")[0],

      fechaHora,

      deporte: "running",

      distanciaKm,

      tiempoSegundos: 0,

      ritmoMedio: 0,

      calorias: Number(
        row["Calorías"] ?? 0
      ),

      fcMedia: Number(
        row["Frecuencia cardiaca media"] ?? 0
      ),

      fcMaxima: Number(
        row["FC máxima"] ?? 0
      ),

    };


    activities.push(actividad);

  }


  console.log(
    "TOTAL CARRERAS IMPORTADAS:",
    activities.length
  );


  console.log(
    "PRIMERA ACTIVIDAD:",
    activities[0]
  );


  return activities;

}