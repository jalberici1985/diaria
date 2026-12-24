import Image from "next/image";
import Link from "next/link";
import AddToCart from "@/components/AddToCart";
import { GUIA_PRECIO_ARS, GUIA_PRECIO_USD, PREFIJO_GUIA, guiaDisponible, type Guia } from "@/lib/guias";
import { formatArs, formatUsd } from "@/lib/pricing";

/** Fila del listado de la Biblioteca: portada a la izquierda y ficha a la derecha. */
export default function FichaGuia({ g }: { g: Guia }) {
  const ok = guiaDisponible(g);
  return (
    <article className="flex gap-4 border-b border-line py-6 last:border-0 sm:gap-6">
      <Link
        href={`/biblioteca/${g.slug}`}
        className="relative aspect-[1/1.414] w-24 shrink-0 overflow-hidden rounded-md shadow-md ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-lg sm:w-36"
      >
        <Image src={g.portada} alt={`Portada de la guía N.º ${g.numero}`} fill sizes="(min-width:640px) 144px, 96px" className="object-cover" />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[0.7rem] font-semibold tracking-wider text-brand">GUÍAS DIARIA · N.º {g.numero}</span>
          {!ok && <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[0.7rem] font-semibold text-slate-600">Próximamente</span>}
        </div>
        <h2 className="mt-1 text-lg font-bold leading-snug text-navy sm:text-xl">
          <Link href={`/biblioteca/${g.slug}`} className="hover:underline">
            {g.titulo}
          </Link>
        </h2>
        <p className="mt-0.5 text-sm text-slate-600">{g.subtitulo}</p>
        <p className="mt-2 hidden text-sm leading-relaxed text-slate-700 sm:line-clamp-3">{g.descripcion}</p>
        <p className="mt-2 text-xs text-slate-500">
          PDF{g.paginas ? ` · ${g.paginas} páginas` : ""} · Edición diciembre 2026
        </p>
        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-3">
          {ok ? (
            <>
              <p className="flex flex-col leading-tight">
                <span className="text-base font-extrabold text-navy">{formatArs(GUIA_PRECIO_ARS)}</span>
                <span className="text-[0.7rem] text-slate-500">{formatUsd(GUIA_PRECIO_USD)} · desde el exterior</span>
              </p>
              <AddToCart slug={PREFIJO_GUIA + g.slug} />
            </>
          ) : null}
          <Link href={`/biblioteca/${g.slug}`} className="text-sm font-semibold text-brand hover:underline">
            Ver la guía →
          </Link>
        </div>
      </div>
    </article>
  );
}
