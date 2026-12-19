import { desc } from "drizzle-orm";
import CampusBar from "@/components/campus/CampusBar";
import { requireAdmin } from "@/lib/auth/session";
import { db, schema } from "@/lib/db";
import { fecha } from "@/lib/campus/admin-data";
import { formatArs, formatUsd } from "@/lib/pricing";

const monto = (o: { currency: string }, n: number) => (o.currency === "USD" ? formatUsd(n) : formatArs(n));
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
  const totalArs = pagadas.filter((o) => o.currency === "ARS").reduce((a, o) => a + Number(o.total), 0);
  const totalUsd = pagadas.filter((o) => o.currency === "USD").reduce((a, o) => a + Number(o.total), 0);
  return (
    <>
      <CampusBar user={user} />
      <section className="px-4 py-8">
        <div className="mx-auto max-w-5xl space-y-4">
          <h1 className="text-2xl font-bold text-navy">Ventas</h1>
          <p className="text-sm text-slate-600">
            Cada pago confirmado por Mercado Pago (pesos) o PayPal (dólares) inscribe solo al estudiante. Mientras no esté el envío
            automático de correos, mandale el enlace para crear la contraseña con «Nuevo enlace» (quien paga también lo ve en pantalla al
            volver del pago). Las ventas por PayPal no se facturan solas: llevan factura E (exportación de servicios).
          </p>
          <p className="rounded-xl bg-surf p-3 text-sm text-navy">
            <strong>{pagadas.length}</strong> compras pagadas · <strong>{totalUsd > 0 && !totalArs ? formatUsd(totalUsd) : formatArs(totalArs)}</strong>
            {totalUsd > 0 && totalArs > 0 && (
              <>
                {" "}
                y <strong>{formatUsd(totalUsd)}</strong>
              </>
            )}{" "}
            en total (últimas 300 compras)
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
                <strong className="text-navy">{o.name}</strong> · {o.email} · {fecha(o.createdAt)} · {monto(o, Number(o.total))}
                {Number(o.discount) > 0 && <span className="text-slate-500"> (descuento {monto(o, Number(o.discount))})</span>}
                <span className="text-slate-500"> · {o.provider === "paypal" ? "PayPal" : "Mercado Pago"}</span>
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
