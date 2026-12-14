import "server-only";
import { cookies } from "next/headers";

/** El administrador puede ver el campus como lo ve un estudiante (sin herramientas de administración). */
export const VISTA_COOKIE = "diaria_vista";

export async function vistaEstudiante() {
  return (await cookies()).get(VISTA_COOKIE)?.value === "estudiante";
}
