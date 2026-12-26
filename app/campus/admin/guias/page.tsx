import Link from "next/link";
import CampusBar from "@/components/campus/CampusBar";
import MisGuias, { guiasDelUsuario } from "@/components/campus/MisGuias";
import { requireAdmin } from "@/lib/auth/session";

export const dynamic = "force-dynamic";
export const metadata = { title: "Guías y kits", robots: { index: false } };

// Las guías de la Biblioteca con sus kits, tal como las ve un estudiante que las compró (el administrador las baja todas).
export default async function GuiasAdmin() {
  const user = await requireAdmin();
  const guias = await guiasDelUsuario(user);
  return (
    <>
      <CampusBar user={user} />
      <div className="mx-auto flex max-w-6xl flex-wrap gap-2 px-4 pt-6">
        <Link href="/campus/admin/todos" className="rounded-full border border-brand px-4 py-1.5 text-sm font-semibold text-brand hover:bg-mint">
          📚 Cursos
        </Link>
        <span className="rounded-full bg-navy px-4 py-1.5 text-sm font-semibold text-white">📘 Guías y kits</span>
      </div>
      <section className="px-4 pt-6 pb-2">
        <div className="mx-auto max-w-6xl">
          <span className="text-xs font-semibold text-brand">Campus Virtual DIARIA</span>
          <h1 className="text-2xl font-bold text-navy">Guías y kits</h1>
          <p className="text-sm text-slate-600">Así ve «Mis guías» un estudiante que compró las guías. Como administrador, podés bajar todas (el PDF sale con la leyenda «ADMINISTRADOR»).</p>
        </div>
      </section>
      <MisGuias guias={guias} />
    </>
  );
}
