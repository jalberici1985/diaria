"use client";
import { useState } from "react";

// Tarjetas de repaso (práctica de recuperación): primero se intenta recordar, después se da vuelta.
export default function Flashcards({ cards }: { cards: { front: string; back: string }[] }) {
  const [i, setI] = useState(0);
  const [flip, setFlip] = useState(false);
  const [known, setKnown] = useState<Set<number>>(new Set());
  const c = cards[i];
  const go = (n: number) => { setFlip(false); setI((n + cards.length) % cards.length); };
  return (
    <div className="space-y-3">
      <button
        type="button"
        onClick={() => setFlip((f) => !f)}
        className={`flex min-h-44 w-full flex-col items-center justify-center rounded-2xl border p-6 text-center transition ${flip ? "border-brand bg-mint" : "border-line bg-white hover:border-sage"}`}
        aria-live="polite"
      >
        <span className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">{flip ? "Respuesta" : `Tarjeta ${i + 1} de ${cards.length} · tocá para ver la respuesta`}</span>
        <span className={`text-base ${flip ? "text-slate-700" : "font-bold text-navy"}`}>{flip ? c.back : c.front}</span>
      </button>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button type="button" onClick={() => go(i - 1)} className="rounded-full border border-line bg-white px-4 py-1.5 text-sm font-semibold text-navy">← Anterior</button>
        {flip && (
          <div className="flex gap-2">
            <button type="button" onClick={() => { setKnown((k) => new Set(k).add(i)); go(i + 1); }} className="rounded-full bg-brand px-4 py-1.5 text-sm font-semibold text-white">La sabía</button>
            <button type="button" onClick={() => { setKnown((k) => { const n = new Set(k); n.delete(i); return n; }); go(i + 1); }} className="rounded-full border border-amber-300 bg-amber-50 px-4 py-1.5 text-sm font-semibold text-amber-800">Repasar de nuevo</button>
          </div>
        )}
        <button type="button" onClick={() => go(i + 1)} className="rounded-full border border-line bg-white px-4 py-1.5 text-sm font-semibold text-navy">Siguiente →</button>
      </div>
      <p className="text-center text-xs text-slate-500">Recordadas: {known.size} de {cards.length}</p>
    </div>
  );
}
