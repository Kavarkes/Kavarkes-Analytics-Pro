"use client";

import { useState } from "react";
import { importHistory } from "@/lib/importers/history";

export default function HistoricoPage() {
    const [fileName, setFileName] = useState("");
    const [history, setHistory] = useState<any[]>([]);

  return (
    <main className="max-w-4xl mx-auto p-8">

      <h1
  style={{
    fontSize: "48px",
    fontWeight: "bold",
    color: "#dc2626",
    marginBottom: "30px",
  }}
>
  HISTÓRICO KAP
</h1>

      <div className="rounded-3xl border-2 border-dashed p-16 text-center">

        <h2 className="text-2xl font-bold">
          📚 Importar histórico Garmin
        </h2>

        <p className="mt-4 text-gray-500">
          Este proceso solo se realiza una vez.
        </p>

        <label className="mt-8 inline-block cursor-pointer rounded-xl bg-orange-500 px-6 py-3 text-white hover:bg-orange-600 transition">

          Seleccionar CSV

          <input
            type="file"
            accept=".csv"
            className="hidden"
            onChange={async (e) => {

                const file = e.target.files?.[0];

                if (!file) return;

                setFileName(file.name);

                const csv = await file.text();

                console.log("CSV CARGADO:");
                console.log(file.name);

                console.log(csv.substring(0, 500));

                console.log("LLAMANDO A IMPORT HISTORY");

                const importedHistory = importHistory(csv);

                console.log("HISTORIAL DEVUELTO:", importedHistory);

                setHistory(importedHistory);

            }}
            />

        </label>

      </div>

        {history.length > 0 && (
            <div className="mt-8">

                <h2 className="text-2xl font-bold">
                🏃 Carreras importadas: {history.length}
                </h2>

                <pre className="mt-4 text-sm">
                {JSON.stringify(history[0], null, 2)}
                </pre>

            </div>
        )}

    </main>
  );
}