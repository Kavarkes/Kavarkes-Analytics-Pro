"use client";

import { useState } from "react";
export default function ImportarEntrenamientoPage() {
const [fileName, setFileName] = useState("");

    return (
    <main className="max-w-4xl mx-auto p-8">

     <h1 className="text-3xl font-bold mb-2 text-red-600">
  ESTA ES MI PÁGINA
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


}}
  />
</label>

{fileName && (
  <p className="mt-6 text-green-400">
    Archivo seleccionado: {fileName}
  </p>
)}
        <p className="text-gray-500 mt-2">
          o selecciónalo desde tu ordenador
        </p>

      </div>
    </main>
  );
}