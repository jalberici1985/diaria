import { redirect } from "next/navigation";
import Link from "next/link";
import CampusBar from "@/components/campus/CampusBar";
import CursosGrid from "@/components/campus/CursosGrid";
import { vistaEstudiante } from "@/lib/campus/vista";
import { campusEnabled, getSessionUser } from "@/lib/auth/session";
import LoginForm from "./LoginForm";
import MisGuias, { guiasDelUsuario } from "@/components/campus/MisGuias";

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

  if (user.role === "admin" && !(await vistaEstudiante())) redirect("/campus/admin");
  const guias = await guiasDelUsuario(user);
  return (
    <>
      <CampusBar user={user} />
      <CursosGrid user={user} hayGuias={guias.length > 0} />
      <MisGuias guias={guias} />
    </>
  );
}
