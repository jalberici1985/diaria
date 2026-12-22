import Link from "next/link";
import { and, asc, eq, isNull, ne } from "drizzle-orm";
import CampusBar from "@/components/campus/CampusBar";
import ProgressBar from "@/components/campus/ProgressBar";
import { requireAdmin } from "@/lib/auth/session";
import { db, schema } from "@/lib/db";
import { getContent } from "@/content/campus";
import { percent } from "@/lib/campus/rules";
import { allMedia } from "@/lib/campus/data";
import { fecha } from "@/lib/campus/admin-data";
import { accesoHasta } from "@/lib/campus/vigencia";
import { DIAS_INACTIVO, armarFila, filtrarProgreso, ordenarProgreso, resumenProgreso, type FiltroProgreso } from "@/lib/campus/progreso";

export const dynamic = "force-dynamic";
export const metadata = { title: "Progreso de alumnos", robots: { index: false } };

const campo = "rounded-lg border border-line bg-white px-2 py-1.5 text-sm text-navy";

const ESTADO = {
  "sin-empezar": ["Sin empezar", "bg-slate-100 text-slate-700"],
  "en-curso": ["En curso", "bg-mint text-brand"],
  inactivo: ["Sin actividad", "bg-amber-100 text-amber-900"],
  certificado: ["Certificado", "bg-navy text-white"],
} as const;

