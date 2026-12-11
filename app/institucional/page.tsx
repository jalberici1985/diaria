export const metadata = { title: "Institucional" };

export default function Institucional() {
  return (
    <section className="px-4 py-8">
      <div className="mx-auto max-w-5xl space-y-5">
        <div className="space-y-3 rounded-2xl border border-line bg-white p-6">
          <span className="block text-xs font-semibold text-brand">Institucional</span>
          <h1 className="text-2xl font-bold text-navy sm:text-3xl">Propósito académico de DIARIA</h1>
          <p className="leading-relaxed text-slate-700">
            DIARIA es un espacio de capacitación docente y actualización profesional pensado para profesores de distintos niveles
            educativos y equipos de gestión académica. Los trayectos abordan el uso de herramientas digitales, análisis de datos e
            inteligencia artificial en tareas concretas de enseñanza y evaluación.
          </p>
          <p className="leading-relaxed text-slate-700">
            Cada curso parte de una necesidad real del trabajo en el aula o en la gestión y termina con la elaboración de un
            material práctico listo para usar.
          </p>
        </div>

        <div className="grid items-start gap-6 rounded-2xl border border-line bg-white p-6 md:grid-cols-12">
          <div className="flex justify-center md:col-span-4">
            <div className="flex aspect-square w-full max-w-[205px] flex-col items-center justify-center gap-1.5 rounded-2xl border border-line bg-surf">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-navy text-lg font-bold text-white">JA</div>
              <p className="text-xs text-slate-500">Fotografía personal</p>
            </div>
          </div>
          <div className="space-y-3 md:col-span-8">
            <div>
              <span className="text-xs font-semibold text-brand">Dirección Académica</span>
              <h2 className="text-xl font-bold text-navy sm:text-2xl">Prof. Mg. Javier Alberici</h2>
              <p className="text-sm font-semibold text-brand">
                Director Académico y Docente Universitario · Tecnología Educativa e Investigación
              </p>
            </div>
            <p className="text-sm leading-relaxed text-slate-700">
              Actualmente se desempeña como Director Académico del Departamento de Salud y Profesor Asociado de Metodología de la
              Investigación y Trabajo Final Integrador en la Universidad Argentina de la Empresa (UADE), donde también desarrolla
              tareas de investigación en el Instituto de Ciencias Sociales y Disciplinas Proyectuales (INSOD).
            </p>
            <p className="text-sm leading-relaxed text-slate-700">
              Es Magíster en Tecnología Educativa (UAI), Profesor Universitario (UMAZA), Especialista en Planificación y Gestión de
              Entornos Virtuales de Aprendizaje (UCSE), Especialista en Investigación en Salud (Universidad Europea del Atlántico),
              Diplomado Superior en Inteligencia Artificial en Educación (UNAJ), Diplomado en Dirección de Instituciones Educativas
              (UFASTA) y Diplomado en Docencia en Ciencias de la Salud (UCES). Ejerció cargos en CEMIC y UCES. Miembro de ATEDU
              (Asociación de Tecnólogos Educativos).
            </p>
          </div>
        </div>

        <div className="space-y-1.5 rounded-2xl border border-slate-300/80 bg-slate-100 p-5">
          <h3 className="text-sm font-semibold text-navy">Marco normativo y alcance de las certificaciones</h3>
          <p className="text-sm leading-relaxed text-slate-600">
            Las propuestas formativas de DIARIA constituyen trayectos de capacitación, actualización y perfeccionamiento
            profesional continuo. No revisten carácter de carrera ni conducen a la obtención de títulos de grado o posgrado oficial
            en los términos de la Ley de Educación Nacional N° 26.206 y la Ley de Educación Superior N° 24.521. Los certificados
            emitidos acreditan la aprobación de las actividades y del entregable práctico correspondiente a cada trayecto.
          </p>
        </div>
      </div>
    </section>
  );
}
