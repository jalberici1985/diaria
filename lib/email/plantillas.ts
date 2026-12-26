// Marco común de los correos (mismo diseño que el de bienvenida) y los correos de cursos nuevos y contraseña nueva.
// Nunca incluyen contraseñas: los enlaces son personales, vencen y sirven una sola vez.
import { EMAIL, PUBLIC_URL } from "../site";
import { BULK_MIN_ITEMS, BULK_RATE, GRACIAS_RATE } from "../pricing";

// Logo sobre el mismo verde del encabezado (PNG: los programas de correo no muestran SVG).
const LOGO = `${PUBLIC_URL}/brand/logo-diaria-sobre-verde.png`;

export const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

export const boton = (href: string, texto: string) =>
  `<p style="margin:0 0 8px"><a href="${esc(href)}" style="display:inline-block;background:#3B5948;color:#fff;text-decoration:none;font-weight:bold;padding:12px 22px;border-radius:999px">${esc(texto)}</a></p>`;

export const firmaTexto = (siteUrl: string) => `Saludos cordiales,
Equipo de DIARIA · Capacitación
${siteUrl}`;

/** Encabezado verde, cuerpo blanco y pie con el aviso legal. */
export function marco(cuerpo: string) {
  return `<!doctype html><html lang="es"><body style="margin:0;background:#F5F6F5;font-family:Helvetica,Arial,sans-serif;color:#1F3A2E">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F5F6F5;padding:24px 0"><tr><td align="center">
<table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;width:100%;background:#fff;border:1px solid #E2E6E4;border-radius:12px;overflow:hidden">
<tr><td style="background:#1F3A2E;padding:20px 28px;color:#fff"><img src="${LOGO}" width="195" height="45" alt="DIARIA · Capacitación" style="display:block;border:0;width:195px;height:45px;color:#fff;font-size:18px;font-weight:bold"></td></tr>
<tr><td style="padding:28px">
${cuerpo}
<p style="margin:20px 0 0">Saludos cordiales,<br><strong>Equipo de DIARIA</strong></p>
</td></tr>
<tr><td style="border-top:1px solid #E2E6E4;padding:14px 28px;font-size:11px;color:#5b6b63">Si tenés dudas, respondé este correo o escribinos a ${EMAIL}.</td></tr>
</table></td></tr></table></body></html>`;
}

// ---------- Guías DIARIA compradas (párrafo que se suma a la bienvenida o a cursos nuevos) ----------

export function guiasTexto(guides?: string[]) {
  if (!guides?.length) return "";
  const lista = guides.map((g) => `  · ${g}`).join("\n");
  return `${guides.length === 1 ? "Tu guía y su kit de recursos ya están listos para descargar" : "Tus guías y sus kits de recursos ya están listos para descargar"} en «Mis guías» del campus:\n${lista}\n\n`;
}

export function guiasHtml(guides?: string[]) {
  if (!guides?.length) return "";
  const lista = guides.map((g) => `<li style="margin:4px 0"><strong>${esc(g)}</strong></li>`).join("");
  return `<p style="margin:0 0 8px">${guides.length === 1 ? "Tu guía y su kit de recursos ya están listos para descargar" : "Tus guías y sus kits de recursos ya están listos para descargar"} en «Mis guías» del campus:</p>
<ul style="margin:0 0 16px;padding-left:20px">${lista}</ul>`;
}

// ---------- Código personal del 15 % para el próximo curso (va en la bienvenida y en cursos nuevos) ----------

export type CodigoGracias = { code: string; hasta: Date };

const fechaCorta = (d: Date) => d.toLocaleDateString("es-AR", { timeZone: "America/Argentina/Buenos_Aires", day: "numeric", month: "long" });

export function codigoTexto(c?: CodigoGracias | null, siteUrl = "") {
  if (!c) return "";
  return `🎁 Un regalo por tu compra: ${Math.round(GRACIAS_RATE * 100)} % de descuento en tu próximo curso con el código ${c.code} (un solo uso, vale hasta el ${fechaCorta(c.hasta)}). Usalo desde ${siteUrl}/cursos?codigo=${c.code}

`;
}

