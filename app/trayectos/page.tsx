import Catalog from "@/components/Catalog";

export const dynamic = "force-dynamic";
export const metadata = { title: "Trayectos" };

export default function Trayectos() {
  return (
    <section className="px-4 py-8">
      <div className="mx-auto max-w-6xl">
        <span className="block text-xs font-semibold text-brand">Catálogo completo</span>
        <h1 className="mb-4 text-2xl font-bold text-navy sm:text-3xl">Trayectos de Formación Educativa</h1>
        <Catalog />
      </div>
    </section>
  );
}
