import { asc, desc, eq, isNotNull } from "drizzle-orm";
import CampusBar from "@/components/campus/CampusBar";
import { db, schema } from "@/lib/db";
import { requireAdmin } from "@/lib/auth/session";
import { fecha } from "@/lib/campus/admin-data";
import PruebaForm from "./PruebaForm";
import Desactivar from "./Desactivar";

export const dynamic = "force-dynamic";
export const metadata = { title: "Usuarios de prueba", robots: { index: false } };

export default async function UsuariosPrueba() {
  const user = await requireAdmin();
  const courses = await db.select({ id: schema.courses.id, title: schema.courses.title }).from(schema.courses).orderBy(asc(schema.courses.position));
  const rows = await db
    .select({ u: schema.users, curso: schema.courses.title, modulo: schema.enrollments.sampleModule })
    .from(schema.users)
    .innerJoin(schema.enrollments, eq(schema.enrollments.userId, schema.users.id))
    .innerJoin(schema.courses, eq(schema.enrollments.courseId, schema.courses.id))
    .where(isNotNull(schema.users.testUntil))
    .orderBy(desc(schema.users.createdAt));
  const ahora = new Date();
  return (
    <>
      <CampusBar user={user} />
      <section className="px-4 py-8">
        <div className="mx-auto max-w-5xl space-y-6">
          <div>
            <h1 className="text-2xl font-bold text-navy">Usuarios de prueba</h1>
            <p className="text-sm text-slate-600">
              Para mostrar un curso a una institución o a un interesado: con este usuario se entra al campus y se ve la portada del curso y un
              módulo completo. Los demás módulos, el entregable final y el certificado quedan cerrados («Disponible al inscribirte»). El acceso
              vence solo y lo podés cortar antes. No aparecen en la base de estudiantes ni en las planillas.
            </p>
          </div>
          <div className="rounded-2xl border border-line bg-white p-5">
            <h2 className="mb-3 font-bold text-navy">Nuevo usuario de prueba</h2>
            <PruebaForm courses={courses} />
          </div>
          <h2 className="font-bold text-navy">Creados ({rows.length})</h2>
          <div className="overflow-x-auto rounded-2xl border border-line bg-white">
            <table className="w-full text-left text-sm">
              <thead className="bg-mint text-navy">
                <tr>
                  <th className="px-4 py-2">Usuario</th>
                  <th className="px-4 py-2">Curso y módulo</th>
                  <th className="px-4 py-2">Acceso</th>
                </tr>
              </thead>
              <tbody>
                {!rows.length && (
                  <tr>
                    <td colSpan={3} className="px-4 py-4 text-slate-500">
                      Todavía no hay usuarios de prueba.
                    </td>
                  </tr>
                )}
                {rows.map(({ u, curso, modulo }) => {
                  const activo = !!u.testUntil && u.testUntil > ahora;
                  return (
                    <tr key={u.id} className="border-t border-line align-top">
                      <td className="px-4 py-3">
                        <p className="font-mono font-semibold text-navy">{u.email}</p>
                        <p className="text-xs text-slate-500">{u.name}</p>
                        <p className="text-xs text-slate-500">Creado: {fecha(u.createdAt)}</p>
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-700">
                        {curso}
                        <span className="block text-slate-500">Módulo {modulo} abierto</span>
                      </td>
                      <td className="px-4 py-3 text-xs">
                        {activo ? (
                          <>
                            <p className="text-slate-600">Activo hasta el {fecha(u.testUntil!)}</p>
                            <Desactivar userId={u.id} />
                          </>
                        ) : (
                          <p className="text-slate-500">Vencido o desactivado ({fecha(u.testUntil!)})</p>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
