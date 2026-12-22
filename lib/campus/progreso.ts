// Progreso de alumnos para el panel: estado de cada inscripción y resumen. Funciones puras (se prueban con vitest).
import { estadoAcceso, type EstadoAcceso } from "./vigencia";

/** Días sin actividad a partir de los cuales se marca a un alumno para escribirle. */
export const DIAS_INACTIVO = 14;

export type EstadoAvance = "sin-empezar" | "en-curso" | "inactivo" | "certificado";

export type FilaProgreso = {
  nombre: string;
  email: string;
  curso: string;
  slug: string;
  pct: number;
  inscripcion: Date;
  ultima: Date | null;
  hasta: Date;
  certificado: string | null;
  estado: EstadoAvance;
  acceso: EstadoAcceso;
  diasSinActividad: number | null;
};

const DIA = 86_400_000;

/** Estado del avance: certificado, sin empezar (ningún paso hecho), en curso o inactivo (más de 14 días sin completar nada). */
export function estadoAvance(pct: number, ultima: Date | null, certificado: string | null, ahora: Date = new Date()): EstadoAvance {
  if (certificado) return "certificado";
  if (!ultima) return "sin-empezar";
  return ahora.getTime() - ultima.getTime() > DIAS_INACTIVO * DIA ? "inactivo" : "en-curso";
}

export function armarFila(
  f: Omit<FilaProgreso, "estado" | "acceso" | "diasSinActividad">,
  ahora: Date = new Date(),
): FilaProgreso {
  return {
    ...f,
    estado: estadoAvance(f.pct, f.ultima, f.certificado, ahora),
    acceso: estadoAcceso(f.hasta, ahora),
    diasSinActividad: f.ultima ? Math.floor((ahora.getTime() - f.ultima.getTime()) / DIA) : null,
  };
}

export type FiltroProgreso = { curso?: string; estado?: string; q?: string };

export function filtrarProgreso(filas: FilaProgreso[], f: FiltroProgreso) {
  const q = (f.q || "").trim().toLowerCase();
  return filas.filter((r) => {
    if (f.curso && r.slug !== f.curso) return false;
    if (f.estado === "por-vencer" || f.estado === "vencido") {
      if (r.acceso !== f.estado || r.estado === "certificado") return false;
    } else if (f.estado && r.estado !== f.estado) return false;
    if (q && ![r.nombre, r.email].some((s) => s.toLowerCase().includes(q))) return false;
    return true;
  });
}

/** Totales para las tarjetas de arriba (alumnos distintos por estado, y accesos por vencer sin terminar). */
export function resumenProgreso(filas: FilaProgreso[]) {
  const alumnos = new Set(filas.map((r) => r.email)).size;
  const cuenta = (e: EstadoAvance) => filas.filter((r) => r.estado === e).length;
  return {
    alumnos,
    inscripciones: filas.length,
    enCurso: cuenta("en-curso"),
    inactivos: cuenta("inactivo"),
    sinEmpezar: cuenta("sin-empezar"),
    certificados: cuenta("certificado"),
    porVencer: filas.filter((r) => r.estado !== "certificado" && r.acceso === "por-vencer").length,
  };
}

/** Orden: primero lo que necesita atención (inactivos y por vencer), después el resto por última actividad. */
export function ordenarProgreso(filas: FilaProgreso[]) {
  const peso = (r: FilaProgreso) =>
    r.estado === "certificado" ? 4 : r.estado === "inactivo" ? 0 : r.acceso === "por-vencer" ? 1 : r.estado === "sin-empezar" ? 2 : 3;
  return [...filas].sort((a, b) => peso(a) - peso(b) || (b.ultima?.getTime() ?? 0) - (a.ultima?.getTime() ?? 0));
}
