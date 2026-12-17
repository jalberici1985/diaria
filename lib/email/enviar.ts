import "server-only";
import { EMAIL } from "../site";

// Envío automático de correos con Resend. Se activa solo cuando está cargada la variable RESEND_API_KEY
// (en Vercel). Sin ella todo sigue como antes: el panel muestra los enlaces y los correos para copiar a mano.
// EMAIL_FROM (optativa) cambia el remitente, que debe ser de un dominio verificado en Resend.

export const correoAutomatico = () => !!process.env.RESEND_API_KEY;

export type Correo = { to: string; subject: string; text: string; html: string };

/** Manda un correo. Nunca corta el proceso que lo llama: devuelve si salió o no. */
export async function enviarCorreo(m: Correo): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return false;
  try {
    const r = await fetch(`${process.env.RESEND_API_URL || "https://api.resend.com"}/emails`, {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.EMAIL_FROM || `DIARIA <${EMAIL}>`,
        to: [m.to],
        reply_to: EMAIL,
        subject: m.subject,
        text: m.text,
        html: m.html,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!r.ok) console.error("Resend:", r.status, (await r.text()).slice(0, 300));
    return r.ok;
  } catch (e) {
    console.error("Resend:", e);
    return false;
  }
}
