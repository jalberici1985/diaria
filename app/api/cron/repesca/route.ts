// Repesca automática: Vercel la llama una vez por día (vercel.json → crons).
// Manda el recordatorio a las compras pendientes de hace más de 24 horas que todavía no lo recibieron
// y el pedido de reseña a quienes emitieron su certificado hace 2 días.
import { NextResponse } from "next/server";
import { safeEqual } from "@/lib/auth/token";
import { repescaAutomatica } from "@/lib/pagos/repesca";
import { pedirResenas } from "@/lib/campus/resenas-datos";

export const dynamic = "force-dynamic";

function autorizado(req: Request) {
  const secret = process.env.CRON_SECRET?.trim();
  // con CRON_SECRET cargada en Vercel, Vercel la manda como «Authorization: Bearer …» y es la única vía
  if (secret) return safeEqual(req.headers.get("authorization") ?? "", `Bearer ${secret}`);
  // sin ella, solo el programador de tareas de Vercel (cada orden recibe la repesca una sola vez, así que no hay abuso posible)
  return (req.headers.get("user-agent") ?? "").startsWith("vercel-cron/");
}

export async function GET(req: Request) {
  if (!autorizado(req)) return NextResponse.json({ error: "no autorizado" }, { status: 401 });
  const r = await repescaAutomatica();
  if (r.enviados || r.fallidos) console.log("Repesca automática:", r);
  // en la misma pasada diaria: el correo que pide la reseña a quienes terminaron un curso hace 2 días
  const resenas = await pedirResenas();
  if (resenas.enviados || resenas.fallidos) console.log("Pedido de reseñas:", resenas);
  return NextResponse.json({ ...r, resenas });
}
