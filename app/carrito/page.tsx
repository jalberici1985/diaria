"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { EMAIL } from "@/lib/site";
import { useCart } from "@/components/CartProvider";
import { BULK_MIN_ITEMS, formatArs, formatUsd, type Quote } from "@/lib/pricing";

export default function Carrito() {
  const { slugs, remove } = useCart();
  const [code, setCode] = useState("");
  const [applied, setApplied] = useState("");
  const [q, setQ] = useState<Quote | null>(null);

  useEffect(() => {
    let live = true;
    fetch("/api/cotizar", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ slugs, code: applied }) })
      .then((r) => r.json())
      .then((d) => live && setQ(d))
      .catch(() => live && setQ(null));
    return () => {
      live = false;
    };
  }, [slugs, applied]);

  const n = q?.items.length ?? 0;

  return (
    <section className="px-4 py-8">
      <div className="mx-auto max-w-2xl space-y-4 rounded-2xl border border-line bg-white p-6">
        <h1 className="text-2xl font-bold text-navy">Tu carrito</h1>
        {!q ? (
          <p className="text-sm text-slate-500">Calculando…</p>
        ) : !n ? (
          <p className="text-sm text-slate-500">
            Tu carrito está vacío.{" "}
            <Link href="/cursos" className="font-semibold text-brand underline">
              Ver cursos
            </Link>
          </p>
        ) : (
          <>
            <ul className="divide-y divide-line">
              {q.items.map((c) => (
                <li key={c.slug} className="flex justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-navy">{c.title}</p>
                    <p className="text-xs text-slate-600">{formatArs(c.priceArs)}</p>
                    <p className="text-xs text-slate-500">{formatUsd(c.priceUsd)} · pago desde el exterior</p>
                  </div>
                  <button onClick={() => remove(c.slug)} className="shrink-0 text-xs text-rose-600">
                    Quitar
                  </button>
                </li>
              ))}
            </ul>
            <p className="text-xs text-slate-600">
              {n >= BULK_MIN_ITEMS
                ? "Descuento del 15% aplicado por 3 o más cursos."
                : `Con ${BULK_MIN_ITEMS - n === 1 ? "1 curso más" : `${BULK_MIN_ITEMS - n} cursos más`} obtenés 15% de descuento.`}
            </p>
            <form
              className="flex gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                setApplied(code);
              }}
            >
              <input
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Código promocional"
                aria-label="Código promocional"
                className="min-w-0 flex-1 rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
              <button className="rounded-xl border border-navy px-3 text-sm font-semibold text-navy">Aplicar</button>
            </form>
            {q.promoInvalid && <p className="text-xs text-rose-600">El código no es válido.</p>}
            {q.promoCode && q.reason === "cantidad" && (
              <p className="text-xs text-slate-500">Los descuentos no se suman: se aplica el mayor.</p>
            )}
            <dl className="space-y-1 text-sm">
              <div className="flex justify-between">
                <dt>Subtotal</dt>
                <dd>{formatArs(q.subtotalArs)}</dd>
              </div>
              {q.discountArs > 0 && (
                <div className="flex justify-between text-emerald-800">
                  <dt>Descuento {Math.round(q.rate * 100)}%</dt>
                  <dd>− {formatArs(q.discountArs)}</dd>
                </div>
              )}
              <div className="flex justify-between text-base font-bold text-navy">
                <dt>Total</dt>
                <dd>{formatArs(q.totalArs)}</dd>
              </div>
              <p className="text-right text-xs text-slate-500">{formatUsd(q.totalUsd)} · pago desde el exterior</p>
            </dl>
            <p className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
              El pago en línea (Mercado Pago y Stripe) se habilita en la próxima etapa.
            </p>
            <button disabled className="w-full cursor-not-allowed rounded-full bg-brand/50 py-2.5 font-bold text-white">
              Finalizar compra
            </button>
            <p className="text-xs leading-relaxed text-slate-600">
              Al registrarse, usted acepta los{" "}
              <Link href="/terminos" className="font-semibold text-brand underline">Términos y Condiciones</Link>.
            </p>
            <p className="text-xs leading-relaxed text-slate-600">
              Si necesita una factura, por favor envíe un mail dentro de las 24 horas de realizado el pago a {EMAIL}.
            </p>
          </>
        )}
      </div>
    </section>
  );
}
