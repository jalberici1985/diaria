import { NextResponse } from "next/server";
import { avisoPayPalValido } from "@/lib/pagos/paypal";
import { confirmarPagoPayPal } from "@/lib/pagos/ordenes";

// Avisos de PayPal: orden aprobada (se cobra acá si el comprador no volvió al sitio) y cobro completado o rechazado.
// Nunca se confía en el contenido del aviso: se verifica con PayPal y después se consulta la orden.
export async function POST(req: Request) {
  const cuerpo = await req.text();
  if (!(await avisoPayPalValido(req.headers, cuerpo))) return NextResponse.json({ error: "aviso no verificado" }, { status: 401 });

  let evento: { event_type?: string; resource?: { id?: string; supplementary_data?: { related_ids?: { order_id?: string } } } };
  try {
    evento = JSON.parse(cuerpo);
  } catch {
    return NextResponse.json({ ok: true });
  }
  const tipo = evento.event_type ?? "";
  const ordenId = tipo.startsWith("CHECKOUT.ORDER.")
    ? evento.resource?.id
    : tipo.startsWith("PAYMENT.CAPTURE.")
      ? evento.resource?.supplementary_data?.related_ids?.order_id
      : undefined;
  if (!ordenId || !/^[A-Z0-9-]{5,40}$/i.test(ordenId)) return NextResponse.json({ ok: true });

  try {
    await confirmarPagoPayPal(ordenId);
  } catch (e) {
    console.error("Webhook de PayPal:", e);
    // 500 hace que PayPal reintente más tarde
    return NextResponse.json({ error: "reintentar" }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
