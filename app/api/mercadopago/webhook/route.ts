import { NextResponse } from "next/server";
import { firmaValida } from "@/lib/pagos/mercadopago";
import { confirmarPago } from "@/lib/pagos/ordenes";

// Aviso de Mercado Pago cuando cambia un pago. Nunca se confía en el contenido del aviso:
// se verifica la firma y después se consulta el pago directamente a Mercado Pago.
export async function POST(req: Request) {
  const url = new URL(req.url);
  const body = await req.json().catch(() => ({}));
  const tipo = url.searchParams.get("type") ?? body?.type;
  const dataId = url.searchParams.get("data.id") ?? (body?.data?.id != null ? String(body.data.id) : null);
  if (tipo !== "payment" || !dataId) return NextResponse.json({ ok: true });

  // sin espacios ni saltos de línea sobrantes al copiar y pegar la clave en Vercel
  const secret = process.env.MP_WEBHOOK_SECRET?.trim();
  if (secret && !firmaValida(req.headers.get("x-signature"), req.headers.get("x-request-id"), dataId, secret))
    return NextResponse.json({ error: "firma inválida" }, { status: 401 });

  try {
    await confirmarPago(dataId);
  } catch (e) {
    // pago inexistente (por ejemplo, la notificación de prueba del panel, con id 123456): no tiene sentido reintentar
    if (e instanceof Error && e.message.includes("respondió 404")) return NextResponse.json({ ok: true, aviso: "pago inexistente" });
    console.error("Webhook de Mercado Pago:", e);
    // 500 hace que Mercado Pago reintente más tarde
    return NextResponse.json({ error: "reintentar" }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