export function codigoHtml(c?: CodigoGracias | null, siteUrl = "") {
  if (!c) return "";
  return `<table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;margin:20px 0 0;border:2px dashed #8DB09C;border-radius:10px"><tr><td style="padding:14px 16px;font-size:14px">
<strong style="color:#1F3A2E">🎁 Un regalo por tu compra</strong><br>
${Math.round(GRACIAS_RATE * 100)} % de descuento en tu próximo curso con el código <strong style="font-size:16px;letter-spacing:1px">${esc(c.code)}</strong><br>
<span style="font-size:12px;color:#5b6b63">Un solo uso. Vale hasta el ${fechaCorta(c.hasta)}.</span><br>
<a href="${esc(siteUrl)}/cursos?codigo=${esc(c.code)}" style="color:#3B5948;font-weight:bold">Elegir mi próximo curso →</a>
</td></tr></table>`;
}

// ---------- Cursos nuevos (quien ya tenía cuenta y contraseña) ----------

export type CursosNuevos = { name: string; email: string; courses: string[]; guides?: string[]; codigo?: CodigoGracias | null; siteUrl: string };

export function cursosNuevosAsunto(d: CursosNuevos) {
  if (!d.courses.length) return d.guides?.length === 1 ? "Tu guía ya está en el campus · DIARIA" : "Tus guías ya están en el campus · DIARIA";
  return d.courses.length === 1 ? `Ya tenés el curso ${d.courses[0]} en tu campus · DIARIA` : `Ya tenés tus cursos nuevos en el campus · DIARIA`;
}

export function cursosNuevosTexto(d: CursosNuevos) {
  const cursos = d.courses.length === 1 ? `el curso «${d.courses[0]}»` : `los cursos:\n${d.courses.map((c) => `  · ${c}`).join("\n")}`;
  return `Hola, ${d.name}:

${d.courses.length ? `Confirmamos tu inscripción. Ya tenés en tu campus ${cursos}.

` : ""}${guiasTexto(d.guides)}Ingresá como siempre desde ${d.siteUrl}/campus con tu correo (${d.email}) y tu contraseña. Si no la recordás, pedí una nueva desde ${d.siteUrl}/campus/recuperar.

${codigoTexto(d.codigo, d.siteUrl)}${firmaTexto(d.siteUrl)}`;
}

export function cursosNuevosHtml(d: CursosNuevos) {
  const lista = d.courses.map((c) => `<li style="margin:4px 0"><strong>${esc(c)}</strong></li>`).join("");
  return marco(`<p style="font-size:16px;margin:0 0 12px">Hola, ${esc(d.name)}:</p>
${
    d.courses.length
      ? `<p style="margin:0 0 8px">Confirmamos tu inscripción. Ya tenés en tu campus ${d.courses.length === 1 ? "el curso" : "los cursos"}:</p>
<ul style="margin:0 0 16px;padding-left:20px">${lista}</ul>`
      : ""
  }${guiasHtml(d.guides)}
<p style="margin:0 0 12px">Ingresá como siempre con tu correo (${esc(d.email)}) y tu contraseña.</p>
${boton(`${d.siteUrl}/campus`, "Ir al campus")}
<p style="margin:12px 0 0;font-size:14px">¿No recordás tu contraseña? <a href="${esc(d.siteUrl)}/campus/recuperar" style="color:#3B5948">Pedí una nueva</a>.</p>${codigoHtml(d.codigo, d.siteUrl)}`);
}

// ---------- Contraseña nueva ----------

export type NuevaContrasena = { name: string; link: string; siteUrl: string };

export const nuevaContrasenaAsunto = () => "Creá tu contraseña nueva del campus · DIARIA";

export function nuevaContrasenaTexto(d: NuevaContrasena) {
  return `Hola, ${d.name}:

Recibimos un pedido para crear una contraseña nueva en el campus de DIARIA. Usá este enlace personal (vence en 14 días y sirve una sola vez):
${d.link}

Si no lo pediste, ignorá este correo: tu contraseña actual sigue funcionando.

${firmaTexto(d.siteUrl)}`;
}

export function nuevaContrasenaHtml(d: NuevaContrasena) {
  return marco(`<p style="font-size:16px;margin:0 0 12px">Hola, ${esc(d.name)}:</p>
<p style="margin:0 0 12px">Recibimos un pedido para crear una contraseña nueva en el campus de DIARIA.</p>
${boton(d.link, "Crear mi contraseña")}
<p style="margin:0 0 16px;font-size:12px;color:#5b6b63">El enlace es personal, vence en 14 días y sirve una sola vez.</p>
<p style="margin:0;font-size:14px">Si no lo pediste, ignorá este correo: tu contraseña actual sigue funcionando.</p>`);
}

