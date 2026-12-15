import { desc } from "drizzle-orm";
import CampusBar from "@/components/campus/CampusBar";
import { requireAdmin } from "@/lib/auth/session";
import { db, schema } from "@/lib/db";
import { fecha } from "@/lib/campus/admin-data";
import { formatArs } from "@/lib/pricing";
import type { ItemOrden } from "@/lib/pagos/ordenes";
import NuevoEnlace from "../NuevoEnlace";

export const dynamic = "force-dynamic";
export const metadata = { title: "Ventas", robots: { index: false } };

const ESTADO = {
  pagada: "bg-mint text-brand",
  pendiente: "bg-amber-100 text-amber-900",
  rechazada: "bg-rose-100 text-rose-800",
} as const;

export default async function Ventas() {
  const user = await requireAdmin();
  const lista = await db.select().from(schema.orders).orderBy(desc(schema.orders.createdAt)).limit(300);
  const pagadas = lista.filter((o) => o.status === "pagada");
  const total = pagadas.reduce((a, o) => a + Number(o.total), 0);
  return (
    <>
      <CampusBar user={user} />
      <section className="px-4 py-8">
        <div className="mx-auto max-w-5xl space-y-4">
          <h1 className="text-2xl font-bold text-navy">Ventas</h1>
          <p className="text-sm text-slate-600">
            Cada pago confirmado por Mercado Pago inscribe solo al estudiante. Mientras no esté el envío automático de correos, mandale el
            enlace para crear la contraseña con «Nuevo enlace» (quien paga también lo ve en pantalla al volver de Mercado Pago).
          </p>
          <p className="rounded-xl bg-surf p-3 text-sm text-navy">
            <strong>{pagadas.length}</strong> compras pagadas · <strong>{formatArs(total)}</strong> en total (últimas 300 compras)
          </p>
          {!lista.length && <p className="rounded-xl border border-line bg-white p-4 text-sm text-slate-500">Todavía no hay compras.</p>}
          {lista.map((o) => (
            <div key={o.id} className="space-y-2 rounded-2xl border border-line bg-white p-4 text-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-mono font-bold text-brand">{o.code}</p>
                <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${ESTADO[o.status]}`}>
                  {o.status === "pagada"
                    ? `Pagada el ${fecha(o.paidAt ?? o.createdAt)}`
                    : o.status === "pendiente"
                      ? "Pendiente"
                      : "Rechazada"}
                </span>
              </div>
              <p>
                <strong className="text-navy">{o.name}</strong> · {o.email} · {fecha(o.createdAt)} · {formatArs(Number(o.total))}
                {Number(o.discount) > 0 && <span className="text-slate-500"> (descuento {formatArs(Number(o.discount))})</span>}
                {o.paymentId && <span className="text-slate-500"> · pago N° {o.paymentId}</span>}
              </p>
              <p className="text-slate-700">{(o.items as ItemOrden[]).map((i) => i.title).join(" · ")}</p>
              {o.status === "pagada" && o.userId && <NuevoEnlace userId={o.userId} />}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
