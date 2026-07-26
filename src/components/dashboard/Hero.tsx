import LedStatus from "../ui/LedStatus";
export default function Hero() {
  return (
    <section className="relative overflow-hidden rounded-[32px] border border-neutral-800 bg-gradient-to-br from-neutral-950 via-neutral-900 to-neutral-950 p-10 shadow-2xl">

      {/* Glow superior */}
      <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-orange-500/10 blur-3xl" />
      <div className="absolute -left-20 bottom-0 h-56 w-56 rounded-full bg-orange-400/5 blur-3xl" />

      <div className="relative z-10">

        {/* Etiqueta */}
        <span className="inline-flex items-center rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1 text-xs font-bold uppercase tracking-[0.35em] text-orange-400">
          Hoy
        </span>

        {/* Saludo */}
        <h1 className="mt-6 text-5xl font-black tracking-tight text-white">
  Buenas tardes {" "}
  <span className="text-orange-400">
    Mostovoi 👋
  </span>
</h1>

        {/* Separador */}
        <div className="mt-10 h-px w-full bg-gradient-to-r from-orange-500/40 via-neutral-700 to-transparent" />

        {/* Historia */}
        <div className="mt-10 max-w-4xl">

          <p className="text-sm font-bold uppercase tracking-[0.35em] text-neutral-500">
            Un día como hoy
          </p>

          <h2 className="mt-3 text-4xl font-black leading-tight text-white">
            Corriste tu primera
            <span className="block text-orange-400">
             Maratón
            </span>
          </h2>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-neutral-300">
            Aquel día comenzó un viaje que hoy sigue creciendo.
            Miles de kilómetros, cientos de entrenamientos,
            decenas de carreras y una colección de recuerdos
            que ya forman parte de tu historia como corredor.
          </p>

        </div>

        {/* Estado */}
        <div className="mt-10 flex flex-wrap items-center gap-6">

          <div className="flex items-center gap-3 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-5 py-2">

            <LedStatus />

            <span className="text-sm font-medium text-emerald-300">
              Todos los datos sincronizados
            </span>

          </div>

          <div className="text-sm text-neutral-500">
            Última actualización · Hace unos segundos
          </div>

        </div>

      </div>

    </section>
  );
}