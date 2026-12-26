import Link from "next/link";
import CampusBar from "@/components/campus/CampusBar";
import { requireAdmin } from "@/lib/auth/session";
import { fecha } from "@/lib/campus/admin-data";
import { adminReviewList } from "@/lib/campus/resenas-datos";
import { MIN_RESENAS_PUBLICAS, firmaPublica, promedioTexto, resumenResenas } from "@/lib/campus/resenas";
import { Moderar, Responder } from "./Botones";

export const dynamic = "force-dynamic";
export const metadata = { title: "Reseñas", robots: { index: false } };

const FILTROS = [
  { id: "pendiente", label: "Pendientes" },
  { id: "aprobada", label: "Publicadas" },
  { id: "rechazada", label: "No publicadas" },
  { id: "todas", label: "Todas" },
] as const;

const CHIP = {
  pendiente: "bg-amber-100 text-amber-900",
  aprobada: "bg-mint text-brand",
  rechazada: "bg-surf text-slate-500",
};
const NOMBRE = { pendiente: "Pendiente", aprobada: "Publicada", rechazada: "No publicada" };

export default async function Resenas({ searchParams }: { searchParams: Promise<{ estado?: string }> }) {
  const user = await requireAdmin();
  const { estado = "pendiente" } = await searchParams;
  const all = await adminReviewList();
  const rows = estado === "todas" ? all : all.filter((r) => r.status === estado);
  const cuenta = (e: string) => (e === "todas" ? all.length : all.filter((r) => r.status === e).length);
  const porCurso = [...new Map(all.map((r) => [r.slug, r.course])).entries()].map(([slug, course]) => {
    const pub = all.filter((r) => r.slug === slug && r.status === "aprobada");
    return { slug, course, ...resumenResenas(pub.map((r) => r.rating)) };
  });

  return (
    <>
      <CampusBar user={user} />
      <section className="px-4 py-8">
        <div className="mx-auto max-w-5xl space-y-5">
          <div>
            <h1 className="text-2xl font-bold text-navy">Reseñas de los cursos</h1>
            <p className="text-sm text-slate-600">
              Las dejan quienes emitieron el certificado. Ninguna se ve en el sitio hasta que la aprobás. En la página de cada curso, las
              estrellas aparecen recién con {MIN_RESENAS_PUBLICAS} reseñas publicadas.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 text-sm">
            {FILTROS.map((f) => (
              <Link
                key={f.id}
                href={`/campus/admin/resenas?estado=${f.id}`}
                className={`rounded-full px-3 py-1.5 font-semibold ${estado === f.id ? "bg-brand text-white" : "border border-line bg-white text-navy"}`}
              >
                {f.label} ({cuenta(f.id)})
              </Link>
            ))}
          </div>

          {!rows.length && <p className="rounded-2xl border border-line bg-white p-6 text-sm text-slate-600">No hay reseñas en esta lista.</p>}

          <ul className="space-y-3">
            {rows.map((r) => (
              <li key={r.id} className="space-y-3 rounded-2xl border border-line bg-white p-4 sm:p-5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold text-slate-500">{r.course}</p>
                    <p className="text-xl tracking-wide text-amber-500" aria-label={`${r.rating} de 5 estrellas`}>
                      {"★".repeat(r.rating)}
                      <span className="text-slate-300">{"★".repeat(5 - r.rating)}</span>
                    </p>
                  </div>
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${CHIP[r.status]}`}>{NOMBRE[r.status]}</span>
                </div>
                {r.comment ? (
                  <p className="whitespace-pre-line text-sm text-slate-800">«{r.comment}»</p>
                ) : (
                  <p className="text-sm italic text-slate-500">Solo estrellas, sin comentario.</p>
                )}
                <p className="text-xs text-slate-500">
                  Se publicaría como: <strong className="text-navy">{firmaPublica(r)}</strong> · Cuenta: {r.name} ({r.email}) · {fecha(r.updatedAt)}
                </p>
                <Moderar id={r.id} status={r.status} />
                <Responder id={r.id} reply={r.reply} />
              </li>
            ))}
          </ul>

          {!!porCurso.length && (
            <div className="overflow-x-auto rounded-2xl border border-line bg-white">
              <table className="w-full min-w-[520px] text-left text-sm">
                <thead className="bg-mint text-navy">
                  <tr>
                    <th className="px-4 py-2">Curso</th>
                    <th className="px-4 py-2">Publicadas</th>
                    <th className="px-4 py-2">Promedio</th>
                    <th className="px-4 py-2">En el sitio</th>
                  </tr>
                </thead>
                <tbody>
                  {porCurso.map((c) => (
                    <tr key={c.slug} className="border-t border-line">
                      <td className="px-4 py-2 text-navy">{c.course}</td>
                      <td className="px-4 py-2">{c.n}</td>
                      <td className="px-4 py-2">{c.n ? `${promedioTexto(c.promedio)} ★` : "–"}</td>
                      <td className="px-4 py-2 text-xs">{c.visible ? "Se ven las estrellas" : `Faltan ${MIN_RESENAS_PUBLICAS - c.n}`}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
