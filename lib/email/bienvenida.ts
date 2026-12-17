// Correo de bienvenida tras la inscripción. Mientras no esté conectado el envío automático (Resend),
// el panel de administración lo muestra listo para copiar. Nunca incluye contraseñas: el estudiante crea la suya con el enlace.
import { EMAIL } from "../site";

/** activationLink null: ya tenía cuenta (entra con su contraseña). nota: un renglón extra (por ejemplo, los datos de la compra). */
export type Bienvenida = { name: string; email: string; courses: string[]; activationLink: string | null; siteUrl: string; nota?: string };

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

export function bienvenidaAsunto(d: Bienvenida) {
  return d.courses.length === 1 ? `Bienvenida al curso ${d.courses[0]} · DIARIA` : `Bienvenida a tus cursos de DIARIA`;
}

/** Versión en texto (también es la que se copia desde el panel). */
export function bienvenidaTexto(d: Bienvenida) {
  const cursos = d.courses.length === 1 ? `al curso «${d.courses[0]}»` : `a los cursos:\n${d.courses.map((c) => `  · ${c}`).join("\n")}`;
  return `Hola, ${d.name}:

Confirmamos tu inscripción ${cursos}.
${d.nota ? `
${d.nota}
` : ""}
El curso es asincrónico y autogestionado: podés empezar cuando quieras y avanzar a tu ritmo desde el campus virtual. Tenés acceso durante 6 meses.

${
  d.activationLink
    ? `Para ingresar por primera vez, creá tu contraseña con este enlace personal (vence en 14 días y sirve una sola vez):
${d.activationLink}

Después vas a ingresar siempre desde ${d.siteUrl}/campus con estos datos:
  · Correo electrónico: ${d.email}
  · Contraseña: la que crees con el enlace anterior`
    : `Ya tenés cuenta en el campus: ingresá desde ${d.siteUrl}/campus con tu correo (${d.email}) y tu contraseña de siempre.`
}

Si el enlace venció o olvidaste tu contraseña, respondé este correo y te enviamos uno nuevo.

Si necesitás la factura a nombre de una empresa o institución, escribinos a ${EMAIL}.

Saludos cordiales,
Equipo de DIARIA · Capacitación docente
${d.siteUrl}`;
}

/** Versión con formato, para el envío automático. */
export function bienvenidaHtml(d: Bienvenida) {
  const lista = d.courses.map((c) => `<li style="margin:4px 0"><strong>${esc(c)}</strong></li>`).join("");
  return `<!doctype html><html lang="es"><body style="margin:0;background:#F5F6F5;font-family:Helvetica,Arial,sans-serif;color:#1F3A2E">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F5F6F5;padding:24px 0"><tr><td align="center">
<table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;width:100%;background:#fff;border:1px solid #E2E6E4;border-radius:12px;overflow:hidden">
<tr><td style="background:#1F3A2E;padding:20px 28px;color:#fff"><div style="font-size:22px;font-weight:bold;letter-spacing:1px">DIARIA</div><div style="font-size:11px;letter-spacing:2px;color:#cfe0d6">CAPACITACIÓN DOCENTE</div></td></tr>
<tr><td style="padding:28px">
<p style="font-size:16px;margin:0 0 12px">Hola, ${esc(d.name)}:</p>
<p style="margin:0 0 8px">Confirmamos tu inscripción ${d.courses.length === 1 ? "al curso" : "a los cursos"}:</p>
<ul style="margin:0 0 16px;padding-left:20px">${lista}</ul>
${d.nota ? `<p style="margin:0 0 16px">${esc(d.nota)}</p>` : ""}
<p style="margin:0 0 16px">El curso es asincrónico y autogestionado: podés empezar cuando quieras y avanzar a tu ritmo desde el campus virtual. Tenés acceso durante 6 meses.</p>
${
  d.activationLink
    ? `<p style="margin:0 0 12px">Para ingresar por primera vez, creá tu contraseña:</p>
<p style="margin:0 0 8px"><a href="${esc(d.activationLink)}" style="display:inline-block;background:#3B5948;color:#fff;text-decoration:none;font-weight:bold;padding:12px 22px;border-radius:999px">Crear mi contraseña</a></p>
<p style="margin:0 0 20px;font-size:12px;color:#5b6b63">El enlace es personal, vence en 14 días y sirve una sola vez.</p>`
    : `<p style="margin:0 0 8px"><a href="${esc(d.siteUrl)}/campus" style="display:inline-block;background:#3B5948;color:#fff;text-decoration:none;font-weight:bold;padding:12px 22px;border-radius:999px">Ir al campus</a></p>
<p style="margin:0 0 20px;font-size:12px;color:#5b6b63">Ya tenés cuenta: ingresá con tu correo y tu contraseña de siempre.</p>`
}
<table role="presentation" cellpadding="0" cellspacing="0" style="background:#E6EFEA;border-radius:8px;width:100%"><tr><td style="padding:14px 16px;font-size:14px">
<strong>Tus datos de acceso</strong><br>Campus: <a href="${esc(d.siteUrl)}/campus" style="color:#3B5948">${esc(d.siteUrl.replace(/^https?:\/\//, ""))}/campus</a><br>Correo electrónico: ${esc(d.email)}<br>Contraseña: ${d.activationLink ? "la que crees con el botón anterior" : "la de siempre"}
</td></tr></table>
<p style="margin:20px 0 8px;font-size:14px">¿Venció el enlace u olvidaste tu contraseña? Respondé este correo y te enviamos uno nuevo.</p>
<p style="margin:0 0 20px;font-size:14px">Si necesitás la factura a nombre de una empresa o institución, escribinos a <a href="mailto:${EMAIL}" style="color:#3B5948">${EMAIL}</a>.</p>
<p style="margin:0">Saludos cordiales,<br><strong>Equipo de DIARIA</strong></p>
</td></tr>
<tr><td style="border-top:1px solid #E2E6E4;padding:14px 28px;font-size:11px;color:#5b6b63">Formación docente continua. Los certificados no conducen a título oficial (Leyes 26.206 y 24.521).</td></tr>
</table></td></tr></table></body></html>`;
}
