import Link from "next/link";
import { cookies, headers } from "next/headers";
import { eq } from "drizzle-orm";
import { db, schema } from "@/lib/db";
import { EMAIL, SITE_URL } from "@/lib/site";
import { confirmarPago, confirmarPagoPayPal, enlaceDeActivacion, navegadorDeLaOrden, ordenPorCodigo, type ItemOrden } from "@/lib/pagos/ordenes";
import VaciarCarrito from "./VaciarCarrito";
import PixelCompra from "./PixelCompra";
import { correoActivo } from "@/lib/email/enviar";

export const dynamic = "force-dynamic";
export const metadata = { title: "Tu compra", robots: { index: false } };

type Props = { searchParams: Promise<Record<string, string | undefined>> };

// Regreso desde Mercado Pago o PayPal. Si el aviso automático todavía no llegó, se consulta (y en PayPal se cobra) acá mismo.
export default async function Pago({ searchParams }: Props) {
  const sp = await searchParams;
  const code = /^COM-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(sp.orden ?? "") ? sp.orden! : null;
  let o = code ? await ordenPorCodigo(code) : null;
  const paymentId = sp.payment_id ?? sp.collection_id;
  if (o && o.status === "pendiente" && o.provider === "mercadopago" && paymentId && /^\d+$/.test(paymentId)) {
    o = (await confirmarPago(paymentId).catch(() => null)) ?? o;
  }
  // PayPal: el comprador aprobó el pago y vuelve. La orden de PayPal es la que guardamos al crearla, no la de la dirección.
  if (o && o.status === "pendiente" && o.provider === "paypal" && o.paymentId) {
    const id = o.paymentId;
    o = (await confirmarPagoPayPal(id).catch((e) => (console.error("PayPal al regresar:", e), null))) ?? o;
  }
  const pasarela = o?.provider === "paypal" ? "PayPal" : "Mercado Pago";
  const propia = !!o && navegadorDeLaOrden(o, (await cookies()).get(`compra_${o.code}`)?.value);

  let enlace: string | null = null;
  let yaTieneCuenta = false;
  if (o?.status === "pagada" && propia && o.userId) {
    const [u] = await db.select().from(schema.users).where(eq(schema.users.id, o.userId));
    if (u?.passwordHash) yaTieneCuenta = true;
    else if (u) {
      const h = await headers();
      const base = process.env.VERCEL ? SITE_URL : `${h.get("x-forwarded-proto") ?? "http"}://${h.get("host")}`;
      enlace = await enlaceDeActivacion(u.id, base);
    }
  }
  const rechazo = o?.status === "rechazada" || sp.status === "rejected" || sp.collection_status === "rejected";

  return (
    <section className="px-4 py-12">
      <div className="mx-auto max-w-xl space-y-4 rounded-2xl border border-line bg-white p-6">
        {!o ? (
          <>
            <h1 className="text-2xl font-bold text-navy">No encontramos esa compra</h1>
            <p className="text-sm text-slate-600">Si pagaste y ves este mensaje, escribinos a {EMAIL} y lo resolvemos.</p>
          </>
        ) : o.status === "pagada" ? (
          <>
            {propia && <VaciarCarrito />}
            {propia && (
              <PixelCompra
                code={o.code}
                value={Number(o.total)}
                currency={o.currency}
                ids={(o.items as ItemOrden[]).map((i) => i.slug)}
              />
            )}
            <p className="inline-flex items-center gap-2 rounded-full bg-mint px-3 py-1 text-sm font-bold text-brand">✓ Pago confirmado</p>
            <h1 className="text-2xl font-bold text-navy">¡Te damos la bienvenida a DIARIA!</h1>
            {propia ? (
              <ul className="space-y-1 text-sm text-slate-700">
                {(o.items as ItemOrden[]).map((i) => (
                  <li key={i.slug}>✓ {i.title}</li>
                ))}
              </ul>
            ) : null}
            {enlace ? (
              <>
                <p className="text-sm text-slate-700">Último paso: creá tu contraseña para entrar al campus.</p>
                <a href={enlace} className="inline-block rounded-full bg-brand px-6 py-3 font-bold text-white hover:bg-navy">
                  Crear mi contraseña
                </a>
                <p className="text-xs text-slate-500">
                  El enlace es personal y sirve una sola vez.{" "}
                  {correoActivo() ? "También te enviamos un correo de bienvenida con un enlace propio, por si lo hacés más tarde." : `Si se te pasa, escribinos a ${EMAIL} y te mandamos otro.`}
                </p>
              </>
            ) : yaTieneCuenta ? (
              <>
                <p className="text-sm text-slate-700">Ya tenés cuenta: los cursos nuevos ya están en tu campus.</p>
                <Link href="/campus" className="inline-block rounded-full bg-brand px-6 py-3 font-bold text-white hover:bg-navy">
                  Ir al campus
                </Link>
              </>
            ) : (
              <p className="text-sm text-slate-700">Te escribimos a tu correo con el acceso al campus.</p>
            )}
          </>
        ) : rechazo ? (
          <>
            <h1 className="text-2xl font-bold text-navy">El pago no se completó</h1>
            <p className="text-sm text-slate-600">No se hizo ningún cobro. Podés intentarlo de nuevo con otro medio de pago.</p>
            <Link href="/carrito" className="inline-block rounded-full bg-brand px-6 py-3 font-bold text-white hover:bg-navy">
              Volver al carrito
            </Link>
          </>
        ) : (
          <>
            <h1 className="text-2xl font-bold text-navy">Tu pago está en proceso</h1>
            <p className="text-sm text-slate-600">
              {pasarela} todavía no lo confirmó (pasa con algunos medios de pago). Apenas se acredite, quedás con la inscripción hecha y te
              escribimos a tu correo. Podés volver a esta página más tarde.
            </p>
          </>
        )}
        {o && <p className="border-t border-line pt-3 text-xs text-slate-500">Código de compra: {o.code}</p>}
      </div>
    </section>
  );
}
