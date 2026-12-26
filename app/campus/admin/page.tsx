import Link from "next/link";
import { and, eq, gte, isNull } from "drizzle-orm";
import CampusBar from "@/components/campus/CampusBar";
import { requireAdmin } from "@/lib/auth/session";
import { db, schema } from "@/lib/db";
import { MENU_ADMIN } from "@/lib/campus/admin-menu";
import { pendingCounts } from "@/lib/campus/admin-data";
import { pendingReviewCount } from "@/lib/campus/resenas-datos";
import { accesoHasta, estadoAcceso } from "@/lib/campus/vigencia";
import { hoyAr } from "@/lib/balance/balance";
import { nombreMes } from "@/lib/pagos/ventas";

export const dynamic = "force-dynamic";
export const metadata = { title: "Panel de administración", robots: { index: false } };

/** Inicio del administrador: las secciones agrupadas, con los números que piden atención. */
export default async function Panel() {
  const user = await requireAdmin();
  const mes = hoyAr().slice(0, 7);
  const inicioMes = new Date(`${mes}-01T03:00:00Z`); // 00:00 en Argentina
  const [pend, ventas, inscripciones, ocultos, entregas, resenas] = await Promise.all([
    pendingCounts(),
    db.select({ id: schema.orders.id }).from(schema.orders).where(and(eq(schema.orders.status, "pagada"), gte(schema.orders.paidAt, inicioMes))),
    db
      .select({ createdAt: schema.enrollments.createdAt, accessUntil: schema.enrollments.accessUntil })
      .from(schema.enrollments)
      .innerJoin(schema.users, eq(schema.enrollments.userId, schema.users.id))
      .where(and(eq(schema.users.role, "student"), isNull(schema.users.testUntil))),
    db.select({ id: schema.courses.id }).from(schema.courses).where(eq(schema.courses.hidden, true)),
    db.select({ id: schema.submissions.id }).from(schema.submissions).where(gte(schema.submissions.submittedAt, inicioMes)),
    pendingReviewCount(),
  ]);
  const porVencer = inscripciones.filter((e) => estadoAcceso(accesoHasta(e.createdAt, e.accessUntil)) === "por-vencer").length;
  const solicitudes = pend.revocations + pend.access;

  /** Número que se muestra en la tarjeta de cada sección (si corresponde). */
  const dato: Record<string, { n: number; txt: string; alerta?: boolean }> = {
    "/campus/admin/estudiantes": { n: inscripciones.length, txt: inscripciones.length === 1 ? "inscripción" : "inscripciones" },
    "/campus/admin/progreso": { n: porVencer, txt: "con acceso por vencer", alerta: porVencer > 0 },
    "/campus/admin/solicitudes": { n: solicitudes, txt: solicitudes === 1 ? "pendiente" : "pendientes", alerta: solicitudes > 0 },
    "/campus/admin/entregas": { n: entregas.length, txt: `en ${nombreMes(mes).split(" ")[0].toLowerCase()}` },
    "/campus/admin/resenas": { n: resenas, txt: resenas === 1 ? "por aprobar" : "por aprobar", alerta: resenas > 0 },
    "/campus/admin/preparacion": { n: ocultos.length, txt: ocultos.length === 1 ? "curso oculto" : "cursos ocultos" },
    "/campus/admin/ventas": { n: ventas.length, txt: `${ventas.length === 1 ? "venta" : "ventas"} en ${nombreMes(mes).split(" ")[0].toLowerCase()}` },
  };

  return (
    <>
      <CampusBar user={user} />
      <section className="px-4 py-8">
        <div className="mx-auto max-w-6xl space-y-8">
          <div>
            <h1 className="text-2xl font-bold text-navy">Panel de administración</h1>
            <p className="text-sm text-slate-600">Elegí una sección. También están siempre en el menú de arriba.</p>
          </div>
          {MENU_ADMIN.map((g) => (
            <div key={g.id} className="space-y-3">
              <h2 className="text-sm font-bold uppercase tracking-wide text-brand">{g.label}</h2>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {g.secciones.map((s) => {
                  const d = dato[s.href];
                  return (
                    <Link
                      key={s.href}
                      href={s.href}
                      className="group flex flex-col gap-2 rounded-2xl border border-line bg-white p-4 transition hover:border-brand hover:shadow-sm"
                    >
                      <span className="flex items-start justify-between gap-2">
                        <span className="text-2xl" aria-hidden="true">
                          {s.icon}
                        </span>
                        {d && (
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${d.alerta ? "bg-amber-100 text-amber-900" : "bg-mint text-brand"}`}
                          >
                            {d.n} {d.txt}
                          </span>
                        )}
                      </span>
                      <span className="font-semibold text-navy group-hover:text-brand">{s.label}</span>
                      <span className="text-xs text-slate-500">{s.desc}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
