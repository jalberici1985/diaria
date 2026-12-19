// Envío de correos con Resend (https://resend.com). Sin RESEND_API_KEY no se envía nada y el panel
// sigue mostrando los correos listos para copiar. Nunca lanza error: si el envío falla, devuelve false
// y quien lo llama ofrece la alternativa manual.
import "server-only";
import { EMAIL } from "../site";

export type Correo = { to: string; subject: string; text: string; html: string; idempotencia?: string };

export const correoActivo = () => !!process.env.RESEND_API_KEY;

/** Remitente: dominio verificado en Resend. Las respuestas llegan a contacto@ (Gmail). */
export const REMITENTE = process.env.EMAIL_FROM || `DIARIA Capacitación <${EMAIL}>`;

export async function enviarCorreo(c: Correo): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return false;
  const api = (process.env.RESEND_API_URL || "https://api.resend.com").replace(/\/$/, "");
  try {
    let r = await mandar(api, key, c);
    // límite de pedidos por segundo de Resend: un reintento después de una pausa breve
    if (r.status === 429) {
      await new Promise((ok) => setTimeout(ok, 1200));
      r = await mandar(api, key, c);
    }
    if (!r.ok) console.error("Resend rechazó el correo", r.status, (await r.text()).slice(0, 300));
    return r.ok;
  } catch (e) {
    console.error("No se pudo enviar el correo", e);
    return false;
  }
}

function mandar(api: string, key: string, c: Correo) {
  return fetch(`${api}/emails`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        ...(c.idempotencia ? { "Idempotency-Key": c.idempotencia.slice(0, 256) } : {}),
      },
      body: JSON.stringify({ from: REMITENTE, to: [c.to], reply_to: EMAIL, subject: c.subject, text: c.text, html: c.html }),
      signal: AbortSignal.timeout(10_000),
    });
}
