import type { Diagram as D } from "@/content/campus/types";
import { Inline } from "./Markdown";

// Esquemas visuales propios: se dibujan con HTML y los colores de la marca (se leen bien en celular y se pueden traducir).

function Num({ n }: { n: number }) {
  return <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">{n}</span>;
}

export default function Diagram({ d }: { d: D }) {
  switch (d.type) {
    case "proceso":
      return (
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(0,1fr))]">
          {d.steps.map((s, i) => (
            <li key={i} className="relative rounded-xl border border-line bg-white p-4">
              <div className="mb-2 flex items-center gap-2">
                <Num n={i + 1} />
                <p className="font-bold leading-tight text-navy">{s.title}</p>
              </div>
              <p className="text-sm text-slate-600"><Inline text={s.text} /></p>
              {i < d.steps.length - 1 && (
                <span aria-hidden className="absolute -right-2.5 top-1/2 z-10 hidden h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full bg-sage text-xs text-white lg:flex">›</span>
              )}
            </li>
          ))}
        </ol>
      );
    case "ciclo": {
      const n = d.steps.length;
      return (
        <div>
          {/* círculo en pantallas grandes */}
          <div className="relative mx-auto hidden aspect-square max-w-[560px] md:block">
            <div className="absolute inset-[18%] rounded-full border-2 border-dashed border-sage" />
            <div className="absolute inset-[37%] flex items-center justify-center rounded-full bg-navy p-3 text-center text-sm font-bold text-white">{d.center}</div>
            {d.steps.map((s, i) => {
              const a = (i / n) * 2 * Math.PI - Math.PI / 2;
              const x = 50 + 36 * Math.cos(a);
              const y = 50 + 36 * Math.sin(a);
              return (
                <div key={i} className="absolute w-[34%] -translate-x-1/2 -translate-y-1/2 rounded-xl border border-line bg-white p-3 shadow-sm" style={{ left: `${x}%`, top: `${y}%` }}>
                  <p className="flex items-center gap-2 font-bold text-navy"><Num n={i + 1} />{s.title}</p>
                  <p className="mt-1 text-xs text-slate-600"><Inline text={s.text} /></p>
                </div>
              );
            })}
          </div>
          {/* lista en celular */}
          <div className="space-y-2 md:hidden">
            <p className="rounded-xl bg-navy p-3 text-center text-sm font-bold text-white">{d.center}</p>
            {d.steps.map((s, i) => (
              <div key={i} className="flex gap-3 rounded-xl border border-line bg-white p-3">
                <Num n={i + 1} />
                <div><p className="font-bold text-navy">{s.title}</p><p className="text-sm text-slate-600"><Inline text={s.text} /></p></div>
              </div>
            ))}
            <p className="text-center text-xs text-slate-500">↻ y vuelve a empezar</p>
          </div>
        </div>
      );
    }
    case "comparacion":
      return (
        <div className="grid gap-3 md:grid-cols-2">
          {[d.left, d.right].map((col, i) => (
            <div key={i} className={`rounded-xl border p-4 ${i ? "border-brand/30 bg-mint" : "border-line bg-white"}`}>
              <p className="mb-2 font-bold text-navy">{col.title}</p>
              <ul className="space-y-2 text-sm">
                {col.items.map((it, j) => (
                  <li key={j} className="flex gap-2">
                    <span className={`mt-0.5 font-bold ${i ? "text-brand" : "text-slate-400"}`}>{i ? "✓" : "–"}</span>
                    <span className="text-slate-700"><Inline text={it} /></span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      );
    case "matriz":
      return (
        <div className="grid grid-cols-[auto_1fr] gap-2">
          <div className="flex items-center justify-center">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500 [writing-mode:vertical-rl] rotate-180">{d.yLabel} ↑</span>
          </div>
          <div>
            <div className="grid grid-cols-2 gap-2">
              {d.cells.map((c, i) => (
                <div key={i} className={`rounded-xl border p-3 ${i === 1 ? "border-brand bg-mint" : "border-line bg-white"}`}>
                  <p className="font-bold text-navy">{c.title}</p>
                  <p className="mt-1 text-sm text-slate-600"><Inline text={c.text} /></p>
                </div>
              ))}
            </div>
            <p className="mt-2 text-center text-xs font-semibold uppercase tracking-wide text-slate-500">{d.xLabel} →</p>
          </div>
        </div>
      );
    case "capas":
      return (
        <div className="space-y-2">
          {d.layers.map((l, i) => (
            <div key={i} className="rounded-xl border border-line p-3 text-center" style={{ marginInline: `${i * 4}%`, background: `color-mix(in srgb, #3B5948 ${8 + i * 10}%, white)` }}>
              <p className="font-bold text-navy">{l.title}</p>
              <p className="text-sm text-slate-700"><Inline text={l.text} /></p>
            </div>
          ))}
        </div>
      );
  }
}
