import Link from "next/link";

type Miga = { label: string; href?: string };

/** Ubicación dentro del campus: 🏠 Mis cursos › Curso › Módulo N. La última no es enlace. */
export default function Migas({ items }: { items: Miga[] }) {
  const todas: Miga[] = [{ label: "Mis cursos", href: "/campus" }, ...items];
  return (
    <nav aria-label="Ubicación" className="flex flex-wrap items-center gap-1.5 text-sm">
      {todas.map((m, i) => (
        <span key={i} className="flex items-center gap-1.5">
          {m.href ? (
            <Link
              href={m.href}
              className="rounded-full border border-line bg-white px-3 py-1 font-semibold text-brand hover:border-brand hover:bg-mint"
            >
              {i === 0 && <span aria-hidden>🏠 </span>}
              {m.label}
            </Link>
          ) : (
            <span aria-current="page" className="px-1 font-semibold text-navy">
              {m.label}
            </span>
          )}
          {i < todas.length - 1 && (
            <span aria-hidden className="text-slate-400">
              ›
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}
