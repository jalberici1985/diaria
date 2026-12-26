// Secciones del panel de administración, agrupadas. Las usan el menú desplegable de la barra y el panel de inicio.

export type SeccionAdmin = { href: string; label: string; desc: string; icon: string };
export type GrupoAdmin = { id: "estudiantes" | "cursos" | "dinero"; label: string; secciones: SeccionAdmin[] };

export const PANEL = "/campus/admin";

export const MENU_ADMIN: GrupoAdmin[] = [
  {
    id: "estudiantes",
    label: "Estudiantes",
    secciones: [
      { href: "/campus/admin/estudiantes", label: "Estudiantes", desc: "Altas, base de alumnos, accesos y vencimientos", icon: "👥" },
      { href: "/campus/admin/progreso", label: "Progreso de alumnos", desc: "Avance por curso, última actividad y vencimiento", icon: "📈" },
      { href: "/campus/admin/grupo", label: "Alta en grupo", desc: "Inscripción de una empresa o institución", icon: "🏫" },
      { href: "/campus/admin/prueba", label: "Usuarios de prueba", desc: "Accesos temporales para mostrar un curso", icon: "🧪" },
      { href: "/campus/admin/entregas", label: "Actividades enviadas", desc: "Lo que escribió cada estudiante en sus entregas", icon: "📝" },
      { href: "/campus/admin/certificados", label: "Certificados", desc: "Registro de certificados emitidos", icon: "🎓" },
      { href: "/campus/admin/solicitudes", label: "Solicitudes", desc: "Arrepentimiento y pedidos de contraseña", icon: "📬" },
      { href: "/campus/admin/encuestas", label: "Encuestas", desc: "Satisfacción de quienes terminaron un curso", icon: "📊" },
      { href: "/campus/admin/resenas", label: "Reseñas", desc: "Aprobar las reseñas antes de publicarlas", icon: "⭐" },
    ],
  },
  {
    id: "cursos",
    label: "Cursos",
    secciones: [
      { href: "/campus/admin/todos", label: "Todos los cursos", desc: "Los cursos del campus, también los ocultos", icon: "📚" },
      { href: "/campus/admin/guias", label: "Guías y kits", desc: "Las guías de la Biblioteca y sus kits, como los ve el estudiante", icon: "📘" },
      { href: "/campus/admin/preparacion", label: "Cursos en preparación", desc: "Cursos ocultos: qué tienen listo y publicarlos", icon: "🛠️" },
      { href: "/campus/admin/cursos", label: "Cursos y precios", desc: "Mostrar u ocultar y cambiar precios", icon: "🏷️" },
    ],
  },
  {
    id: "dinero",
    label: "Dinero",
    secciones: [
      { href: "/campus/admin/ventas", label: "Ventas", desc: "Compras, pendientes y repesca", icon: "🛒" },
      { href: "/campus/admin/balance", label: "Balance", desc: "Ingresos, gastos y saldo del mes", icon: "💰" },
    ],
  },
];

/** Grupo al que pertenece una ruta (para resaltarlo en el menú). */
export function grupoDeRuta(path: string): GrupoAdmin["id"] | null {
  for (const g of MENU_ADMIN) if (g.secciones.some((s) => path === s.href || path.startsWith(s.href + "/"))) return g.id;
  return null;
}
