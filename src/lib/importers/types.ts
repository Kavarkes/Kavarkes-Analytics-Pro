export type Activity = {
  fecha: string;
  fechaHora: string;
  deporte: "running";

  distanciaKm: number;
  tiempoSegundos: number;
  ritmoMedio: number;

  calorias: number;

  fcMedia?: number;
  fcMaxima?: number;

  desnivelPositivo?: number;
  desnivelNegativo?: number;
};
