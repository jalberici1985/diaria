import CampusBar from "@/components/campus/CampusBar";
import { requireAdmin } from "@/lib/auth/session";
import { accessRequestList, fecha, revocationList } from "@/lib/campus/admin-data";
import { resolverArrepentimiento, resolverPedidoAcceso } from "@/app/campus/acciones";
import NuevoEnlace from "../estudiantes/NuevoEnlace";

export const dynamic = "force-dynamic";
export const metadata = { title: "Solicitudes", robots: { index: false } };

const estado = (d: Date | null) =>
  d ? <span className="rounded-full bg-mint px-2 py-0.5 text-xs font-semibold text-brand">Resuelta el {fecha(d)}</span>
    : <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-900">Pendiente</span>;

export default async function Solicitudes() {
  const user = await requireAdmin();
  const revs = await revocationList();
  const reqs = await accessRequestList();
  return (
    <>
      <CampusBar user={user} />
      <section className="px-4 py-8">
        <div className="mx-auto max-w-5xl space-y-8">
          <div className="space-y-3">
            <div>
              <h1 className="text-2xl font-bold text-navy">Solicitudes</h1>
              <h2 className="mt-3 font-bold text-navy">Botón de arrepentimiento</h2>
              <p className="text-sm text-slate-600">
                La persona recibe su código en pantalla al enviar el formulario. Escribile al correo indicado para confirmar la baja, devolvé el importe por el
                mismo medio de pago y después marcala como resuelta. El plazo legal para arrepentirse es de 10 días corridos desde la compra.
              </p>
            </div>
            {!revs.length && <p className="rounded-xl border border-line bg-white p-4 text-sm text-slate-500">No hay solicitudes.</p>}
            {revs.map((r) => (
              <div key={r.id} className="space-y-2 rounded-2xl border border-line bg-white p-4 text-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-mono font-bold text-brand">{r.code}</p>
                  {estado(r.resolvedAt)}
                </div>
                <p><strong className="text-navy">{r.name}</strong> · {r.email} · recibida el {fecha(r.createdAt)}</p>
                <p className="text-slate-700"><span className="font-semibold">Cursos:</span> {r.courses}</p>
                {(r.purchaseDate || r.reference) && (
                  <p className="text-slate-700">
                    {r.purchaseDate && <>Compra: {r.purchaseDate}. </>}
                    {r.reference && <>Operación: {r.reference}.</>}
                  </p>
                )}
                {r.comment && <p className="whitespace-pre-wrap text-slate-600">{r.comment}</p>}
                {!r.resolvedAt && (
                  <form action={resolverArrepentimiento.bind(null, r.id)}>
                    <button className="text-xs font-semibold text-brand underline">Marcar como resuelta</button>
                  </form>
                )}
              </div>
            ))}
          </div>

          <div className="space-y-3">
            <div>
              <h2 className="font-bold text-navy">Pedidos de contraseña nueva</h2>
              <p className="text-sm text-slate-600">
                Llegan desde «¿Olvidaste tu contraseña?». Solo se registran los correos de estudiantes inscriptos. El enlace nuevo se envía solo por correo y
                el pedido queda resuelto. Si el envío falla, queda pendiente: generá un enlace, copialo y mandalo vos (el pedido se resuelve solo).
              </p>
            </div>
            {!reqs.length && <p className="rounded-xl border border-line bg-white p-4 text-sm text-slate-500">No hay pedidos.</p>}
            {reqs.map((r) => (
              <div key={r.id} className="flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-line bg-white p-4 text-sm">
                <div>
                  <p><strong className="text-navy">{r.name ?? "Sin cuenta"}</strong> · {r.email}</p>
                  <p className="text-xs text-slate-500">Pedido el {fecha(r.createdAt)}</p>
                </div>
                <div className="space-y-1 text-right">
                  {estado(r.resolvedAt)}
                  {!r.resolvedAt && r.userId && <div><NuevoEnlace userId={r.userId} /></div>}
                  {!r.resolvedAt && (
                    <form action={resolverPedidoAcceso.bind(null, r.id)}>
                      <button className="text-xs text-slate-500 underline">Descartar</button>
                    </form>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
