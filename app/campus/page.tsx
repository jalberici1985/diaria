import Image from "next/image";
import { fechaLarga } from "@/lib/campus/vigencia";
import Link from "next/link";
import CampusBar from "@/components/campus/CampusBar";
import ProgressBar from "@/components/campus/ProgressBar";
import CourseTitle from "@/components/CourseTitle";
import { campusEnabled, getSessionUser } from "@/lib/auth/session";
import { allMedia, doneByCourse, myCourses } from "@/lib/campus/data";
import { percent } from "@/lib/campus/rules";
import { getContent } from "@/content/campus";
import LoginForm from "./LoginForm";

export const metadata = { title: "Campus", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function Campus() {
  const user = await getSessionUser();
  if (!user) {
    return (
      <section className="px-4 py-12">
        <div className="mx-auto max-w-md space-y-4 rounded-2xl border border-line bg-white p-6 text-center">
          <span className="block text-xs font-semibold text-brand">Campus Virtual DIARIA</span>
          <h1 className="text-2xl font-bold text-navy">Ingreso al campus</h1>
          {campusEnabled() ? (
            <>
              <LoginForm />
              <p className="text-xs text-slate-500">
                ¿Es tu primera vez? Usá el enlace de activación que te enviamos al inscribirte.
              </p>
            </>
          ) : (
            <p className="text-sm text-slate-600">El campus se habilita con la apertura de inscripciones.</p>
          )}
          <Link href="/cursos" className="inline-block text-sm font-semibold text-brand underline">Ver cursos</Link>
        </div>
      </section>
    );
  }

  const list = await myCourses(user);
  const [done, media] = await Promise.all([doneByCourse(user.id, list.map((c) => c.id)), allMedia()]);
  const admin = user.role === "admin";
  return (
    <>
      <CampusBar user={user} />
      <section className="px-4 py-8">
        <div className="mx-auto max-w-6xl space-y-6">
          <div>
            <span className="text-xs font-semibold text-brand">Campus Virtual DIARIA</span>
            <h1 className="text-2xl font-bold text-navy">{admin ? "Todos los cursos" : `Hola, ${user.name.split(" ")[0]}`}</h1>
            <p className="text-sm text-slate-600">
              {admin ? "Como administrador, ves todos los cursos desbloqueados, también los ocultos en el sitio." : "Estos son tus cursos. Tu avance se guarda automáticamente."}
            </p>
          </div>
          {!list.length && <p className="rounded-2xl border border-line bg-white p-6 text-sm text-slate-600">Todavía no tenés cursos asignados.</p>}
          <div className="grid gap-5 md:grid-cols-2">
            {list.map((c) => {
              const content = getContent(c.slug);
              const pct = content ? percent(content, done.get(c.id) ?? new Set(), admin, media[c.slug]) : 0;
              return (
                <Link key={c.id} href={`/campus/${c.slug}`} className="group overflow-hidden rounded-2xl border border-line bg-white transition hover:shadow-md">
                  {c.banner && (
                    <div className="relative aspect-video">
                      <Image src={c.banner} alt="" fill sizes="(min-width:768px) 560px, 100vw" className="object-cover" />
                    </div>
                  )}
                  <div className="space-y-3 p-4">
                    <CourseTitle>{c.title}</CourseTitle>
                    {c.hidden && <span className="inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">Oculto en el sitio público</span>}
                    {c.hasta && c.muestra === null && c.acceso !== "vigente" && (
                      <span
                        className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${c.acceso === "vencido" ? "bg-slate-200 text-slate-700" : "bg-amber-100 text-amber-800"}`}
                      >
                        {c.acceso === "vencido" ? `Acceso vencido el ${fechaLarga(c.hasta)}` : `Tu acceso vence el ${fechaLarga(c.hasta)}`}
                      </span>
                    )}
                    <ProgressBar value={pct} />
                    <span className="inline-block text-sm font-bold text-brand group-hover:underline">
                      {c.muestra === null && c.acceso === "vencido"
                        ? "Ver opciones"
                        : pct === 0
                          ? "Empezar"
                          : pct === 100
                            ? "Ver certificado"
                            : "Continuar"}{" "}
                      →
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
