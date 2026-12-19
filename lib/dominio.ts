// Direcciones viejas del sitio que redirigen al dominio propio (para que no queden dos sitios activos ni duplicados en buscadores).
// Las vistas previas de Vercel (otras direcciones *.vercel.app) siguen funcionando.
import { PUBLIC_URL } from "./site";

export const DOMINIOS_VIEJOS = ["diaria-six.vercel.app"];

/** Si la dirección pedida es de un dominio viejo, devuelve la misma ruta en el dominio propio. */
export function redireccionDominio(host: string | null, path: string, search: string) {
  const h = (host ?? "").toLowerCase().split(":")[0];
  return DOMINIOS_VIEJOS.includes(h) ? `${PUBLIC_URL}${path}${search}` : null;
}
