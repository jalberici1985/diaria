import Link from "next/link";
import { desc } from "drizzle-orm";
import CampusBar from "@/components/campus/CampusBar";
import { requireAdmin } from "@/lib/auth/session";
import { db, schema } from "@/lib/db";
import { fecha } from "@/lib/campus/admin-data";
import { formatArs, formatUsd } from "@/lib/pricing";

const monto = (o: { currency: string }, n: number) => (o.currency === "USD" ? formatUsd(n) : formatArs(n));
import type { ItemOrden } from "@/lib/pagos/ordenes";
import { cursosComprados, cursosFaltantes, filtrarOrdenes, mesAr, nombreMes, type FiltroVentas, type OrdenVenta } from "@/lib/pagos/ventas";
import { inscripcionesPorCorreo } from "@/lib/pagos/ventas-db";
import { correoActivo } from "@/lib/email/enviar";
import NuevoEnlace from "../estudiantes/NuevoEnlace";
import { BorrarOrden, Repesca } from "./Botones";

export const dynamic = "force-dynamic";
export const metadata = { title: "Ventas", robots: { index: false } };

const ESTADO = {
  pagada: "bg-mint text-brand",
  pendiente: "bg-amber-100 text-amber-900",
  rechazada: "bg-rose-100 text-rose-800",
} as const;

const campo = "rounded-lg border border-line bg-white px-2 py-1.5 text-sm text-navy";

