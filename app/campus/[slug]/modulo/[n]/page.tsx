import { Fragment } from "react";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import CampusBar from "@/components/campus/CampusBar";
import Migas from "@/components/campus/Migas";
import ProgressBar from "@/components/campus/ProgressBar";
import { Check } from "@/components/campus/MarkDone";
import AutoDone from "@/components/campus/AutoDone";
import QuizCards from "@/components/campus/QuizCards";
import StepView from "@/components/campus/StepView";
import BannerCampus, { bannerModulo } from "@/components/campus/BannerCampus";
import { loadCourse } from "@/lib/campus/page-data";
import Markdown from "@/components/campus/Markdown";
import Lamina from "@/components/campus/Lamina";
import { lamina } from "@/content/campus/laminas";
import { DELIVERABLE_KEY, moduleUnlocked, ordenPasos, stepKey, stepLabel, visibleSteps } from "@/lib/campus/rules";
import type { Step } from "@/content/campus/types";

// Cada tipo de sección tiene su ícono y su fondo, para reconocerla de un vistazo.
const ESTILO: Record<Step["kind"], { icono: string; caja: string }> = {
  lectura: { icono: "📖", caja: "border-line bg-white" },
  presentacion: { icono: "🖼️", caja: "border-line bg-white" },
  esquema: { icono: "🧩", caja: "border-line bg-surf" },
  audiovisual: { icono: "🎬", caja: "border-line bg-white" },
  infografia: { icono: "🗺️", caja: "border-line bg-surf" },
  practica: { icono: "✍️", caja: "border-brand/25 bg-mint/50" },
  repaso: { icono: "💡", caja: "border-sage/40 bg-white" },
  recursos: { icono: "🔎", caja: "border-line bg-white" },
};
const icono = (s: Step) => (s.kind === "audiovisual" && s.format === "podcast" ? "🎧" : ESTILO[s.kind].icono);
import { notebookInstructions, notebookSource } from "@/lib/campus/notebook";

export const dynamic = "force-dynamic";

