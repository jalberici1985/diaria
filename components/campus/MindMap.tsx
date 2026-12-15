"use client";
import { useState } from "react";
import type { MindMap as M } from "@/content/campus/types";
import { Inline } from "./Markdown";
import { Contador, aparecer, useAlVer, useExplorar, type Avance } from "./Explorar";

// Mapa ilustrado interactivo: primero aparece la idea central y después las ramas, de a una.
// Cada rama se abre al tocarla; al abrir todas, el paso se marca como completado.
export default function MindMap({ map, avance }: { map: M; avance?: Avance }) {
  const total = map.branches.length;
  const half = Math.ceil(total / 2);
  const { ref, visto } = useAlVer<HTMLElement>();
  const { vistas, ver, completo } = useExplorar(total, avance);
  const [abiertas, setAbiertas] = useState<Set<number>>(new Set());

  const tocar = (i: number) => {
    ver(i);
    setAbiertas((s) => {
      const n = new Set(s);
      if (n.has(i)) n.delete(i);
      else n.add(i);
      return n;
    });
  };

  const rama = (b: M["branches"][number], i: number, side: "l" | "r") => {
    const abierta = abiertas.has(i);
    return (
      <div
        key={i}
        className={`relative ${aparecer(visto)} ${side === "l" ? "lg:mr-4" : "lg:ml-4"}`}
        style={{ transitionDelay: visto ? `${300 + i * 150}ms` : "0ms" }}
      >
        <span aria-hidden className={`absolute top-7 hidden h-0.5 w-4 bg-sage lg:block ${side === "l" ? "-right-4" : "-left-4"}`} />
        <button
          type="button"
          onClick={() => tocar(i)}
          aria-expanded={abierta}
          className={`w-full rounded-xl border p-3 text-left shadow-sm transition ${abierta ? "border-brand bg-white" : "border-line bg-white hover:border-sage"}`}
        >
          <span className="flex items-center gap-2 text-sm font-bold text-navy">
            <span
              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs ${vistas.has(i) ? "bg-brand text-white" : "bg-mint text-brand"}`}
            >
              {vistas.has(i) ? "✓" : i + 1}
            </span>
            <span className="flex-1">{b.title}</span>
            <span aria-hidden className={`text-brand transition-transform ${abierta ? "rotate-45" : ""}`}>
              +
            </span>
          </span>
          <span
            className={`grid transition-all duration-300 ${abierta ? "mt-2 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
          >
            <span className="overflow-hidden">
              <span className="block space-y-1 text-sm text-slate-600">
                {b.items.map((it, j) => (
                  <span key={j} className="flex gap-1.5">
                    <span className="text-sage">•</span>
                    <span>
                      <Inline text={it} />
                    </span>
                  </span>
                ))}
              </span>
            </span>
          </span>
        </button>
      </div>
    );
  };

  return (
    <figure ref={ref} className="space-y-4 rounded-2xl bg-gradient-to-br from-surf to-mint p-4 sm:p-6">
      <Contador vistas={vistas.size} total={total} completo={completo} texto="Tocá cada rama para ver sus ideas." />
      <div className="grid items-start gap-3 lg:grid-cols-[1fr_220px_1fr] lg:items-center">
        <div className="order-2 flex flex-col gap-3 lg:order-1">{map.branches.slice(0, half).map((b, i) => rama(b, i, "l"))}</div>
        <div className="order-1 flex justify-center lg:order-2">
          <div
            className={`flex aspect-square w-44 items-center justify-center rounded-full border-4 border-sage bg-navy p-5 text-center text-base font-bold leading-snug text-white shadow-lg motion-safe:transition-all motion-safe:duration-700 sm:w-48 ${visto ? "scale-100 opacity-100" : "motion-safe:scale-75 motion-safe:opacity-0"}`}
          >
            {map.center}
          </div>
        </div>
        <div className="order-3 flex flex-col gap-3">{map.branches.slice(half).map((b, i) => rama(b, half + i, "r"))}</div>
      </div>
    </figure>
  );
}
