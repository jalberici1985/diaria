"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { CODIGO_KEY, useCart } from "@/components/CartProvider";
import { BULK_MIN_ITEMS, BULK_RATE, COMBO_GUIA_ARS, COMBO_GUIA_USD, finRebaja, formatArs, formatUsd, type Quote } from "@/lib/pricing";
import { PREFIJO_GUIA, guiaDelCurso, nombreGuia, precioGuia } from "@/lib/guias";
import { pixel } from "@/lib/pixel";
import PagoCarrito from "@/components/PagoCarrito";
import { EMAIL } from "@/lib/site";

export default function Carrito() {
  const { slugs, remove, add } = useCart();
  const [catalogo, setCatalogo] = useState<{ slug: string; title: string; category: string; priceArs: number; banner: string | null }[]>([]);
  useEffect(() => {
    fetch("/api/catalogo")
      .then((r) => r.json())
      .then((d) => Array.isArray(d) && setCatalogo(d))
      .catch(() => {});
  }, []);
  const [code, setCode] = useState("");
  const [applied, setApplied] = useState("");
  const [abierto, setAbierto] = useState(false);

  // código guardado (de un enlace con ?codigo=… o de una visita anterior): se aplica solo
  useEffect(() => {
    try {
      const deUrl = (new URL(window.location.href).searchParams.get("codigo") || "").trim().toUpperCase();
      const c = /^[A-Z0-9-]{3,40}$/.test(deUrl) ? deUrl : localStorage.getItem(CODIGO_KEY);
      if (c) {
        setCode(c);
        setApplied(c);
        setAbierto(true);
      }
    } catch {}
  }, []);
  const [q, setQ] = useState<(Quote & { pagoArs?: boolean; pagoUsd?: boolean }) | null>(null);

  useEffect(() => {
    let live = true;
    fetch("/api/cotizar", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ slugs, code: applied }),
    })
      .then((r) => r.json())
      .then((d) => {
        if (!live) return;
        setQ(d);
        try {
          if (d?.promoCode) localStorage.setItem(CODIGO_KEY, d.promoCode);
          else if (d?.promoInvalid) localStorage.removeItem(CODIGO_KEY);
        } catch {}
      })
      .catch(() => live && setQ(null));
    return () => {
      live = false;
    };
  }, [slugs, applied]);

  const n = q?.items.length ?? 0;
  // el descuento por cantidad cuenta solo cursos (las guías tienen precio fijo)
  const nCursos = q?.items.filter((i) => i.tipo !== "guia").length ?? 0;
  const nGuias = n - nCursos;
  const cursosEnCarrito = q?.items.filter((i) => i.tipo !== "guia").map((i) => i.slug) ?? [];
  // oferta antes de pagar: la guía relacionada con cada curso del carrito, a precio de combo
  const ofertas = cursosEnCarrito
    .map((s) => guiaDelCurso(s))
    .filter((g): g is NonNullable<typeof g> => !!g && !slugs.includes(PREFIJO_GUIA + g.slug));
  // te falta 1 curso para el 10 %: tres sugerencias, primero de las mismas áreas
  const areas = new Set(catalogo.filter((c) => cursosEnCarrito.includes(c.slug)).map((c) => c.category));
  const sugeridos =
    nCursos === BULK_MIN_ITEMS - 1
      ? catalogo
          .filter((c) => !cursosEnCarrito.includes(c.slug))
          .sort((a, b) => Number(areas.has(b.category)) - Number(areas.has(a.category)))
          .slice(0, 3)
      : [];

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
            {n > 0 && (
              <p className="text-xs text-slate-500">
                {[nCursos && (nCursos === 1 ? "1 curso" : `${nCursos} cursos`), nGuias && (nGuias === 1 ? "1 guía" : `${nGuias} guías`)]
                  .filter(Boolean)
                  .join(" y ")}
              </p>
            )}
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
                      href={c.href ?? `/cursos/${c.slug}`}
                      className={`relative hidden shrink-0 overflow-hidden rounded-lg border border-line sm:block ${c.tipo === "guia" ? "h-14 w-10" : "h-14 w-24"}`}
                    >
                      <Image src={c.banner} alt="" fill sizes="96px" className="object-cover" />
                    </Link>
                  )}
                  <div className="min-w-0 flex-1">
                    <Link href={c.href ?? `/cursos/${c.slug}`} className="text-sm font-semibold text-navy hover:underline">
                      {c.title}
                    </Link>
                    {c.tipo === "guia" && <p className="text-[11px] font-semibold text-brand">🎁 Incluye kit de 10 recursos editables</p>}
                    {q.combos?.includes(c.slug) ? (
                      <>
                        <p className="text-xs text-slate-600">
                          <s className="text-slate-400">{formatArs(c.priceArs)}</s> <strong className="text-brand">{formatArs(COMBO_GUIA_ARS)}</strong>{" "}
                          <span className="rounded bg-mint px-1.5 py-0.5 text-[10px] font-bold text-brand">COMBO CON EL CURSO</span>
                        </p>
                        <p className="text-xs text-slate-500">
                          <s>{formatUsd(c.priceUsd)}</s> {formatUsd(COMBO_GUIA_USD)} · pago desde el exterior
                        </p>
                      </>
                    ) : (
                      <>
                        <p className="text-xs text-slate-600">
                          {c.listArs ? <s className="mr-1 text-slate-400">{formatArs(c.listArs)}</s> : null}
                          {formatArs(c.priceArs)}
                          {c.listArs ? <span className="ml-1.5 rounded bg-mint px-1.5 py-0.5 text-[10px] font-bold text-brand">PROMO HASTA EL {finRebaja()}</span> : null}
                        </p>
                        <p className="text-xs text-slate-500">
                          {c.listUsd ? <s className="mr-1">{formatUsd(c.listUsd)}</s> : null}
                          {formatUsd(c.priceUsd)} · pago desde el exterior
                        </p>
                      </>
                    )}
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
            {ofertas.map((g) => (
              <div key={g.slug} className="flex items-center gap-3 rounded-xl border-2 border-dashed border-brand/40 bg-white p-3">
                <div className="relative h-16 w-12 shrink-0 overflow-hidden rounded border border-line">
                  <Image src={g.portada} alt="" fill sizes="48px" className="object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-bold tracking-wide text-brand uppercase">Oferta para tu curso</p>
                  <p className="text-sm font-semibold text-navy">{nombreGuia(g)}</p>
                  <p className="text-xs text-slate-600">
                    Con el kit de recursos editables. Llevala con el curso a <strong className="text-brand">{formatArs(COMBO_GUIA_ARS)}</strong>{" "}
                    <s className="text-slate-400">{formatArs(precioGuia().priceArs)}</s>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    add(PREFIJO_GUIA + g.slug);
                    pixel("AddToCart", { content_ids: [PREFIJO_GUIA + g.slug], content_type: "product" });
                  }}
                  className="shrink-0 rounded-full bg-brand px-3 py-2 text-xs font-bold text-white hover:bg-navy"
                >
                  + Sumar
                </button>
              </div>
            ))}
            {nCursos > 0 && (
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
                {nCursos >= BULK_MIN_ITEMS
                  ? `¡Listo! Tenés ${Math.round(BULK_RATE * 100)}% de descuento por llevar ${BULK_MIN_ITEMS} cursos o más.`
                  : BULK_MIN_ITEMS - nCursos === 1
                    ? `Sumá 1 curso más y ahorrás ${Math.round(BULK_RATE * 100)}% en todos tus cursos.`
                    : `Con ${BULK_MIN_ITEMS - nCursos} cursos más obtenés ${Math.round(BULK_RATE * 100)}% de descuento.`}
              </p>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white" aria-hidden="true">
                <div
                  className="h-full rounded-full bg-brand transition-all"
                  style={{ width: `${Math.min(nCursos / BULK_MIN_ITEMS, 1) * 100}%` }}
                />
              </div>
              {sugeridos.length > 0 && (
                <ul className="mt-3 space-y-2">
                  {sugeridos.map((c) => (
                    <li key={c.slug} className="flex items-center gap-2 rounded-lg bg-white p-2">
                      {c.banner && (
                        <span className="relative hidden h-9 w-14 shrink-0 overflow-hidden rounded sm:block">
                          <Image src={c.banner} alt="" fill sizes="56px" className="object-cover" />
                        </span>
                      )}
                      <Link href={`/cursos/${c.slug}`} className="min-w-0 flex-1 text-xs font-semibold text-navy hover:underline">
                        {c.title}
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          add(c.slug);
                          pixel("AddToCart", { content_ids: [c.slug], content_type: "product" });
                        }}
                        className="shrink-0 rounded-full border border-brand px-2.5 py-1 text-xs font-bold text-brand hover:bg-mint"
                      >
                        + Sumar
                      </button>
                    </li>
                  ))}
                </ul>
              )}
              {nCursos < BULK_MIN_ITEMS && (
                <Link href="/cursos" className="mt-2 inline-block text-xs font-semibold text-brand underline hover:text-navy">
                  {sugeridos.length ? "Ver todos los cursos →" : "Sumar otro curso →"}
                </Link>
              )}
            </div>
            )}
            {nGuias > 0 && (
              <p className="rounded-xl border border-brand/20 bg-mint px-3 py-2 text-xs font-semibold text-navy">
                {nGuias >= BULK_MIN_ITEMS
                  ? `¡Listo! Tenés ${Math.round(BULK_RATE * 100)}% de descuento en las guías por llevar ${BULK_MIN_ITEMS} o más.`
                  : `Con ${BULK_MIN_ITEMS - nGuias === 1 ? "1 guía más" : `${BULK_MIN_ITEMS - nGuias} guías más`} obtenés ${Math.round(BULK_RATE * 100)}% de descuento en las guías.`}{" "}
                {nGuias < BULK_MIN_ITEMS && (
                  <Link href="/biblioteca" className="text-brand underline hover:text-navy">
                    Ver la Biblioteca →
                  </Link>
                )}
              </p>
            )}
            {nGuias > 0 && (
              <p className="text-xs text-slate-500">Las guías son de uso personal: cada PDF lleva tu nombre en el pie de las páginas.</p>
            )}
            {nGuias > 0 && nCursos > 0 && (
              <p className="text-xs text-slate-500">Los códigos de descuento se aplican sobre los cursos.</p>
            )}
            {nCursos === 0 ? null : !abierto ? (
              <button
                type="button"
                onClick={() => setAbierto(true)}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-brand px-3 py-2 text-sm font-semibold text-brand hover:bg-mint"
              >
                <span aria-hidden="true">🏷️</span> ¿Tenés un código de descuento?
              </button>
            ) : (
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
                placeholder="Código de descuento"
                aria-label="Código de descuento"
                autoFocus={!applied}
                className="min-w-0 flex-1 rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
              <button className="rounded-xl border border-navy px-3 text-sm font-semibold text-navy">Aplicar</button>
              </form>
                        )}
            {q.promoCode && q.reason === "codigo" && (
              <p className="text-xs font-semibold text-brand">
                ✓ Código {q.promoCode} aplicado: {Math.round(q.rate * 100)} % de descuento.
              </p>
            )}
            {q.promoInvalid && <p className="text-xs text-rose-600">El código no es válido.</p>}
            {q.promoCode && q.reason === "cantidad" && (
              <p className="text-xs text-slate-500">Los descuentos no se suman: se aplica el mayor.</p>
            )}
            <dl className="space-y-1 rounded-xl bg-surf p-4 text-sm">
              <div className="flex justify-between">
                <dt>Subtotal</dt>
                <dd>{formatArs(q.subtotalArs)}</dd>
              </div>
              {q.discountCursosArs > 0 && (
                <div className="flex justify-between text-emerald-800">
                  <dt>
                    {q.reason === "codigo" ? `Código ${q.promoCode} (${Math.round(q.rate * 100)}%)` : `Descuento ${Math.round(q.rate * 100)}% en cursos`}
                  </dt>
                  <dd>− {formatArs(q.discountCursosArs)}</dd>
                </div>
              )}
              {q.discountGuiasArs > 0 && (
                <div className="flex justify-between text-emerald-800">
                  <dt>{q.combos?.length ? "Combo curso + guía" : `Descuento ${Math.round(q.rateGuias * 100)}% en guías`}</dt>
                  <dd>− {formatArs(q.discountGuiasArs)}</dd>
                </div>
              )}
              <div className="flex justify-between text-base font-bold text-navy">
                <dt>Total</dt>
                <dd>{formatArs(q.totalArs)}</dd>
              </div>
              <p className="text-right text-xs text-slate-500">{formatUsd(q.totalUsd)} · pago desde el exterior</p>
            </dl>
            <PagoCarrito slugs={slugs} promo={applied} activo={!!q.pagoArs} activoUsd={!!q.pagoUsd} totalUsd={q.totalUsd} totalArs={q.totalArs} />
            {!q.pagoUsd && (
              <p className="text-xs leading-relaxed text-slate-600">
                ¿Pagás desde el exterior? Escribinos a {EMAIL} y te indicamos cómo hacerlo.
              </p>
            )}
            <p className="text-xs leading-relaxed text-slate-600">
              Pagos desde Argentina: recibís por correo la factura C, a nombre del titular de la cuenta de Mercado Pago con la que pagás. Si la
              necesitás a nombre de una empresa o institución, escribinos a {EMAIL}.
            </p>
          </>
        )}
      </div>
    </section>
  );
}
