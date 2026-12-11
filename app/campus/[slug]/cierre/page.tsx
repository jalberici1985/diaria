import Link from "next/link";
import { redirect } from "next/navigation";
import CampusBar from "@/components/campus/CampusBar";
import MarkDone from "@/components/campus/MarkDone";
import QuizCards from "@/components/campus/QuizCards";
import CourseTitle from "@/components/CourseTitle";
import { loadCourse } from "@/lib/campus/page-data";
import { DELIVERABLE_KEY, FINAL_KEY, canCertify, finalUnlocked } from "@/lib/campus/rules";
import { certificateFor } from "@/lib/campus/data";
import CertForm from "./CertForm";

export const dynamic = "force-dynamic";

export default async function Cierre({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { user, course, content, done, admin } = await loadCourse(slug);
  if (!finalUnlocked(content, done, admin)) redirect(`/campus/${slug}`);
  const cert = await certificateFor(user.id, course.id);
  const d = content.deliverable;
  const ready = canCertify(done);

  return (
    <>
      <CampusBar user={user} />
      <section className="px-4 py-6">
        <div className="mx-auto max-w-3xl space-y-5">
          <nav className="text-sm text-slate-500">
            <Link href={`/campus/${slug}`} className="font-semibold text-brand hover:underline">{course.title}</Link> · Cierre
          </nav>
          <CourseTitle as="h1">{course.title}</CourseTitle>

          <article className="rounded-2xl border border-line bg-white p-5 sm:p-6">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Paso 1 · Entregable</p>
            <h2 className="mb-2 text-xl font-bold text-navy">{d.title}</h2>
            <p className="mb-4 text-slate-700">{d.description}</p>
            <p className="mb-2 text-sm font-bold text-navy">Cómo armarlo</p>
            <ol className="mb-4 list-decimal space-y-1.5 pl-5 text-sm text-slate-700">{d.steps.map((s, i) => <li key={i}>{s}</li>)}</ol>
            <div className="rounded-xl bg-mint p-4">
              <p className="mb-2 text-sm font-bold text-navy">Antes de marcarlo, verificá que cumpla con</p>
              <ul className="space-y-1.5 text-sm text-slate-700">{d.criteria.map((c, i) => <li key={i} className="flex gap-2"><span className="text-brand">☐</span>{c}</li>)}</ul>
            </div>
            <div className="mt-5 border-t border-line pt-4">
              <MarkDone slug={slug} stepKey={DELIVERABLE_KEY} done={done.has(DELIVERABLE_KEY)} label="Ya completé mi entregable" />
            </div>
          </article>

          <article className="rounded-2xl border-2 border-brand/30 bg-white p-5 sm:p-6">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Paso 2 · Evaluación final · 10 preguntas · se aprueba con 7</p>
            <h2 className="mb-4 text-xl font-bold text-navy">Evaluación final</h2>
            <QuizCards
              slug={slug}
              quizKey={FINAL_KEY}
              questions={content.final.map(({ prompt, options }) => ({ prompt, options }))}
              passLabel="necesitás 7 respuestas correctas de 10."
              alreadyPassed={done.has(FINAL_KEY)}
              revealExplanations="al-aprobar"
            />
          </article>

          <article className="rounded-2xl border border-line bg-white p-5 sm:p-6">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Paso 3 · Certificado</p>
            <h2 className="mb-3 text-xl font-bold text-navy">Tu certificado</h2>
            {cert ? (
              <div className="space-y-3">
                <p className="text-slate-700">Certificado emitido a nombre de <strong className="text-navy">{cert.fullName}</strong>. Código de verificación: <strong className="text-navy">{cert.code}</strong>.</p>
                <div className="flex flex-wrap gap-2">
                  <a href={`/campus/${slug}/certificado`} className="rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white hover:bg-navy">Descargar certificado (PDF)</a>
                  <Link href={`/certificados/${cert.code}`} className="rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-navy">Página de verificación</Link>
                </div>
              </div>
            ) : admin ? (
              <div className="space-y-3">
                <p className="text-sm text-slate-600">Como administrador podés ver cómo queda el certificado. Los certificados reales se emiten a nombre de cada estudiante.</p>
                <a href={`/campus/${slug}/certificado`} className="inline-block rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white hover:bg-navy">Ver vista previa (PDF)</a>
              </div>
            ) : ready ? (
              <CertForm slug={slug} defaultName={user.name} />
            ) : (
              <p className="text-sm text-slate-600">Se habilita cuando marques el entregable y apruebes la evaluación final.</p>
            )}
            <p className="mt-4 text-xs text-slate-500">
              El certificado acredita la aprobación de un trayecto de formación continua. No conduce a título de grado ni posgrado oficial (Leyes 26.206 y 24.521).
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
