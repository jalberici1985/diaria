import Image from "next/image";
import Link from "next/link";
import CampusBar from "@/components/campus/CampusBar";
import ProgressBar from "@/components/campus/ProgressBar";
import CourseTitle from "@/components/CourseTitle";
import { Check } from "@/components/campus/MarkDone";
import { loadCourse } from "@/lib/campus/page-data";
import { RECURSOS_GENERALES } from "@/content/campus/recursos-generales";
import { DELIVERABLE_KEY, FINAL_KEY, finalUnlocked, moduleUnlocked, percent, stepKey, visibleSteps } from "@/lib/campus/rules";
import { certificateFor } from "@/lib/campus/data";

export const dynamic = "force-dynamic";

export default async function CoursePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { user, course, content, done, admin, libre, media } = await loadCourse(slug);
  const pct = percent(content, done, admin, media);
  const cert = await certificateFor(user.id, course.id);
  const finalOpen = finalUnlocked(content, done, libre);
  // primer módulo sin aprobar: es donde sigue
  const next = content.modules.findIndex((_, i) => !done.has(stepKey(i + 1, "evaluacion")));

  return (
    <>
      <CampusBar user={user} />
      <section className="px-4 py-8">
        <div className="mx-auto max-w-5xl space-y-6">
          <div className="overflow-hidden rounded-2xl border border-line bg-white">
            {course.banner && (
              <div className="relative aspect-[16/6]">
                <Image src={course.banner} alt="" fill priority sizes="(min-width:1024px) 1000px, 100vw" className="object-cover" />
              </div>
            )}
            <div className="space-y-4 p-5 sm:p-6">
              <CourseTitle as="h1" size="lg">
                {course.title}
              </CourseTitle>
              <div className="rounded-xl bg-mint p-4 sm:p-5">
                <p className="mb-1 text-lg font-bold text-navy">
                  👋 {admin ? "Te damos la bienvenida al curso" : `¡Hola, ${user.name.split(" ")[0]}! Te damos la bienvenida al curso`}
                </p>
                <p className="leading-relaxed text-slate-700">{content.welcome}</p>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-500">Presentación del curso</p>
                  <p className="text-sm leading-relaxed text-slate-700">{course.purpose}</p>
                </div>
                <div>
                  <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-500">Objetivo</p>
                  <p className="text-sm leading-relaxed text-slate-700">{course.objective}</p>
                </div>
              </div>
              <div>
                <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-500">Tu avance</p>
                <ProgressBar value={pct} />
              </div>
              <div className="flex flex-wrap gap-2">
                {next >= 0 ? (
                  <Link
                    href={`/campus/${slug}/modulo/${next + 1}`}
                    className="rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white hover:bg-navy"
                  >
                    {pct === 0 ? "Empezar el curso" : `Continuar: módulo ${next + 1}`}
                  </Link>
                ) : (
                  <Link
                    href={`/campus/${slug}/cierre`}
                    className="rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white hover:bg-navy"
                  >
                    {cert ? "Ver mi certificado" : "Ir al cierre del curso"}
                  </Link>
                )}
              </div>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-[1fr_280px]">
            <div className="space-y-3">
              <h2 className="text-lg font-bold text-navy">Recorrido del curso</h2>
              {content.modules.map((m, i) => {
                const n = i + 1;
                const open = moduleUnlocked(n, done, libre);
                const steps = visibleSteps(m.steps, admin, media[n]);
                const keys = [...steps.map((s) => stepKey(n, s.kind)), stepKey(n, "evaluacion")];
                const k = keys.filter((x) => done.has(x)).length;
                const approved = done.has(stepKey(n, "evaluacion"));
                const card = (
                  <div
                    className={`flex items-start gap-4 rounded-2xl border p-4 transition ${open ? "border-line bg-white hover:border-sage hover:shadow-sm" : "border-line bg-surf opacity-70"}`}
                  >
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold ${approved ? "bg-brand text-white" : open ? "bg-mint text-brand" : "bg-line text-slate-500"}`}
                    >
                      {approved ? <Check className="h-5 w-5" /> : open ? n : "🔒"}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Módulo {n}</p>
                      <p className="font-bold text-navy">{m.title}</p>
                      <p className="mt-1 text-sm text-slate-600">{m.goal}</p>
                      <p className="mt-2 text-xs font-semibold text-brand">
                        {approved ? "Aprobado" : open ? `${k} de ${keys.length} pasos` : `Se habilita al aprobar el módulo ${n - 1}`}
                      </p>
                    </div>
                  </div>
                );
                return open ? (
                  <Link key={n} href={`/campus/${slug}/modulo/${n}`} className="block">
                    {card}
                  </Link>
                ) : (
                  <div key={n}>{card}</div>
                );
              })}
              {(() => {
                const card = (
                  <div
                    className={`flex items-start gap-4 rounded-2xl border p-4 ${finalOpen ? "border-brand/40 bg-mint" : "border-line bg-surf opacity-70"}`}
                  >
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-lg ${cert ? "bg-brand text-white" : "bg-white text-brand"}`}
                    >
                      {cert ? <Check className="h-5 w-5" /> : finalOpen ? "★" : "🔒"}
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">Cierre</p>
                      <p className="font-bold text-navy">Entregable, evaluación final y certificado</p>
                      <p className="mt-1 text-sm text-slate-600">
                        {finalOpen
                          ? `${done.has(DELIVERABLE_KEY) ? "✓" : "○"} Entregable · ${done.has(FINAL_KEY) ? "✓" : "○"} Evaluación final · ${cert ? "✓" : "○"} Certificado`
                          : "Se habilita al aprobar los cuatro módulos."}
                      </p>
                    </div>
                  </div>
                );
                return finalOpen ? (
                  <Link href={`/campus/${slug}/cierre`} className="block">
                    {card}
                  </Link>
                ) : (
                  card
                );
              })()}
            </div>

            <aside className="space-y-3">
              <div className="rounded-2xl border border-line bg-white p-4">
                <p className="mb-2 font-bold text-navy">Al terminar vas a poder</p>
                <ul className="space-y-2 text-sm text-slate-700">
                  {content.outcomes.map((o, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-brand">✓</span>
                      {o}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-brand/30 bg-mint p-4 text-sm">
                <p className="mb-2 font-bold text-navy">🛠️ Herramientas del curso</p>
                <ul className="space-y-2">
                  {content.herramientas.map((h) => (
                    <li key={h.url}>
                      <a href={h.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand hover:underline">
                        {h.name} ↗
                      </a>
                      <span className="block text-xs text-slate-600">{h.note}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-line bg-white p-4 text-sm">
                <p className="mb-2 font-bold text-navy">📌 Para tener a mano</p>
                <ul className="space-y-2">
                  {RECURSOS_GENERALES.map((r) => (
                    <li key={r.url}>
                      <a href={r.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand hover:underline">
                        {r.title} ↗
                      </a>
                      <span className="block text-xs text-slate-600">
                        {r.source}
                        {r.lang === "en" ? " · en inglés" : ""}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-line bg-white p-4 text-sm text-slate-600">
                <p className="mb-1 font-bold text-navy">Cómo se aprueba</p>
                <p>
                  En cada módulo enviás una parte de tu entregable y respondés la evaluación del módulo (5 preguntas): con 4 correctas se
                  habilita el siguiente. Al final integrás las cuatro partes en el entregable y hacés una evaluación de 10 preguntas (se
                  aprueba con 7). Podés reintentar las veces que necesites.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
