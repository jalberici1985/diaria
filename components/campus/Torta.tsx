// Gráfico de torta (anillo) dibujado en el servidor, con leyenda que hace de tabla: nombre, monto y porcentaje.
// Cada parte trae su color fijo (por entidad, nunca por orden), así un filtro no cambia los colores.

export type Parte = { clave: string; nombre: string; valor: number; color: string };

const fmt = (n: number) => `$${Math.round(n).toLocaleString("es-AR")}`;
const pct = (v: number, t: number) => `${Math.round((v / t) * 100)}%`;

function arco(cx: number, cy: number, r: number, r0: number, a0: number, a1: number) {
  const p = (radio: number, a: number) => `${cx + radio * Math.sin(a)} ${cy - radio * Math.cos(a)}`;
  const largo = a1 - a0 > Math.PI ? 1 : 0;
  return `M${p(r, a0)} A${r} ${r} 0 ${largo} 1 ${p(r, a1)} L${p(r0, a1)} A${r0} ${r0} 0 ${largo} 0 ${p(r0, a0)} Z`;
}

export default function Torta({ titulo, partes, vacio }: { titulo: string; partes: Parte[]; vacio: string }) {
  const total = partes.reduce((a, p) => a + p.valor, 0);
  const angulos = partes.reduce<number[]>((acc, p) => [...acc, (acc.at(-1) ?? 0) + (p.valor / (total || 1)) * Math.PI * 2], []);
  return (
    <figure className="rounded-2xl border border-line bg-white p-5">
      <figcaption className="mb-4 text-sm font-bold text-navy">{titulo}</figcaption>
      {!total ? (
        <p className="text-sm text-slate-500">{vacio}</p>
      ) : (
        <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-start">
          <svg viewBox="0 0 200 200" className="h-44 w-44 shrink-0" role="img" aria-label={`${titulo}: total ${fmt(total)}`}>
            {partes.length === 1 ? (
              <circle cx="100" cy="100" r="78" fill="none" stroke={partes[0].color} strokeWidth="44">
                <title>{`${partes[0].nombre}: ${fmt(partes[0].valor)} (100%)`}</title>
              </circle>
            ) : (
              partes.map((p, i) => (
                <path key={p.clave} d={arco(100, 100, 100, 56, i ? angulos[i - 1] : 0, angulos[i])} fill={p.color} stroke="#fff" strokeWidth="2" strokeLinejoin="round">
                  <title>{`${p.nombre}: ${fmt(p.valor)} (${pct(p.valor, total)})`}</title>
                </path>
              ))
            )}
            <text x="100" y="96" textAnchor="middle" fill="#64748b" fontSize="12">
              Total
            </text>
            <text x="100" y="116" textAnchor="middle" fill="#1F3A2E" fontSize="17" fontWeight="700">
              {fmt(total)}
            </text>
          </svg>
          <ul className="w-full space-y-2 text-sm">
            {partes.map((p) => (
              <li key={p.clave} className="flex items-center gap-2">
                <span className="h-3 w-3 shrink-0 rounded-sm" style={{ background: p.color }} aria-hidden="true" />
                <span className="flex-1 text-slate-700">{p.nombre}</span>
                <span className="font-semibold tabular-nums text-navy">{fmt(p.valor)}</span>
                <span className="w-10 text-right text-xs tabular-nums text-slate-500">{pct(p.valor, total)}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </figure>
  );
}

/** Barras horizontales de un solo color (para muchas partes, como los ingresos por curso). */
export function Barras({ titulo, partes, vacio }: { titulo: string; partes: { clave: string; nombre: string; valor: number }[]; vacio: string }) {
  const max = Math.max(0, ...partes.map((p) => p.valor));
  const total = partes.reduce((a, p) => a + p.valor, 0);
  return (
    <figure className="rounded-2xl border border-line bg-white p-5">
      <figcaption className="mb-4 text-sm font-bold text-navy">{titulo}</figcaption>
      {!total ? (
        <p className="text-sm text-slate-500">{vacio}</p>
      ) : (
        <ul className="space-y-3 text-sm">
          {partes.map((p) => (
            <li key={p.clave} title={`${p.nombre}: ${fmt(p.valor)} (${pct(p.valor, total)})`}>
              <div className="mb-1 flex justify-between gap-2">
                <span className="text-slate-700">{p.nombre}</span>
                <span className="shrink-0 font-semibold tabular-nums text-navy">
                  {fmt(p.valor)} <span className="text-xs font-normal text-slate-500">{pct(p.valor, total)}</span>
                </span>
              </div>
              <div className="h-2.5 rounded-full bg-surf">
                <div className="h-2.5 rounded-full bg-[#3B5948]" style={{ width: `${Math.max(2, (p.valor / max) * 100)}%` }} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </figure>
  );
}
