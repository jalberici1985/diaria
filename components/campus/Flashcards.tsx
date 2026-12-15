"use client";
import { useEffect, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { completarPaso } from "@/app/campus/acciones";
import { Check } from "./MarkDone";

/**
 * Autoevaluación en fichas (práctica de recuperación): carrusel que se desliza con el dedo,
 * cada ficha se da vuelta al tocarla y los puntos muestran el avance.
 * Al ver todas las respuestas, el paso se marca como completado solo.
 */
export default function Flashcards({
  cards,
  slug,
  stepKey,
  done,
}: {
  cards: { front: string; back: string }[];
  slug: string;
  stepKey: string;
  done: boolean;
}) {
  const track = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  // vueltas: fichas que hoy muestran la respuesta; vistas: fichas cuya respuesta ya se vio alguna vez
  const [vueltas, setVueltas] = useState<Set<number>>(new Set());
  const [flipped, setFlipped] = useState<Set<number>>(new Set());
  const [ok, setOk] = useState(done);
  const [, start] = useTransition();
  const router = useRouter();

  const go = (n: number) => {
    const el = track.current;
    if (!el) return;
    el.scrollTo({ left: n * el.clientWidth, behavior: "smooth" });
  };

  const onScroll = () => {
    const el = track.current;
    if (el) setI(Math.round(el.scrollLeft / el.clientWidth));
  };

  useEffect(() => {
    if (ok || flipped.size < cards.length) return;
    setOk(true);
    start(async () => {
      await completarPaso(slug, stepKey);
      router.refresh();
    });
  }, [flipped, cards.length, ok, slug, stepKey, router]);

  return (
    <div className="space-y-3">
      <p className="text-sm text-slate-600">
        Leé la pregunta, intentá responderla de memoria y tocá la ficha para ver la respuesta. Deslizá o usá las flechas para pasar a la
        siguiente.
      </p>
      <div
        ref={track}
        onScroll={onScroll}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(Math.min(cards.length - 1, i + 1));
          if (e.key === "ArrowLeft") go(Math.max(0, i - 1));
        }}
        tabIndex={0}
        aria-roledescription="carrusel"
        aria-label="Fichas de autoevaluación"
        className="flex snap-x snap-mandatory overflow-x-auto rounded-2xl [scrollbar-width:none] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand [&::-webkit-scrollbar]:hidden"
      >
        {cards.map((c, k) => {
          const f = vueltas.has(k);
          return (
            <div
              key={k}
              className="w-full shrink-0 snap-center px-0.5"
              aria-roledescription="ficha"
              aria-label={`Ficha ${k + 1} de ${cards.length}`}
            >
              <button
                type="button"
                onClick={() => {
                  setVueltas((s) => {
                    const n = new Set(s);
                    if (n.has(k)) n.delete(k);
                    else n.add(k);
                    return n;
                  });
                  setFlipped((s) => (s.has(k) ? s : new Set(s).add(k)));
                }}
                className={`flex min-h-52 w-full flex-col items-center justify-center rounded-2xl border-2 p-6 text-center transition ${
                  f ? "border-brand bg-mint" : "border-sage/40 bg-gradient-to-br from-white to-surf hover:border-sage"
                }`}
                aria-live="polite"
              >
                <span className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  {f ? "Respuesta" : `Ficha ${k + 1} de ${cards.length}`}
                </span>
                <span className={`text-base sm:text-lg ${f ? "text-slate-700" : "font-bold text-navy"}`}>{f ? c.back : c.front}</span>
                <span className="mt-3 text-xs font-semibold text-brand">
                  {f ? "Tocá de nuevo para ver la pregunta" : "Tocá para ver la respuesta"}
                </span>
              </button>
            </div>
          );
        })}
      </div>
      <div className="flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => go(Math.max(0, i - 1))}
          disabled={i === 0}
          aria-label="Ficha anterior"
          className="h-10 w-10 rounded-full border border-line bg-white font-bold text-navy disabled:opacity-30"
        >
          ←
        </button>
        <div className="flex items-center justify-center gap-1.5" role="tablist" aria-label="Elegir ficha">
          {cards.map((_, k) => (
            <button
              key={k}
              type="button"
              role="tab"
              aria-selected={k === i}
              aria-label={`Ir a la ficha ${k + 1}`}
              onClick={() => go(k)}
              className={`h-2.5 rounded-full transition-all ${k === i ? "w-6 bg-brand" : flipped.has(k) ? "w-2.5 bg-sage" : "w-2.5 bg-line"}`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => go(Math.min(cards.length - 1, i + 1))}
          disabled={i === cards.length - 1}
          aria-label="Ficha siguiente"
          className="h-10 w-10 rounded-full bg-brand font-bold text-white disabled:opacity-30"
        >
          →
        </button>
      </div>
      <p className="flex items-center justify-center gap-2 text-xs text-slate-500">
        {ok ? (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-mint px-3 py-1 font-semibold text-brand">
            <Check className="h-3.5 w-3.5" /> Autoevaluación completada
          </span>
        ) : (
          `Respuestas vistas: ${flipped.size} de ${cards.length}`
        )}
      </p>
    </div>
  );
}
