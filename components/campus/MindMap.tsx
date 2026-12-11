import type { MindMap as M } from "@/content/campus/types";
import { Inline } from "./Markdown";

// Mapa ilustrado: idea central y ramas alrededor. Se dibuja con HTML (se lee bien en celular y se imprime).
export default function MindMap({ map }: { map: M }) {
  const half = Math.ceil(map.branches.length / 2);
  const col = (items: M["branches"], side: "l" | "r") => (
    <div className="flex flex-col justify-center gap-3">
      {items.map((b, i) => (
        <div key={i} className={`relative rounded-xl border border-line bg-white p-3 shadow-sm ${side === "l" ? "lg:mr-4" : "lg:ml-4"}`}>
          <span aria-hidden className={`absolute top-1/2 hidden h-0.5 w-4 bg-sage lg:block ${side === "l" ? "-right-4" : "-left-4"}`} />
          <p className="mb-1 flex items-center gap-2 text-sm font-bold text-navy">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-mint text-xs text-brand">{side === "l" ? i + 1 : half + i + 1}</span>
            {b.title}
          </p>
          <ul className="space-y-1 text-sm text-slate-600">
            {b.items.map((it, j) => <li key={j} className="flex gap-1.5"><span className="text-sage">•</span><span><Inline text={it} /></span></li>)}
          </ul>
        </div>
      ))}
    </div>
  );
  return (
    <figure className="rounded-2xl bg-gradient-to-br from-surf to-mint p-4 sm:p-6">
      <div className="grid items-center gap-3 lg:grid-cols-[1fr_220px_1fr]">
        <div className="order-2 lg:order-1">{col(map.branches.slice(0, half), "l")}</div>
        <div className="order-1 flex justify-center lg:order-2">
          <div className="flex aspect-square w-48 items-center justify-center rounded-full border-4 border-sage bg-navy p-5 text-center text-base font-bold leading-snug text-white shadow-lg">
            {map.center}
          </div>
        </div>
        <div className="order-3">{col(map.branches.slice(half), "r")}</div>
      </div>
    </figure>
  );
}
