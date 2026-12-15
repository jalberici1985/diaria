import { Fragment, type ReactNode } from "react";
import CopyPrompt from "./CopyPrompt";
import { parse } from "@/lib/campus/markdown";

// Markdown reducido para las lecturas del campus. No interpreta HTML: todo se renderiza como texto.
// Bloques: "## " y "### " títulos, párrafos, "- " y "1. " listas, "> " cita, tablas con "|",
// ":::idea|atencion|ejemplo|dato|pasos Título" … ":::" recuadros, ":::prompt Título" … ":::" consigna copiable.
// En línea: **negrita**, *cursiva*, `código`, [texto](https://…).

export function Inline({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\*(.+?)\*|`(.+?)`|\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    if (m[1])
      parts.push(
        <strong key={k++} className="font-semibold text-navy">
          {m[1]}
        </strong>,
      );
    else if (m[2]) parts.push(<em key={k++}>{m[2]}</em>);
    else if (m[3])
      parts.push(
        <code key={k++} className="rounded bg-mint px-1 py-0.5 text-[0.85em] text-navy">
          {m[3]}
        </code>,
      );
    else
      parts.push(
        <a
          key={k++}
          href={m[5]}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-brand underline underline-offset-2"
        >
          {m[4]}
        </a>,
      );
    last = re.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

const BOX: Record<string, { label: string; cls: string }> = {
  idea: { label: "Idea central", cls: "border-brand/30 bg-mint" },
  atencion: { label: "Atención", cls: "border-amber-300 bg-amber-50" },
  ejemplo: { label: "Ejemplo", cls: "border-line bg-surf" },
  dato: { label: "Qué dice la investigación", cls: "border-sky-200 bg-sky-50" },
  pasos: { label: "Paso a paso en la herramienta", cls: "border-brand/40 bg-white" },
};

// Leyenda fija de los recuadros de pasos: sin fecha, para que el curso no parezca viejo.
export const LEYENDA_PASOS = "Pasos revisados de forma permanente. Si algo no coincide, la guía oficial tiene la versión actual.";

export default function Markdown({ source }: { source: string }) {
  return (
    <div className="space-y-4 text-[0.97rem] leading-relaxed text-slate-700">
      {parse(source).map((b, i) => {
        switch (b.t) {
          case "h2":
            return (
              <h3 key={i} className="pt-2 text-lg font-bold text-navy">
                <Inline text={b.text} />
              </h3>
            );
          case "h3":
            return (
              <h4 key={i} className="pt-1 font-bold text-navy">
                <Inline text={b.text} />
              </h4>
            );
          case "p":
            return (
              <p key={i}>
                <Inline text={b.text} />
              </p>
            );
          case "quote":
            return (
              <blockquote key={i} className="border-l-4 border-sage pl-4 italic text-slate-600">
                <Inline text={b.text} />
              </blockquote>
            );
          case "ul":
            return (
              <ul key={i} className="list-disc space-y-1.5 pl-5 marker:text-sage">
                {b.items.map((it, j) => (
                  <li key={j}>
                    <Inline text={it} />
                  </li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={i} className="list-decimal space-y-1.5 pl-5 marker:font-semibold marker:text-brand">
                {b.items.map((it, j) => (
                  <li key={j}>
                    <Inline text={it} />
                  </li>
                ))}
              </ol>
            );
          case "table":
            return (
              <div key={i} className="overflow-x-auto rounded-xl border border-line">
                <table className="w-full text-left text-sm">
                  <thead className="bg-mint text-navy">
                    <tr>
                      {b.rows[0].map((c, j) => (
                        <th key={j} className="px-3 py-2 font-semibold">
                          <Inline text={c} />
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {b.rows.slice(1).map((r, j) => (
                      <tr key={j} className="border-t border-line bg-white align-top">
                        {r.map((c, x) => (
                          <td key={x} className="px-3 py-2">
                            <Inline text={c} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case "box":
            if (b.kind === "prompt") return <CopyPrompt key={i} title={b.title || "Consigna para copiar"} text={b.body.trim()} />;
            return (
              <aside key={i} className={`rounded-xl border p-4 ${(BOX[b.kind] ?? BOX.ejemplo).cls}`}>
                <p className="mb-1 text-xs font-bold uppercase tracking-wide text-brand">{(BOX[b.kind] ?? BOX.ejemplo).label}</p>
                {b.title && (
                  <p className="mb-1 font-bold text-navy">
                    <Inline text={b.title} />
                  </p>
                )}
                <div className="space-y-2 text-sm">
                  {b.body.split(/\n\s*\n/).map((para, j) => (
                    <Fragment key={j}>
                      <Markdown.Para text={para} />
                    </Fragment>
                  ))}
                </div>
                {b.kind === "pasos" && <p className="mt-3 border-t border-line pt-2 text-xs text-slate-500">🔄 {LEYENDA_PASOS}</p>}
              </aside>
            );
        }
      })}
    </div>
  );
}

Markdown.Para = function Para({ text }: { text: string }) {
  const lines = text.trim().split("\n");
  if (lines.every((l) => l.startsWith("- "))) {
    return (
      <ul className="list-disc space-y-1 pl-5">
        {lines.map((l, j) => (
          <li key={j}>
            <Inline text={l.slice(2)} />
          </li>
        ))}
      </ul>
    );
  }
  if (lines.every((l) => /^\d+\. /.test(l))) {
    return (
      <ol className="list-decimal space-y-1 pl-5">
        {lines.map((l, j) => (
          <li key={j}>
            <Inline text={l.replace(/^\d+\. /, "")} />
          </li>
        ))}
      </ol>
    );
  }
  // "Si no lo encontrás:" seguido de opciones: va en un recuadro menta, aparte de los pasos.
  if (lines.length > 1 && lines[0].endsWith(":") && lines.slice(1).every((l) => l.startsWith("- "))) {
    return (
      <div className="rounded-lg bg-mint p-3">
        <p className="mb-1 font-semibold text-navy">
          <Inline text={lines[0]} />
        </p>
        <ul className="list-disc space-y-1 pl-5">
          {lines.slice(1).map((l, j) => (
            <li key={j}>
              <Inline text={l.slice(2)} />
            </li>
          ))}
        </ul>
      </div>
    );
  }
  // Dentro de un recuadro, cada renglón se respeta (ejemplos, pares pregunta → indicador).
  return (
    <p>
      {lines.map((l, j) => (
        <Fragment key={j}>
          {j > 0 && <br />}
          <Inline text={l} />
        </Fragment>
      ))}
    </p>
  );
};
