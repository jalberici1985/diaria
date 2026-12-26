import Link from "next/link";
import { redirect } from "next/navigation";
import CampusBar from "@/components/campus/CampusBar";
import Migas from "@/components/campus/Migas";
import EntregaForm from "@/components/campus/EntregaForm";
import QuizCards from "@/components/campus/QuizCards";
import BannerCampus from "@/components/campus/BannerCampus";
import CourseTitle from "@/components/CourseTitle";
import { loadCourse } from "@/lib/campus/page-data";
import { DELIVERABLE_KEY, FINAL_KEY, canCertify, finalUnlocked } from "@/lib/campus/rules";
import { certificateFor, surveyFor } from "@/lib/campus/data";
import CertForm from "./CertForm";
import IconoLinkedIn from "@/components/IconoLinkedIn";
import CopyPrompt from "@/components/campus/CopyPrompt";
import { linkedinAgregar, linkedinCompartir, textoPublicacion } from "@/lib/campus/linkedin";
import { LINKEDIN_NOMBRE, LINKEDIN_URL } from "@/lib/site";
import Encuesta from "./Encuesta";
import Resena from "./Resena";
import { reviewFor } from "@/lib/campus/resenas-datos";
import { firmaCorta } from "@/lib/campus/resenas";

export const dynamic = "force-dynamic";

