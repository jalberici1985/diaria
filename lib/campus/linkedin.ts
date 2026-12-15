// Enlaces para llevar el certificado a LinkedIn. Funciones puras (se prueban con vitest).
import { PUBLIC_URL } from "../site";

export const urlVerificacion = (codigo: string) => `${PUBLIC_URL}/certificados/${codigo}`;

/** «Agregar a mi perfil»: abre LinkedIn con la sección Licencias y certificaciones completa. */
export function linkedinAgregar(curso: string, codigo: string, emitido: Date): string {
  // mes y año de emisión en hora argentina
  const [mes, anio] = emitido
    .toLocaleDateString("en-US", { timeZone: "America/Argentina/Buenos_Aires", month: "numeric", year: "numeric" })
    .split("/");
  const p = new URLSearchParams({
    startTask: "CERTIFICATION_NAME",
    name: curso,
    organizationName: "DIARIA",
    issueYear: anio,
    issueMonth: mes,
    certUrl: urlVerificacion(codigo),
    certId: codigo,
  });
  return `https://www.linkedin.com/profile/add?${p}`;
}

/** «Compartir en una publicación»: LinkedIn arma la vista previa con la página de verificación. */
export const linkedinCompartir = (codigo: string) =>
  `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(urlVerificacion(codigo))}`;
