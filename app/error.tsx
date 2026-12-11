"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="px-4 py-16">
      <div className="mx-auto max-w-xl space-y-3 rounded-2xl border border-line bg-white p-6 text-center">
        <h1 className="text-2xl font-bold text-navy">No pudimos cargar esta página</h1>
        <p className="text-sm text-slate-600">Intentá de nuevo en unos minutos. Si el problema sigue, escribinos desde Contacto.</p>
        <button onClick={reset} className="rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white hover:bg-navy">
          Reintentar
        </button>
      </div>
    </section>
  );
}
