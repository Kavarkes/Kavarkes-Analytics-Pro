import fs from "fs";
import path from "path";

export type Maraton = {
  fecha: Date;
  nombre: string;
  olimpico: string;
  tiempo: string;
  ritmo: string;
  posicion: string;
  total: string;
  porcentaje: string;
};

export type MaratonesStats = {
  totalMaratones: number;
  maratones: Maraton[];
};

function parseFecha(fecha: string): Date {
  const [dia, mes, anio] = fecha.split("/");

  const year =
    Number(anio) < 50
      ? 2000 + Number(anio)
      : 1900 + Number(anio);

  return new Date(year, Number(mes) - 1, Number(dia));
}

export function getMaratonesStats(): MaratonesStats {
  const filePath = path.join(
    process.cwd(),
    "data",
    "csv",
    "marathons",
    "Liga Internet Maratones UTF8.csv"
  );

  const fileContent = fs.readFileSync(filePath, "utf8");

  const maratones: Maraton[] = fileContent
    .split("\n")
    .map((line) => line.trim())
    .filter(
      (line) =>
        line &&
        !line.startsWith("FECHA;") &&
        line !== ";;;;;;;"
    )
    .map((line) => {
      const [
        fecha,
        nombre,
        olimpico,
        tiempo,
        ritmo,
        posicion,
        total,
        porcentaje,
      ] = line.split(";");

      return {
        fecha: parseFecha(fecha),
        nombre,
        olimpico,
        tiempo,
        ritmo,
        posicion,
        total,
        porcentaje,
      };
    });

  return {
    totalMaratones: maratones.length,
    maratones,
  };
}