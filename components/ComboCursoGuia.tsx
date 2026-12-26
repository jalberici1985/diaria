"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "./CartProvider";
import { pixel } from "@/lib/pixel";
import { formatArs, formatUsd } from "@/lib/pricing";

/** Combo curso + guía relacionada: suma los dos al carrito; el carrito aplica el precio de combo a la guía. */
export default function ComboCursoGuia(p: {
  cursoSlug: string;
  cursoTitulo: string;
  guiaClave: string;
  guiaTitulo: string;
  portada: string;
  totalArs: number;
  totalUsd: number;
  ahorroArs: number;
  desde: "curso" | "guia";
}) {
  const { slugs, add } = useCart();
  const listo = slugs.includes(p.cursoSlug) && slugs.includes(p.guiaClave);
  return (
    <section className="flex flex-col gap-3 rounded-2xl border-2 border-dashed border-brand/40 bg-white p-4 sm:flex-row sm:items-center">
      <div className="relative h-20 w-14 shrink-0 self-start overflow-hidden rounded border border-line sm:self-center">
        <Image src={p.portada} alt="" fill sizes="56px" className="object-cover" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-bold tracking-wide text-brand uppercase">Combo curso + guía · ahorrás {formatArs(p.ahorroArs)}</p>
        <p className="text-sm font-semibold text-navy">
          {p.desde === "curso" ? (
            <>Sumá la {p.guiaTitulo}, con su kit de recursos editables</>
          ) : (
            <>
              Llevala junto con el curso «{p.cursoTitulo}»
            </>
          )}
        </p>
        <p className="mt-1 text-sm">
          <strong className="text-navy">{formatArs(p.totalArs)}</strong> <span className="text-xs text-slate-500">los dos · {formatUsd(p.totalUsd)} desde el exterior</span>
        </p>
      </div>
      {listo ? (
        <Link href="/carrito" className="shrink-0 rounded-full border border-brand px-4 py-2 text-center text-sm font-bold text-brand hover:bg-mint">
          ✓ En el carrito
        </Link>
      ) : (
        <button
          type="button"
          onClick={() => {
            const nuevos = [p.cursoSlug, p.guiaClave].filter((s) => !slugs.includes(s));
            nuevos.forEach((s) => add(s));
            pixel("AddToCart", { content_ids: nuevos, content_type: "product" });
          }}
          className="shrink-0 rounded-full bg-brand px-4 py-2 text-sm font-bold text-white hover:bg-navy"
        >
          Agregar el combo
        </button>
      )}
    </section>
  );
}
