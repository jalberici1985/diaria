import Link from "next/link";

export default function NotFound() {
  return (
    <section className="px-4 py-16">
      <div className="mx-auto max-w-xl space-y-3 rounded-2xl border border-line bg-white p-6 text-center">
        <h1 className="text-2xl font-bold text-navy">No encontramos esta página</h1>
        <p className="text-sm text-slate-600">Puede que la dirección tenga un error o que el trayecto ya no esté disponible.</p>
        <Link href="/trayectos" className="inline-block rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white hover:bg-navy">
          Ver trayectos
        </Link>
      </div>
    </section>
  );
}
