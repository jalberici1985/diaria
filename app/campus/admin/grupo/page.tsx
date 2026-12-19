import { asc } from "drizzle-orm";
import CampusBar from "@/components/campus/CampusBar";
import { db, schema } from "@/lib/db";
import { requireAdmin } from "@/lib/auth/session";
import GrupoForm from "./GrupoForm";

export const dynamic = "force-dynamic";
export const metadata = { title: "Alta en grupo", robots: { index: false } };

export default async function AltaGrupo() {
  const user = await requireAdmin();
  const courses = await db.select({ id: schema.courses.id, title: schema.courses.title }).from(schema.courses).orderBy(asc(schema.courses.position));
  return (
    <>
      <CampusBar user={user} />
      <section className="px-4 py-8">
        <div className="mx-auto max-w-5xl space-y-6">
          <div>
            <h1 className="text-2xl font-bold text-navy">Alta en grupo</h1>
            <p className="text-sm text-slate-600">
              Para equipos que contrata una empresa o institución: se inscriben sin pasar por el pago. Cada persona recibe por correo su enlace para crear
              la contraseña (vence en 14 días). Quien ya tenía cuenta suma el curso y entra con su contraseña de siempre. Las inscripciones
              quedan marcadas como «Institucional» en la base de estudiantes y en la planilla.
            </p>
          </div>
          <div className="rounded-2xl border border-line bg-white p-5">
            <GrupoForm courses={courses} />
          </div>
        </div>
      </section>
    </>
  );
}
