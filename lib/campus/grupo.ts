// Alta en grupo (empresas e instituciones): lectura de la lista pegada por el administrador.

export type Fila = { name: string; email: string };
export type Lectura = { filas: Fila[]; errores: string[] };

export const MAX_GRUPO = 300;
const CORREO = /[^\s@,;<>()"]+@[^\s@,;<>()"]+\.[^\s@,;<>()"]+/;

/**
 * Una persona por renglón: nombre y correo en cualquier orden, separados por coma, punto y coma o tabulación
 * (sirve pegar dos columnas de Excel). Se ignoran renglones vacíos, encabezados y correos repetidos.
 */
export function leerGrupo(texto: string): Lectura {
  const filas: Fila[] = [];
  const errores: string[] = [];
  const vistos = new Set<string>();
  texto.split(/\r?\n/).forEach((linea, i) => {
    const l = linea.trim();
    if (!l) return;
    const m = l.match(CORREO);
    if (!m) {
      // encabezado típico de planilla
      if (i === 0 && /correo|mail/i.test(l)) return;
      errores.push(`Renglón ${i + 1}: falta el correo («${l.slice(0, 40)}»).`);
      return;
    }
    const email = m[0].toLowerCase();
    const name = l
      .replace(m[0], " ")
      .replace(/[,;\t<>"]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    if (name.length < 3) {
      errores.push(`Renglón ${i + 1}: falta el nombre de ${email}.`);
      return;
    }
    if (vistos.has(email)) return;
    vistos.add(email);
    filas.push({ name, email });
  });
  if (filas.length > MAX_GRUPO) errores.push(`Son ${filas.length} personas: el máximo por alta es ${MAX_GRUPO}. Dividí la lista.`);
  return { filas, errores };
}
