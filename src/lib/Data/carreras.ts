import fs from "fs";
import path from "path";

export type CarrerasStats = {
  totalCarreras: number;
  totalPaises: number;
};

export function getCarrerasStats(): CarrerasStats {
  const filePath = path.join(
    process.cwd(),
    "Archivos CSV",
    "Liga Internet Carreras Totales UTF8.csv"
  );

  const csv = fs.readFileSync(filePath, "utf8");

    const lines = csv
    .split(/\r\n|\n|\r/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  // Elimina la cabecera
  const dataLines = lines.slice(1);

  const carreras: string[][] = [];

  for (const line of dataLines) {
    const columns = line.split(";");

    // Ignorar líneas vacías como ";;;;;;;;;"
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

  console.log("Número de líneas:", lines.length);
console.log("Primera línea de datos:", dataLines[0]);
console.log("Columnas:", dataLines[0]?.split(";"));

  return {
    totalCarreras: carreras.length,
    totalPaises: paises.size,
  };
}