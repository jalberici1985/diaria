"use client";
import { useEffect, useRef, useState } from "react";
import type { Slide } from "@/content/campus/types";
import { Inline } from "./Markdown";
import { Contador, useExplorar, type Avance } from "./Explorar";

// Mini presentación: instructivo visual en diapositivas que se deslizan con el dedo (como las fichas).
// Mismo formato en todos los cursos; al ver todas las diapositivas, el paso se marca como completado.

const ETIQUETAS = [
  "bg-sky-100 text-sky-900",
  "bg-amber-100 text-amber-900",
  "bg-mint text-navy",
  "bg-rose-100 text-rose-900",
  "bg-violet-100 text-violet-900",
  "bg-lime-100 text-lime-900",
];

function Titulo({ children }: { children: string }) {
  return <h3 className="text-lg font-extrabold leading-tight text-navy sm:text-2xl">{children}</h3>;
}

function Diapositiva({ s }: { s: Slide }) {
  switch (s.tipo) {
    case "portada":
      return (
        <div className="flex h-full min-h-56 flex-col justify-center gap-4 rounded-2xl bg-navy p-6 text-white sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-mint/80">DIARIA · Capacitación docente</p>
          <p className="text-2xl font-extrabold leading-tight sm:text-4xl">{s.titulo}</p>
          {s.bajada && <p className="text-base text-mint sm:text-lg">{s.bajada}</p>}
        </div>
      );
    case "cierre":
      return (
        <div className="flex h-full min-h-56 flex-col justify-center gap-3 rounded-2xl bg-navy p-6 text-white sm:p-10">
          <p className="text-2xl font-extrabold leading-tight sm:text-3xl">{s.frase}</p>
          {s.bajada && <p className="text-base text-mint">{s.bajada}</p>}
        </div>
      );
    case "tarjetas":
      return (
        <div className="space-y-4">
          <Titulo>{s.titulo}</Titulo>
          <div className="grid gap-3 sm:grid-cols-2">
            {s.tarjetas.map((t, i) => (
              <div key={i} className="flex gap-3 rounded-xl border border-line bg-white p-3 sm:p-4">
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-mint text-base sm:h-10 sm:w-10 sm:text-lg"
                  aria-hidden
                >
                  {t.icono}
                </span>
                <div>
                  <p className="text-sm font-bold text-navy sm:text-base">{t.titulo}</p>
                  <p className="text-sm text-slate-600">
                    <Inline text={t.texto} />
                  </p>
                </div>
              </div>
            ))}
          </div>
          {s.nota && <p className="rounded-xl bg-mint px-4 py-3 text-sm font-semibold text-brand">{s.nota}</p>}
        </div>
      );
    case "comparacion":
      return (
        <div className="space-y-4">
          <Titulo>{s.titulo}</Titulo>
          <div className="grid items-stretch gap-3 sm:grid-cols-[1fr_auto_1fr]">
            {[s.izq, null, s.der].map((col, i) =>
              col ? (
                <div key={i} className={`rounded-xl border p-4 ${i ? "border-brand bg-mint" : "border-line bg-white"}`}>
                  <p className="mb-2 font-bold text-navy">{col.titulo}</p>
                  <ul className="space-y-1.5 text-sm text-slate-700">
                    {col.items.map((it, j) => (
                      <li key={j} className="flex gap-2">
                        <span className={i ? "font-bold text-brand" : "text-slate-400"}>{i ? "✓" : "–"}</span>
                        <span>
                          <Inline text={it} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <span key={i} aria-hidden className="flex items-center justify-center text-2xl font-bold text-brand max-sm:rotate-90">
                  →
                </span>
              ),
            )}
          </div>
        </div>
      );
    case "pedido": {
      const etiquetas = [...new Set(s.fragmentos.map((f) => f.etiqueta))];
      const color = (e: string) => ETIQUETAS[etiquetas.indexOf(e) % ETIQUETAS.length];
      return (
        <div className="space-y-4">
          <Titulo>{s.titulo}</Titulo>
          <p className="rounded-xl border border-line bg-white p-3 text-sm leading-7 text-slate-800 sm:p-4 sm:text-base sm:leading-loose">
            «
            {s.fragmentos.map((f, i) => (
              <span key={i} className={`rounded px-1 py-0.5 [box-decoration-break:clone] ${color(f.etiqueta)}`}>
                {f.texto}
              </span>
            ))}
            »
          </p>
          <ul className="flex flex-wrap gap-1.5 text-[11px] font-bold sm:gap-2 sm:text-xs">
            {etiquetas.map((e) => (
              <li key={e} className={`rounded-full px-2.5 py-0.5 sm:px-3 sm:py-1 ${color(e)}`}>
                {e}
              </li>
            ))}
          </ul>
        </div>
      );
    }
    case "pantalla":
      return (
        <div className="grid items-center gap-3 sm:grid-cols-[1fr_250px] sm:gap-4">
          <div className="space-y-3">
            <Titulo>{s.titulo}</Titulo>
            {s.nota && <p className="text-sm text-slate-600">{s.nota}</p>}
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Ejemplo ilustrativo</p>
          </div>
          <div
            className="mx-auto w-[230px] rounded-[2rem] border-[6px] sm:w-[250px] border-navy bg-white p-3 shadow-lg"
            aria-label="Maqueta de la pantalla de un celular"
          >
            <div className="mx-auto mb-2 h-1.5 w-14 rounded-full bg-line" />
            <p className="text-[11px] font-semibold uppercase tracking-wide text-brand">{s.encabezado}</p>
            <p className="mt-1 text-sm font-bold leading-snug text-navy">{s.pregunta}</p>
            <div className="mt-2 space-y-1.5">
              {s.opciones.map((o, i) => (
                <p
                  key={i}
                  className={`rounded-lg border px-2 py-1.5 text-xs ${i === s.elegida ? "border-brand bg-mint font-semibold text-navy" : "border-line text-slate-600"}`}
                >
                  {o}
                </p>
              ))}
            </div>
            <p className="mt-2 rounded-lg bg-amber-50 p-2 text-[11px] leading-snug text-amber-900">{s.devolucion}</p>
          </div>
        </div>
      );
    case "lista":
      return (
        <div className="space-y-4">
          <Titulo>{s.titulo}</Titulo>
          <ol className="space-y-2">
            {s.items.map((it, i) => (
              <li key={i} className="flex items-center gap-3 rounded-xl border border-line bg-white p-2.5 text-sm sm:p-3 sm:text-base">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">
                  {i + 1}
                </span>
                <span className="text-slate-800">
                  <Inline text={it} />
                </span>
              </li>
            ))}
          </ol>
          {s.nota && <p className="rounded-xl bg-mint px-4 py-3 text-sm font-semibold text-brand">{s.nota}</p>}
        </div>
      );
  }
}

export default function Presentacion({ slides, avance }: { slides: Slide[]; avance?: Avance }) {
  const track = useRef<HTMLDivElement>(null);
  const caras = useRef<(HTMLDivElement | null)[]>([]);
  const [i, setI] = useState(0);
  const [alto, setAlto] = useState<number>();
  const { vistas, ver, completo } = useExplorar(slides.length, avance);

  useEffect(() => ver(i), [i]); // eslint-disable-line react-hooks/exhaustive-deps

  // el recuadro se adapta a la diapositiva que se está viendo (en el celular, cada una entra en una pantalla)
  useEffect(() => {
    const el = caras.current[i];
    if (!el) return;
    const medir = () => setAlto(el.offsetHeight);
    medir();
    const ro = new ResizeObserver(medir);
    ro.observe(el);
    return () => ro.disconnect();
  }, [i]);

  const go = (n: number) => {
    const el = track.current;
    if (el) el.scrollTo({ left: n * el.clientWidth, behavior: "smooth" });
  };

  return (
    <div className="space-y-3">
      <Contador
        vistas={vistas.size}
        total={slides.length}
        completo={completo}
        texto="Deslizá o usá las flechas para pasar de diapositiva."
      />
      <div className="rounded-2xl border border-line bg-surf p-2 sm:p-3">
        <div
          ref={track}
          onScroll={() => {
            const el = track.current;
            if (el) setI(Math.round(el.scrollLeft / el.clientWidth));
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") go(Math.min(slides.length - 1, i + 1));
            if (e.key === "ArrowLeft") go(Math.max(0, i - 1));
          }}
          tabIndex={0}
          aria-roledescription="presentación"
          aria-label="Diapositivas"
          style={{ height: alto }}
          className="flex items-start snap-x snap-mandatory overflow-x-auto overflow-y-hidden motion-safe:transition-[height] motion-safe:duration-300 [scrollbar-width:none] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand [&::-webkit-scrollbar]:hidden"
        >
          {slides.map((s, k) => (
            <div
              key={k}
              className="w-full shrink-0 snap-center px-1"
              aria-roledescription="diapositiva"
              aria-label={`Diapositiva ${k + 1} de ${slides.length}`}
            >
              <div
                ref={(el) => {
                  caras.current[k] = el;
                }}
                className={`pb-1 sm:min-h-[22rem] ${k === i ? "motion-safe:animate-[aparecer_.4s_ease-out]" : ""}`}
              >
                <Diapositiva s={s} />
              </div>
            </div>
          ))}
        </div>
        <div className="mt-2 flex items-center justify-center gap-4 px-1">
          <button
            type="button"
            onClick={() => go(Math.max(0, i - 1))}
            disabled={i === 0}
            aria-label="Diapositiva anterior"
            className="h-10 w-10 rounded-full border border-line bg-white font-bold text-navy disabled:opacity-30"
          >
            ←
          </button>
          <div className="flex items-center gap-1.5">
            {slides.map((_, k) => (
              <button
                key={k}
                type="button"
                onClick={() => go(k)}
                aria-label={`Ir a la diapositiva ${k + 1}`}
                className={`h-2.5 rounded-full transition-all ${k === i ? "w-6 bg-brand" : vistas.has(k) ? "w-2.5 bg-sage" : "w-2.5 bg-line"}`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => go(Math.min(slides.length - 1, i + 1))}
            disabled={i === slides.length - 1}
            aria-label="Diapositiva siguiente"
            className="h-10 w-10 rounded-full bg-brand font-bold text-white disabled:opacity-30"
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}
