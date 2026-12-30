"use client";
import { finRebaja } from "@/lib/pricing";

import Image from "next/image";
import { Estrellas } from "./ResenasCurso";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import AddToCart from "./AddToCart";

export type CursoPortada = {
  slug: string;
  title: string;
  category: string;
  banner: string | null;
  mini: string | null;
  duration: string;
  ars: string;
  usd: string;
  /** Precio de lista tachado, solo con rebaja vigente */
  antesArs: string | null;
  nuevo: boolean;
  /** Reseñas aprobadas (solo si el curso ya llegó al mínimo para mostrarlas) */
  rating: { n: number; promedio: number } | null;
  text: string;
};

const ICONO: Record<string, string> = {
  "Herramientas de IA": "🛠️",
  "Enseñanza, Evaluación y Gestión": "📋",
  "Investigación Académica": "📚",
  "Educación en Salud": "🩺",
  "Inclusión y Ética": "🤝",
};

const Flecha = ({ dir, chica = false }: { dir: number; chica?: boolean }) => (
  <svg viewBox="0 0 24 24" className={chica ? "h-4 w-4" : "h-7 w-7"} fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden>
    <path d={dir > 0 ? "m9 5 7 7-7 7" : "m15 5-7 7 7 7"} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** En el celular cada área muestra hasta 6 fichas; si un área llega a tener más, aparece «Mostrar N más». Desde tablet se ven todas. */
const VISIBLES_CELULAR = 6;

export default function CatalogoNavegable({ cursos, categorias }: { cursos: CursoPortada[]; categorias: readonly string[] }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");
  const [abiertas, setAbiertas] = useState<string[]>([]);
  const [avance, setAvance] = useState(0);
  const pista = useRef<HTMLDivElement>(null);

  const lista = useMemo(() => {
    const t = q.trim().toLowerCase();
    return cursos.filter((c) => (cat === "all" || c.category === cat) && (!t || c.text.includes(t)));
  }, [cursos, q, cat]);

  const mover = (dir: number) => {
    const el = pista.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: "smooth" });
  };
  const alDesplazar = () => {
    const el = pista.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setAvance(max > 0 ? el.scrollLeft / max : 0);
  };
  const elegir = (c: string) => {
    setCat(c);
    pista.current?.scrollTo({ left: 0 });
    setAvance(0);
  };

  const chip = (valor: string, texto: string) => (
    <button
      key={valor}
      onClick={() => elegir(valor)}
      aria-pressed={cat === valor}
      className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-bold whitespace-nowrap transition sm:text-sm ${
        cat === valor ? "border-navy bg-navy text-white" : "border-[#C9D6CF] bg-white text-navy hover:border-brand hover:bg-mint"
      }`}
    >
      {texto}
    </button>
  );

  return (
    <>
      {/* buscador y áreas */}
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <label className="relative block lg:w-64 lg:shrink-0">
            <span aria-hidden className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-slate-400">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2">
                <circle cx="11" cy="11" r="6.5" />
                <path d="m16 16 4.5 4.5" strokeLinecap="round" />
              </svg>
            </span>
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Buscar por tema o herramienta"
              aria-label="Buscar cursos"
              className="h-11 w-full rounded-xl border border-line bg-white pr-3 pl-9 text-sm focus:border-brand focus:outline-none"
            />
          </label>
          <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] lg:mx-0 lg:flex-wrap lg:px-0">
            {chip("all", "Todos")}
            {categorias.map((c) => chip(c, c))}
          </div>
        </div>
      </div>

      {/* carrusel con todos los cursos: se desliza con el dedo; en computadora, con las flechas */}
      <div className="relative mx-auto max-w-6xl">
        {lista.length ? (
          <div
            ref={pista}
            onScroll={alDesplazar}
            aria-label="Cursos disponibles"
            className="flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pt-4 pb-3 [scrollbar-width:none] sm:gap-4 [&::-webkit-scrollbar]:hidden"
          >
            {lista.map((c) => (
              <article
                key={c.slug}
                className="flex w-[78%] max-w-[18rem] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-sm transition hover:border-brand hover:shadow-md sm:w-[17rem] sm:max-w-none lg:w-[calc((100%-3rem)/4)]"
              >
                <Link href={`/cursos/${c.slug}`} className="relative block aspect-video bg-mint" tabIndex={-1} aria-hidden>
                  {c.banner && <Image src={c.banner} alt="" fill sizes="(min-width:1024px) 280px, 75vw" className="object-cover" />}
                  <span className={`absolute top-2 right-2 truncate rounded-full bg-white/95 py-0.5 text-[0.68rem] font-bold text-brand max-w-[calc(100%-1rem)] px-2.5`}>
                    {c.category}
                  </span>
                  {c.nuevo && (
                    <span className="absolute top-8 right-2 rounded-md bg-[#C3E3CF] px-2 py-0.5 text-[0.65rem] font-extrabold tracking-widest text-navy">
                      NUEVO
                    </span>
                  )}
                </Link>
                <div className="flex flex-1 flex-col p-3">
                  <h3 className="flex min-h-[4.1rem] items-center rounded-[10px] bg-titulo px-3 py-2 font-display text-[0.98rem] leading-snug font-semibold text-white">
                    <Link href={`/cursos/${c.slug}`} className="line-clamp-3">
                      {c.title}
                    </Link>
                  </h3>
                  {c.rating && (
                    <span className="mt-2">
                      <Estrellas promedio={c.rating.promedio} n={c.rating.n} chico />
                    </span>
                  )}
                  <p className="mt-2 text-xs text-slate-500">{c.duration} · En línea · Con certificado</p>
                  <p className="mt-1.5 flex flex-col leading-tight">
                    {c.antesArs && <span className="text-[0.65rem] font-bold tracking-wide text-brand uppercase">Promo hasta el {finRebaja()}</span>}
                    <span className="flex flex-wrap items-baseline gap-x-2">
                      <span className="text-lg font-extrabold text-navy">{c.ars}</span>
                      {c.antesArs && <s className="text-xs font-semibold text-slate-400">{c.antesArs}</s>}
                    </span>
                    <span className="mt-0.5 text-[0.7rem] text-slate-500">{c.usd} · pago desde el exterior</span>
                  </p>
                  <div className="mt-auto flex gap-2 pt-3">
                    <Link
                      href={`/cursos/${c.slug}`}
                      className="flex h-10 flex-1 items-center justify-center rounded-xl bg-navy text-sm font-bold text-white hover:bg-brand"
                    >
                      Ver curso
                    </Link>
                    <AddToCart slug={c.slug} size="icono" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mx-4 mt-4 rounded-2xl border border-line bg-white p-6 text-center">
            <p className="text-sm font-semibold text-navy">No se encontraron cursos con esos criterios.</p>
            <button onClick={() => (setQ(""), elegir("all"))} className="mt-2 text-xs font-bold text-brand hover:underline">
              Restablecer filtros
            </button>
          </div>
        )}
        {lista.length > 1 && (
          <>
            <button
              onClick={() => mover(-1)}
              aria-label="Cursos anteriores"
              disabled={avance <= 0.01}
              className="absolute top-[36%] -left-1 hidden h-14 w-14 items-center justify-center rounded-full bg-navy text-white shadow-lg ring-4 ring-white transition hover:scale-105 hover:bg-brand disabled:pointer-events-none disabled:opacity-0 sm:flex xl:-left-6"
            >
              <Flecha dir={-1} />
            </button>
            <button
              onClick={() => mover(1)}
              aria-label="Más cursos"
              disabled={avance >= 0.99}
              className="absolute top-[36%] -right-1 hidden h-14 w-14 items-center justify-center rounded-full bg-navy text-white shadow-lg ring-4 ring-white transition hover:scale-105 hover:bg-brand disabled:pointer-events-none disabled:opacity-0 sm:flex xl:-right-6"
            >
              <Flecha dir={1} />
            </button>
            {/* en el celular: aviso de que hay más cursos para deslizar (se va al deslizar) */}
            <button
              onClick={() => mover(1)}
              aria-label="Más cursos"
              className={`absolute top-[30%] right-2 flex items-center gap-1 rounded-full bg-navy/90 py-2 pr-2 pl-3 text-xs font-bold text-white shadow-lg transition-opacity duration-300 sm:hidden ${
                avance > 0.03 ? "pointer-events-none opacity-0" : "animate-[deslizar_1.6s_ease-in-out_infinite]"
              }`}
            >
              Deslizá
              <Flecha dir={1} chica />
            </button>
            {/* cuánto falta recorrer */}
            <div aria-hidden className="mx-auto mt-1 h-1.5 w-32 overflow-hidden rounded-full bg-line sm:h-1 sm:w-24">
              <div className="h-full rounded-full bg-brand" style={{ width: `${Math.max(18, avance * 100)}%` }} />
            </div>
          </>
        )}
      </div>

      {/* fichas chicas por área: franja blanca propia, con la línea salvia arriba, para que se note el cambio de sección */}
      <div className="mt-8 border-t-4 border-sage bg-white">
      <div className="mx-auto max-w-6xl px-4 pt-8 pb-2">
        <h2 className="text-xl font-bold text-navy sm:text-2xl">Explorá por área</h2>
        <div className="mt-2 grid gap-x-8 lg:grid-cols-2">
          {categorias.map((area) => {
            const delArea = cursos.filter((c) => c.category === area);
            if (!delArea.length) return null;
            const abierta = abiertas.includes(area);
            const resto = delArea.length - VISIBLES_CELULAR;
            return (
              <section key={area} className="pt-5">
                <h3 className="mb-3 flex items-center gap-2 border-b border-sage/60 pb-2 text-base font-extrabold text-navy">
                  <span aria-hidden>{ICONO[area] ?? "•"}</span>
                  {area}
                  <span className="text-xs font-semibold text-slate-500">· {delArea.length}</span>
                </h3>
                <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
                  {delArea.map((c, k) => (
                    <li key={c.slug} className={k >= VISIBLES_CELULAR && !abierta ? "hidden sm:block" : ""}>
                      <Link
                        href={`/cursos/${c.slug}`}
                        className="group flex h-full items-center gap-3 rounded-2xl border border-line bg-white p-2 pr-3 transition hover:border-brand hover:bg-mint/40"
                      >
                        <span className="relative h-[4.5rem] w-[4.5rem] shrink-0 overflow-hidden rounded-xl bg-mint">
                          {c.mini && <Image src={c.mini} alt="" fill sizes="72px" className="object-cover" />}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-[0.68rem] font-semibold text-slate-500">
                            Curso · {c.duration}
                            {c.nuevo && <span className="ml-1.5 rounded bg-[#C3E3CF] px-1.5 py-px text-[0.6rem] font-extrabold tracking-wider text-navy">NUEVO</span>}
                          </span>
                          <span className="mt-0.5 block text-sm leading-snug font-bold text-navy">{c.title}</span>
                          <span className="mt-1 block text-xs leading-tight font-bold text-brand">
                            {c.ars}
                            {c.antesArs && <s className="ml-1.5 font-semibold text-slate-400">{c.antesArs}</s>}
                            {c.antesArs && <span className="ml-1.5 text-[0.62rem] font-bold text-brand uppercase">hasta el {finRebaja()}</span>}
                          </span>
                          <span className="block text-[0.68rem] leading-tight text-slate-500">{c.usd} · desde el exterior</span>
                        </span>
                        <span aria-hidden className="text-xl text-sage transition group-hover:translate-x-0.5 group-hover:text-brand">
                          ›
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                {resto > 0 && !abierta && (
                  <button
                    onClick={() => setAbiertas((a) => [...a, area])}
                    className="mt-2 w-full rounded-xl border-[1.5px] border-brand bg-white py-2.5 text-sm font-bold text-brand hover:bg-mint sm:hidden"
                  >
                    Mostrar {resto} más
                  </button>
                )}
              </section>
            );
          })}
        </div>
      </div>
      </div>
    </>
  );
}