// ---------- Repesca (compra que quedó pendiente) ----------

export type Repesca = { name: string; courses: string[]; link: string; siteUrl: string };

export function repescaAsunto(d: Repesca) {
  return d.courses.length === 1 ? `Tu inscripción a ${d.courses[0]} quedó pendiente · DIARIA` : `Tu inscripción quedó pendiente · DIARIA`;
}

/** Recordatorio del descuento por cantidad (lo calcula el carrito, no hace falta código). */
export function repescaDescuento(n: number) {
  const pct = `${Math.round(BULK_RATE * 100)}%`;
  return n >= BULK_MIN_ITEMS
    ? `Como son ${n} cursos, en el carrito ya tenés aplicado el ${pct} de descuento.`
    : `Recordá que inscribiéndote en ${BULK_MIN_ITEMS} cursos o más tenés un ${pct} de descuento automático sobre el total.`;
}

export function repescaTexto(d: Repesca) {
  const cursos = d.courses.length === 1 ? `al curso «${d.courses[0]}»` : `a los cursos:\n${d.courses.map((c) => `  · ${c}`).join("\n")}\n`;
  return `Hola, ${d.name}:

Vimos que empezaste la inscripción ${cursos} pero el pago no llegó a completarse. Si tuviste algún inconveniente, podés retomarla desde este enlace, con los cursos ya cargados en el carrito:
${d.link}

${repescaDescuento(d.courses.length)}

Si preferís otro medio de pago o tenés alguna duda, respondé este correo y te ayudamos.

${firmaTexto(d.siteUrl)}`;
}

export function repescaHtml(d: Repesca) {
  const lista = d.courses.map((c) => `<li style="margin:4px 0"><strong>${esc(c)}</strong></li>`).join("");
  return marco(`<p style="font-size:16px;margin:0 0 12px">Hola, ${esc(d.name)}:</p>
<p style="margin:0 0 8px">Vimos que empezaste la inscripción a ${d.courses.length === 1 ? "este curso" : "estos cursos"}, pero el pago no llegó a completarse:</p>
<ul style="margin:0 0 16px;padding-left:20px">${lista}</ul>
<p style="margin:0 0 12px">Si tuviste algún inconveniente, podés retomarla con los cursos ya cargados en el carrito.</p>
${boton(d.link, "Retomar mi inscripción")}
<p style="margin:12px 0 0;padding:10px 14px;background:#E6EFEA;border-radius:8px;font-size:14px">🏷️ ${esc(repescaDescuento(d.courses.length))}</p>
<p style="margin:12px 0 0;font-size:14px">Si preferís otro medio de pago o tenés alguna duda, respondé este correo y te ayudamos.</p>`);
}

// ---------- Pedido de reseña (2 días después del certificado, una sola vez) ----------

export type PedidoResena = { name: string; course: string; link: string; siteUrl: string };

export const pedidoResenaAsunto = (d: PedidoResena) => `¿Cómo te resultó ${d.course}? · DIARIA`;

export function pedidoResenaTexto(d: PedidoResena) {
  return `Hola, ${d.name}:

¡Felicitaciones por terminar el curso «${d.course}»!

¿Nos contás en un minuto cómo te resultó? Tu opinión ayuda a otros docentes a elegir y a nosotros a mejorar. Podés dejar solo las estrellas o sumar un comentario:
${d.link}

Gracias por formarte con nosotros.

${firmaTexto(d.siteUrl)}`;
}

export function pedidoResenaHtml(d: PedidoResena) {
  return marco(`<p style="font-size:16px;margin:0 0 12px">Hola, ${esc(d.name)}:</p>
<p style="margin:0 0 12px">¡Felicitaciones por terminar el curso <strong>${esc(d.course)}</strong>!</p>
<p style="margin:0 0 16px">¿Nos contás en un minuto cómo te resultó? Tu opinión ayuda a otros docentes a elegir y a nosotros a mejorar. Podés dejar solo las estrellas o sumar un comentario.</p>
${boton(d.link, "⭐ Dejar mi reseña")}
<p style="margin:12px 0 0;font-size:14px">Gracias por formarte con nosotros.</p>`);
}
