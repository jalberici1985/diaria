// Correo de bienvenida tras la inscripción (lo envía Resend; si el envío no está activo o falla,
// el panel de administración lo muestra listo para copiar). Nunca incluye contraseñas: el estudiante crea la suya con el enlace.
import { EMAIL } from "../site";
import { type CodigoGracias, boton, codigoHtml, codigoTexto, esc, guiasHtml, guiasTexto, marco } from "./plantillas";

/** guides: Guías DIARIA compradas (se descargan desde el campus); courses puede venir vacío si solo compró guías */
export type Bienvenida = { name: string; email: string; courses: string[]; guides?: string[]; codigo?: CodigoGracias | null; activationLink: string; siteUrl: string };

export function bienvenidaAsunto(d: Bienvenida) {
  if (!d.courses.length) return d.guides?.length === 1 ? "Tu guía ya está en el campus · DIARIA" : "Tus guías ya están en el campus · DIARIA";
  return d.courses.length === 1 ? `Bienvenida al curso ${d.courses[0]} · DIARIA` : `Bienvenida a tus cursos de DIARIA`;
}

/** Versión en texto (también es la que se copia desde el panel). */
export function bienvenidaTexto(d: Bienvenida) {
  const cursos = d.courses.length === 1 ? `al curso «${d.courses[0]}»` : `a los cursos:\n${d.courses.map((c) => `  · ${c}`).join("\n")}`;
  return `Hola, ${d.name}:

${d.courses.length ? `Confirmamos tu inscripción ${cursos}.

El curso es asincrónico y autogestionado: podés empezar cuando quieras y avanzar a tu ritmo desde el campus virtual.

` : ""}${guiasTexto(d.guides)}Para ingresar por primera vez, creá tu contraseña con este enlace personal (vence en 14 días y sirve una sola vez):
${d.activationLink}

Después vas a ingresar siempre desde ${d.siteUrl}/campus con estos datos:
  · Correo electrónico: ${d.email}
  · Contraseña: la que crees con el enlace anterior

Si el enlace venció o olvidaste tu contraseña, pedí uno nuevo en ${d.siteUrl}/campus/recuperar.

Si necesitás la factura a nombre de una empresa o institución, escribinos a ${EMAIL}.

${codigoTexto(d.codigo, d.siteUrl)}Saludos cordiales,
Equipo de DIARIA · Capacitación
${d.siteUrl}`;
}

/** Versión con formato, para el envío automático. */
export function bienvenidaHtml(d: Bienvenida) {
  const lista = d.courses.map((c) => `<li style="margin:4px 0"><strong>${esc(c)}</strong></li>`).join("");
  return marco(`<p style="font-size:16px;margin:0 0 12px">Hola, ${esc(d.name)}:</p>
${
    d.courses.length
      ? `<p style="margin:0 0 8px">Confirmamos tu inscripción ${d.courses.length === 1 ? "al curso" : "a los cursos"}:</p>
<ul style="margin:0 0 16px;padding-left:20px">${lista}</ul>
<p style="margin:0 0 16px">El curso es asincrónico y autogestionado: podés empezar cuando quieras y avanzar a tu ritmo desde el campus virtual.</p>`
      : ""
  }${guiasHtml(d.guides)}
<p style="margin:0 0 12px">Para ingresar por primera vez, creá tu contraseña:</p>
${boton(d.activationLink, "Crear mi contraseña")}
<p style="margin:0 0 20px;font-size:12px;color:#5b6b63">El enlace es personal, vence en 14 días y sirve una sola vez.</p>
<table role="presentation" cellpadding="0" cellspacing="0" style="background:#E6EFEA;border-radius:8px;width:100%"><tr><td style="padding:14px 16px;font-size:14px">
<strong>Tus datos de acceso</strong><br>Campus: <a href="${esc(d.siteUrl)}/campus" style="color:#3B5948">${esc(d.siteUrl.replace(/^https?:\/\//, ""))}/campus</a><br>Correo electrónico: ${esc(d.email)}<br>Contraseña: la que crees con el botón anterior
</td></tr></table>
<p style="margin:20px 0 8px;font-size:14px">¿Venció el enlace u olvidaste tu contraseña? <a href="${esc(d.siteUrl)}/campus/recuperar" style="color:#3B5948">Pedí uno nuevo</a>.</p>
<p style="margin:0;font-size:14px">Si necesitás la factura a nombre de una empresa o institución, escribinos a <a href="mailto:${EMAIL}" style="color:#3B5948">${EMAIL}</a>.</p>${codigoHtml(d.codigo, d.siteUrl)}`);
}
