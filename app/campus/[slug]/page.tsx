import Markdown from "@/components/campus/Markdown";
import Image from "next/image";
import { posicionBanner } from "@/lib/banners";
import Link from "next/link";
import CampusBar from "@/components/campus/CampusBar";
import Migas from "@/components/campus/Migas";
import ProgressBar from "@/components/campus/ProgressBar";
import CourseTitle from "@/components/CourseTitle";
import { Check } from "@/components/campus/MarkDone";
import { loadCourse } from "@/lib/campus/page-data";
import { RECURSOS_GENERALES } from "@/content/campus/recursos-generales";
import { DELIVERABLE_KEY, FINAL_KEY, finalUnlocked, moduleUnlocked, percent, stepKey, visibleSteps } from "@/lib/campus/rules";
import { certificateFor } from "@/lib/campus/data";
import { fechaLarga } from "@/lib/campus/vigencia";
import { EMAIL } from "@/lib/site";
import type { SessionUser } from "@/lib/auth/session";

export const dynamic = "force-dynamic";

export default async function CoursePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { user, course, content, done, admin, libre, media, muestra, hasta, acceso } = await loadCourse(slug);
  const pct = percent(content, done, admin, media);
  const cert = await certificateFor(user.id, course.id);
  if (acceso === "vencido" && hasta) return <AccesoVencido user={user} slug={slug} course={course} hasta={hasta} cert={!!cert} />;
  const finalOpen = finalUnlocked(content, done, libre, muestra);
  // primer módulo sin aprobar: es donde sigue
  const next = content.modules.findIndex((_, i) => !done.has(stepKey(i + 1, "evaluacion")));

  return (
    <>
      <CampusBar user={user} />
      <section className="px-4 py-8">
        <div className="mx-auto max-w-5xl space-y-6">
          <Migas items={[{ label: course.title }]} />
          {acceso === "por-vencer" && hasta && (
            <p className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
              <strong>⏳ Tu acceso a este curso vence el {fechaLarga(hasta)}.</strong> Aprovechá estos días para terminarlo y descargar tu
              certificado.
            </p>
          )}
          {muestra !== null && (
            <p className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
              <strong>Recorrido de muestra.</strong> Podés ver la portada del curso y el módulo {muestra} completo. Los demás módulos, el
              entregable final y el certificado se habilitan al inscribirte.
            </p>
          )}
          <div className="overflow-hidden rounded-2xl border border-line bg-white">
            {course.banner && (
              <div className="relative aspect-[16/6] md:aspect-[4/1] lg:aspect-[5/1]">
                {/* encuadre según el banner: abajo si tiene logos, al centro si no (lib/banners.ts) */}
                <Image
                  src={course.banner}
                  alt=""
                  fill
                  priority
                  sizes="(min-width:1024px) 1000px, 100vw"
                  className={`object-cover ${posicionBanner(course.banner)}`}
                />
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
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">Lo que vas a lograr</p>
                <ul className="space-y-2 text-sm text-slate-700">
                  {content.outcomes.map((o, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-brand">✓</span>
                      {o}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* lo que hace falta antes de entrar a los módulos */}
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-navy">Antes de empezar</h2>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-brand/30 bg-mint p-5 text-sm">
                <p className="mb-1 font-bold text-navy">🛠️ Lo que vas a usar</p>
                <p className="mb-3 text-slate-600">
                  Creá tu cuenta antes de entrar al módulo 1. Cada nombre es un enlace: tocalo para abrir la página oficial.
                </p>
                <ul className="space-y-3">
                  {content.herramientas.map((h) => (
                    <li key={h.url}>
                      <a
                        href={h.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-brand underline-offset-2 hover:underline"
                      >
                        {h.name} ↗
                      </a>
                      <span className="block text-xs text-slate-600">{h.note}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-line bg-white p-5 text-sm text-slate-700">
                <p className="mb-3 font-bold text-navy">✅ Cómo se aprueba el curso</p>
                <ol className="space-y-2">
                  {[
                    "En cada módulo enviás una parte de tu entregable.",
                    "Respondés la evaluación del módulo. Con 3 de 5 correctas se habilita el siguiente.",
                    "Al final integrás tu entregable y hacés la evaluación final. Se aprueba con 6 de 10 y podés reintentar las veces que necesites.",
                  ].map((t, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-mint text-xs font-bold text-brand">
                        {i + 1}
                      </span>
                      <span>{t}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
            <Markdown source={content.primerosPasos} />
            <div className="rounded-2xl border border-line bg-white p-5">
              <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-500">Tu avance</p>
              <ProgressBar value={pct} />
              {hasta && <p className="mt-2 text-xs text-slate-500">Acceso al curso hasta el {fechaLarga(hasta)}.</p>}
              <div className="mt-4 flex flex-wrap gap-2">
                {muestra !== null ? (
                  <Link
                    href={`/campus/${slug}/modulo/${muestra}`}
                    className="rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white hover:bg-navy"
                  >
                    Ver el módulo {muestra} de muestra
                  </Link>
                ) : next >= 0 ? (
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

          <div className="space-y-3">
            <h2 className="text-lg font-bold text-navy">Los módulos</h2>
            {content.modules.map((m, i) => {
              const n = i + 1;
              const open = moduleUnlocked(n, done, libre, muestra);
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
                      {approved
                        ? "Aprobado · Repasar"
                        : open
                          ? k === 0
                            ? "Empezar el módulo"
                            : `${k} de ${keys.length} pasos · Continuar`
                          : muestra !== null
                            ? "Disponible al inscribirte"
                            : `Se habilita al aprobar el módulo ${n - 1}`}
                    </p>
                  </div>
                  {open && <Flecha />}
                </div>
              );
              return open ? (
                <Link key={n} href={`/campus/${slug}/modulo/${n}`} className="group block">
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
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">Cierre</p>
                    <p className="font-bold text-navy">Entregable, evaluación final y certificado</p>
                    <p className="mt-1 text-sm text-slate-600">
                      {finalOpen
                        ? `${done.has(DELIVERABLE_KEY) ? "✓" : "○"} Entregable · ${done.has(FINAL_KEY) ? "✓" : "○"} Evaluación final · ${cert ? "✓" : "○"} Certificado`
                        : muestra !== null
                          ? "Disponible al inscribirte."
                          : "Se habilita al aprobar los cuatro módulos."}
                    </p>
                  </div>
                  {finalOpen && <Flecha />}
                </div>
              );
              return finalOpen ? (
                <Link href={`/campus/${slug}/cierre`} className="group block">
                  {card}
                </Link>
              ) : (
                card
              );
            })()}
          </div>

          {/* parte optativa: misma franja que «Optativo» dentro de los módulos */}
          <div className="space-y-3 rounded-2xl border-t-4 border-sage bg-mint p-5 sm:p-6">
            <p className="flex items-center gap-2 font-bold text-navy">
              <span aria-hidden>📚</span>Lecturas sobre IA en educación
            </p>
            <p className="text-sm font-semibold text-brand">Optativas, para profundizar. Cada título es un enlace.</p>
            <ul className="grid gap-3 md:grid-cols-2">
              {RECURSOS_GENERALES.map((r) => (
                <li key={r.url} className="rounded-xl border border-line bg-white p-4 text-sm">
                  <a
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-brand underline-offset-2 hover:underline"
                  >
                    {r.title} ↗
                  </a>
                  <span className="mt-0.5 block text-xs text-slate-500">
                    {r.source}
                    {r.lang === "en" ? " · en inglés" : ""}
                  </span>
                  {r.note && <span className="mt-2 block text-slate-600">{r.note.split(/(?<=\.) /)[0]}</span>}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

/** Flecha que indica que la tarjeta del módulo se puede tocar para entrar */
function Flecha() {
  return (
    <span
      aria-hidden
      className="flex h-9 w-9 shrink-0 self-center items-center justify-center rounded-full bg-mint text-lg font-bold text-brand transition group-hover:translate-x-0.5 group-hover:bg-brand group-hover:text-white"
    >
      →
    </span>
  );
}

/** Curso con el acceso vencido: el avance queda guardado y el certificado se puede seguir descargando. */
function AccesoVencido({
  user,
  slug,
  course,
  hasta,
  cert,
}: {
  user: SessionUser;
  slug: string;
  course: { title: string; banner: string | null };
  hasta: Date;
  cert: boolean;
}) {
  return (
    <>
      <CampusBar user={user} />
      <section className="px-4 py-8">
        <div className="mx-auto max-w-5xl space-y-6">
          <Migas items={[{ label: course.title }]} />
          <div className="overflow-hidden rounded-2xl border border-line bg-white">
            {course.banner && (
              <div className="relative aspect-[16/6] md:aspect-[4/1] lg:aspect-[5/1]">
                <Image src={course.banner} alt="" fill sizes="(min-width:1024px) 1000px, 100vw" className={`object-cover ${posicionBanner(course.banner)}`} />
              </div>
            )}
            <div className="space-y-4 p-5 sm:p-6">
              <CourseTitle as="h1" size="lg">
                {course.title}
              </CourseTitle>
              <div className="rounded-xl border border-line bg-surf p-4 sm:p-5">
                <p className="mb-1 text-lg font-bold text-navy">⏳ Tu acceso a este curso venció el {fechaLarga(hasta)}</p>
                <p className="text-sm leading-relaxed text-slate-700">
                  El acceso dura 6 meses desde la inscripción. Tu avance y tus entregas quedan guardados: si volvés a inscribirte, retomás
                  donde lo dejaste.
                  {cert ? " Tu certificado sigue disponible para descargar y verificar." : ""}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {cert && (
                    <a
                      href={`/campus/${slug}/certificado`}
                      className="rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white hover:bg-navy"
                    >
                      🎓 Descargar mi certificado
                    </a>
                  )}
                  <Link
                    href={`/cursos/${slug}`}
                    className={`rounded-full px-5 py-2.5 text-sm font-bold ${cert ? "border border-line bg-white text-navy hover:border-brand" : "bg-brand text-white hover:bg-navy"}`}
                  >
                    Volver a inscribirme
                  </Link>
                </div>
                <p className="mt-4 text-xs text-slate-500">
                  ¿Dudas? Escribinos a{" "}
                  <a href={`mailto:${EMAIL}`} className="font-semibold text-brand underline">
                    {EMAIL}
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
