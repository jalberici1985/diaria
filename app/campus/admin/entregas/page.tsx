import CampusBar from "@/components/campus/CampusBar";
import { requireAdmin } from "@/lib/auth/session";
import { sentSubmissions } from "@/lib/campus/data";
import { getContent } from "@/content/campus";

export const dynamic = "force-dynamic";
export const metadata = { title: "Actividades enviadas", robots: { index: false } };

/** Entregas de los estudiantes, agrupadas por estudiante y curso. */
export default async function Entregas() {
  const user = await requireAdmin();
  const rows = await sentSubmissions();
  const groups = new Map<string, typeof rows>();
  for (const r of rows) {
    const k = `${r.user.id}-${r.course.id}`;
    groups.set(k, [...(groups.get(k) ?? []), r]);
  }

  return (
    <>
      <CampusBar user={user} />
      <section className="px-4 py-8">
        <div className="mx-auto max-w-5xl space-y-6">
          <div>
            <h1 className="text-2xl font-bold text-navy">Actividades enviadas</h1>
            <p className="text-sm text-slate-600">Lo que cada estudiante escribió en las entregas de los módulos y en la integración final. Los borradores se marcan como tales.</p>
          </div>
          {!groups.size && <p className="rounded-2xl border border-line bg-white p-6 text-sm text-slate-600">Todavía no hay actividades enviadas.</p>}
          {[...groups.values()].map((g) => {
            const { user: st, course } = g[0];
            const content = getContent(course.slug);
            const parts = [...g].sort((a, b) => (a.s.module || 9) - (b.s.module || 9));
            return (
              <details key={`${st.id}-${course.id}`} className="rounded-2xl border border-line bg-white p-5">
                <summary className="cursor-pointer">
                  <span className="font-bold text-navy">{st.name}</span> <span className="text-sm text-slate-500">· {st.email}</span>
                  <span className="block text-sm text-slate-600">
                    {course.title} · {parts.filter((p) => p.s.submittedAt).length} enviadas
                    {parts.some((p) => p.s.module === 0 && p.s.submittedAt) && <strong className="ml-1 text-brand">· entregable final enviado</strong>}
                  </span>
                </summary>
                <div className="mt-4 space-y-4">
                  {parts.map(({ s }) => {
                    const mod = s.module ? content?.modules[s.module - 1] : null;
                    const p = mod?.steps.find((x) => x.kind === "practica");
                    const title = s.module === 0 ? "Integración final" : `Módulo ${s.module} · ${p && p.kind === "practica" ? p.entrega.title : mod?.title ?? ""}`;
                    return (
                      <div key={s.id}>
                        <p className="mb-1 text-sm font-bold text-navy">
                          {title}{" "}
                          <span className="font-normal text-slate-500">
                            · {s.submittedAt ? `enviada el ${s.submittedAt.toLocaleDateString("es-AR")}` : "borrador"}
                          </span>
                        </p>
                        <div className="whitespace-pre-wrap rounded-xl bg-surf p-3 text-sm leading-relaxed text-slate-800">{s.body}</div>
                      </div>
                    );
                  })}
                </div>
              </details>
            );
          })}
        </div>
      </section>
    </>
  );
}
