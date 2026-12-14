"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "@/components/CartProvider";
import { BULK_MIN_ITEMS, BULK_RATE, formatArs, formatUsd, type Quote } from "@/lib/pricing";

export default function Carrito() {
  const { slugs, remove } = useCart();
  const [code, setCode] = useState("");
  const [applied, setApplied] = useState("");
  const [q, setQ] = useState<Quote | null>(null);

  useEffect(() => {
    let live = true;
    fetch("/api/cotizar", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ slugs, code: applied }),
    })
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
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-mint text-brand">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.9">
              <path d="M3 4h2l2.4 11h10.2L20 7H6" />
              <circle cx="9" cy="19" r="1.4" />
              <circle cx="17" cy="19" r="1.4" />
            </svg>
          </span>
          <div>
            <h1 className="text-2xl font-bold text-navy">Tu carrito</h1>
            {n > 0 && <p className="text-xs text-slate-500">{n === 1 ? "1 curso elegido" : `${n} cursos elegidos`}</p>}
          </div>
        </div>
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
                <li key={c.slug} className="flex items-center gap-3 py-3">
                  {c.banner && (
                    <Link
                      href={`/cursos/${c.slug}`}
                      className="relative hidden h-14 w-24 shrink-0 overflow-hidden rounded-lg border border-line sm:block"
                    >
                      <Image src={c.banner} alt="" fill sizes="96px" className="object-cover" />
                    </Link>
                  )}
                  <div className="min-w-0 flex-1">
                    <Link href={`/cursos/${c.slug}`} className="text-sm font-semibold text-navy hover:underline">
                      {c.title}
                    </Link>
                    <p className="text-xs text-slate-600">{formatArs(c.priceArs)}</p>
                    <p className="text-xs text-slate-500">{formatUsd(c.priceUsd)} · pago desde el exterior</p>
                  </div>
                  <button
                    onClick={() => remove(c.slug)}
                    aria-label={`Quitar ${c.title}`}
                    className="inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-1 text-xs text-rose-600 hover:bg-rose-50"
                  >
                    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 7h16M10 11v6M14 11v6M6 7l1 12h10l1-12M9 7V4h6v3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    Quitar
                  </button>
                </li>
              ))}
            </ul>
            <div className="rounded-xl border border-brand/20 bg-mint p-3">
              <p className="flex items-center gap-2 text-xs font-semibold text-navy">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-4 w-4 text-brand"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M20 12 12 20l-8-8V4h8z" strokeLinejoin="round" />
                  <circle cx="8" cy="8" r="1.3" fill="currentColor" />
                </svg>
                {n >= BULK_MIN_ITEMS
                  ? `¡Listo! Tenés ${Math.round(BULK_RATE * 100)}% de descuento por llevar ${BULK_MIN_ITEMS} cursos o más.`
                  : `Con ${BULK_MIN_ITEMS - n === 1 ? "1 curso más" : `${BULK_MIN_ITEMS - n} cursos más`} obtenés ${Math.round(BULK_RATE * 100)}% de descuento.`}
              </p>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white" aria-hidden="true">
                <div
                  className="h-full rounded-full bg-brand transition-all"
                  style={{ width: `${Math.min(n / BULK_MIN_ITEMS, 1) * 100}%` }}
                />
              </div>
              {n < BULK_MIN_ITEMS && (
                <Link href="/cursos" className="mt-2 inline-block text-xs font-semibold text-brand underline hover:text-navy">
                  Sumar otro curso →
                </Link>
              )}
            </div>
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
            <dl className="space-y-1 rounded-xl bg-surf p-4 text-sm">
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
              Al finalizar la compra se aceptan los{" "}
              <Link href="/terminos" className="font-semibold text-brand underline">
                Términos y Condiciones
              </Link>
              .
            </p>
            <p className="text-xs leading-relaxed text-slate-600">
              Para solicitar factura, escribir por mail dentro de las 24 horas de realizado el pago.
            </p>
          </>
        )}
      </div>
    </section>
  );
}
