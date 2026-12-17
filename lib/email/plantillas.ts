// Correos automáticos (además de la bienvenida, en bienvenida.ts): enlace nuevo de contraseña y aviso de vencimiento.
// Todos con el mismo marco, en texto y con formato.
import { EMAIL } from "../site";

export const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

export const boton = (href: string, texto: string) =>
  `<p style="margin:0 0 8px"><a href="${esc(href)}" style="display:inline-block;background:#3B5948;color:#fff;text-decoration:none;font-weight:bold;padding:12px 22px;border-radius:999px">${esc(texto)}</a></p>`;

/** Marco común: encabezado verde con DIARIA y pie con el aviso legal. */
export function marco(cuerpo: string) {
  return `<!doctype html><html lang="es"><body style="margin:0;background:#F5F6F5;font-family:Helvetica,Arial,sans-serif;color:#1F3A2E">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F5F6F5;padding:24px 0"><tr><td align="center">
<table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;width:100%;background:#fff;border:1px solid #E2E6E4;border-radius:12px;overflow:hidden">
<tr><td style="background:#1F3A2E;padding:20px 28px;color:#fff"><div style="font-size:22px;font-weight:bold;letter-spacing:1px">DIARIA</div><div style="font-size:11px;letter-spacing:2px;color:#cfe0d6">CAPACITACIÓN DOCENTE</div></td></tr>
<tr><td style="padding:28px">${cuerpo}
<p style="margin:20px 0 0">Saludos cordiales,<br><strong>Equipo de DIARIA</strong></p>
</td></tr>
<tr><td style="border-top:1px solid #E2E6E4;padding:14px 28px;font-size:11px;color:#5b6b63">Formación docente continua. Los certificados no conducen a título oficial (Leyes 26.206 y 24.521).</td></tr>
</table></td></tr></table></body></html>`;
}

const firma = (siteUrl: string) => `\nSaludos cordiales,\nEquipo de DIARIA · Capacitación docente\n${siteUrl}`;

/** Enlace para crear una contraseña nueva (pedido desde «¿Olvidaste tu contraseña?» o generado por el administrador). */
export function correoEnlaceNuevo(d: { name: string; link: string; siteUrl: string }) {
  const subject = "Tu enlace para crear una contraseña nueva · DIARIA";
  const text = `Hola, ${d.name}:

Recibimos un pedido para crear una contraseña nueva en el campus de DIARIA. Usá este enlace personal (vence en 14 días y sirve una sola vez):
${d.link}

Si no lo pediste, podés ignorar este correo: tu contraseña actual sigue funcionando.
${firma(d.siteUrl)}`;
  const html = marco(`<p style="font-size:16px;margin:0 0 12px">Hola, ${esc(d.name)}:</p>
<p style="margin:0 0 16px">Recibimos un pedido para crear una contraseña nueva en el campus de DIARIA.</p>
${boton(d.link, "Crear mi contraseña nueva")}
<p style="margin:0 0 16px;font-size:12px;color:#5b6b63">El enlace es personal, vence en 14 días y sirve una sola vez.</p>
<p style="margin:0;font-size:14px">Si no lo pediste, podés ignorar este correo: tu contraseña actual sigue funcionando.</p>`);
  return { subject, text, html };
}

/** Aviso de que el acceso a un curso vence pronto. */
export function correoVencimiento(d: { name: string; course: string; fecha: string; courseUrl: string; siteUrl: string }) {
  const subject = `Tu acceso al curso ${d.course} vence el ${d.fecha} · DIARIA`;
  const text = `Hola, ${d.name}:

Te recordamos que tu acceso al curso «${d.course}» vence el ${d.fecha}. Aprovechá estos días para terminarlo y descargar tu certificado:
${d.courseUrl}

Después de esa fecha tu avance y tus entregas quedan guardados. Si ya tenés el certificado, lo vas a poder seguir descargando. Si necesitás más tiempo, escribinos a ${EMAIL}.
${firma(d.siteUrl)}`;
  const html = marco(`<p style="font-size:16px;margin:0 0 12px">Hola, ${esc(d.name)}:</p>
<p style="margin:0 0 16px">Te recordamos que tu acceso al curso <strong>${esc(d.course)}</strong> vence el <strong>${esc(d.fecha)}</strong>. Aprovechá estos días para terminarlo y descargar tu certificado.</p>
${boton(d.courseUrl, "Ir al curso")}
<p style="margin:16px 0 0;font-size:14px">Después de esa fecha tu avance y tus entregas quedan guardados. Si ya tenés el certificado, lo vas a poder seguir descargando. Si necesitás más tiempo, escribinos a <a href="mailto:${EMAIL}" style="color:#3B5948">${EMAIL}</a>.</p>`);
  return { subject, text, html };
}
