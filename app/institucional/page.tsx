import Image from "next/image";
import IconoLinkedIn from "@/components/IconoLinkedIn";

export const metadata = { title: "Sobre DIARIA" };

export default function Institucional() {
  return (
    <section className="px-4 py-8">
      <div className="mx-auto max-w-6xl space-y-5">
        <div className="space-y-3">
          <span className="block text-xs font-semibold text-brand">Sobre DIARIA</span>
          {/* carpeta institucional en PDF (se arma fuera del repositorio, en entregas/carpeta) */}
          <a
            href="/descargas/carpeta-institucional-diaria.pdf"
            download
            className="flex items-center gap-3 rounded-2xl border border-sage bg-mint px-4 py-3 text-sm text-navy transition hover:bg-white"
          >
            <span aria-hidden className="text-2xl">📄</span>
            <span className="min-w-0 grow">
              <span className="block font-bold">Carpeta institucional de DIARIA</span>
              <span className="block text-slate-600">Propósito, cursos, Biblioteca, propuestas para instituciones y contactos (PDF)</span>
            </span>
            <span className="whitespace-nowrap rounded-xl bg-navy px-3 py-1.5 text-xs font-bold text-white">Descargar</span>
          </a>
          <h1 className="text-2xl font-bold text-navy sm:text-3xl">Propósito académico de DIARIA</h1>
          <p className="leading-relaxed text-slate-700">
            DIARIA es un espacio de <strong className="font-semibold text-navy">capacitación docente y actualización profesional</strong>{" "}
            pensado para profesores de distintos niveles educativos y equipos de gestión académica. Los cursos abordan el uso de
            herramientas digitales, análisis de datos e inteligencia artificial en tareas concretas de enseñanza y evaluación. Cada curso
            parte de una necesidad real del trabajo en el aula o en la gestión y termina con la elaboración de un material práctico listo
            para usar. Los contenidos se revisan y actualizan de forma periódica para que estén siempre vigentes.
          </p>
        </div>

        <div className="grid gap-6 rounded-2xl border border-line bg-white p-6 md:grid-cols-12">
          {/* En pantallas anchas la foto ocupa toda la altura del texto, para que ambos terminen alineados */}
          <div className="relative mx-auto aspect-square w-full max-w-[240px] overflow-hidden rounded-2xl border border-line md:col-span-4 md:mx-0 md:aspect-auto md:h-full md:min-h-[260px] md:max-w-none">
            <Image
              src="/equipo/javier-alberici.jpg"
              alt="Prof. Mg. Javier Alberici"
              fill
              sizes="(min-width: 768px) 320px, 240px"
              className="object-cover object-top"
            />
          </div>
          <div className="space-y-3 md:col-span-8">
            <div>
              <span className="text-xs font-semibold text-brand">Dirección Académica</span>
              <h2 className="text-xl font-bold text-navy sm:text-2xl">Prof. Mg. Javier Alberici</h2>
            </div>
            <p className="text-sm leading-relaxed text-slate-700">
              Actualmente se desempeña como Director Académico del Departamento de Salud y Profesor Asociado de Metodología de la
              Investigación en la Facultad de Ciencias de la Salud de la{" "}
              <strong className="font-semibold text-navy">Universidad Argentina de la Empresa (UADE)</strong>, donde también desarrolla
              tareas de investigación en el Instituto de Ciencias Sociales y Disciplinas Proyectuales (INSOD).
            </p>
            <p className="text-sm leading-relaxed text-slate-700">
              Es Magíster en Tecnología Educativa (UAI), Profesor Universitario (UMAZA), Especialista en Planificación y Gestión de Entornos
              Virtuales de Aprendizaje (UCSE), Especialista en Investigación en Salud (Universidad Europea del Atlántico), Diplomado
              Superior en Inteligencia Artificial en Educación (UNAJ), Diplomado en Dirección de Instituciones Educativas (UFASTA) y
              Diplomado en Docencia en Ciencias de la Salud (UCES). Se desempeñó como docente y director de tesis en el Instituto
              Universitario CEMIC y en la Universidad de Ciencias Empresariales y Sociales (UCES). Es miembro de ATEDU (Asociación de
              Tecnólogos Educativos de Argentina).
            </p>
            <a
              href="https://ar.linkedin.com/in/javieralberici"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-navy"
            >
              <IconoLinkedIn />
              Perfil en LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