export default async function ModulePage({ params }: { params: Promise<{ slug: string; n: string }> }) {
  const { slug, n: raw } = await params;
  const n = Number(raw);
  const { user, course, content, done, admin, libre, media, subs, muestra, vencido } = await loadCourse(slug);
  const mod = content.modules[n - 1];
  if (!Number.isInteger(n) || !mod) notFound();
  if (vencido || !moduleUnlocked(n, done, libre, muestra)) redirect(`/campus/${slug}`);

  const todos = ordenPasos(visibleSteps(mod.steps, admin, media[n]));
  // «Para profundizar» va después de la evaluación, antes de la bibliografía
  const steps = todos.filter((s) => s.kind !== "recursos");
  const extra = todos.filter((s) => s.kind === "recursos");
  const quizKey = stepKey(n, "evaluacion");
  const items = [
    ...steps.map((s) => ({ key: stepKey(n, s.kind), label: stepLabel(s), icono: icono(s) })),
    { key: quizKey, label: `Evaluación del módulo ${n}`, icono: "✅" },
    ...extra.map((s) => ({ key: stepKey(n, s.kind), label: stepLabel(s), icono: icono(s), opcional: true })),
  ];
  const sub = subs.get(n);
  const ctx = {
    slug,
    module: n,
    admin,
    mediaUrl: media[n],
    submission: sub ? { body: sub.body, sentAt: sub.submittedAt?.toISOString() ?? null } : undefined,
    locked: done.has(DELIVERABLE_KEY),
  };
  const k = items.filter((i) => done.has(i.key)).length;
  const approved = done.has(quizKey);
  const last = n === content.modules.length;
  const siguiente = last
    ? { href: `/campus/${slug}/cierre`, label: "Cierre del curso" }
    : { href: `/campus/${slug}/modulo/${n + 1}`, label: `Módulo ${n + 1}` };

  const lam = lamina(slug, n);

  const paso = (s: Step, num: number) => {
    const key = stepKey(n, s.kind);
    const c = { ...ctx, stepKey: key, done: done.has(key) };
    return (
      <article key={key} id={key} className={`scroll-mt-24 rounded-2xl border p-5 sm:p-6 ${ESTILO[s.kind].caja}`}>
        <Encabezado icono={icono(s)} texto={`Paso ${num} · ${stepLabel(s)}`} />
        <h2 className="mb-4 text-xl font-bold text-navy">{s.title}</h2>
        <StepView
          step={s}
          ctx={
            s.kind === "audiovisual" && admin
              ? { ...c, notebook: { source: notebookSource(course.title, n, mod, s), instructions: notebookInstructions(n, mod, s) } }
              : c
          }
        />
        {/* la lámina de repaso cierra la lectura: lo central del módulo en una sola imagen */}
        {s.kind === "lectura" && lam && <Lamina {...lam} curso={course.title} modulo={n} />}
        {s.kind !== "practica" && s.kind !== "repaso" && s.kind !== "esquema" && s.kind !== "infografia" && s.kind !== "presentacion" && (
          <AutoDone
            slug={slug}
            stepKey={key}
            done={done.has(key)}
            hint={s.kind === "audiovisual" ? "Se marca como completado al llegar hasta acá." : undefined}
          />
        )}
      </article>
    );
  };

  return (
    <>
      <CampusBar user={user} />
      <section className="px-4 py-6">
        <div className="mx-auto max-w-6xl">
          <BannerCampus
            imagen={bannerModulo(n)}
            marca={false}
            arriba={course.title}
            texto={`Módulo ${n}`}
            abajo={mod.title}
            className="mb-4"
          />
          <div className="mb-4">
            <Migas items={[{ label: course.title, href: `/campus/${slug}` }, { label: `Módulo ${n}` }]} />
          </div>
          <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
            {/* índice del módulo */}
            <aside className="lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-2xl border border-line bg-white p-4">
                <Link href={`/campus/${slug}`} className="mb-3 inline-block text-sm font-semibold text-brand hover:underline">
                  ← Volver al curso
                </Link>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Módulo {n} de {content.modules.length}
                </p>
                <p className="mb-3 font-bold leading-snug text-navy">{mod.title}</p>
                <ProgressBar value={Math.round((k / items.length) * 100)} />
                <p className="mb-1 mt-4 text-xs font-semibold uppercase tracking-wide text-slate-500">Contenidos del módulo</p>
                <ol className="space-y-1">
                  {items.map((it, x) => (
                    <li key={it.key}>
                      {"opcional" in it && !("opcional" in (items[x - 1] ?? {})) && (
                        <p className="mx-2 mb-1 mt-2 border-t-2 border-sage pt-2 text-[11px] font-semibold uppercase tracking-wide text-brand">
                          Optativo
                        </p>
                      )}
                      <a href={`#${it.key}`} className="flex items-start gap-2 rounded-lg px-2 py-1.5 text-sm hover:bg-surf">
                        <span
                          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${done.has(it.key) ? "bg-brand text-white" : "border-2 border-line"}`}
                        >
                          {done.has(it.key) && <Check className="h-3 w-3" />}
                        </span>
                        <span className={done.has(it.key) ? "text-slate-500" : "text-navy"}>
                          <span aria-hidden className="mr-1">
                            {it.icono}
                          </span>
                          {it.label}
                        </span>
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            </aside>

            <div className="min-w-0 space-y-5">
              <header className="flex gap-3 rounded-2xl bg-navy p-5 text-white sm:p-6">
                <h1 className="sr-only">
                  Módulo {n}: {mod.title}
                </h1>
                <span aria-hidden className="text-2xl">
                  🎯
                </span>
                <p className="text-sm text-slate-200 sm:text-base">
                  <span className="block text-xs font-semibold uppercase tracking-wide text-mint/80">Objetivo del módulo</span>
                  {mod.goal}
                </p>
              </header>

              {steps.map((s, i) => (
                <Fragment key={s.kind}>
                  {i > 0 && <Separador />}
                  {paso(s, i + 1)}
                </Fragment>
              ))}

              <Separador />
              <article id={quizKey} className="scroll-mt-24 rounded-2xl border-2 border-brand/30 bg-white p-5 sm:p-6">
                <BannerCampus imagen="evaluacion" marca={false} centrado texto={`Evaluación del módulo ${n}`} className="mb-5" />
                <Encabezado icono="✅" texto={`Paso ${steps.length + 1} · Cierre del módulo · 5 preguntas · se aprueba con 3`} />
                <h2 className="sr-only">Evaluación del módulo {n}</h2>
                <QuizCards
                  slug={slug}
                  quizKey={quizKey}
                  questions={mod.quiz.map(({ prompt, options }) => ({ prompt, options }))}
                  passLabel="necesitás 3 respuestas correctas de 5."
                  alreadyPassed={approved}
                  revealExplanations="siempre"
                  inmediata
                  siguiente={muestra === null ? siguiente : undefined}
                />
              </article>

              {/* parte optativa: franja de otro color, como «Próximamente» en la portada */}
              <div className="space-y-5 rounded-2xl border-t-4 border-sage bg-mint p-4 sm:p-5">
                <p className="flex items-center gap-2 text-sm font-bold text-brand">
                  <span aria-hidden>✨</span>Optativo · para seguir aprendiendo
                </p>
                {extra.map((s, i) => (
                  <Fragment key={s.kind}>
                    {i > 0 && <Separador />}
                    {paso(s, steps.length + 2 + i)}
                  </Fragment>
                ))}

                {mod.bibliografia.length > 0 && (
                  <section className="rounded-2xl border border-line bg-white p-5 sm:p-6">
                    <Encabezado icono="📚" texto={`Módulo ${n}`} />
                    <h2 className="mb-3 text-lg font-bold text-navy">Bibliografía</h2>
                    <div className="space-y-2 text-sm text-slate-700 [&_a]:break-all">
                      {mod.bibliografia.map((b, i) => (
                        <Markdown key={i} source={b} />
                      ))}
                    </div>
                  </section>
                )}
              </div>

              {/* navegación: anterior y siguiente siempre en el mismo lugar; el siguiente, con candado hasta aprobar */}
              <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 sm:flex sm:justify-between">
                {n > 1 && muestra === null ? (
                  <Link
                    href={`/campus/${slug}/modulo/${n - 1}`}
                    className="justify-self-start whitespace-nowrap rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold text-navy hover:border-brand max-[370px]:px-3"
                  >
                    ← Módulo {n - 1}
                  </Link>
                ) : (
                  <span />
                )}
                <Link
                  href={`/campus/${slug}`}
                  aria-label="Volver al curso"
                  title="Volver al curso"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-base hover:border-brand sm:h-auto sm:w-auto sm:px-4 sm:py-2 sm:text-sm sm:font-semibold sm:text-navy"
                >
                  <span aria-hidden>🏠</span>
                  <span className="ml-1 hidden sm:inline">Volver al curso</span>
                </Link>
                {muestra !== null ? (
                  <span className="justify-self-end rounded-full border border-dashed border-slate-300 bg-white px-4 py-2 text-right text-sm font-semibold leading-tight text-slate-500">
                    🔒 {siguiente.label}
                    <span className="block text-[11px] font-medium">Disponible al inscribirte</span>
                  </span>
                ) : approved || admin ? (
                  <Link
                    href={siguiente.href}
                    className="justify-self-end rounded-full bg-brand px-5 py-2 text-center text-sm font-bold leading-tight text-white hover:bg-navy max-[370px]:px-3"
                  >
                    {siguiente.label.replace(/ (\d)$/, "\u00a0$1")}&nbsp;→
                  </Link>
                ) : (
                  <a
                    href={`#${quizKey}`}
                    title="Se habilita al aprobar la evaluación del módulo"
                    className="justify-self-end rounded-full border border-dashed border-slate-300 bg-white px-4 py-2 text-right text-sm font-semibold leading-tight text-slate-500"
                  >
                    🔒 {siguiente.label}
                    <span className="block text-[11px] font-medium">Aprobá la evaluación</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function Encabezado({ icono, texto }: { icono: string; texto: string }) {
  // «Paso N» va en negrita y más oscuro; el resto del rótulo, como antes.
  const m = texto.match(/^(Paso \d+)( · .*)?$/);
  return (
    <p className="mb-1 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
      <span aria-hidden className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-base shadow-sm ring-1 ring-line">
        {icono}
      </span>
      {m ? (
        <span>
          <strong className="font-extrabold text-navy">{m[1]}</strong>
          {m[2]}
        </span>
      ) : (
        texto
      )}
    </p>
  );
}

/** Línea que separa un paso del siguiente. */
function Separador() {
  return (
    <div aria-hidden className="flex items-center gap-3 px-2">
      <span className="h-px flex-1 bg-sage/60" />
      <span className="h-2 w-2 rotate-45 rounded-[2px] bg-sage" />
      <span className="h-px flex-1 bg-sage/60" />
    </div>
  );
}
