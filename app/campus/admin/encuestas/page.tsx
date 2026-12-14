import Link from "next/link";
import CampusBar from "@/components/campus/CampusBar";
import { requireAdmin } from "@/lib/auth/session";
import { fecha, surveyAverages, surveyList } from "@/lib/campus/admin-data";
import { PREGUNTAS_ENCUESTA } from "@/lib/campus/encuesta";

export const dynamic = "force-dynamic";
export const metadata = { title: "Encuestas de satisfacción", robots: { index: false } };

const Nota = ({ v }: { v: number }) => (
  <span
    className={`inline-block min-w-10 rounded-full px-2 py-0.5 text-center text-xs font-bold ${v >= 4 ? "bg-mint text-brand" : v >= 3 ? "bg-amber-50 text-amber-800" : v > 0 ? "bg-red-50 text-red-700" : "bg-surf text-slate-400"}`}
  >
    {v ? v.toFixed(1) : "–"}
  </span>
);

export default async function Encuestas({ searchParams }: { searchParams: Promise<{ curso?: string }> }) {
  const user = await requireAdmin();
  const { curso = "" } = await searchParams;
  const all = await surveyList();
  const cursos = [...new Map(all.map((r) => [r.slug, r.course])).entries()];
  const rows = curso ? all.filter((r) => r.slug === curso) : all;
  const total = surveyAverages(rows);
  const comentarios = rows.filter((r) => r.comment);

  return (
    <>
      <CampusBar user={user} />
      <section className="px-4 py-8">
        <div className="mx-auto max-w-6xl space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h1 className="text-2xl font-bold text-navy">Encuestas de satisfacción</h1>
              <p className="text-sm text-slate-600">
                Optativas, después del certificado. Escala de 1 (muy en desacuerdo) a 5 (muy de acuerdo).
              </p>
            </div>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a
              href="/campus/admin/encuestas/planilla"
              className="rounded-full border border-brand px-4 py-2 text-sm font-semibold text-brand hover:bg-mint"
            >
              Descargar planilla (Excel)
            </a>
          </div>

          <div className="flex flex-wrap gap-2 text-sm">
            <Link
              href="/campus/admin/encuestas"
              className={`rounded-full px-3 py-1.5 font-semibold ${!curso ? "bg-brand text-white" : "border border-line bg-white text-navy"}`}
            >
              Todos los cursos
            </Link>
            {cursos.map(([slug, title]) => (
              <Link
                key={slug}
                href={`/campus/admin/encuestas?curso=${slug}`}
                className={`rounded-full px-3 py-1.5 font-semibold ${curso === slug ? "bg-brand text-white" : "border border-line bg-white text-navy"}`}
              >
                {title}
              </Link>
            ))}
          </div>

          {/* promedios por curso */}
          <div className="overflow-x-auto rounded-2xl border border-line bg-white">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="bg-mint text-navy">
                <tr>
                  <th className="px-4 py-2">Curso</th>
                  <th className="px-4 py-2">Respuestas</th>
                  {PREGUNTAS_ENCUESTA.map((p, i) => (
                    <th key={i} className="px-4 py-2" title={p}>
                      P{i + 1}
                    </th>
                  ))}
                  <th className="px-4 py-2">General</th>
                </tr>
              </thead>
              <tbody>
                {!all.length && (
                  <tr>
                    <td colSpan={7} className="px-4 py-4 text-slate-500">
                      Todavía no hay encuestas respondidas.
                    </td>
                  </tr>
                )}
                {(curso ? cursos.filter(([s]) => s === curso) : cursos).map(([slug, title]) => {
                  const a = surveyAverages(all.filter((r) => r.slug === slug));
                  return (
                    <tr key={slug} className="border-t border-line">
                      <td className="px-4 py-3 font-semibold text-navy">{title}</td>
                      <td className="px-4 py-3">{a.n}</td>
                      {a.porPregunta.map((v, i) => (
                        <td key={i} className="px-4 py-3">
                          <Nota v={v} />
                        </td>
                      ))}
                      <td className="px-4 py-3">
                        <Nota v={a.general} />
                      </td>
                    </tr>
                  );
                })}
                {!curso && cursos.length > 1 && (
                  <tr className="border-t-2 border-line bg-surf">
                    <td className="px-4 py-3 font-bold text-navy">Todos</td>
                    <td className="px-4 py-3">{total.n}</td>
                    {total.porPregunta.map((v, i) => (
                      <td key={i} className="px-4 py-3">
                        <Nota v={v} />
                      </td>
                    ))}
                    <td className="px-4 py-3">
                      <Nota v={total.general} />
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <ol className="space-y-0.5 text-xs text-slate-500">
            {PREGUNTAS_ENCUESTA.map((p, i) => (
              <li key={i}>
                P{i + 1}: {p}
              </li>
            ))}
          </ol>

          <h2 className="pt-2 font-bold text-navy">Comentarios ({comentarios.length})</h2>
          {!comentarios.length && <p className="text-sm text-slate-500">Todavía no hay comentarios.</p>}
          <ul className="space-y-3">
            {comentarios.map((r, i) => (
              <li key={i} className="rounded-2xl border border-line bg-white p-4">
                <p className="mb-1 text-xs text-slate-500">
                  {r.name} · {r.email} · {r.course} · {fecha(r.createdAt)}
                </p>
                <p className="whitespace-pre-wrap text-sm text-slate-700">{r.comment}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
