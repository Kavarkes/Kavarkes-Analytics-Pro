"use client";

import { importTCX } from "@/lib/importers/tcx";
import { useState } from "react";

export default function ImportarEntrenamientoPage() {
const [fileName, setFileName] = useState("");
const [activity, setActivity] = useState<any>(null);

{activity && (
  <div className="
    mt-8
    rounded-3xl
    border
    border-zinc-800
    bg-gradient-to-b
    from-zinc-800/90
    to-zinc-900
    p-6
    shadow-lg
    shadow-black/30
  ">

    <h2 className="text-xl font-bold text-white">
      🏃 Entrenamiento importado
      <span className="ml-2 text-green-400">✓</span>
    </h2>

    <div className="mt-6 grid grid-cols-2 gap-6">

      <div>
        <p className="text-sm text-zinc-400">
          Distancia
        </p>
        <p className="text-3xl font-bold text-white">
          {activity.distanciaKm.toFixed(2)}
          <span className="text-lg ml-1 text-zinc-400">
            km
          </span>
        </p>
      </div>

      <div>
        <p className="text-sm text-zinc-400">
          Ritmo
        </p>
        <p className="text-3xl font-bold text-orange-400">
          {Math.floor(activity.ritmoMedio / 60)}:
          {Math.round(activity.ritmoMedio % 60)
            .toString()
            .padStart(2,"0")}
          <span className="text-lg ml-1">
            /km
          </span>
        </p>
      </div>

      <div>
        <p className="text-sm text-zinc-400">
          Fecha
        </p>
        <p className="text-lg font-bold text-white">
          {activity.fecha}
        </p>
      </div>

      <div>
        <p className="text-sm text-zinc-400">
          Calorías
        </p>
        <p className="text-lg font-bold text-white">
          🔥 {activity.calorias}
        </p>
      </div>

    </div>

  </div>
)}

    return (
    <main className="max-w-4xl mx-auto p-8">

     <h1 className="text-3xl font-bold mb-2 text-red-600">
  NUEVO REGISTRO KAP
</h1>

      <p className="text-gray-400 mb-8">
        Selecciona un archivo TCX exportado desde Garmin.
      </p>

      <div className="border-2 border-dashed rounded-3xl p-16 text-center">
        <p className="text-lg font-semibold">
          Arrastra aquí tu archivo TCX
        </p>

<label className="mt-6 inline-block cursor-pointer rounded-lg bg-orange-500 px-5 py-2 text-white">
  Seleccionar archivo

  <input
    type="file"
    accept=".tcx"
    className="hidden"
    onChange={async (e) => {
  
        const file = e.target.files?.[0];
 console.log({
  nombre: file.name,
  tamaño: file.size,
  tipo: file.type,
  ultimaModificacion: file.lastModified,
});
  setFileName(file.name);
  const xml = await file.text();
  const actividad = importTCX(xml);

console.log("ACTIVIDAD KAP:", actividad);

setActivity(actividad);


}}
  />
</label>

{fileName && (
  <p className="mt-6 text-green-400">
    Archivo seleccionado: {fileName}
  </p>
)}

{activity && (
  <div className="mt-8 rounded-3xl border border-zinc-800 bg-zinc-900 p-6 shadow-lg">

    <h2 className="text-xl font-bold text-white">
      Entrenamiento importado ✅
    </h2>

    <div className="mt-6 grid grid-cols-2 gap-6">

      <div>
        <p className="text-sm text-zinc-400">
          Fecha
        </p>
        <p className="text-lg font-bold text-white">
          {activity.fecha}
        </p>
      </div>

      <div>
        <p className="text-sm text-zinc-400">
          Distancia
        </p>
        <p className="text-lg font-bold text-white">
          {activity.distanciaKm.toFixed(2)} km
        </p>
      </div>

      <div>
        <p className="text-sm text-zinc-400">
          Ritmo
        </p>
        <p className="text-lg font-bold text-white">
          {Math.floor(activity.ritmoMedio / 60)}:
          {Math.round(activity.ritmoMedio % 60)
            .toString()
            .padStart(2, "0")} /km
        </p>
      </div>

      <div>
        <p className="text-sm text-zinc-400">
          Calorías
        </p>
        <p className="text-lg font-bold text-white">
          🔥 {activity.calorias}
        </p>
      </div>

    </div>

  </div>
)}

        <p className="text-gray-500 mt-2">
          o selecciónalo desde tu ordenador
        </p>

      </div>
    </main>
  );
}