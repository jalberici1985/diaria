// Enlaces para llevar el certificado a LinkedIn. Funciones puras (se prueban con vitest).
import { LINKEDIN_NOMBRE, LINKEDIN_ORG_ID, PUBLIC_URL } from "../site";

export const urlVerificacion = (codigo: string) => `${PUBLIC_URL}/certificados/${codigo}`;

/** «Agregar a mi perfil»: abre LinkedIn con la sección Licencias y certificaciones completa. */
export function linkedinAgregar(curso: string, codigo: string, emitido: Date, orgId: string = LINKEDIN_ORG_ID): string {
  // mes y año de emisión en hora argentina
  const [mes, anio] = emitido
    .toLocaleDateString("en-US", { timeZone: "America/Argentina/Buenos_Aires", month: "numeric", year: "numeric" })
    .split("/");
  const p = new URLSearchParams({
    startTask: "CERTIFICATION_NAME",
    name: curso,
    // con el número de la página de empresa, LinkedIn la enlaza y muestra el logo
    ...(orgId ? { organizationId: orgId } : { organizationName: "DIARIA" }),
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

/** Texto sugerido para la publicación. La mención se hace a mano: al escribir @DIARIA, LinkedIn ofrece la página. */
export const textoPublicacion = (curso: string) =>
  `Terminé el curso «${curso}» de ${LINKEDIN_NOMBRE}. Lo cursé completo en línea y el certificado se puede verificar en el enlace.`;
