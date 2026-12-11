import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import CampusBar from "@/components/campus/CampusBar";
import ProgressBar from "@/components/campus/ProgressBar";
import MarkDone, { Check } from "@/components/campus/MarkDone";
import QuizCards from "@/components/campus/QuizCards";
import StepView from "@/components/campus/StepView";
import { loadCourse } from "@/lib/campus/page-data";
import { STEP_LABEL, moduleUnlocked, stepKey, visibleSteps } from "@/lib/campus/rules";

export const dynamic = "force-dynamic";

export default async function ModulePage({ params }: { params: Promise<{ slug: string; n: string }> }) {
  const { slug, n: raw } = await params;
  const n = Number(raw);
  const { user, course, content, done, admin } = await loadCourse(slug);
  const mod = content.modules[n - 1];
  if (!Number.isInteger(n) || !mod) notFound();
  if (!moduleUnlocked(n, done, admin)) redirect(`/campus/${slug}`);

  const steps = visibleSteps(mod.steps, admin);
  const quizKey = stepKey(n, "evaluacion");
  const items = [...steps.map((s) => ({ key: stepKey(n, s.kind), label: s.title, kind: STEP_LABEL[s.kind], min: s.minutes })), { key: quizKey, label: "Tarjetas de evaluación", kind: STEP_LABEL.evaluacion, min: 10 }];
  const k = items.filter((i) => done.has(i.key)).length;
  const approved = done.has(quizKey);
  const last = n === content.modules.length;

  return (
    <>
      <CampusBar user={user} />
      <section className="px-4 py-6">
        <div className="mx-auto max-w-6xl">
          <nav className="mb-3 text-sm text-slate-500">
            <Link href={`/campus/${slug}`} className="font-semibold text-brand hover:underline">{course.title}</Link> · Módulo {n}
          </nav>
          <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
            {/* índice del módulo */}
            <aside className="lg:sticky lg:top-4 lg:self-start">
              <div className="rounded-2xl border border-line bg-white p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Módulo {n} de {content.modules.length}</p>
                <p className="mb-3 font-bold leading-snug text-navy">{mod.title}</p>
                <ProgressBar value={Math.round((k / items.length) * 100)} />
                <ol className="mt-3 space-y-1">
                  {items.map((it) => (
                    <li key={it.key}>
                      <a href={`#${it.key}`} className="flex items-start gap-2 rounded-lg px-2 py-1.5 text-sm hover:bg-surf">
                        <span className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${done.has(it.key) ? "bg-brand text-white" : "border-2 border-line"}`}>
                          {done.has(it.key) && <Check className="h-3 w-3" />}
                        </span>
                        <span className={done.has(it.key) ? "text-slate-500" : "text-navy"}>{it.label}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            </aside>

            <div className="min-w-0 space-y-5">
              <header className="rounded-2xl bg-navy p-5 text-white sm:p-6">
                <p className="text-xs font-semibold uppercase tracking-wide text-sage">Módulo {n}</p>
                <h1 className="text-2xl font-bold">{mod.title}</h1>
                <p className="mt-2 text-sm text-slate-200"><span className="font-semibold text-white">Objetivo:</span> {mod.goal}</p>
              </header>

              {steps.map((s, i) => {
                const key = stepKey(n, s.kind);
                return (
                  <article key={key} id={key} className="scroll-mt-4 rounded-2xl border border-line bg-white p-5 sm:p-6">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Paso {i + 1} · {STEP_LABEL[s.kind]} · {s.minutes} min</p>
                    <h2 className="mb-4 text-xl font-bold text-navy">{s.title}</h2>
                    <StepView step={s} />
                    <div className="mt-5 border-t border-line pt-4">
                      <MarkDone slug={slug} stepKey={key} done={done.has(key)} />
                    </div>
                  </article>
                );
              })}

              <article id={quizKey} className="scroll-mt-4 rounded-2xl border-2 border-brand/30 bg-white p-5 sm:p-6">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Cierre del módulo · 5 tarjetas · se aprueba con 4</p>
                <h2 className="mb-4 text-xl font-bold text-navy">Tarjetas de evaluación</h2>
                <QuizCards
                  slug={slug}
                  quizKey={quizKey}
                  questions={mod.quiz.map(({ prompt, options }) => ({ prompt, options }))}
                  passLabel="necesitás 4 respuestas correctas de 5."
                  alreadyPassed={approved}
                  revealExplanations="siempre"
                />
              </article>

              <div className="flex flex-wrap justify-between gap-2">
                {n > 1 ? <Link href={`/campus/${slug}/modulo/${n - 1}`} className="rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold text-navy">← Módulo {n - 1}</Link> : <span />}
                {approved &&
                  (last ? (
                    <Link href={`/campus/${slug}/cierre`} className="rounded-full bg-brand px-5 py-2 text-sm font-bold text-white hover:bg-navy">Ir al cierre del curso →</Link>
                  ) : (
                    <Link href={`/campus/${slug}/modulo/${n + 1}`} className="rounded-full bg-brand px-5 py-2 text-sm font-bold text-white hover:bg-navy">Módulo {n + 1} →</Link>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
