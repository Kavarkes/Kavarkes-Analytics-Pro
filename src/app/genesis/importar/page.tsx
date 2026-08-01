"use client";

import { importTCX } from "@/lib/importers/tcx";
import { saveActivity, getActivities } from "@/lib/activity-store";
import { useState } from "react";

export default function ImportarEntrenamientoPage() {
const [fileName, setFileName] = useState("");
const [activity, setActivity] = useState<any>(null);
const [activities, setActivities] = useState(getActivities());

console.log("STATE:", activities.length);
console.log(
  activities.map((a) => a.fechaHora)
);

console.log(
  "ORDENADAS:",
  [...activities]
    .sort((a, b) => b.fechaHora.localeCompare(a.fechaHora))
    .map((a) => a.fechaHora)
);

const latestActivities = [...activities]
  .sort((a, b) => b.fechaHora.localeCompare(a.fechaHora))
  .slice(0, 10);

    return (
    <main className="max-w-4xl mx-auto p-8">

     <h1 className="text-3xl font-bold mb-2 text-red-600">
  NUEVO REGISTRO KAP

</h1>



      <p className="text-gray-400 mb-8">

      </p>

      <div className="border-2 border-dashed rounded-3xl p-16 text-center">
        <p className="text-lg font-semibold">
          Arrastra aquí tu archivo TCX
        </p>

<p
  style={{
    color: "#9ca3af",
    marginTop: "1px",
    marginBottom: "10px",
    textAlign: "center",
    fontSize: "15px",
  }}
>
  Exportado desde Garmin Connect (.TCX)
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
  
  console.log("ANTES DE importTCX");
  
  const actividad = importTCX(xml);
  
  console.log("DESPUÉS DE importTCX");

console.log("ACTIVIDAD IMPORTADA:", actividad);

console.log("ACTIVIDAD KAP:", actividad);

const guardada = saveActivity(actividad);

console.log("¿Se ha guardado?", guardada);

console.log("ACTIVIDADES GUARDADAS:", getActivities());

setActivities([...getActivities()]);

console.log("DESPUÉS DEL SET:", getActivities().length);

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

    <h2
  style={{
    textAlign: "center",
    fontSize: "25px",
    fontWeight: "bold",
    color: "white",
    marginBottom: "30px",
  }}
>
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
    Heart Rate
  </p>
  <p className="text-lg font-bold text-white">
    ❤️ {activity.fcMedia ?? "-"} bpm
  </p>
</div>

    </div>

  </div>
)}

        <p className="text-gray-500 mt-2">
          o selecciónalo desde tu ordenador
        </p>

      </div>

     <h2
  style={{
    marginTop: "50px",
    marginBottom: "10px",
    textAlign: "center",
    fontSize: "25px",
    fontWeight: "bold",
    color: "#1f2937",
  }}
>
  📚 Historial de entrenamientos
</h2>

<div
  style={{
    marginTop: "25px",
    background: "linear-gradient(135deg, #0F2D40, #164E63)",
    borderTop: "5px solid #6cb9c8",
    borderRadius: "18px",
    padding: "24px",
    color: "white",
    boxShadow: "0 18px 40px rgba(9, 90, 140, 0.35)",
  }}
>

{latestActivities.map((training, index) => (

    <div
      key={index}
      onClick={() => setActivity(training)}
      className="cursor-pointer transition-all duration-200 hover:bg-cyan-900/40 hover:border-l-4 hover:border-orange-500"
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "2px 0",
        borderBottom:
         index < latestActivities.length - 1
         ? "1px solid #333"
         : "none",
      }}
    >
      <div>
        <div style={{ fontWeight: "bold" }}>
          🏃 {training.fecha}
        </div>

        <div
          style={{
            color: "#9ca3af",
            fontSize: "14px",
          }}
        >
          Entrenamiento
        </div>
      </div>

      <div
        style={{
          fontWeight: "bold",
          color: "#ff7a00",
        }}
      >
        {training.distanciaKm.toFixed(2)} km
      </div>
    </div>
  ))}
</div>

    </main>
  );
}