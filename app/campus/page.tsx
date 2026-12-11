import Link from "next/link";
import CourseTitle from "@/components/CourseTitle";
import { adminEnabled, isAdmin } from "@/lib/auth/admin";
import { getAllCourses } from "@/lib/catalog";
import LoginForm from "./LoginForm";
import { salir } from "./actions";

export const metadata = { title: "Campus", robots: { index: false } };
export const dynamic = "force-dynamic";

// Fase 2: cuentas de estudiantes, mis cursos, módulos con PDF, entregables y certificados.
export default async function Campus() {
  if (await isAdmin()) return <AdminView />;

  return (
    <section className="px-4 py-12">
      <div className="mx-auto max-w-md space-y-4 rounded-2xl border border-line bg-white p-6 text-center">
        <span className="block text-xs font-semibold text-brand">Campus Virtual DIARIA</span>
        <h1 className="text-2xl font-bold text-navy">Ingreso al campus</h1>
        <p className="text-sm leading-relaxed text-slate-600">
          El campus se habilita con la apertura de inscripciones. Al confirmarse el pago vas a recibir un correo para crear tu
          contraseña y acceder a los módulos de tus cursos.
        </p>
        {adminEnabled() && <LoginForm />}
        <Link href="/trayectos" className="inline-block text-sm font-semibold text-brand underline">
          Ver trayectos
        </Link>
      </div>
    </section>
  );
}

async function AdminView() {
  const courses = await getAllCourses();
  return (
    <section className="px-4 py-10">
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-line bg-white p-4">
          <div>
            <span className="block text-xs font-semibold text-brand">Administrador · todos los cursos desbloqueados</span>
            <h1 className="text-lg font-bold text-navy">Campus Virtual DIARIA</h1>
          </div>
          <form action={salir}>
            <button className="text-sm font-semibold text-slate-500 underline">Salir</button>
          </form>
        </div>
        {courses.map((c) => (
          <article key={c.id} className="space-y-3 rounded-2xl border border-line bg-white p-5">
            {c.hidden && (
              <span className="inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
                Oculto en el sitio público
              </span>
            )}
            <CourseTitle as="h2">{c.title}</CourseTitle>
            <p className="text-xs text-slate-500">
              {c.duration} · {c.modality}
            </p>
            <ol className="space-y-3">
              {c.modules.map((m, i) => (
                <li key={m.id} className="rounded-xl bg-surf p-3">
                  <p className="text-sm font-bold text-navy">
                    Módulo {i + 1}: {m.title}
                  </p>
                  <p className="text-sm text-slate-600">{m.summary}</p>
                  {m.body ? (
                    <p className="mt-2 whitespace-pre-line text-sm text-slate-700">{m.body}</p>
                  ) : (
                    <p className="mt-2 text-xs italic text-slate-400">Contenido del módulo pendiente de carga.</p>
                  )}
                </li>
              ))}
            </ol>
            <p className="rounded-xl bg-mint p-3 text-sm text-navy">
              <b>Entregable:</b> {c.deliverable}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
