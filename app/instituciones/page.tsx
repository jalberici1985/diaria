import DescargaCarpeta from "@/components/DescargaCarpeta";
import Link from "next/link";
import VideoRecorrido from "@/components/VideoRecorrido";
import { EMAIL, PROPUESTA_HREF, WHATSAPP_INSTITUCIONES } from "@/lib/site";

export const metadata = {
  title: "Para instituciones",
  description: "Cursos para equipos docentes, propuestas a medida y cursos en colaboración con instituciones educativas.",
};

const PROPUESTAS = [
  {
    icono: "👥",
    titulo: "Cursos para todo el equipo",
    texto:
      "Inscribimos a todo tu equipo docente o de gestión en uno o más cursos del catálogo. Cada participante cursa a su ritmo, desde el celular o la computadora y obtiene su certificado.",
    items: ["Precio especial por cantidad", "Fechas de inicio acordadas", "Seguimiento del avance del grupo"],
  },
  {
    icono: "🎯",
    titulo: "Cursos a medida",
    texto:
      "Adaptamos un curso a la realidad de tu institución: tus materias, tus normativas, las herramientas que ya usan y los problemas concretos que quieren resolver.",
    items: ["Ejemplos y casos de tu institución", "Un material final pensado para tu equipo", "Duración y modalidad a convenir"],
  },
  {
    icono: "🤝",
    titulo: "Propuestas en colaboración",
    texto:
      "Si tu institución quiere ofrecer formación continua propia, la diseñamos juntos: ustedes aportan el saber de su campo y DIARIA el diseño del curso, el campus y la producción de materiales.",
    items: ["Diseño conjunto del programa", "Campus, videos y materiales interactivos", "Certificación a convenir"],
  },
];

const PASOS = [
  { n: "1", t: "Nos contás qué necesitan", d: "Por correo o por WhatsApp: institución, equipo, temas y fechas." },
  { n: "2", t: "Te enviamos una propuesta", d: "Contenidos, modalidad, plazos y presupuesto." },
  { n: "3", t: "Ajustamos y empezamos", d: "Afinamos los detalles con tu equipo y arrancamos." },
];

export default function Instituciones() {
  return (
    <section className="px-4 py-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="space-y-3">
          <span className="block text-xs font-semibold text-brand">Para instituciones</span>
          <h1 className="text-2xl font-bold text-navy sm:text-3xl">Formación para tu equipo docente</h1>
          <p className="max-w-3xl leading-relaxed text-slate-700">
            Escuelas, institutos de formación docente y universidades pueden llevar los cursos de DIARIA a todo su equipo, pedir una
            propuesta a medida o diseñar con nosotros un curso propio. Siempre con el mismo enfoque: herramientas aplicadas a tareas reales
            del aula y la gestión, con un material concreto al terminar.
          </p>
          <div className="flex flex-wrap gap-2">
            <a
              href={PROPUESTA_HREF}
              className="inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-bold text-white hover:bg-navy"
            >
              ✉️ Pedí tu propuesta
            </a>
            <a
              href={WHATSAPP_INSTITUCIONES}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-line bg-white px-5 py-2.5 text-sm font-bold text-brand hover:border-brand"
            >
              💬 WhatsApp
            </a>
            <DescargaCarpeta />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {PROPUESTAS.map((p) => (
            <article key={p.titulo} className="flex flex-col rounded-2xl border border-line bg-white p-5">
              <span aria-hidden className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-mint text-xl">
                {p.icono}
              </span>
              <h2 className="mb-2 text-lg font-bold text-navy">{p.titulo}</h2>
              <p className="mb-3 text-sm leading-relaxed text-slate-700">{p.texto}</p>
              <ul className="mt-auto space-y-1.5 text-sm text-slate-700">
                {p.items.map((it) => (
                  <li key={it} className="flex gap-2">
                    <span className="text-brand">✓</span>
                    {it}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="grid items-center gap-6 rounded-2xl border border-line bg-white p-5 sm:p-6 md:grid-cols-[1fr_minmax(0,17rem)] md:gap-10">
          <div>
            <h2 className="mb-4 text-lg font-bold text-navy">Cómo trabajamos</h2>
            <ol className="grid gap-3">
              {PASOS.map((p) => (
                <li key={p.n} className="flex gap-3 rounded-xl bg-surf p-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">
                    {p.n}
                  </span>
                  <div>
                    <p className="font-bold text-navy">{p.t}</p>
                    <p className="text-sm text-slate-600">{p.d}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-sm leading-relaxed text-slate-700">
              ¿Querés conocer el campus antes de decidir? Te damos un usuario de prueba para recorrer un módulo completo.
            </p>
          </div>
          <VideoRecorrido className="w-full" />
        </div>

        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-navy p-6 text-white sm:flex-row sm:items-center">
          <div>
            <p className="text-lg font-bold">¿Querés llevar DIARIA a tu institución?</p>
            <p className="text-sm text-mint">
              Escribinos a {EMAIL} y te respondemos con una propuesta. Mirá{" "}
              <Link href="/cursos" className="font-semibold underline">
                el catálogo de cursos
              </Link>
              .
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <a href={PROPUESTA_HREF} className="rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-navy hover:bg-mint">
              ✉️ Pedí tu propuesta
            </a>
            <a
              href={WHATSAPP_INSTITUCIONES}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-white/40 px-5 py-2.5 text-sm font-bold text-white hover:bg-white/10"
            >
              💬 WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
