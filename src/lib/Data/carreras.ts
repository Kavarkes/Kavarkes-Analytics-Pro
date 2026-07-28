import fs from "fs";
import path from "path";

export type CarrerasStats = {
  totalCarreras: number;
  totalPaises: number;
  totalCiudades: number;
};
export type CiudadStats = {
  ciudad: string;
  pais: string;
  carreras: number;
};

export function getCarrerasStats(): CarrerasStats {
  const filePath = path.join(
    process.cwd(),
    "data",
    "csv",
    "races",
    "Liga Internet Carreras Totales UTF8.csv"
  );

  const csv = fs.readFileSync(filePath, "utf8");

  const lines = csv
    .split(/\r\n|\n|\r/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  const dataLines = lines.slice(1);

  const carreras: string[][] = [];

  for (const line of dataLines) {
    const columns = line.split(";");

    if (columns.length < 10) continue;

    if (
      columns[2].trim() === "" ||
      columns[3].trim() === "" ||
      columns[8].trim() === ""
    ) {
      continue;
    }

    carreras.push(columns);
  }

  const paises = new Set(
    carreras.map((columns) => columns[8].trim())
  );

  const ciudades = new Set(
    carreras.map((columns) => columns[7].trim())
  );

  return {
    totalCarreras: carreras.length,
    totalPaises: paises.size,
    totalCiudades: ciudades.size,
  };
}

export function getCiudadesStats(): CiudadStats[] {
  const filePath = path.join(
    process.cwd(),
    "data",
    "csv",
    "races",
    "Liga Internet Carreras Totales UTF8.csv"
  );

  const csv = fs.readFileSync(filePath, "utf8");

  const lines = csv
    .split(/\r\n|\n|\r/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  const dataLines = lines.slice(1);

  const ciudades = new Map<string, CiudadStats>();

  for (const line of dataLines) {
    const columns = line.split(";");

    if (columns.length < 10) continue;

    const ciudad = columns[7]?.trim();
    const pais = columns[8]?.trim();

    if (!ciudad || !pais) continue;

    const key = `${ciudad}-${pais}`;

    if (ciudades.has(key)) {
      ciudades.get(key)!.carreras++;
    } else {
      ciudades.set(key, {
        ciudad,
        pais,
        carreras: 1,
      });
    }
  }

  const resultado = Array.from(ciudades.values());

console.log("Primeras ciudades:", resultado.slice(0, 10));

return resultado;
}
 