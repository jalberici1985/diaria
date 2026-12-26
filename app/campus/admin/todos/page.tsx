import CampusBar from "@/components/campus/CampusBar";
import CursosGrid from "@/components/campus/CursosGrid";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth/session";

export const dynamic = "force-dynamic";
export const metadata = { title: "Todos los cursos", robots: { index: false } };

export default async function TodosLosCursos() {
  const user = await requireAdmin();
  return (
    <>
      <CampusBar user={user} />
      <div className="mx-auto flex max-w-6xl flex-wrap gap-2 px-4 pt-6">
        <span className="rounded-full bg-navy px-4 py-1.5 text-sm font-semibold text-white">📚 Cursos</span>
        <Link href="/campus/admin/guias" className="rounded-full border border-brand px-4 py-1.5 text-sm font-semibold text-brand hover:bg-mint">
          📘 Guías y kits
        </Link>
      </div>
      <CursosGrid user={user} />
    </>
  );
}
