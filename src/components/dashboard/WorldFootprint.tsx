import SectionCard from "@/components/shared/SectionCard";
import { Globe2 } from "lucide-react";

export default function WorldFootprint() {
  return (
    <SectionCard
  title="MI HUELLA EN EL MUNDO"
  subtitle={
    <>
      CADA{" "}
      <span className="text-orange-400">
        CIUDAD
      </span>{" "}
      UNA HISTORIA · CADA{" "}
      <span className="text-orange-400">
        CARRERA
      </span>{" "}
      UN RECUERDO
    </>
  }
>
 
      <div className="flex flex-col gap-10">

        <div className="flex items-center gap-6">
       
       <div
  className="
    relative
    flex
    h-16
    w-16
    items-center
    justify-center
    rounded-2xl
    border
    border-sky-500/30
    bg-sky-500/10
    transition-all
    duration-500
    shadow-[0_0_20px_rgba(14,165,233,0.15)]
    group-hover:scale-110
    group-hover:shadow-xl
    group-hover:shadow-sky-500/40
  "
>
    
  <Globe2
  className="
    text-sky-400
    transition-all
    duration-700
    group-hover:rotate-12
    group-hover:scale-125
  "
  size={32}
/>
</div>

          <div>
            <p className="text-3xl font-bold text-white
            ">
              82
            </p>
            <p className="text-sm text-neutral-400">
              Ciudades Runneadas
            </p>
          </div>
        </div>


        <div className="rounded-2xl border border-zinc-700 bg-zinc-500/50 p-4">

          <p className="text-neutral-300 text-lg leading-relaxed">
            Desde Ribadeo hasta Tokio, cada punto del mapa representa
            una experiencia, una carrera, un recuerdo.
          </p>

          <p className="mt-4 text-sm text-orange-400 font-medium">
            Próximamente · Mapa interactivo de KAP
          </p>

        </div>

      </div>
    </SectionCard>
  );
}