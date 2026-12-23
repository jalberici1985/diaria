import { and, asc, desc, eq, isNull } from "drizzle-orm";
import CampusBar from "@/components/campus/CampusBar";
import { db, schema } from "@/lib/db";
import { requireAdmin } from "@/lib/auth/session";
import { getContent } from "@/content/campus";
import { percent } from "@/lib/campus/rules";
import { allMedia } from "@/lib/campus/data";
import { fecha, origenInscripcion, pendingCounts } from "@/lib/campus/admin-data";
import Link from "next/link";
import AltaForm from "./AltaForm";
import NuevoEnlace from "./NuevoEnlace";
import ExtenderAcceso from "./ExtenderAcceso";
import { EliminarEstudiante, QuitarInscripcion } from "./Borrar";
import { accesoHasta, estadoAcceso } from "@/lib/campus/vigencia";

export const dynamic = "force-dynamic";
export const metadata = { title: "Estudiantes", robots: { index: false } };

export default async function Admin() {
  const user = await requireAdmin();
  const courses = await db.select().from(schema.courses).orderBy(asc(schema.courses.position));
  // los usuarios de prueba tienen su propia página
  const students = await db
    .select()
    .from(schema.users)
    .where(and(eq(schema.users.role, "student"), isNull(schema.users.testUntil)))
    .orderBy(desc(schema.users.createdAt));
  const enr = await db.select().from(schema.enrollments);
  const prog = await db.select().from(schema.progress);
  const certs = await db.select().from(schema.certificates);
  const media = await allMedia();
  const byId = new Map(courses.map((c) => [c.id, c]));
  const pend = await pendingCounts();

  return (
    <>
      <CampusBar user={user} />
      <section className="px-4 py-8">
        <div className="mx-auto max-w-5xl space-y-6">
          <div>
            <h1 className="text-2xl font-bold text-navy">Estudiantes</h1>
            <p className="text-sm text-slate-600">
              Alta manual (quien paga en línea se inscribe solo). Al dar de alta, el estudiante recibe un correo de bienvenida con el enlace
              para crear su contraseña. El panel también te muestra ese correo listo para copiar, por si no le llega.
            </p>
          </div>
          {(pend.revocations > 0 || pend.access > 0) && (
            <Link
              href="/campus/admin/solicitudes"
              className="block rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm font-semibold text-amber-900"
            >
              Tenés solicitudes pendientes: {pend.revocations} de arrepentimiento y {pend.access} de contraseña nueva. Ver solicitudes →
            </Link>
          )}
          <div className="rounded-2xl border border-line bg-white p-5">
            <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-bold text-navy">Nueva inscripción</h2>
              <Link href="/campus/admin/grupo" className="text-sm font-semibold text-brand underline">
                ¿Es un grupo de una empresa o institución? Alta en grupo →
              </Link>
            </div>
            <AltaForm courses={courses.map((c) => ({ id: c.id, title: c.title }))} />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-bold text-navy">Base de estudiantes ({students.length})</h2>
            <div className="flex flex-wrap gap-2">
              {/* descarga de archivo: enlace común, no navegación interna */}
              {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
              <a
                href="/campus/admin/estudiantes/planilla"
                className="rounded-full border border-brand px-4 py-2 text-sm font-semibold text-brand hover:bg-mint"
              >
                Descargar estudiantes (Excel)
              </a>
              <Link
                href="/campus/admin/certificados"
                className="rounded-full border border-brand px-4 py-2 text-sm font-semibold text-brand hover:bg-mint"
              >
                Registro de certificados
              </Link>
              <Link
                href="/campus/admin/encuestas"
                className="rounded-full border border-brand px-4 py-2 text-sm font-semibold text-brand hover:bg-mint"
              >
                Encuestas de satisfacción
              </Link>
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl border border-line bg-white">
            <table className="w-full text-left text-sm max-md:block">
              <thead className="bg-mint text-navy max-md:hidden">
                <tr>
                  <th className="px-4 py-2">Estudiante y correo</th>
                  <th className="px-4 py-2">Cursos, avance y fechas</th>
                  <th className="px-4 py-2">Acceso</th>
                </tr>
              </thead>
              <tbody className="max-md:block">
                {!students.length && (
                  <tr>
                    <td colSpan={3} className="px-4 py-4 text-slate-500">
                      Todavía no hay estudiantes.
                    </td>
                  </tr>
                )}
                {students.map((s) => (
                  <tr key={s.id} className="border-t border-line align-top max-md:block max-md:py-2">
                    <td className="px-4 py-3 max-md:block max-md:pb-1">
                      <p className="font-semibold text-navy">{s.name}</p>
                      <p className="break-all text-xs text-slate-500">{s.email}</p>
                      <p className="text-xs text-slate-500">Alta: {fecha(s.createdAt)}</p>
                    </td>
                    <td className="px-4 py-3 max-md:block max-md:py-1">
                      <ul className="space-y-2">
                        {enr
                          .filter((e) => e.userId === s.id)
                          .map((e) => {
                            const c = byId.get(e.courseId)!;
                            const content = getContent(c.slug);
                            const done = new Set(prog.filter((p) => p.userId === s.id && p.courseId === c.id).map((p) => p.stepKey));
                            const cert = certs.find((x) => x.userId === s.id && x.courseId === c.id);
                            return (
                              <li key={e.id} className="text-xs text-slate-700">
                                {c.title} ·{" "}
                                <strong className="text-navy">{content ? percent(content, done, false, media[c.slug]) : 0}%</strong>
                                {cert && (
                                  <span className="ml-1 rounded-full bg-mint px-2 py-0.5 font-semibold text-brand">
                                    certificado {cert.code}
                                  </span>
                                )}
                                <span className="block text-slate-500">
                                  {origenInscripcion(e.source, e.organization)} · Inscripción: {fecha(e.createdAt)} · Finalización: {cert ? fecha(cert.issuedAt) : "en curso"}
                                </span>
                                {(() => {
                                  const hasta = accesoHasta(e.createdAt, e.accessUntil);
                                  const est = estadoAcceso(hasta);
                                  return (
                                    <span className={`block ${est === "vencido" ? "font-semibold text-red-700" : est === "por-vencer" ? "font-semibold text-amber-700" : "text-slate-500"}`}>
                                      {est === "vencido" ? "Acceso vencido el" : "Acceso hasta el"} {fecha(hasta)}
                                      <ExtenderAcceso enrollmentId={e.id} />
                                      <QuitarInscripcion id={e.id} curso={c.title} nombre={s.name} />
                                    </span>
                                  );
                                })()}
                              </li>
                            );
                          })}
                      </ul>
                    </td>
                    <td className="px-4 py-3 text-xs max-md:block max-md:pt-1">
                      <p className="mb-1 text-slate-600">{s.passwordHash ? "Cuenta activa" : "Sin activar"}</p>
                      <NuevoEnlace userId={s.id} />
                      <EliminarEstudiante id={s.id} nombre={s.name} correo={s.email} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