export default async function Progreso({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const user = await requireAdmin();
  const sp = await searchParams;
  const f: FiltroProgreso = Object.fromEntries((["curso", "estado", "q"] as const).map((k) => [k, typeof sp[k] === "string" ? sp[k] : ""]));

  const rows = await db
    .select({ u: schema.users, e: schema.enrollments, c: schema.courses })
    .from(schema.enrollments)
    .innerJoin(schema.users, eq(schema.enrollments.userId, schema.users.id))
    .innerJoin(schema.courses, eq(schema.enrollments.courseId, schema.courses.id))
    .where(and(eq(schema.users.role, "student"), isNull(schema.users.testUntil), ne(schema.enrollments.source, "prueba")))
    .orderBy(asc(schema.users.name));
  const prog = await db.select().from(schema.progress);
  const certs = await db.select().from(schema.certificates);
  const media = await allMedia();
  const ahora = new Date();

  const todas = rows.map(({ u, e, c }) => {
    const mios = prog.filter((p) => p.userId === u.id && p.courseId === c.id);
    const content = getContent(c.slug);
    const ultima = mios.length ? new Date(Math.max(...mios.map((p) => p.completedAt.getTime()))) : null;
    const cert = certs.find((x) => x.userId === u.id && x.courseId === c.id);
    return armarFila(
      {
        nombre: u.name,
        email: u.email,
        curso: c.title,
        slug: c.slug,
        pct: content ? percent(content, new Set(mios.map((p) => p.stepKey)), false, media[c.slug]) : 0,
        inscripcion: e.createdAt,
        ultima,
        hasta: accesoHasta(e.createdAt, e.accessUntil),
        certificado: cert?.code ?? null,
      },
      ahora,
    );
  });
  const lista = ordenarProgreso(filtrarProgreso(todas, f));
  const r = resumenProgreso(todas);
  const cursos = [...new Map(todas.map((x) => [x.slug, x.curso] as const)).entries()].sort((a, b) => a[1].localeCompare(b[1]));
  const filtrado = Object.values(f).some(Boolean);
  const tarjetas = [
    ["Alumnos", r.alumnos, `${r.inscripciones} inscripciones`, ""],
    ["En curso", r.enCurso, "con actividad reciente", "en-curso"],
    ["Sin actividad", r.inactivos, `más de ${DIAS_INACTIVO} días`, "inactivo"],
    ["Sin empezar", r.sinEmpezar, "todavía en 0%", "sin-empezar"],
    ["Acceso por vencer", r.porVencer, "en los próximos 30 días", "por-vencer"],
    ["Certificados", r.certificados, "terminaron el curso", "certificado"],
  ] as const;

  return (
    <>
      <CampusBar user={user} />
      <section className="px-4 py-8">
        <div className="mx-auto max-w-6xl space-y-4">
          <div>
            <h1 className="text-2xl font-bold text-navy">Progreso de alumnos</h1>
            <p className="text-sm text-slate-600">
              El avance de cada alumno en cada curso, su última actividad y hasta cuándo tiene acceso. Arriba aparece primero quien necesita
              un empujón: sin actividad hace más de {DIAS_INACTIVO} días o con el acceso por vencer.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {tarjetas.map(([titulo, n, sub, estado]) => (
              <Link
                key={titulo}
                href={estado ? `/campus/admin/progreso?estado=${estado}` : "/campus/admin/progreso"}
                className={`rounded-2xl border bg-white p-4 hover:shadow-sm ${f.estado === estado && estado ? "border-brand" : "border-line"}`}
              >
                <span className="block text-xs font-semibold text-slate-500">{titulo}</span>
                <span className="block text-3xl font-bold text-navy">{n}</span>
                <span className="block text-xs text-slate-500">{sub}</span>
              </Link>
            ))}
          </div>
          <form className="flex flex-wrap items-end gap-2 rounded-xl border border-line bg-white p-3 text-xs text-slate-600">
            <label className="flex flex-col gap-1">
              Curso
              <select name="curso" defaultValue={f.curso} className={`${campo} max-w-64`}>
                <option value="">Todos</option>
                {cursos.map(([slug, title]) => (
                  <option key={slug} value={slug}>
                    {title}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-1">
              Estado
              <select name="estado" defaultValue={f.estado} className={campo}>
                <option value="">Todos</option>
                <option value="en-curso">En curso</option>
                <option value="inactivo">Sin actividad</option>
                <option value="sin-empezar">Sin empezar</option>
                <option value="por-vencer">Acceso por vencer</option>
                <option value="vencido">Acceso vencido</option>
                <option value="certificado">Certificados</option>
              </select>
            </label>
            <label className="flex flex-col gap-1">
              Buscar
              <input type="search" name="q" defaultValue={f.q} placeholder="Nombre o correo" className={`${campo} w-48`} />
            </label>
            <button className="rounded-full bg-brand px-4 py-1.5 text-sm font-semibold text-white">Filtrar</button>
            {filtrado && (
              <Link href="/campus/admin/progreso" className="py-1.5 text-sm text-brand underline">
                Limpiar
              </Link>
            )}
          </form>
          <div className="overflow-x-auto rounded-2xl border border-line bg-white">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="bg-mint text-navy">
                <tr>
                  <th className="px-4 py-2">Alumno</th>
                  <th className="px-4 py-2">Curso</th>
                  <th className="w-48 px-4 py-2">Avance</th>
                  <th className="px-4 py-2">Última actividad</th>
                  <th className="px-4 py-2">Vence el</th>
                </tr>
              </thead>
              <tbody>
                {!lista.length && (
                  <tr>
                    <td colSpan={5} className="px-4 py-4 text-slate-500">
                      {todas.length ? "No hay alumnos con estos filtros." : "Todavía no hay alumnos inscriptos."}
                    </td>
                  </tr>
                )}
                {lista.map((x) => {
                  const [txt, cls] = ESTADO[x.estado];
                  return (
                    <tr key={`${x.email}-${x.slug}`} className="border-t border-line align-top">
                      <td className="px-4 py-3">
                        <p className="font-semibold text-navy">{x.nombre}</p>
                        <p className="text-xs text-slate-500">{x.email}</p>
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-700">
                        {x.curso}
                        <span className="block text-slate-500">Inscripción: {fecha(x.inscripcion)}</span>
                      </td>
                      <td className="px-4 py-3">
                        <ProgressBar value={x.pct} name={`Avance de ${x.nombre} en ${x.curso}`} />
                        <span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-xs font-semibold ${cls}`}>
                          {x.certificado ? `${txt} ${x.certificado}` : txt}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-700">
                        {x.ultima ? (
                          <>
                            {fecha(x.ultima)}
                            <span className={`block ${x.estado === "inactivo" ? "font-semibold text-amber-800" : "text-slate-500"}`}>
                              {x.diasSinActividad === 0 ? "hoy" : x.diasSinActividad === 1 ? "hace 1 día" : `hace ${x.diasSinActividad} días`}
                            </span>
                          </>
                        ) : (
                          <span className="text-slate-500">Todavía no empezó</span>
                        )}
                      </td>
                      <td
                        className={`px-4 py-3 text-xs ${x.estado === "certificado" ? "text-slate-500" : x.acceso === "vencido" ? "font-semibold text-red-700" : x.acceso === "por-vencer" ? "font-semibold text-amber-700" : "text-slate-700"}`}
                      >
                        {fecha(x.hasta)}
                        {x.estado !== "certificado" && x.acceso !== "vigente" && (
                          <span className="block">{x.acceso === "vencido" ? "Vencido" : "Por vencer"}</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500">
            Para extender el acceso de un alumno, entrá a <Link href="/campus/admin/estudiantes" className="text-brand underline">Estudiantes</Link> y usá «Extender 6 meses».
          </p>
        </div>
      </section>
    </>
  );
}
