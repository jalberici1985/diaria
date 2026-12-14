import Image from "next/image";
import { Isotipo } from "@/components/Logo";

/**
 * Franja de apertura del campus: foto desenfocada (public/banners/campus/, generada con
 * scripts/retoque/campus.py), velo verde y texto en Plus Jakarta Sans.
 * Las mismas seis imágenes se usan en todos los cursos.
 */
export type BannerCampusImagen = "modulo-1" | "modulo-2" | "modulo-3" | "modulo-4" | "entrega-final" | "evaluacion";

export function bannerModulo(n: number): BannerCampusImagen {
  return `modulo-${((n - 1) % 4) + 1}` as BannerCampusImagen;
}

/**
 * marca: muestra «DIARIA · Capacitación docente» (no hace falta donde ya hay un banner arriba en la misma página).
 * centrado: texto al centro y velo parejo (evaluaciones), para distinguirlo del banner de apertura.
 * arriba / abajo: líneas más chicas sobre y bajo el texto principal (nombre del curso y título del módulo).
 */
export default function BannerCampus({
  imagen,
  texto,
  marca = true,
  centrado = false,
  arriba,
  abajo,
  className = "",
}: {
  imagen: BannerCampusImagen;
  texto: string;
  marca?: boolean;
  centrado?: boolean;
  arriba?: string;
  abajo?: string;
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-line bg-mint ${arriba || abajo ? "min-h-[132px] sm:min-h-[160px]" : "h-[84px] sm:h-auto sm:aspect-[6/1]"} ${className}`}
    >
      <Image
        src={`/banners/campus/${imagen}.jpg`}
        alt=""
        fill
        sizes="(min-width:1152px) 1120px, 100vw"
        className="object-cover object-right"
      />
      <div
        aria-hidden="true"
        className={`absolute inset-0 ${centrado ? "bg-navy/65" : "bg-gradient-to-r from-navy/90 via-navy/60 to-navy/10"}`}
      />
      <div
        className={`relative flex h-full flex-col justify-center gap-0.5 px-4 sm:gap-1 sm:px-7 ${arriba || abajo ? "min-h-[132px] py-4 sm:min-h-[160px]" : ""} ${centrado ? "items-center text-center" : ""}`}
      >
        {marca && (
          <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-mint/85 sm:text-xs">
            <Isotipo variant="dark" className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            DIARIA · Capacitación docente
          </p>
        )}
        {arriba && <p className="line-clamp-1 text-xs font-semibold text-mint/90 sm:text-sm">{arriba}</p>}
        <p className="text-xl font-bold leading-tight text-white sm:text-3xl">{texto}</p>
        {abajo && <p className="line-clamp-2 max-w-2xl text-sm font-semibold leading-snug text-white/90 sm:text-lg">{abajo}</p>}
      </div>
    </div>
  );
}
