import Link from "next/link";
import CampusBar from "@/components/campus/CampusBar";
import { requireAdmin } from "@/lib/auth/session";
import { certificateRegistry, fecha } from "@/lib/campus/admin-data";

export const dynamic = "force-dynamic";
export const metadata = { title: "Certificados emitidos", robots: { index: false } };

export default async function Certificados({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const user = await requireAdmin();
  const { q = "" } = await searchParams;
  const rows = await certificateRegistry(q);
  return (
    <>
      <CampusBar user={user} />
      <section className="px-4 py-8">
        <div className="mx-auto max-w-6xl space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h1 className="text-2xl font-bold text-navy">Registro de certificados</h1>
              <p className="text-sm text-slate-600">
                Todos los certificados emitidos. Cada código se puede verificar públicamente en /certificados. Los datos quedan guardados en la base.
              </p>
            </div>
            {/* descarga de archivo: enlace común, no navegación interna */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/campus/admin/certificados/planilla" className="rounded-full border border-brand px-4 py-2 text-sm font-semibold text-brand hover:bg-mint">
              Descargar planilla (Excel)
            </a>
          </div>
          <form className="flex gap-2">
            <input
              name="q"
              defaultValue={q}
              placeholder="Buscar por código, nombre, correo o curso"
              className="flex-1 rounded-xl border border-line bg-white px-3 py-2 text-sm text-navy"
            />
            <button className="rounded-xl bg-brand px-4 py-2 text-sm font-bold text-white">Buscar</button>
            {q && <Link href="/campus/admin/certificados" className="self-center text-sm text-brand underline">Ver todos</Link>}
          </form>
          <p className="text-xs text-slate-500">{rows.length} {rows.length === 1 ? "certificado" : "certificados"}</p>
          <div className="overflow-x-auto rounded-2xl border border-line bg-white">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="bg-mint text-navy">
                <tr>
                  <th className="px-4 py-2">Código</th>
                  <th className="px-4 py-2">Nombre en el certificado</th>
                  <th className="px-4 py-2">Curso</th>
                  <th className="px-4 py-2">Emisión</th>
                  <th className="px-4 py-2">Nota</th>
                </tr>
              </thead>
              <tbody>
                {!rows.length && (
                  <tr><td colSpan={5} className="px-4 py-4 text-slate-500">{q ? "No hay certificados que coincidan." : "Todavía no se emitieron certificados."}</td></tr>
                )}
                {rows.map((r) => (
                  <tr key={r.code} className="border-t border-line align-top">
                    <td className="px-4 py-3">
                      <Link href={`/certificados/${r.code}`} target="_blank" className="font-mono font-semibold text-brand underline">{r.code}</Link>
                    </td>
                    <td className="px-4 py-3"><p className="font-semibold text-navy">{r.fullName}</p><p className="text-xs text-slate-500">{r.email}</p></td>
                    <td className="px-4 py-3 text-slate-700">{r.course}</td>
                    <td className="px-4 py-3 text-slate-700">{fecha(r.issuedAt)}</td>
                    <td className="px-4 py-3 font-semibold text-navy">{r.finalScore}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