export default async function Ventas({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const user = await requireAdmin();
  const sp = await searchParams;
  const f: FiltroVentas = Object.fromEntries(
    (["estado", "curso", "mes", "desde", "hasta", "q"] as const).map((k) => [k, typeof sp[k] === "string" ? sp[k] : ""]),
  );
  const todas = (await db.select().from(schema.orders).orderBy(desc(schema.orders.createdAt)).limit(2000)).map((o) => ({
    ...o,
    items: o.items as ItemOrden[],
  }));
  const lista = filtrarOrdenes(todas, f);
  const comprados = cursosComprados(todas as OrdenVenta[], await inscripcionesPorCorreo());
  const faltan = new Map(lista.map((o) => [o.id, cursosFaltantes(o, comprados)]));
  const reales = lista.filter((o) => faltan.get(o.id)!.length);
  const sinAviso = reales.filter((o) => !o.remindedAt);
  const correo = correoActivo();
  const cursos = [...new Map(todas.flatMap((o) => o.items.map((i) => [i.slug, i.title] as const))).entries()].sort((a, b) => a[1].localeCompare(b[1]));
  const meses = [...new Set(todas.map((o) => mesAr(o.createdAt)))];
  const filtrado = Object.values(f).some(Boolean);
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
            Cada pago confirmado por Mercado Pago (pesos) o PayPal (dólares) inscribe solo al estudiante y le envía el correo de bienvenida
            con el enlace para crear la contraseña (quien paga también lo ve en pantalla al volver del pago). Si alguien no lo recibió, usá
            «Nuevo enlace» y mandáselo a mano. «Enviar repesca» le manda a quien dejó una compra sin pagar un correo con un enlace que vuelve a
            cargar los cursos en el carrito y recuerda el 10% de descuento desde 3 cursos (solo a quien todavía no tiene esos cursos). Además sale
            sola una vez por día a las compras pendientes de hace más de 24 horas (y menos de 7 días) que todavía no la recibieron. El tacho borra la compra del registro, sin tocar la
            inscripción.
          </p>
          <p className="rounded-xl bg-surf p-3 text-sm text-navy">
            <strong>{pagadas.length}</strong> {pagadas.length === 1 ? "compra pagada" : "compras pagadas"} · <strong>{totalUsd > 0 && !totalArs ? formatUsd(totalUsd) : formatArs(totalArs)}</strong>
            {totalUsd > 0 && totalArs > 0 && (
              <>
                {" "}
                y <strong>{formatUsd(totalUsd)}</strong>
              </>
            )}{" "}
            en total {filtrado ? `(${lista.length} de ${todas.length} compras con estos filtros)` : `(${todas.length} compras)`}
            {reales.length > 0 && (
              <>
                {" "}
                · <strong>{reales.length}</strong> {reales.length === 1 ? "pendiente real" : "pendientes reales"} (de cursos que esa persona todavía no tiene)
              </>
            )}
          </p>
          <form className="flex flex-wrap items-end gap-2 rounded-xl border border-line bg-white p-3 text-xs text-slate-600">
            <label className="flex flex-col gap-1">
              Estado
              <select name="estado" defaultValue={f.estado} className={campo}>
                <option value="">Todos</option>
                <option value="pagada">Confirmadas</option>
                <option value="pendiente">Pendientes</option>
                <option value="rechazada">Rechazadas</option>
              </select>
            </label>
            <label className="flex flex-col gap-1">
              Curso
              <select name="curso" defaultValue={f.curso} className={`${campo} max-w-56`}>
                <option value="">Todos</option>
                {cursos.map(([slug, title]) => (
                  <option key={slug} value={slug}>
                    {title}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-1">
              Mes
              <select name="mes" defaultValue={f.mes} className={campo}>
                <option value="">Todos</option>
                {meses.map((m) => (
                  <option key={m} value={m}>
                    {nombreMes(m)}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-1">
              Desde
              <input type="date" name="desde" defaultValue={f.desde} className={campo} />
            </label>
            <label className="flex flex-col gap-1">
              Hasta
              <input type="date" name="hasta" defaultValue={f.hasta} className={campo} />
            </label>
            <label className="flex flex-col gap-1">
              Buscar
              <input type="search" name="q" defaultValue={f.q} placeholder="Nombre, correo o código" className={`${campo} w-48`} />
            </label>
            <button className="rounded-full bg-brand px-4 py-1.5 text-sm font-semibold text-white">Filtrar</button>
            {filtrado && (
              <Link href="/campus/admin/ventas" className="py-1.5 text-sm text-brand underline">
                Limpiar
              </Link>
            )}
          </form>
          {correo && sinAviso.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 rounded-xl bg-amber-50 p-3 text-sm text-amber-900">
              <span>
                {sinAviso.length === 1 ? "1 compra pendiente real todavía no recibió" : `${sinAviso.length} compras pendientes reales todavía no recibieron`} el
                correo de repesca.
              </span>
              <Repesca
                ids={sinAviso.map((o) => o.id)}
                texto="Enviar repesca a todas"
                confirmar={`¿Mandar el correo de repesca a las ${sinAviso.length} compras pendientes de esta lista? Sale un solo correo por persona.`}
              />
            </div>
          )}
          {!lista.length && <p className="rounded-xl border border-line bg-white p-4 text-sm text-slate-500">Todavía no hay compras.</p>}
          {lista.map((o) => (
            <div key={o.id} className="space-y-2 rounded-2xl border border-line bg-white p-4 text-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-mono font-bold text-brand">{o.code}</p>
                <span className="flex items-center gap-1">
                  <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${ESTADO[o.status]}`}>
                    {o.status === "pagada"
                      ? `Pagada el ${fecha(o.paidAt ?? o.createdAt)}`
                      : o.status === "pendiente"
                        ? "Pendiente"
                        : "Rechazada"}
                  </span>
                  <BorrarOrden id={o.id} code={o.code} pagada={o.status === "pagada"} />
                </span>
              </div>
              <p>
                <strong className="text-navy">{o.name}</strong> · {o.email} · {fecha(o.createdAt)} · {monto(o, Number(o.total))}
                {Number(o.discount) > 0 && <span className="text-slate-500"> (descuento {monto(o, Number(o.discount))})</span>}
                <span className="text-slate-500"> · {o.provider === "paypal" ? "PayPal" : "Mercado Pago"}</span>
                {o.paymentId && <span className="text-slate-500"> · pago N° {o.paymentId}</span>}
              </p>
              <p className="text-slate-700">{o.items.map((i) => i.title).join(" · ")}</p>
              {o.status === "pagada" && o.userId && <NuevoEnlace userId={o.userId} />}
              {o.status === "pendiente" && !faltan.get(o.id)!.length && (
                <p className="text-xs text-slate-500">Ya tiene {o.items.length === 1 ? "el curso" : "estos cursos"}: no hace falta repescar.</p>
              )}
              {o.status === "pendiente" && faltan.get(o.id)!.length > 0 && (
                <p className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  {o.remindedAt && <span>Repesca enviada el {fecha(o.remindedAt)}.</span>}
                  {correo ? (
                    <Repesca
                      ids={[o.id]}
                      texto={o.remindedAt ? "Volver a enviar repesca" : "Enviar repesca"}
                      confirmar={`¿Mandar a ${o.email} el correo para retomar la compra?`}
                    />
                  ) : (
                    <span>Los correos automáticos no están activos.</span>
                  )}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