export default async function Cierre({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { user, course, content, done, admin, libre, subs, muestra, vencido } = await loadCourse(slug);
  if (vencido || !finalUnlocked(content, done, libre, muestra)) redirect(`/campus/${slug}`);
  const cert = await certificateFor(user.id, course.id);
  const encuesta = cert ? await surveyFor(user.id, course.id) : null;
  const resena = cert ? await reviewFor(user.id, course.id) : null;
  const d = content.deliverable;
  const ready = canCertify(done);

  return (
    <>
      <CampusBar user={user} />
      <section className="px-4 py-6">
        <div className="mx-auto max-w-3xl space-y-5">
          <Migas items={[{ label: course.title, href: `/campus/${slug}` }, { label: "Cierre" }]} />
          <CourseTitle as="h1">{course.title}</CourseTitle>

          <article className="rounded-2xl border border-line bg-white p-5 sm:p-6">
            <BannerCampus imagen="entrega-final" texto="Entrega final" className="mb-5" />
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Paso 1 · Entregable</p>
            <h2 className="mb-2 text-xl font-bold text-navy">{d.title}</h2>
            <p className="mb-4 text-slate-700">{d.description}</p>
            <p className="mb-2 text-sm font-bold text-navy">Tus cuatro entregas</p>
            <ol className="mb-4 space-y-2">
              {content.modules.map((m, i) => {
                const sub = subs.get(i + 1);
                const p = m.steps.find((x) => x.kind === "practica");
                return (
                  <li key={i} className="rounded-xl border border-line p-3">
                    <details>
                      <summary className="flex cursor-pointer flex-wrap items-center justify-between gap-2 text-sm">
                        <span className="font-semibold text-navy">
                          Módulo {i + 1} · {p && p.kind === "practica" ? p.entrega.title : m.title}
                        </span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-xs font-semibold ${sub?.submittedAt ? "bg-mint text-brand" : "bg-amber-50 text-amber-800"}`}
                        >
                          {sub?.submittedAt ? "✓ Enviada" : sub ? "Borrador" : "Pendiente"}
                        </span>
                      </summary>
                      <div className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-slate-700">
                        {sub?.body || (
                          <Link href={`/campus/${slug}/modulo/${i + 1}#m${i + 1}.practica`} className="font-semibold text-brand underline">
                            Ir a la entrega del módulo {i + 1}
                          </Link>
                        )}
                      </div>
                    </details>
                  </li>
                );
              })}
            </ol>
            <p className="mb-2 text-sm font-bold text-navy">Cómo integrarlo</p>
            <ol className="mb-4 list-decimal space-y-1.5 pl-5 text-sm text-slate-700">
              {d.steps.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ol>
            <div className="mb-4 rounded-xl bg-mint p-4">
              <p className="mb-2 text-sm font-bold text-navy">Antes de enviarlo, verificá que cumpla con</p>
              <ul className="space-y-1.5 text-sm text-slate-700">
                {d.criteria.map((c, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-brand">☐</span>
                    {c}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border-2 border-brand/30 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Integración final · máximo {d.integracion.maxWords} palabras
              </p>
              <p className="mb-3 text-sm text-slate-700">{d.integracion.ask}</p>
              <EntregaForm
                slug={slug}
                module={0}
                maxWords={d.integracion.maxWords}
                initial={subs.get(0)?.body ?? ""}
                sentAt={subs.get(0)?.submittedAt?.toISOString() ?? null}
                locked={done.has(DELIVERABLE_KEY)}
                admin={admin}
                sendLabel="Enviar entregable final"
              />
              {done.has(DELIVERABLE_KEY) && (
                <p className="mt-2 text-xs text-slate-500">Entregable final enviado: tus entregas quedaron cerradas.</p>
              )}
            </div>
          </article>

          <article className="rounded-2xl border-2 border-brand/30 bg-white p-5 sm:p-6">
            <BannerCampus imagen="evaluacion" marca={false} centrado texto="Evaluación final" className="mb-5" />
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Paso 2 · Evaluación final · 10 preguntas · se aprueba con 6
            </p>
            <h2 className="mb-4 text-xl font-bold text-navy">Evaluación final</h2>
            <QuizCards
              slug={slug}
              quizKey={FINAL_KEY}
              questions={content.final.map(({ prompt, options }) => ({ prompt, options }))}
              passLabel="necesitás 6 respuestas correctas de 10."
              alreadyPassed={done.has(FINAL_KEY)}
              revealExplanations="al-aprobar"
            />
          </article>

          <article className="rounded-2xl border border-line bg-white p-5 sm:p-6">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Paso 3 · Certificado</p>
            <h2 className="mb-3 text-xl font-bold text-navy">Tu certificado</h2>
            {cert ? (
              <div className="space-y-3">
                <p className="text-slate-700">
                  Certificado emitido a nombre de <strong className="text-navy">{cert.fullName}</strong>. Código de verificación:{" "}
                  <strong className="text-navy">{cert.code}</strong>.
                </p>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={`/campus/${slug}/certificado`}
                    className="rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white hover:bg-navy"
                  >
                    Descargar certificado (PDF)
                  </a>
                  <Link
                    href={`/certificados/${cert.code}`}
                    className="rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-navy"
                  >
                    Página de verificación
                  </Link>
                </div>
                <BloqueLinkedIn curso={course.title} codigo={cert.code} emitido={cert.issuedAt} />
              </div>
            ) : admin ? (
              <div className="space-y-3">
                <p className="text-sm text-slate-600">
                  Como administrador podés ver cómo queda el certificado. Los certificados reales se emiten a nombre de cada estudiante.
                </p>
                <a
                  href={`/campus/${slug}/certificado`}
                  className="inline-block rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white hover:bg-navy"
                >
                  Ver vista previa (PDF)
                </a>
                <BloqueLinkedIn curso={course.title} codigo="DIA-EJEM-PL00" emitido={new Date()} muestra />
              </div>
            ) : ready ? (
              <CertForm slug={slug} defaultName={user.name} />
            ) : (
              <p className="text-sm text-slate-600">Se habilita cuando envíes el entregable final y apruebes la evaluación final.</p>
            )}
            <p className="mt-4 text-xs text-slate-500">
              El certificado acredita la aprobación de un curso de formación continua. No conduce a título de grado ni posgrado oficial
              (Leyes 26.206 y 24.521).
            </p>
          </article>

          {cert && (
            <article id="resena" className="scroll-mt-24 rounded-2xl border border-line bg-white p-5 sm:p-6">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                <span aria-hidden className="text-base">
                  ⭐
                </span>
                Optativa · menos de un minuto
              </p>
              <h2 className="mb-1 text-xl font-bold text-navy">Dejá tu reseña del curso</h2>
              <p className="mb-4 text-sm text-slate-700">Tu opinión ayuda a otros docentes a elegir el curso.</p>
              <Resena
                slug={slug}
                firma={firmaCorta(user.name)}
                previa={
                  resena
                    ? {
                        rating: resena.rating,
                        comment: resena.comment,
                        role: resena.role,
                        place: resena.place,
                        anonima: resena.displayName === "Estudiante de DIARIA",
                        status: resena.status,
                      }
                    : null
                }
              />
            </article>
          )}

          {cert && (
            <article className="rounded-2xl border border-sage/40 bg-mint/50 p-5 sm:p-6">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                <span aria-hidden className="text-base">
                  💬
                </span>
                Optativa · 5 preguntas
              </p>
              <h2 className="mb-1 text-xl font-bold text-navy">¿Cómo te resultó el curso?</h2>
              {encuesta ? (
                <p className="text-slate-700">¡Gracias por responder! Tu opinión nos ayuda a mejorar los cursos.</p>
              ) : (
                <>
                  <p className="mb-4 text-sm text-slate-700">
                    Contanos tu experiencia en menos de un minuto. Tu opinión nos ayuda a mejorar los cursos.
                  </p>
                  <Encuesta slug={slug} />
                </>
              )}
            </article>
          )}
        </div>
      </section>
    </>
  );
}

/** «Sumalo a tu perfil de LinkedIn». Con `muestra` (administrador) usa un código de ejemplo para ver la ventana de LinkedIn. */
function BloqueLinkedIn({ curso, codigo, emitido, muestra = false }: { curso: string; codigo: string; emitido: Date; muestra?: boolean }) {
  return (
        <div className="space-y-2 rounded-xl bg-surf p-4">
          <p className="flex items-center gap-2 text-sm font-semibold text-navy">
            <IconoLinkedIn className="h-4 w-4 text-[#0A66C2]" /> Sumalo a tu perfil de LinkedIn
          </p>
          {muestra && (
            <p className="rounded-lg bg-white px-3 py-2 text-xs text-slate-600">
              Vista previa del administrador, con un código de ejemplo: podés abrir los botones para ver cómo se completa LinkedIn, pero no
              guardes nada.
            </p>
          )}
          <p className="text-xs text-slate-600">
            Se carga solo en «Licencias y certificaciones», con el código y el enlace de verificación. También podés contarlo en una
            publicación: copiá el texto sugerido y, para etiquetar a DIARIA, escribí @DIARIA y elegí «{LINKEDIN_NOMBRE}» en la lista.
          </p>
          <CopyPrompt title="Texto para la publicación" text={textoPublicacion(curso)} />
          <div className="flex flex-wrap gap-2">
            <a
              href={linkedinAgregar(curso, codigo, emitido)}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#0A66C2] px-4 py-2 text-sm font-bold text-white hover:bg-[#004182]"
            >
              ➕ Agregar a mi perfil
            </a>
            <a
              href={linkedinCompartir(codigo)}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-[#0A66C2] bg-white px-4 py-2 text-sm font-semibold text-[#0A66C2] hover:bg-[#0A66C2]/5"
            >
              Compartir en una publicación
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold text-navy hover:border-[#0A66C2]"
            >
              Seguir a DIARIA
            </a>
          </div>
        </div>
  );
}
