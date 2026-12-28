"use client";
import { useState } from "react";
import type { Diagram as D } from "@/content/campus/types";
import { Inline } from "./Markdown";
import { Contador, aparecer, useAlVer, useExplorar, type Avance } from "./Explorar";

// Esquemas interactivos propios: se dibujan con HTML y los colores de la marca.
// Cada parte se descubre al tocarla («tocá para explorar»); al ver todas, el paso se marca como completado.

function Num({ n, ok, activo }: { n: number; ok?: boolean; activo?: boolean }) {
  return (
    <span
      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold transition ${
        activo ? "bg-brand text-white ring-4 ring-sage/40" : ok ? "bg-brand text-white" : "bg-mint text-brand"
      }`}
    >
      {ok && !activo ? "✓" : n}
    </span>
  );
}

/** Pasos que se recorren con «Anterior» y «Siguiente» (proceso, ciclo y capas). */
function Recorrido({
  partes,
  avance,
  texto,
  vista,
}: {
  partes: { title: string; text: string }[];
  avance?: Avance;
  texto: string;
  vista: (activo: number, ir: (i: number) => void, vistas: Set<number>) => React.ReactNode;
}) {
  const { vistas, ver, completo } = useExplorar(partes.length, avance);
  const [activo, setActivo] = useState(-1);
  const ir = (i: number) => {
    setActivo(i);
    ver(i);
  };
  const p = partes[activo];
  return (
    <div className="space-y-4">
      <Contador vistas={vistas.size} total={partes.length} completo={completo} texto={texto} />
      {vista(activo, ir, vistas)}
      <div className="min-h-28 rounded-2xl border-2 border-brand/30 bg-white p-4 sm:p-5" aria-live="polite">
        {p ? (
          <div key={activo} className="motion-safe:animate-[aparecer_.35s_ease-out]">
            <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
              Paso {activo + 1} de {partes.length}
            </p>
            <p className="text-lg font-bold text-navy">{p.title}</p>
            <p className="mt-1 text-slate-700">
              <Inline text={p.text} />
            </p>
          </div>
        ) : (
          <p className="text-slate-500">Tocá «Empezar» o cualquier parte del esquema.</p>
        )}
        <div className="mt-4 flex gap-2">
          {activo > 0 && (
            <button
              type="button"
              onClick={() => ir(activo - 1)}
              className="rounded-full border border-line px-4 py-2 text-sm font-semibold text-navy hover:bg-surf"
            >
              ← Anterior
            </button>
          )}
          {activo < partes.length - 1 && (
            <button
              type="button"
              onClick={() => ir(activo + 1)}
              className="rounded-full bg-brand px-4 py-2 text-sm font-bold text-white hover:bg-navy"
            >
              {activo < 0 ? "Empezar" : "Siguiente →"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/** Tarjetas que muestran su texto al tocarlas (comparación y matriz). */
function Tarjeta({
  title,
  abierta,
  ok,
  onClick,
  children,
  destacada,
}: {
  title: string;
  abierta: boolean;
  ok: boolean;
  onClick: () => void;
  children: React.ReactNode;
  destacada?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={abierta}
      className={`w-full rounded-xl border p-4 text-left transition ${abierta ? (destacada ? "border-brand bg-mint" : "border-brand bg-white") : "border-line bg-white hover:border-sage"}`}
    >
      {/* si el título no entra junto al aviso (celular, cuadrantes angostos), el aviso baja al renglón siguiente */}
      <span className="flex flex-wrap items-center gap-x-2 gap-y-1 font-bold text-navy">
        <span className="min-w-0 grow break-words">{title}</span>
        <span className={`whitespace-nowrap text-xs ${ok ? "text-brand" : "text-slate-400"}`}>{ok ? "✓" : "Tocá para ver"}</span>
      </span>
      <span className={`grid transition-all duration-300 ${abierta ? "mt-2 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
        <span className="overflow-hidden">{children}</span>
      </span>
    </button>
  );
}

function Abribles({
  total,
  avance,
  texto,
  children,
}: {
  total: number;
  avance?: Avance;
  texto: string;
  children: (abiertas: Set<number>, tocar: (i: number) => void, vistas: Set<number>) => React.ReactNode;
}) {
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
  return (
    <div className="space-y-4">
      <Contador vistas={vistas.size} total={total} completo={completo} texto={texto} />
      {children(abiertas, tocar, vistas)}
    </div>
  );
}

export default function Diagram({ d, avance }: { d: D; avance?: Avance }) {
  const { ref, visto } = useAlVer<HTMLDivElement>();
  const demora = (i: number) => ({ transitionDelay: visto ? `${i * 120}ms` : "0ms" });

  const cuerpo = () => {
    switch (d.type) {
      case "proceso":
        return (
          <Recorrido
            partes={d.steps}
            avance={avance}
            texto="Recorré los pasos en orden."
            vista={(activo, ir, vistas) => (
              <ol className="flex flex-wrap items-center gap-2">
                {d.steps.map((s, i) => (
                  <li key={i} className={`flex items-center gap-2 ${aparecer(visto)}`} style={demora(i)}>
                    <button
                      type="button"
                      onClick={() => ir(i)}
                      aria-current={activo === i ? "step" : undefined}
                      className={`flex items-center gap-2 rounded-full border py-1 pl-1 pr-3 text-sm font-semibold transition ${activo === i ? "border-brand bg-mint text-navy" : "border-line bg-white text-slate-700 hover:border-sage"}`}
                    >
                      <Num n={i + 1} ok={vistas.has(i)} activo={activo === i} />
                      {s.title}
                    </button>
                    {i < d.steps.length - 1 && (
                      <span aria-hidden className={`h-0.5 w-4 transition-colors ${vistas.has(i + 1) ? "bg-brand" : "bg-line"}`} />
                    )}
                  </li>
                ))}
              </ol>
            )}
          />
        );
      case "ciclo": {
        const n = d.steps.length;
        return (
          <Recorrido
            partes={d.steps}
            avance={avance}
            texto="Recorré cada etapa del ciclo."
            vista={(activo, ir, vistas) => (
              <div className="relative mx-auto aspect-square w-full max-w-[420px]">
                <div className="absolute inset-[16%] rounded-full border-2 border-dashed border-sage motion-safe:animate-[spin_60s_linear_infinite]" />
                <div className="absolute inset-[34%] flex items-center justify-center rounded-full bg-navy p-2 text-center text-xs font-bold text-white sm:text-sm">
                  {d.center}
                </div>
                {d.steps.map((s, i) => {
                  const a = (i / n) * 2 * Math.PI - Math.PI / 2;
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => ir(i)}
                      aria-current={activo === i ? "step" : undefined}
                      className={`absolute flex w-[30%] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1 rounded-xl border bg-white p-2 text-center text-xs font-bold text-navy shadow-sm transition sm:text-sm ${activo === i ? "scale-110 border-brand" : "border-line hover:border-sage"} ${aparecer(visto)}`}
                      style={{ left: `${50 + 34 * Math.cos(a)}%`, top: `${50 + 34 * Math.sin(a)}%`, ...demora(i) }}
                    >
                      <Num n={i + 1} ok={vistas.has(i)} activo={activo === i} />
                      {s.title}
                    </button>
                  );
                })}
              </div>
            )}
          />
        );
      }
      case "capas":
        return (
          <Recorrido
            partes={d.layers}
            avance={avance}
            texto="Recorré cada capa, de la primera a la última."
            vista={(activo, ir, vistas) => (
              <div className="space-y-2">
                {d.layers.map((l, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => ir(i)}
                    aria-current={activo === i ? "step" : undefined}
                    className={`flex w-full items-center justify-center gap-2 rounded-xl border p-3 font-bold text-navy transition ${activo === i ? "border-brand ring-2 ring-sage/40" : "border-line"} ${aparecer(visto)}`}
                    style={{
                      marginInline: `${i * 4}%`,
                      width: `${100 - i * 8}%`,
                      background: `color-mix(in srgb, #3B5948 ${8 + i * 10}%, white)`,
                      ...demora(i),
                    }}
                  >
                    {vistas.has(i) && <span className="text-brand">✓</span>}
                    {l.title}
                  </button>
                ))}
              </div>
            )}
          />
        );
      case "comparacion":
        return (
          <Abribles total={2} avance={avance} texto="Tocá cada lado para comparar.">
            {(abiertas, tocar, vistas) => (
              <div className="grid gap-3 md:grid-cols-2">
                {[d.left, d.right].map((col, i) => (
                  <div key={i} className={aparecer(visto)} style={demora(i)}>
                    <Tarjeta title={col.title} abierta={abiertas.has(i)} ok={vistas.has(i)} onClick={() => tocar(i)} destacada={i === 1}>
                      <span className="block space-y-2 text-sm">
                        {col.items.map((it, j) => (
                          <span key={j} className="flex gap-2">
                            <span className={`mt-0.5 font-bold ${i ? "text-brand" : "text-slate-400"}`}>{i ? "✓" : "–"}</span>
                            <span className="text-slate-700">
                              <Inline text={it} />
                            </span>
                          </span>
                        ))}
                      </span>
                    </Tarjeta>
                  </div>
                ))}
              </div>
            )}
          </Abribles>
        );
      case "matriz":
        return (
          <Abribles total={4} avance={avance} texto="Tocá cada cuadrante para ver un ejemplo.">
            {(abiertas, tocar, vistas) => (
              <div className="grid grid-cols-[auto_1fr] gap-2">
                <div className="flex items-center justify-center">
                  <span className="rotate-180 text-xs font-semibold uppercase tracking-wide text-slate-500 [writing-mode:vertical-rl]">
                    {d.yLabel} ↑
                  </span>
                </div>
                <div>
                  <div className="grid grid-cols-2 gap-2">
                    {d.cells.map((c, i) => (
                      <div key={i} className={aparecer(visto)} style={demora(i)}>
                        <Tarjeta title={c.title} abierta={abiertas.has(i)} ok={vistas.has(i)} onClick={() => tocar(i)} destacada={i === 1}>
                          <span className="block text-sm text-slate-600">
                            <Inline text={c.text} />
                          </span>
                        </Tarjeta>
                      </div>
                    ))}
                  </div>
                  <p className="mt-2 text-center text-xs font-semibold uppercase tracking-wide text-slate-500">{d.xLabel} →</p>
                </div>
              </div>
            )}
          </Abribles>
        );
    }
  };

  return <div ref={ref}>{cuerpo()}</div>;
}
