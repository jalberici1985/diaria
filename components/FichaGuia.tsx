import Image from "next/image";
import Link from "next/link";
import AddToCart from "@/components/AddToCart";
import { PREFIJO_GUIA, guiaDisponible, precioGuia, type Guia } from "@/lib/guias";
import { finRebaja, formatArs, formatUsd } from "@/lib/pricing";
import { kitDeGuia } from "@/lib/kits";

/** Fila del listado de la Biblioteca. En PC, portada a la izquierda; en el celular, portada chica y completa debajo del título. */
export default function FichaGuia({ g }: { g: Guia }) {
  const pg = precioGuia();
  const ok = guiaDisponible(g);
  const kit = kitDeGuia(g.slug);
  const portada = (clase: string, sizes: string) => (
    <Link
      href={`/biblioteca/${g.slug}`}
      tabIndex={-1}
      aria-hidden
      className={`relative block aspect-[1/1.414] shrink-0 self-start overflow-hidden rounded-md shadow-md ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-lg ${clase}`}
    >
      <Image src={g.portada} alt="" fill sizes={sizes} className="object-contain" />
    </Link>
  );
  return (
    <article className="flex gap-6 border-b border-line py-6 last:border-0">
      {portada("hidden w-36 sm:block", "144px")}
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
        {g.subtitulo && <p className="mt-0.5 hidden text-sm text-slate-600 sm:block">{g.subtitulo}</p>}
        {ok && kit && (
          <p className="mt-2 inline-flex w-fit items-center gap-1.5 rounded-full bg-mint px-2.5 py-1 text-xs font-semibold text-brand">
            <span aria-hidden="true">🎁</span> Incluye {kit.titulo}: 10 recursos editables
          </p>
        )}
        {/* celular: portada a la izquierda y, al lado, subtítulo, precio y «Más información» */}
        <div className="mt-3 flex gap-3.5 sm:hidden">
          {portada("w-[6.5rem]", "104px")}
          <div className="flex min-w-0 flex-1 flex-col gap-2.5">
            {g.subtitulo && <p className="text-[0.82rem] leading-snug text-slate-600">{g.subtitulo}</p>}
            {ok && (
              <p className="flex flex-col leading-tight">
                {pg.listArs ? <span className="text-[0.65rem] font-bold tracking-wide text-brand uppercase">Promo hasta el {finRebaja()}</span> : null}
                <span className="text-base font-extrabold text-navy">
                  {formatArs(pg.priceArs)} {pg.listArs ? <s className="ml-1 text-xs font-semibold text-slate-400">{formatArs(pg.listArs)}</s> : null}
                </span>
                <span className="text-[0.68rem] whitespace-nowrap text-slate-500">{formatUsd(pg.priceUsd)} · desde el exterior</span>
              </p>
            )}
            <Link href={`/biblioteca/${g.slug}`} className="text-sm font-semibold whitespace-nowrap text-brand hover:underline">
              Más información →
            </Link>
          </div>
        </div>
        <p className="mt-2 hidden text-sm leading-relaxed text-slate-700 sm:line-clamp-3">{g.descripcion}</p>
        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-3">
          {ok ? (
            <>
              <p className="hidden flex-col leading-tight sm:flex">
                {pg.listArs ? <span className="text-[0.65rem] font-bold tracking-wide text-brand uppercase">Promo hasta el {finRebaja()}</span> : null}
                <span className="text-base font-extrabold text-navy">
                  {formatArs(pg.priceArs)} {pg.listArs ? <s className="ml-1 text-xs font-semibold text-slate-400">{formatArs(pg.listArs)}</s> : null}
                </span>
                <span className="text-[0.7rem] text-slate-500">{formatUsd(pg.priceUsd)} · desde el exterior</span>
              </p>
              <AddToCart slug={PREFIJO_GUIA + g.slug} />
            </>
          ) : null}
          <Link href={`/biblioteca/${g.slug}`} className="hidden text-sm font-semibold text-brand hover:underline sm:inline">
            Más información →
          </Link>
        </div>
      </div>
    </article>
  );
}
