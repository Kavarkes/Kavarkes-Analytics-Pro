import { Activity } from "./types";

function extractValue(xml: string, tag: string): string | null {
  const regex = new RegExp(`<${tag}[^>]*>(.*?)</${tag}>`);
  const match = xml.match(regex);

  return match ? match[1] : null;
}

function extractValues(xml: string, tag: string): number[] {
  const regex = new RegExp(`<${tag}[^>]*>(.*?)</${tag}>`, "g");

  return [...xml.matchAll(regex)]
    .map(match => Number(match[1]));
}

function extractLaps(xml: string): string[] {
  return [...xml.matchAll(/<Lap[\s\S]*?<\/Lap>/g)]
    .map(match => match[0]);
}

export function importTCX(xml: string): Activity {

  console.log(
    "LAPS ENCONTRADOS:",
    (xml.match(/<Lap/g) || []).length
  );

  const fechaRaw = extractValue(xml, "Time");

  const laps = extractLaps(xml);

  console.log(
  "PRIMER LAP:",
  laps[0]
);

  const distancias = laps.map(lap =>
  extractValues(lap, "DistanceMeters")[0]
);

  const tiempos = laps.flatMap(lap =>
    extractValues(lap, "TotalTimeSeconds")
  );

  const distanciaMetros =
    distancias.reduce((a, b) => a + b, 0);

  const tiempoSegundos =
    tiempos.reduce((a, b) => a + b, 0);

  const caloriasRaw = extractValue(xml, "Calories");

  if (!fechaRaw || distancias.length === 0 || tiempos.length === 0) {
    throw new Error("TCX incompleto");
  }

  const distanciaKm =
    distanciaMetros / 1000;

  const ritmoMedio =
    tiempoSegundos / distanciaKm;

    console.log(
  "RITMO KAP:",
  Math.floor(ritmoMedio / 60),
  ":",
  Math.round(ritmoMedio % 60)
);


  return {
    fecha: fechaRaw.split("T")[0],
    deporte: "running",

    distanciaKm,
    tiempoSegundos,
    ritmoMedio,

    calorias: Number(caloriasRaw ?? 0),
  };
}