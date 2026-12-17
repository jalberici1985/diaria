import "server-only";
import { bienvenidaAsunto, bienvenidaHtml, bienvenidaTexto, type Bienvenida } from "./bienvenida";
import { enviarCorreo } from "./enviar";

/** Manda el correo de bienvenida si el envío automático está activo. Devuelve si salió. */
export const enviarBienvenida = (d: Bienvenida) =>
  enviarCorreo({ to: d.email, subject: bienvenidaAsunto(d), text: bienvenidaTexto(d), html: bienvenidaHtml(d) });
