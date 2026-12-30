import type { CourseContent } from "./types";

const CLAUDE_AYUDA = "https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects";
const GEMINI_AYUDA = "https://support.google.com/gemini/answer/14903178?hl=es-419";
const FORMS_AYUDA = "https://support.google.com/docs/answer/6281888?hl=es-419";
const SHEETS_AYUDA = "https://support.google.com/docs/table/25273?hl=es-419";
const NYANGENI = "https://doi.org/10.4102/hsag.v29i0.2693";
const AMEE81_1 = "https://doi.org/10.3109/0142159X.2013.818634";
const AMEE81_2 = "https://doi.org/10.3109/0142159X.2013.818635";
const MISRA = "https://doi.org/10.1177/23821205241263475";
const ZOUAKIA = "https://doi.org/10.2196/82116";
const HOMER_2021 = "https://doi.org/10.1080/0142159X.2020.1856353";
const HOMER_2023 = "https://doi.org/10.1080/0142159X.2023.2197138";
const SAP_2025 = "https://www.sap.org.ar/docs/publicaciones/archivosarg/2025/v123n6a16.pdf";

const curso: CourseContent = {
  slug: "ecoe-evaluacion-clinica-ia",
  welcome:
    "La Evaluación Clínica Objetiva Estructurada (ECOE) es hoy la forma más difundida de evaluar lo que un estudiante de salud sabe hacer y no solo lo que sabe. Pero una ECOE no se arma juntando estaciones: se planifica a partir de las competencias, se escribe con casos y guiones cuidados, se prepara a quienes evalúan y se analiza después con criterio. En este curso vas a recorrer cada una de esas etapas con la IA como apoyo para redactar, hasta dejar listo un circuito completo para tu asignatura o tu rotación.",
  outcomes: [
    "Fundamentar el uso de la ECOE y planificarla con una tabla de especificaciones.",
    "Diseñar estaciones con su consigna, su caso y el guion del paciente estandarizado.",
    "Construir listas de cotejo y escalas globales, y preparar a evaluadores y pacientes estandarizados.",
    "Organizar la logística del circuito y analizar los resultados con un punto de corte defendible.",
    "Usar la IA como apoyo para redactar casos y rúbricas, con revisión experta.",
  ],
  herramientas: [
    { name: "Claude", url: "https://claude.ai", note: "Asistente de IA para preparar borradores de casos, guiones y listas de cotejo." },
    { name: "Gemini", url: "https://gemini.google.com", note: "Asistente de IA de Google, otra opción para las mismas tareas." },
    { name: "Hojas de cálculo de Google", url: "https://sheets.google.com", note: "Para la tabla de especificaciones, el cronograma del circuito y el análisis de resultados." },
    { name: "Formularios de Google", url: "https://forms.google.com", note: "Para cargar las listas de cotejo durante la ECOE." },
  ],
  primerosPasos: `:::pasos Dejar listo el espacio de trabajo
1. Elegí un asistente de IA para el curso: **Claude** (claude.ai) o **Gemini** (gemini.google.com). Los planes gratuitos alcanzan.
2. Abrí una **hoja de cálculo** nueva con tu cuenta de Google: ahí vas a armar la tabla de especificaciones y el cronograma.
3. Elegí la asignatura o la rotación para la que vas a diseñar la ECOE y juntá su programa y las competencias que tiene que lograr el estudiante.
4. Averiguá con qué cuenta tu institución: consultorios o boxes, pacientes estandarizados, simuladores y personas que puedan evaluar.

Si no lo encontrás:
- [Guía oficial: proyectos en Claude](${CLAUDE_AYUDA}) (en inglés)
- [Lista oficial de funciones de Hojas de cálculo de Google](${SHEETS_AYUDA})
- Si tu institución nunca hizo una ECOE, el curso también sirve para empezar con un circuito chico de pocas estaciones.
:::`,
  modules: [
    // ───────────────────────── MÓDULO 1 ─────────────────────────
    {
      title: "Bases y planificación de la ECOE",
      goal: "Fundamentar el uso de la ECOE y planificarla a partir de las competencias con una tabla de especificaciones.",
      steps: [
        {
          kind: "lectura",
          title: "Qué evalúa una ECOE y cómo se planifica",
          body: `La **Evaluación Clínica Objetiva Estructurada (ECOE)**, conocida en inglés como OSCE, es un examen en el que cada estudiante recorre un circuito de **estaciones**. En cada estación resuelve una situación clínica concreta durante un tiempo fijo: entrevista a un paciente estandarizado, hace una maniobra de examen físico, realiza un procedimiento en un simulador, interpreta un estudio o comunica un diagnóstico. Una persona evalúa con un instrumento previsto de antemano y todos los estudiantes enfrentan las mismas situaciones.

## Qué nivel de competencia mira

La **pirámide de Miller** ordena lo que se puede evaluar en cuatro niveles: **sabe**, **sabe cómo**, **demuestra cómo** y **hace**. Un examen escrito mira los dos primeros. La ECOE mira el tercero: el desempeño en un entorno controlado. El cuarto, lo que la persona hace en la atención real, se evalúa con observación en el lugar de trabajo.

## Por qué se volvió el estándar

- **Objetiva**: todos enfrentan los mismos casos con los mismos criterios.
- **Estructurada**: cada estación tiene consigna, tiempo, instrumento y evaluador entrenado.
- **Amplia**: muchas estaciones cortas cubren más contenidos que un solo examen con un paciente.

La confiabilidad de una ECOE depende sobre todo de la **cantidad de estaciones**. Las guías internacionales hablan de circuitos de **10 a 20 estaciones** de 5 a 15 minutos para exámenes de peso, como los de graduación. Para una evaluación dentro de una asignatura, un circuito más chico sirve si se usa junto con otras evidencias.

## Las recomendaciones de planificación

Una revisión de 2024 sobre cómo fortalecer la planificación de la ECOE reunió siete recomendaciones:

1. Un **marco institucional** que defina para qué se usa la ECOE y con qué reglas.
2. Una **tabla de especificaciones** que relacione competencias y estaciones.
3. Un **banco de estaciones** revisado y actualizado.
4. **Instrumentos** de evaluación y un método para fijar el punto de corte.
5. **Formación** de evaluadores y pacientes estandarizados.
6. Un **espacio** y una logística adecuados.
7. Una **prueba piloto** antes de usar el circuito.

## La tabla de especificaciones

Es la pieza central de la planificación. En las filas van las **competencias** o los resultados de aprendizaje y en las columnas los **dominios** (anamnesis, examen físico, procedimientos, razonamiento clínico, comunicación, profesionalismo). Cada estación se ubica en la tabla y así se ve si el circuito cubre lo que tiene que cubrir o si repite siempre lo mismo.

| Estación | Problema | Anamnesis | Examen físico | Comunicación | Razonamiento |
|---|---|---|---|---|---|
| 1 | Dolor torácico | ✔ | | ✔ | |
| 2 | Disnea | | ✔ | | ✔ |
| 3 | Consentimiento | | | ✔ | |

:::idea Pocas competencias por estación
Una estación que intenta evaluar todo termina sin evaluar nada bien. Conviene que cada estación mire **dos o tres** componentes como máximo y que el conjunto del circuito sea el que cubre la tabla completa.
:::

## Dónde ayuda la IA

- **Proponer** una primera versión de la tabla a partir del programa de la asignatura.
- **Detectar** dominios o problemas que quedaron sin cubrir.
- **Sugerir** qué tipo de estación conviene para cada competencia.

:::atencion La IA no decide qué se evalúa
La tabla de especificaciones expresa decisiones del equipo docente sobre lo que importa en la formación. La IA puede ordenar y sugerir, pero las competencias, los problemas y su peso los define el equipo.
:::

:::pasos Una primera tabla de especificaciones con IA
1. En Claude, creá un **proyecto** para el curso (en la barra lateral, **Proyectos**). En Gemini, abrí una conversación nueva y usala solo para este curso.
2. En las **instrucciones del proyecto** escribí tu profesión, la asignatura o rotación y que vas a diseñar una ECOE.
3. Subí con el botón **+** el programa de la asignatura o pegá las competencias que tiene que lograr el estudiante.
4. Pedí una tabla de especificaciones con competencias en las filas y dominios en las columnas, con una propuesta de estaciones.
5. Copiá la tabla a tu hoja de cálculo y revisala con el equipo docente antes de seguir.

Si no lo encontrás:
- [Guía oficial: proyectos en Claude](${CLAUDE_AYUDA}) (en inglés)
- [Guía oficial de Gemini: subir y analizar archivos](${GEMINI_AYUDA})
- Pedile a la misma IA: «¿Dónde está la opción X en la versión actual de esta aplicación?». Si la respuesta no coincide con lo que ves, la guía oficial manda.
:::`,
        },
        {
          kind: "esquema",
          title: "La pirámide de Miller",
          intro: "La ECOE evalúa el tercer nivel: el desempeño en un entorno controlado.",
          diagram: {
            type: "capas",
            layers: [
              { title: "Hace", text: "Desempeño en la atención real. Observación en el lugar de trabajo." },
              { title: "Demuestra cómo", text: "Desempeño en un entorno controlado. La ECOE." },
              { title: "Sabe cómo", text: "Aplicación del conocimiento. Casos y problemas escritos." },
              { title: "Sabe", text: "Conocimiento. Preguntas de opción múltiple." },
            ],
          },
          caption: "Pirámide de Miller de la evaluación de la competencia clínica.",
        },
        {
          kind: "audiovisual",
          format: "video",
          title: "Video: qué evalúa una ECOE",
          minutes: 5,
          script: [
            "Bienvenida al curso: qué vas a construir (un circuito de ECOE completo) y cómo está organizado el campus.",
            "Qué es una ECOE: estaciones, tiempos fijos, evaluadores e instrumentos previstos.",
            "La pirámide de Miller y el nivel que mira la ECOE.",
            "Por qué la cantidad de estaciones define la confiabilidad.",
            "Las siete recomendaciones de planificación y la tabla de especificaciones.",
            "La IA como apoyo para ordenar y sugerir, con las decisiones en manos del equipo docente.",
          ],
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Las guías de referencia para planificar una ECOE.",
          items: [
            {
              title: "Strengthening the planning and design of Objective Structured Clinical Examinations",
              url: NYANGENI,
              source: "Health SA Gesondheid (2024)",
              kind: "artículo",
              note: "Siete recomendaciones para planificar y diseñar una ECOE, de libre acceso.",
              lang: "en",
            },
            {
              title: "AMEE Guide 81, parte I: una perspectiva histórica y teórica",
              url: AMEE81_1,
              source: "Medical Teacher (2013)",
              kind: "guía",
              note: "Clásico que sigue siendo la referencia vigente del área para entender la ECOE.",
              lang: "en",
            },
          ],
        },
        {
          kind: "practica",
          title: "El plan de tu ECOE",
          intro: "Primera pieza del entregable: para qué se usa tu ECOE y qué va a cubrir.",
          steps: [
            "Definí para qué vas a usar la ECOE: evaluación formativa, parcial, final o de graduación.",
            "Listá las competencias de tu asignatura o rotación que se evalúan mejor con desempeño.",
            "Armá la tabla de especificaciones con competencias, dominios y estaciones propuestas.",
            "Decidí la cantidad de estaciones y su duración según el propósito y los recursos.",
            "Usá la consigna de abajo para revisar el plan.",
          ],
          prompt: `Soy [profesión] y enseño [asignatura o rotación] a [destinatarios].
Quiero diseñar una ECOE con propósito [formativo, parcial, final].
Estas son las competencias que tienen que lograr: [lista].
Tengo estos recursos: [consultorios, pacientes estandarizados, simuladores, evaluadores].
1. Proponé una tabla de especificaciones con competencias en las filas y dominios en las columnas.
2. Sugerí cuántas estaciones y de qué duración, y justificá la elección.
3. Señalá competencias que queden sin cubrir o que se repitan demasiado.`,
          checklist: [
            "El propósito de la ECOE está definido.",
            "Las competencias elegidas se evalúan mejor con desempeño que con un examen escrito.",
            "La tabla de especificaciones cubre todos los dominios previstos.",
            "Cada estación mira dos o tres componentes como máximo.",
          ],
          entrega: {
            title: "El plan de tu ECOE",
            ask: "Presentá el propósito de tu ECOE, las competencias que va a evaluar, la tabla de especificaciones con las estaciones propuestas y la cantidad y duración de las estaciones, con la justificación de cada decisión.",
            maxWords: 500,
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Qué nivel de la pirámide de Miller evalúa la ECOE?", back: "Demuestra cómo: el desempeño en un entorno controlado." },
            { front: "¿Qué define sobre todo la confiabilidad de una ECOE?", back: "La cantidad de estaciones." },
            { front: "¿Qué relaciona la tabla de especificaciones?", back: "Las competencias con los dominios y las estaciones del circuito." },
            { front: "¿Cuántos componentes conviene evaluar por estación?", back: "Dos o tres como máximo." },
            { front: "¿Quién define qué se evalúa en la ECOE?", back: "El equipo docente. La IA ordena y sugiere." },
          ],
        },
      ],
      bibliografia: [
        `Khan, K. Z., Ramachandran, S., Gaunt, K., & Pushkar, P. (2013). The Objective Structured Clinical Examination (OSCE): AMEE Guide No. 81. Part I: An historical and theoretical perspective. *Medical Teacher, 35*(9), e1437–e1446. [${AMEE81_1}](${AMEE81_1}) (clásico, referencia vigente del área)`,
        `Nyangeni, T., ten Ham-Baloyi, W., & van Rooyen, D. R. M. (2024). Strengthening the planning and design of Objective Structured Clinical Examinations. *Health SA Gesondheid, 29*, a2693. [${NYANGENI}](${NYANGENI})`,
      ],
      quiz: [
        {
          prompt: "¿Qué nivel de la pirámide de Miller evalúa la ECOE?",
          options: ["Sabe", "Sabe cómo", "Demuestra cómo", "Hace"],
          correct: 2,
          explanation: "La ECOE mira el desempeño en un entorno controlado.",
        },
        {
          prompt: "¿Qué aspecto pesa más en la confiabilidad de una ECOE?",
          options: ["La duración total del examen", "La cantidad de estaciones", "El costo de los simuladores", "La cantidad de estudiantes"],
          correct: 1,
          explanation: "Muchas estaciones reducen el peso del azar de cada caso.",
        },
        {
          prompt: "¿Para qué sirve la tabla de especificaciones?",
          options: [
            "Para ordenar la lista de estudiantes",
            "Para relacionar competencias, dominios y estaciones",
            "Para calcular la nota final",
            "Para reservar los consultorios",
          ],
          correct: 1,
          explanation: "Muestra si el circuito cubre lo que tiene que cubrir.",
        },
        {
          prompt: "Una estación intenta evaluar anamnesis, examen físico, diagnóstico, tratamiento y comunicación. ¿Qué conviene?",
          options: [
            "Dejarla así porque es más completa",
            "Repartir esos componentes en varias estaciones",
            "Darle más tiempo y no cambiar nada",
            "Eliminar la lista de cotejo",
          ],
          correct: 1,
          explanation: "Cada estación debería mirar dos o tres componentes como máximo.",
        },
        {
          prompt: "¿Qué papel tiene la IA en la planificación de la ECOE?",
          options: [
            "Decide qué competencias se evalúan",
            "Ordena y sugiere, y el equipo docente decide",
            "Reemplaza la prueba piloto",
            "Califica a los estudiantes",
          ],
          correct: 1,
          explanation: "Las decisiones sobre qué importa evaluar son del equipo docente.",
        },
      ],
    },

    // ───────────────────────── MÓDULO 2 ─────────────────────────
    {
      title: "Diseño de estaciones y casos con IA",
      goal: "Diseñar estaciones completas con su consigna, su caso y el guion del paciente estandarizado, usando la IA para redactar borradores.",
      steps: [
        {
          kind: "lectura",
          title: "La ficha de una estación",
          body: `Cada estación de la ECOE es una pequeña situación clínica con todo previsto. Para que diferentes estudiantes la enfrenten en las mismas condiciones, se escribe en una **ficha** con partes fijas.

## Las partes de la ficha

1. **Datos de la estación**: número, título interno, duración y dominio que evalúa (según la tabla de especificaciones).
2. **Objetivos**: qué tiene que demostrar el estudiante, con verbos observables.
3. **Consigna para el estudiante**: lo que lee en la puerta antes de entrar. Breve, clara y sin pistas sobre la respuesta.
4. **Caso**: la historia del paciente y la información que se da o se obtiene.
5. **Guion del paciente estandarizado** (si lo hay).
6. **Materiales**: simulador, estudios, instrumental, documentos.
7. **Instrumento de evaluación**: lista de cotejo, escala global o ambas (módulo 3).
8. **Instrucciones para el evaluador**: qué observar, cuándo intervenir y cuándo no.

## La consigna

La consigna dice **quién es el estudiante en la escena**, **dónde está**, **quién es el paciente** y **qué tiene que hacer** en el tiempo disponible.

:::ejemplo Una consigna clara
«Sos médico de guardia. Ingresa la señora Marta, de 58 años, por dolor en el pecho que empezó hace una hora. Tenés 8 minutos para hacer la anamnesis dirigida y explicarle cuál es el próximo paso.»
:::

## El guion del paciente estandarizado

Un **paciente estandarizado** es una persona entrenada para representar un caso siempre de la misma manera. Para eso necesita un guion con:

- **Quién es**: edad, ocupación, con quién vive, cómo está vestido.
- **Qué le pasa**: el motivo de consulta y la historia, en sus palabras.
- **Qué dice solo si le preguntan**: antecedentes, medicación, hábitos.
- **Cómo se siente y cómo reacciona**: preocupado, molesto, callado.
- **Frases fijas**: la que abre la estación y alguna pregunta que tiene que hacer sí o sí.

Sin guion, cada actor inventa y la estación deja de ser comparable entre estudiantes.

## Banco de estaciones

Las estaciones que funcionan se guardan en un **banco** con su ficha, su instrumento y los resultados de cada vez que se usaron. Así la ECOE de cada año no empieza de cero y se pueden reemplazar las estaciones que circularon entre los estudiantes.

## Dónde ayuda la IA

Los estudios recientes muestran que la IA generativa ahorra mucho tiempo en la preparación de las estaciones: casos, guiones y primeras listas de cotejo. También muestran sus límites. Un estudio de 2026 comparó tres maneras de pedirle estaciones a un modelo de lenguaje y encontró que los pedidos estructurados dan mejores resultados, pero que ninguna versión cumplió todos los criterios de calidad sin la revisión de expertos.

:::atencion Revisión experta obligatoria
La IA puede producir datos clínicos incorrectos o casos que no corresponden a las guías locales. Cada estación se revisa con al menos un colega con experiencia en el tema antes de la prueba piloto. Nunca uses datos de pacientes reales para construir un caso.
:::

:::pasos Redactar una estación con IA
1. Abrí el **proyecto** del curso en Claude (o la conversación del curso en Gemini), donde ya está tu tabla de especificaciones.
2. Elegí una fila de la tabla y pedí una ficha de estación con las partes de este módulo.
3. Pedí el guion del paciente estandarizado en un pedido separado, con lo que dice siempre y lo que dice solo si le preguntan.
4. Copiá la ficha a un documento y marcá en otro color cada dato clínico que tenés que verificar.
5. Revisá esos datos con las guías vigentes y con un colega antes de la prueba piloto.

Si no lo encontrás:
- [Guía oficial: proyectos en Claude](${CLAUDE_AYUDA}) (en inglés)
- [Guía oficial de Gemini: subir y analizar archivos](${GEMINI_AYUDA})
- Pedile a la misma IA: «¿Dónde está la opción X en la versión actual de esta aplicación?». Si la respuesta no coincide con lo que ves, la guía oficial manda.
:::`,
        },
        {
          kind: "presentacion",
          title: "Diseñar una estación, paso a paso",
          intro: "Un recorrido visual por lo que leíste: de la tabla de especificaciones a la ficha completa.",
          slides: [
            { tipo: "portada", titulo: "Diseñar una estación de ECOE", bajada: "Módulo 2 · Estaciones y casos" },
            {
              tipo: "tarjetas",
              titulo: "Antes de escribir el caso",
              tarjetas: [
                { icono: "🗂️", titulo: "Tabla", texto: "Qué fila de la tabla cubre la estación" },
                { icono: "🎯", titulo: "Objetivos", texto: "Dos o tres, con verbos observables" },
                { icono: "⏱️", titulo: "Tiempo", texto: "Lo que entra en los minutos previstos" },
              ],
              nota: "El caso se escribe al final, no al principio.",
            },
            {
              tipo: "lista",
              titulo: "Las partes de la ficha",
              items: [
                "Datos y objetivos de la estación",
                "Consigna para el estudiante",
                "Caso y guion del paciente estandarizado",
                "Materiales, instrumento e instrucciones al evaluador",
              ],
            },
            {
              tipo: "comparacion",
              titulo: "La consigna",
              izq: { titulo: "Confusa", items: ["Atienda al paciente", "Sin tiempo ni tarea", "Da pistas del diagnóstico"] },
              der: { titulo: "Clara", items: ["Quién sos y dónde estás", "Quién es el paciente", "Qué hacer en cuántos minutos"] },
            },
            {
              tipo: "tarjetas",
              titulo: "El guion del paciente",
              tarjetas: [
                { icono: "🧍", titulo: "Quién es", texto: "Edad, ocupación y contexto" },
                { icono: "💬", titulo: "Qué dice siempre", texto: "Motivo de consulta y frase de apertura" },
                { icono: "🤐", titulo: "Qué dice si le preguntan", texto: "Antecedentes, medicación, hábitos" },
                { icono: "🎭", titulo: "Cómo reacciona", texto: "Emociones y preguntas obligadas" },
              ],
            },
            {
              tipo: "pedido",
              titulo: "Un pedido a la IA para la estación",
              fragmentos: [
                { texto: "Con esta fila de la tabla de especificaciones,", etiqueta: "Material propio" },
                { texto: "armá una ficha de estación de 8 minutos", etiqueta: "Tarea" },
                { texto: "con consigna, caso, guion y materiales.", etiqueta: "Formato" },
                { texto: "Marcá los datos clínicos que tengo que verificar.", etiqueta: "Revisión" },
              ],
            },
            { tipo: "cierre", frase: "Una estación bien escrita es igual para todos.", bajada: "Seguí con el esquema del módulo." },
          ],
        },
        {
          kind: "esquema",
          title: "De la tabla a la estación",
          intro: "Cada estación nace de una fila de la tabla de especificaciones.",
          diagram: {
            type: "proceso",
            steps: [
              { title: "Fila de la tabla", text: "Competencia y dominio a evaluar." },
              { title: "Objetivos", text: "Dos o tres, observables." },
              { title: "Consigna y caso", text: "La situación que enfrenta el estudiante." },
              { title: "Guion", text: "Lo que hace y dice el paciente estandarizado." },
              { title: "Revisión", text: "Colega experto y prueba piloto." },
            ],
          },
        },
        {
          kind: "audiovisual",
          format: "podcast",
          title: "Podcast: anatomía de una estación",
          minutes: 5,
          script: [
            "Apertura: por qué cada estación necesita una ficha con partes fijas.",
            "La consigna: quién sos, dónde estás, quién es el paciente y qué hay que hacer.",
            "El guion del paciente estandarizado y por qué sin él la estación deja de ser comparable.",
            "El banco de estaciones y el reemplazo de las que circularon.",
            "Qué muestran los estudios recientes sobre la IA para redactar estaciones.",
            "La revisión experta como paso que no se saltea.",
          ],
        },
        {
          kind: "infografia",
          title: "Mapa del módulo",
          intro: "Las piezas de una estación bien diseñada.",
          map: {
            center: "Estación de ECOE",
            branches: [
              { title: "Punto de partida", items: ["Fila de la tabla", "Dos o tres objetivos", "Tiempo disponible"] },
              { title: "Para el estudiante", items: ["Consigna clara", "Caso", "Materiales"] },
              { title: "Para el paciente", items: ["Quién es", "Qué dice siempre", "Qué dice si le preguntan"] },
              { title: "Antes de usarla", items: ["Revisión experta", "Prueba piloto", "Banco de estaciones"] },
            ],
          },
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "La IA en la preparación de estaciones: posibilidades y límites.",
          items: [
            {
              title: "Artificial Intelligence and Objective Structured Clinical Examinations: Using ChatGPT to Revolutionize Clinical Skills Assessment",
              url: MISRA,
              source: "Journal of Medical Education and Curricular Development (2024)",
              kind: "artículo",
              note: "Usos de la IA para casos, guiones de pacientes estandarizados y rúbricas, con sus cuidados.",
              lang: "en",
            },
            {
              title: "AI-Driven OSCE Generation in Digital Health Education",
              url: ZOUAKIA,
              source: "JMIR Medical Education (2026)",
              kind: "investigación",
              note: "Compara tres maneras de pedir estaciones a un modelo de lenguaje y concluye que hace falta revisión experta.",
              lang: "en",
            },
          ],
        },
        {
          kind: "practica",
          title: "Tus estaciones",
          intro: "Segunda pieza del entregable: las estaciones del circuito escritas en su ficha.",
          steps: [
            "Elegí al menos tres filas de tu tabla de especificaciones.",
            "Escribí la ficha de cada estación con sus objetivos, consigna, caso y materiales.",
            "Escribí el guion del paciente estandarizado de las estaciones que lo necesiten.",
            "Revisá con un colega cada dato clínico.",
            "Usá la consigna de abajo para preparar los borradores.",
          ],
          prompt: `Estoy diseñando una ECOE para [asignatura o rotación].
Esta es la fila de mi tabla de especificaciones: [competencia, dominio, problema].
1. Armá una ficha de estación de [minutos] con datos, objetivos, consigna, caso y materiales.
2. Escribí el guion del paciente estandarizado: quién es, qué dice siempre, qué dice solo si le preguntan y cómo reacciona.
3. Marcá con [VERIFICAR] cada dato clínico que tengo que revisar con las guías vigentes.
No uses datos de pacientes reales.`,
          checklist: [
            "Cada estación corresponde a una fila de la tabla.",
            "La consigna dice quién es el estudiante, dónde está y qué tiene que hacer en cuánto tiempo.",
            "El guion distingue lo que el paciente dice siempre de lo que dice si le preguntan.",
            "Cada dato clínico fue revisado por un colega.",
          ],
          entrega: {
            title: "Tus estaciones",
            ask: "Presentá al menos tres estaciones de tu ECOE con su ficha completa: datos, objetivos, consigna, caso, materiales y, cuando corresponda, el guion del paciente estandarizado. Indicá qué colega revisó los datos clínicos.",
            maxWords: 800,
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Qué dice una buena consigna?", back: "Quién es el estudiante, dónde está, quién es el paciente y qué tiene que hacer en cuánto tiempo." },
            { front: "¿Qué es un paciente estandarizado?", back: "Una persona entrenada para representar un caso siempre de la misma manera." },
            { front: "¿Qué distingue el guion del paciente?", back: "Lo que dice siempre de lo que dice solo si le preguntan." },
            { front: "¿Para qué sirve el banco de estaciones?", back: "Para no empezar de cero y reemplazar las estaciones que circularon." },
            { front: "¿Qué mostró el estudio de 2026 sobre estaciones hechas con IA?", back: "Los pedidos estructurados mejoran el resultado, pero siempre hace falta revisión experta." },
          ],
        },
      ],
      bibliografia: [
        `Misra, S. M., & Suresh, S. (2024). Artificial intelligence and objective structured clinical examinations: Using ChatGPT to revolutionize clinical skills assessment in medical education. *Journal of Medical Education and Curricular Development, 11*. [${MISRA}](${MISRA})`,
        `Zouakia, Z., Logak, E., Szymczak, A., Jais, J.-P., Burgun, A., & Tsopra, R. (2026). AI-driven objective structured clinical examination generation in digital health education: Comparative analysis of three GPT-4o configurations. *JMIR Medical Education, 12*, e82116. [${ZOUAKIA}](${ZOUAKIA})`,
      ],
      quiz: [
        {
          prompt: "¿Qué tiene que decir la consigna de una estación?",
          options: [
            "El diagnóstico esperado",
            "Quién es el estudiante, dónde está, quién es el paciente y qué hacer en cuánto tiempo",
            "La lista de cotejo completa",
            "La nota mínima para aprobar",
          ],
          correct: 1,
          explanation: "Una consigna clara ubica al estudiante sin darle pistas de la respuesta.",
        },
        {
          prompt: "¿Por qué el paciente estandarizado necesita un guion?",
          options: [
            "Para que pueda improvisar",
            "Para que todos los estudiantes enfrenten el mismo caso",
            "Para que califique al estudiante",
            "Para acortar la estación",
          ],
          correct: 1,
          explanation: "Sin guion, cada actor inventa y la estación deja de ser comparable.",
        },
        {
          prompt: "¿Qué información del caso da el paciente solo si le preguntan?",
          options: ["El motivo de consulta", "La frase de apertura", "Antecedentes, medicación y hábitos", "Su nombre"],
          correct: 2,
          explanation: "Así la estación evalúa si el estudiante hace las preguntas necesarias.",
        },
        {
          prompt: "¿Para qué se guarda un banco de estaciones?",
          options: [
            "Para publicar los casos en internet",
            "Para reutilizarlas y reemplazar las que circularon entre los estudiantes",
            "Para no hacer nunca una prueba piloto",
            "Para que los estudiantes estudien las respuestas",
          ],
          correct: 1,
          explanation: "El banco permite mejorar y renovar el circuito cada año.",
        },
        {
          prompt: "¿Qué concluyen los estudios recientes sobre estaciones generadas con IA?",
          options: [
            "Que se pueden usar sin revisión",
            "Que ahorran tiempo, pero necesitan revisión experta",
            "Que no sirven para nada",
            "Que reemplazan al paciente estandarizado",
          ],
          correct: 1,
          explanation: "Ninguna versión generada cumplió todos los criterios de calidad sin expertos.",
        },
      ],
    },

    // ───────────────────────── MÓDULO 3 ─────────────────────────
    {
      title: "Instrumentos, evaluadores y logística",
      goal: "Construir listas de cotejo y escalas globales, preparar a evaluadores y pacientes estandarizados y organizar el circuito.",
      steps: [
        {
          kind: "lectura",
          title: "Cómo se registra el desempeño y cómo se organiza el día",
          body: `Una estación bien escrita todavía necesita dos cosas para funcionar: un **instrumento** con el que se registra lo que hace el estudiante y **personas preparadas** para usarlo. Y el circuito entero necesita una **logística** que no deje nada librado al azar.

## Lista de cotejo y escala global

| Instrumento | Qué registra | Fortaleza | Límite |
|---|---|---|---|
| Lista de cotejo | Si cada acción esperada se hizo o no | Clara y fácil de usar | Premia hacer todo, aunque sea sin criterio |
| Escala global | El desempeño de conjunto, en niveles | Capta la pericia y el razonamiento | Necesita evaluadores con experiencia |

Lo más difundido hoy es **usar las dos**: la lista de cotejo registra las acciones y la escala global, con niveles como «insuficiente», «límite», «aprobado» y «muy bueno», resume el juicio del evaluador. Esa calificación global es también la que se usa para fijar el punto de corte (módulo 4).

:::idea Una lista de cotejo corta
Una lista de 30 ítems hace que el evaluador mire el papel en lugar de al estudiante. Conviene quedarse con las acciones que de verdad muestran la competencia, escritas de forma observable: «pregunta por la irradiación del dolor» y no «hace una buena anamnesis».
:::

## Formación de evaluadores

Cada evaluador tiene que saber:

- Qué evalúa su estación y qué **no** evalúa.
- Cómo se usa cada ítem del instrumento y qué cuenta como «hecho».
- Que no se interviene ni se enseña durante la estación.
- Cómo se completa la escala global.

Lo ideal es una reunión previa en la que todos los evaluadores califican el mismo video de una estación y comparan sus registros. Las diferencias muestran qué ítems hay que aclarar.

## Formación de pacientes estandarizados

El paciente estandarizado ensaya el guion hasta poder repetirlo igual con cada estudiante. Se le explica qué datos da solo si le preguntan y cómo reaccionar ante preguntas que no están previstas: volver al guion sin inventar datos nuevos.

## La logística del circuito

- **Rotación**: todos los estudiantes recorren todas las estaciones, cada uno empezando en una distinta.
- **Tiempo**: la misma duración en cada estación, con un minuto entre estaciones para leer la consigna siguiente.
- **Señales**: una campana o una alarma indica el inicio, el aviso de tiempo y el cierre.
- **Estaciones de descanso**: si el número de estudiantes supera el de estaciones.
- **Personas de apoyo**: alguien que controla los tiempos y alguien que acompaña a los estudiantes.
- **Prueba piloto**: correr el circuito con colegas antes del día del examen.

## Dónde ayuda la IA

- Derivar una **lista de cotejo** de los objetivos de cada estación.
- Redactar los **descriptores** de cada nivel de la escala global.
- Armar el **cronograma** de rotación en una hoja de cálculo.

:::atencion Los datos de los estudiantes no se suben a la IA
Para armar el cronograma alcanza con números o códigos. Los nombres, notas y registros de los estudiantes no se cargan en herramientas de IA.
:::

:::pasos Una lista de cotejo en un formulario
1. Pedile a la IA, con los objetivos de la estación, una lista de cotejo de 8 a 12 ítems observables y una escala global de cuatro niveles con sus descriptores.
2. Revisá cada ítem con el equipo docente y quitá los que no muestran la competencia.
3. Creá un **formulario** nuevo en Formularios de Google, con una pregunta de casillas o de opción «hecho» o «no hecho» por ítem.
4. Agregá al final una pregunta de opción múltiple con los cuatro niveles de la escala global.
5. Vinculá las respuestas con una hoja de cálculo para el análisis del módulo 4.

Si no lo encontrás:
- [Guía oficial de Formularios de Google](${FORMS_AYUDA})
- [Lista oficial de funciones de Hojas de cálculo de Google](${SHEETS_AYUDA})
- Si no hay conexión en el lugar del examen, imprimí la lista y cargá los datos después.
:::`,
        },
        {
          kind: "esquema",
          title: "Lista de cotejo y escala global",
          intro: "Dos instrumentos que se complementan.",
          diagram: {
            type: "comparacion",
            left: { title: "Lista de cotejo", items: ["Acciones observables", "Hecho o no hecho", "Fácil de usar", "Premia la exhaustividad"] },
            right: { title: "Escala global", items: ["Desempeño de conjunto", "Niveles con descriptores", "Capta la pericia", "Necesita evaluadores con experiencia"] },
          },
        },
        {
          kind: "audiovisual",
          format: "video",
          title: "Video: instrumentos, evaluadores y el día del examen",
          minutes: 5,
          script: [
            "Apertura: una estación necesita un instrumento y personas preparadas.",
            "Lista de cotejo y escala global: qué registra cada una y por qué se usan juntas.",
            "Cómo escribir ítems observables y por qué conviene una lista corta.",
            "La formación de evaluadores y de pacientes estandarizados.",
            "La logística del circuito: rotación, tiempos, señales y prueba piloto.",
            "La IA para derivar listas y cronogramas, sin subir datos de estudiantes.",
          ],
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "La organización práctica de una ECOE.",
          items: [
            {
              title: "AMEE Guide 81, parte II: organización y administración",
              url: AMEE81_2,
              source: "Medical Teacher (2013)",
              kind: "guía",
              note: "Clásico que sigue siendo la referencia vigente sobre logística, evaluadores y pacientes estandarizados.",
              lang: "en",
            },
            {
              title: "Guía oficial de Formularios de Google",
              url: FORMS_AYUDA,
              source: "Google",
              kind: "documentación",
              note: "Cómo crear un formulario y vincular sus respuestas con una hoja de cálculo.",
            },
          ],
        },
        {
          kind: "practica",
          title: "Instrumentos y logística",
          intro: "Tercera pieza del entregable: cómo se evalúa cada estación y cómo se organiza el circuito.",
          steps: [
            "Escribí la lista de cotejo de cada estación con ítems observables.",
            "Escribí la escala global con cuatro niveles y sus descriptores.",
            "Planificá la reunión de formación de evaluadores y el ensayo de los pacientes estandarizados.",
            "Armá el cronograma de rotación y la lista de personas de apoyo.",
            "Usá la consigna de abajo para preparar los borradores.",
          ],
          prompt: `Estos son los objetivos de una estación de mi ECOE: [objetivos].
1. Proponé una lista de cotejo de 8 a 12 ítems observables, escritos como acciones.
2. Proponé una escala global de cuatro niveles (insuficiente, límite, aprobado, muy bueno) con un descriptor para cada uno.
3. Armá un cronograma de rotación para [número] estudiantes y [número] estaciones de [minutos], con un minuto entre estaciones.
Usá códigos en lugar de nombres.`,
          checklist: [
            "Los ítems describen acciones observables.",
            "La lista no supera los 12 a 15 ítems por estación.",
            "La escala global tiene descriptores para cada nivel.",
            "El cronograma prevé rotación, tiempos, señales y prueba piloto.",
          ],
          entrega: {
            title: "Instrumentos y logística",
            ask: "Presentá la lista de cotejo y la escala global de cada estación, el plan de formación de evaluadores y pacientes estandarizados y la organización del circuito: rotación, tiempos, señales, personas de apoyo y prueba piloto.",
            maxWords: 700,
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Qué registra la lista de cotejo?", back: "Si cada acción esperada se hizo o no." },
            { front: "¿Qué capta la escala global que la lista no capta?", back: "La pericia y el razonamiento del desempeño de conjunto." },
            { front: "¿Cómo se escribe un buen ítem?", back: "Como una acción observable." },
            { front: "¿Qué no hace el evaluador durante la estación?", back: "No interviene ni enseña." },
            { front: "¿Qué datos no se suben a la IA?", back: "Los nombres, notas y registros de los estudiantes." },
          ],
        },
      ],
      bibliografia: [
        `Khan, K. Z., Gaunt, K., Ramachandran, S., & Pushkar, P. (2013). The Objective Structured Clinical Examination (OSCE): AMEE Guide No. 81. Part II: Organisation & administration. *Medical Teacher, 35*(9), e1447–e1463. [${AMEE81_2}](${AMEE81_2}) (clásico, referencia vigente del área)`,
        `Nyangeni, T., ten Ham-Baloyi, W., & van Rooyen, D. R. M. (2024). Strengthening the planning and design of Objective Structured Clinical Examinations. *Health SA Gesondheid, 29*, a2693. [${NYANGENI}](${NYANGENI})`,
      ],
      quiz: [
        {
          prompt: "¿Cuál es el límite principal de una lista de cotejo usada sola?",
          options: [
            "Es difícil de usar",
            "Premia hacer todo, aunque sea sin criterio",
            "No se puede imprimir",
            "Solo sirve para comunicación",
          ],
          correct: 1,
          explanation: "Por eso se complementa con una escala global.",
        },
        {
          prompt: "¿Cuál de estos ítems está bien escrito?",
          options: ["Hace una buena anamnesis", "Pregunta por la irradiación del dolor", "Demuestra profesionalismo", "Se desempeña correctamente"],
          correct: 1,
          explanation: "Un buen ítem describe una acción que se puede observar.",
        },
        {
          prompt: "¿Para qué sirve que todos los evaluadores califiquen el mismo video antes del examen?",
          options: [
            "Para elegir al mejor evaluador",
            "Para detectar ítems que se interpretan de manera diferente",
            "Para reemplazar la prueba piloto",
            "Para calcular el punto de corte",
          ],
          correct: 1,
          explanation: "Las diferencias muestran qué hay que aclarar en el instrumento.",
        },
        {
          prompt: "Un estudiante hace una pregunta que no está en el guion. ¿Qué hace el paciente estandarizado?",
          options: [
            "Inventa una respuesta creíble",
            "Vuelve al guion sin agregar datos nuevos",
            "Sale de la estación",
            "Le da una pista",
          ],
          correct: 1,
          explanation: "Así la estación sigue siendo igual para todos.",
        },
        {
          prompt: "¿Qué conviene hacer si hay más estudiantes que estaciones?",
          options: [
            "Acortar las estaciones",
            "Agregar estaciones de descanso",
            "Que dos estudiantes entren juntos",
            "Eliminar la prueba piloto",
          ],
          correct: 1,
          explanation: "Las estaciones de descanso mantienen la rotación ordenada.",
        },
      ],
    },

    // ───────────────────────── MÓDULO 4 ─────────────────────────
    {
      title: "Resultados y punto de corte",
      goal: "Fijar un punto de corte defendible, analizar la calidad del circuito y devolver los resultados a los estudiantes.",
      steps: [
        {
          kind: "lectura",
          title: "Qué hacer con los resultados",
          body: `Terminado el examen empieza la última etapa: decidir quién aprueba, revisar si el circuito funcionó y devolver los resultados de manera útil.

## El punto de corte

El **punto de corte** es el puntaje mínimo para aprobar. Fijarlo en un número redondo, como el 60 %, es simple pero difícil de defender: no tiene en cuenta si las estaciones eran fáciles o difíciles. Los métodos recomendados se basan en el **juicio de los evaluadores** sobre el desempeño real.

- **Método de grupo límite**: se toman los estudiantes que el evaluador calificó como «límite» en la escala global y el punto de corte de la estación es el promedio de sus puntajes en la lista de cotejo.
- **Método de regresión límite**: usa a todos los estudiantes y relaciona la escala global con el puntaje de la lista. El punto de corte es el puntaje que corresponde al nivel «límite». Es el más usado en exámenes de peso.
- **Método de Hofstee**: combina el juicio de un panel sobre el puntaje y el porcentaje de desaprobados aceptables.

Un estudio argentino de 2025, hecho en la ECOE de graduación de Medicina de la Universidad Nacional del Sur, comparó el grupo límite con el de Hofstee: el primero resultó más benévolo, con más estudiantes aprobados. Elegir el método es una decisión con consecuencias reales.

## Estándares conjuntivos

Además del puntaje total, muchas instituciones exigen aprobar un **número mínimo de estaciones**. Así se evita que un muy buen desempeño en unas compense un desempeño insuficiente en otras. Los trabajos recientes sobre el tema proponen calcular ese mínimo a partir del punto de corte y no fijarlo a ojo.

## La calidad del circuito

Después de cada ECOE se revisa cómo funcionó cada estación:

- **Confiabilidad** del examen completo: si las estaciones miden de manera consistente.
- **Relación entre lista y escala global** en cada estación: si es baja, la lista no está mirando lo que el evaluador considera importante.
- **Diferencias entre evaluadores** o entre turnos en la misma estación.
- **Estaciones demasiado fáciles o demasiado difíciles**.

Las estaciones con problemas se corrigen o se reemplazan en el banco.

:::dato Herramientas sin programar
Los cálculos del grupo límite y de la regresión límite se pueden hacer en una hoja de cálculo con funciones de promedio y de tendencia. La IA puede explicar las fórmulas paso a paso con datos inventados para practicar.
:::

## La devolución

Una ECOE formativa vale sobre todo por su devolución. Cada estudiante debería recibir su resultado por estación, los aspectos logrados y los que tiene que mejorar, con los comentarios de los evaluadores. Una devolución grupal, sin nombres, muestra al equipo docente qué hay que enseñar mejor.

:::atencion Los datos de los estudiantes no se suben a la IA
Para el análisis con IA usá datos inventados o planillas sin nombres ni códigos que permitan identificar a nadie. Los resultados reales se analizan en la hoja de cálculo de la institución.
:::

:::pasos Calcular el punto de corte por grupo límite en una hoja de cálculo
1. En una hoja de cálculo, poné una fila por estudiante con el puntaje de la lista de cotejo y la calificación global de una estación.
2. Filtrá las filas con calificación global «límite».
3. Calculá el **promedio** de los puntajes de esas filas: es el punto de corte de la estación.
4. Repetí para cada estación y sumá los puntos de corte para el del examen completo.
5. Pedile a la IA que revise tus fórmulas con una planilla de datos inventados.

Si no lo encontrás:
- [Lista oficial de funciones de Hojas de cálculo de Google](${SHEETS_AYUDA})
- [Guía oficial: proyectos en Claude](${CLAUDE_AYUDA}) (en inglés)
- Pedile a la IA: «Explicame paso a paso cómo calcular el promedio de una columna filtrando por otra en una hoja de cálculo».
:::`,
        },
        {
          kind: "esquema",
          title: "Después del examen",
          intro: "Las etapas del análisis de una ECOE.",
          diagram: {
            type: "ciclo",
            center: "Mejora del circuito",
            steps: [
              { title: "Punto de corte", text: "Con un método basado en el juicio de los evaluadores." },
              { title: "Decisión", text: "Puntaje total y número mínimo de estaciones." },
              { title: "Calidad", text: "Confiabilidad y análisis de cada estación." },
              { title: "Devolución", text: "Individual al estudiante y grupal al equipo." },
            ],
          },
        },
        {
          kind: "audiovisual",
          format: "podcast",
          title: "Podcast: aprobar con criterio",
          minutes: 5,
          script: [
            "Apertura: por qué un 60 % fijo es difícil de defender.",
            "Los métodos de grupo límite, regresión límite y Hofstee.",
            "El estudio argentino de 2025 y las consecuencias de elegir un método.",
            "Los estándares conjuntivos: un número mínimo de estaciones aprobadas.",
            "La revisión de la calidad del circuito y el banco de estaciones.",
            "La devolución como parte central de una ECOE formativa.",
          ],
        },
        {
          kind: "infografia",
          title: "Mapa del módulo",
          intro: "Lo que se hace con los resultados de una ECOE.",
          map: {
            center: "Resultados de la ECOE",
            branches: [
              { title: "Punto de corte", items: ["Grupo límite", "Regresión límite", "Hofstee"] },
              { title: "Decisión", items: ["Puntaje total", "Mínimo de estaciones aprobadas"] },
              { title: "Calidad", items: ["Confiabilidad", "Lista y escala global", "Diferencias entre evaluadores"] },
              { title: "Devolución", items: ["Por estación al estudiante", "Grupal al equipo docente"] },
            ],
          },
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Investigaciones recientes sobre el punto de corte en la ECOE.",
          items: [
            {
              title: "Estableciendo estándares en ECOE de graduación en medicina: comparación de los métodos de grupo límite y Hofstee",
              url: SAP_2025,
              source: "Archivos Argentinos de Pediatría (2025)",
              kind: "investigación",
              note: "Estudio argentino hecho en la Universidad Nacional del Sur, en castellano.",
            },
            {
              title: "Setting defensible minimum-stations-passed standards in OSCE-type assessments",
              url: HOMER_2023,
              source: "Medical Teacher (2023)",
              kind: "artículo",
              note: "Cómo fijar el número mínimo de estaciones aprobadas a partir del punto de corte.",
              lang: "en",
            },
          ],
        },
        {
          kind: "practica",
          title: "El plan de análisis",
          intro: "Cuarta pieza del entregable: cómo vas a decidir quién aprueba y cómo vas a mejorar el circuito.",
          steps: [
            "Elegí el método para fijar el punto de corte y justificá la elección.",
            "Decidí si vas a exigir un número mínimo de estaciones aprobadas.",
            "Listá los indicadores con los que vas a revisar la calidad de cada estación.",
            "Planificá la devolución individual y la grupal.",
            "Usá la consigna de abajo con una planilla de datos inventados para practicar.",
          ],
          prompt: `Estoy planificando el análisis de una ECOE de [número] estaciones.
Te paso una planilla de datos inventados con el puntaje de la lista de cotejo y la escala global de cada estudiante en cada estación: [planilla].
1. Explicame paso a paso cómo calcular el punto de corte con el método de grupo límite en una hoja de cálculo.
2. Indicá qué estaciones parecen tener problemas y por qué.
3. Proponé un modelo de devolución por estación para cada estudiante.`,
          checklist: [
            "El método de punto de corte se basa en el juicio de los evaluadores.",
            "Se decidió si hay un mínimo de estaciones aprobadas.",
            "Hay indicadores para revisar la calidad de cada estación.",
            "La devolución es individual y grupal, y no se usaron datos reales en la IA.",
          ],
          entrega: {
            title: "El plan de análisis",
            ask: "Presentá el método para fijar el punto de corte con su justificación, la regla de aprobación (puntaje total y mínimo de estaciones), los indicadores de calidad que vas a revisar y el plan de devolución individual y grupal.",
            maxWords: 600,
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Qué problema tiene un punto de corte fijo del 60 %?", back: "No tiene en cuenta la dificultad de las estaciones." },
            { front: "¿Cómo se calcula el punto de corte por grupo límite?", back: "Promediando los puntajes de los estudiantes calificados como «límite»." },
            { front: "¿Qué es un estándar conjuntivo?", back: "Exigir además un número mínimo de estaciones aprobadas." },
            { front: "¿Qué indica una relación baja entre la lista y la escala global?", back: "Que la lista no mira lo que el evaluador considera importante." },
            { front: "¿Qué recibe el estudiante en la devolución?", back: "Su resultado por estación, lo logrado y lo que tiene que mejorar." },
          ],
        },
      ],
      bibliografia: [
        `García Diéguez, M. R., del Valle, M. P., & Cragno, A. G. (2025). Estableciendo estándares en ECOE de graduación en medicina: comparación de los métodos de grupo límite y Hofstee. *Archivos Argentinos de Pediatría, 123*(6), e202510758. [${SAP_2025}](${SAP_2025})`,
        `Homer, M., & Russell, J. (2021). Conjunctive standards in OSCEs: The why and the how of number of stations passed criteria. *Medical Teacher, 43*(4), 448–455. [${HOMER_2021}](${HOMER_2021})`,
        `Homer, M. (2023). Setting defensible minimum-stations-passed standards in OSCE-type assessments. *Medical Teacher, 45*(10), 1163–1169. [${HOMER_2023}](${HOMER_2023})`,
      ],
      quiz: [
        {
          prompt: "¿En qué se basan los métodos recomendados para fijar el punto de corte?",
          options: ["En un porcentaje fijo", "En el juicio de los evaluadores sobre el desempeño", "En el promedio del curso", "En la cantidad de inscriptos"],
          correct: 1,
          explanation: "Tienen en cuenta la dificultad real de cada estación.",
        },
        {
          prompt: "¿Cómo se obtiene el punto de corte con el método de grupo límite?",
          options: [
            "Con el puntaje más alto de la estación",
            "Con el promedio de los estudiantes calificados como «límite»",
            "Con el 60 % del puntaje máximo",
            "Con la opinión de los estudiantes",
          ],
          correct: 1,
          explanation: "Se usa la calificación global de los evaluadores.",
        },
        {
          prompt: "¿Qué encontró el estudio argentino de 2025 al comparar grupo límite y Hofstee?",
          options: [
            "Que dan siempre el mismo resultado",
            "Que el grupo límite resultó más benévolo",
            "Que el de Hofstee no se puede calcular",
            "Que ninguno sirve en Medicina",
          ],
          correct: 1,
          explanation: "Con el grupo límite aprobaron más estudiantes.",
        },
        {
          prompt: "¿Para qué sirve exigir un número mínimo de estaciones aprobadas?",
          options: [
            "Para que el examen dure menos",
            "Para que un buen desempeño en unas no compense uno insuficiente en otras",
            "Para no calcular el punto de corte",
            "Para reducir la cantidad de evaluadores",
          ],
          correct: 1,
          explanation: "Es lo que se llama un estándar conjuntivo.",
        },
        {
          prompt: "¿Qué datos se usan para practicar el análisis con IA?",
          options: ["Los datos reales con nombres", "Datos inventados o sin identificación", "Las notas de otra institución", "Los correos de los estudiantes"],
          correct: 1,
          explanation: "Los datos reales de los estudiantes no se suben a herramientas de IA.",
        },
      ],
    },
  ],
  deliverable: {
    title: "Circuito de ECOE completo para una asignatura o rotación",
    description: "Una ECOE lista para usar en tu asignatura o rotación, con su tabla de especificaciones, sus estaciones con guiones, sus instrumentos de evaluación, la organización del circuito y el plan de análisis de resultados.",
    steps: [
      "El propósito y la tabla de especificaciones (módulo 1).",
      "Las estaciones con su ficha y el guion del paciente estandarizado (módulo 2).",
      "Las listas de cotejo, la escala global, la formación de evaluadores y la logística (módulo 3).",
      "El método de punto de corte, los indicadores de calidad y la devolución (módulo 4).",
      "Un texto de integración que explique la coherencia del circuito.",
    ],
    criteria: [
      "La tabla de especificaciones cubre las competencias y cada estación mira dos o tres componentes.",
      "Las estaciones tienen consigna clara, caso revisado y guion del paciente cuando corresponde.",
      "Los instrumentos combinan lista de cotejo con ítems observables y escala global con descriptores.",
      "El punto de corte se fija con un método basado en el juicio de los evaluadores.",
      "Todo dato clínico fue verificado y no se usaron datos de pacientes ni estudiantes con herramientas de IA.",
    ],
    integracion: {
      ask: "Explicá la coherencia de tu ECOE: cómo se conectan las competencias de la tabla con las estaciones, los instrumentos y el punto de corte, cómo vas a preparar a evaluadores y pacientes estandarizados y qué vas a revisar después de usar el circuito por primera vez.",
      maxWords: 300,
    },
  },
  final: [
    {
      prompt: "¿Qué evalúa la ECOE según la pirámide de Miller?",
      options: ["Lo que el estudiante sabe", "Lo que sabe cómo hacer en un caso escrito", "Lo que demuestra en un entorno controlado", "Lo que hace en la atención real"],
      correct: 2,
      explanation: "La ECOE mira el nivel «demuestra cómo».",
    },
    {
      prompt: "¿Qué pieza de la planificación relaciona competencias, dominios y estaciones?",
      options: ["La lista de cotejo", "La tabla de especificaciones", "El guion del paciente", "El cronograma"],
      correct: 1,
      explanation: "La tabla muestra qué cubre el circuito.",
    },
    {
      prompt: "¿Qué aumenta sobre todo la confiabilidad de una ECOE?",
      options: ["Más estaciones", "Estaciones más largas", "Simuladores más caros", "Menos evaluadores"],
      correct: 0,
      explanation: "Muchas estaciones reducen el peso del azar de cada caso.",
    },
    {
      prompt: "¿Qué no debería tener la consigna de una estación?",
      options: ["El tiempo disponible", "La tarea a realizar", "Pistas sobre la respuesta", "Quién es el paciente"],
      correct: 2,
      explanation: "La consigna ubica al estudiante sin anticipar la respuesta.",
    },
    {
      prompt: "¿Qué hace que la estación sea igual para todos cuando hay un paciente estandarizado?",
      options: ["Que improvise según el estudiante", "Que siga un guion ensayado", "Que conozca la nota", "Que dé pistas"],
      correct: 1,
      explanation: "El guion asegura que todos enfrenten el mismo caso.",
    },
    {
      prompt: "¿Por qué se combinan lista de cotejo y escala global?",
      options: [
        "Porque la lista registra acciones y la escala capta la pericia de conjunto",
        "Porque una sola no se puede imprimir",
        "Para que el examen dure más",
        "Para que el estudiante elija cuál usar",
      ],
      correct: 0,
      explanation: "Se complementan y la escala global sirve además para fijar el punto de corte.",
    },
    {
      prompt: "¿Qué conviene hacer antes del día del examen con todo el circuito?",
      options: ["Una prueba piloto con colegas", "Publicar los casos", "Entregar las listas a los estudiantes", "Nada, se ajusta sobre la marcha"],
      correct: 0,
      explanation: "La prueba piloto revela problemas que en el papel no se ven.",
    },
    {
      prompt: "¿Qué método de punto de corte relaciona la escala global con el puntaje de todos los estudiantes?",
      options: ["Porcentaje fijo", "Regresión límite", "Promedio simple", "Sorteo"],
      correct: 1,
      explanation: "La regresión límite es la más usada en exámenes de peso.",
    },
    {
      prompt: "¿Qué hacés con los datos clínicos de una estación que preparó la IA?",
      options: ["Los usás tal cual", "Los verificás con guías vigentes y un colega", "Los dejás para que los corrijan los estudiantes", "Los borrás"],
      correct: 1,
      explanation: "La IA puede producir datos clínicos incorrectos.",
    },
    {
      prompt: "¿Qué se hace con una estación que mostró problemas en el análisis?",
      options: ["Se repite igual", "Se corrige o se reemplaza en el banco", "Se publica", "Se elimina la ECOE"],
      correct: 1,
      explanation: "El análisis alimenta la mejora del circuito.",
    },
  ],
};

export default curso;
