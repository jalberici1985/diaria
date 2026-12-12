import Catalog from "@/components/Catalog";
import ProximosCursos from "@/components/ProximosCursos";

export const dynamic = "force-dynamic";
export const metadata = { title: "Cursos" };

export default function Cursos() {
  return (
    <section className="px-4 py-8">
      <div className="mx-auto max-w-6xl">
        <span className="block text-xs font-semibold text-brand">Catálogo completo</span>
        <h1 className="mb-4 text-2xl font-bold text-navy sm:text-3xl">Cursos de formación docente</h1>
        <Catalog />
        <div className="mt-10">
          <ProximosCursos />
        </div>
      </div>
    </section>
  );
}
