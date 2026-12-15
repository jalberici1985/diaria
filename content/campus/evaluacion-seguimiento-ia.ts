import type { CourseContent } from "./types";

const curso: CourseContent = {
  slug: "evaluacion-seguimiento-ia",
  welcome:
    "Evaluar bien es una de las tareas que más tiempo consume y una de las que más impacto tiene en el aprendizaje. En este curso vas a usar la IA para diseñar evaluación formativa, consignas sumativas basadas en casos, rúbricas y un sistema simple de seguimiento del avance, sin delegar el juicio docente y cuidando los datos de tus estudiantes.",
  outcomes: [
    "Diseñar momentos de evaluación formativa con devolución útil y a tiempo.",
    "Elaborar consignas sumativas basadas en casos, difíciles de resolver solo con IA.",
    "Construir y calibrar rúbricas analíticas alineadas con los objetivos.",
    "Organizar el seguimiento del avance para detectar a tiempo a quien necesita ayuda.",
    "Usar la IA con criterios éticos y de protección de datos personales.",
  ],
  herramientas: [
    { name: "Claude", url: "https://claude.ai", note: "Asistente de IA para diseñar consignas, rúbricas y devoluciones." },
    { name: "Gemini", url: "https://gemini.google.com", note: "Asistente de IA de Google, otra opción para las mismas tareas." },
    { name: "Hojas de cálculo de Google", url: "https://sheets.google.com", note: "Para la planilla de seguimiento del avance (también sirve Excel)." },
  ],
  primerosPasos: `:::pasos Dejar listas las herramientas
1. Elegí un asistente de IA para el curso: **Claude** (claude.ai) o **Gemini** (gemini.google.com). Creá la cuenta o entrá con tu cuenta de Google. Los planes gratuitos alcanzan.
2. Entrá en **Hojas de cálculo de Google** (sheets.google.com) con tu cuenta de Google y creá una hoja en blanco para el registro de seguimiento del módulo 4.
3. Prepará el material de una unidad: objetivo, una consigna que ya uses y, si tenés, respuestas de estudiantes **anonimizadas** («Estudiante 7» en lugar del nombre).

Si no lo encontrás:
- [Centro de ayuda de Claude](https://support.claude.com) (en inglés: el navegador te ofrece traducirlo)
- [Guía oficial de Gemini: subir y analizar archivos](https://support.google.com/gemini/answer/14903178?hl=es-419)
- Pedile a la misma IA: «¿Dónde está la opción X en la versión actual de esta aplicación?». Si la respuesta no coincide con lo que ves, la guía oficial manda.
:::`,
  modules: [
    // ───────────────────────── MÓDULO 1 ─────────────────────────
    {
      title: "Evaluación formativa",
      goal: "Planificar momentos de evaluación formativa con devoluciones que orienten el próximo paso del estudiante.",
      steps: [
        {
          kind: "lectura",
          title: "Evaluar para aprender",
          body: `La **evaluación formativa** es la que se usa para ajustar la enseñanza y el aprendizaje mientras todavía hay tiempo: no para poner una nota, sino para saber dónde está cada estudiante y qué necesita para avanzar.

:::dato Qué dice la investigación
La evaluación formativa tiene respaldo sólido. Una revisión sistemática de 2021, centrada en estudiantes universitarios, reunió evidencia de que la evaluación formativa y la **devolución** pueden mejorar el desempeño. Y las revisiones recientes sobre modelos de devolución coinciden en que ayuda más la información sobre la tarea y el proceso que los elogios o la nota sola.
:::

## Las tres preguntas de la devolución

Uno de los modelos de devolución más usados propone que una devolución útil responda tres preguntas:

1. **¿Hacia dónde voy?** El objetivo y los criterios de logro.
2. **¿Cómo voy?** Qué hay en el trabajo respecto de esos criterios.
3. **¿Qué sigue?** Una acción concreta para mejorar.

La tercera es la que más se olvida y la que más ayuda. «Buen trabajo» o «Revisar» no dicen qué hacer.

## Momentos formativos que caben en una clase

| Técnica | Cómo funciona | Qué te muestra |
|---|---|---|
| Pregunta bisagra | Una pregunta de opción múltiple en un punto crítico de la clase | Si se puede avanzar o hay que volver |
| Ticket de salida | 2 o 3 preguntas breves al cierre | Qué se entendió y qué no |
| Borrador con devolución | Entrega parcial antes de la final | El proceso, no solo el producto |
| Autoevaluación con criterios | El estudiante usa la rúbrica sobre su trabajo | Su comprensión de lo que se espera |
| Evaluación entre pares | Devolución guiada a un compañero | Criterios en acción |

## Dónde ayuda la IA

- **Diseñar preguntas bisagra** cuyas opciones incorrectas correspondan a errores frecuentes: cada respuesta te dice qué error hay.
- **Preparar bancos de tickets de salida** por unidad.
- **Redactar borradores de devolución** a partir de tus anotaciones sobre un trabajo, siguiendo las tres preguntas. Vos revisás y firmás.
- **Agrupar errores frecuentes** de un conjunto de respuestas anónimas para planificar la clase siguiente.

:::atencion Lo que no se delega
La IA puede redactar, pero el juicio sobre el trabajo es tuyo. Y nunca subas a una herramienta trabajos con nombre, documento u otros datos personales de estudiantes: anonimizá siempre (por ejemplo, reemplazá el nombre por «Estudiante 7»). La Ley 25.326 protege los datos personales en Argentina. Además, tu institución puede tener reglas propias.
:::

## Devolución a tiempo

Una devolución sirve si llega **antes** de la próxima tarea. Por eso conviene planificar los momentos formativos en el cronograma, con fechas, igual que los exámenes.

:::pasos Un espacio de trabajo para tus devoluciones
1. En Claude, creá un **proyecto** para tu materia (en la barra lateral, **Proyectos**). En Gemini, podés trabajar en una conversación nueva.
2. En las **instrucciones del proyecto** (o al comienzo de la conversación), escribí la materia, el nivel y las tres preguntas de la devolución: hacia dónde va, cómo viene y cuál es el próximo paso.
3. Subí con el botón **+** la consigna y la rúbrica o los criterios. Nunca trabajos con datos personales.
4. Para cada devolución, pegá tus anotaciones sobre un trabajo anonimizado y pedí un borrador. Revisalo y ajustalo con tu voz antes de enviarlo.
5. Para agrupar errores frecuentes, pegá respuestas anónimas a un ticket de salida y pedí que las agrupe por tipo de error, con la cantidad de cada grupo.

Si no lo encontrás:
- [Guía oficial: proyectos en Claude](https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects) (en inglés)
- [Guía oficial de Gemini: subir y analizar archivos](https://support.google.com/gemini/answer/14903178?hl=es-419)
- Pedile a la misma IA: «¿Dónde está la opción X en la versión actual de esta aplicación?». Si la respuesta no coincide con lo que ves, la guía oficial manda.
:::`,
        },
        {
          kind: "esquema",
          title: "Las tres preguntas de la devolución",
          intro: "Toda devolución útil recorre estos tres pasos.",
          diagram: {
            type: "proceso",
            steps: [
              { title: "¿Hacia dónde voy?", text: "El objetivo y los criterios de logro, explícitos desde el inicio." },
              { title: "¿Cómo voy?", text: "Qué muestra el trabajo respecto de cada criterio." },
              { title: "¿Qué sigue?", text: "Una acción concreta y posible para mejorar." },
            ],
          },
          caption: "Modelo de las tres preguntas de la devolución.",
        },
        {
          kind: "audiovisual",
            format: "video",
            title: "Video: una pregunta bisagra y su devolución",
            minutes: 6,
            script: [
              "Apertura: qué es la evaluación formativa y por qué mejora el aprendizaje.",
              "Las tres preguntas de una buena devolución: hacia dónde voy, cómo voy y cuál es el próximo paso.",
              "La pregunta bisagra: una pregunta en un punto crítico de la clase, con opciones que reflejan errores frecuentes.",
              "Qué indica cada opción y qué hace el docente según lo que responde el grupo.",
              "El ticket de salida y por qué la devolución tiene que llegar antes de la próxima tarea.",
              "Cierre: cómo puede ayudar la IA y por qué los trabajos se anonimizan antes de usarla."
            ]
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Investigación reciente sobre evaluación formativa y devolución.",
          items: [
            {
              title: "Evaluación formativa y devolución en la educación superior (2021)",
              url: "https://doi.org/10.1002/rev3.3292",
              source: "Review of Education",
              kind: "investigación",
              note: "Revisión sistemática de estudios con estudiantes universitarios sobre el efecto de la evaluación formativa y la devolución. De acceso abierto.",
              lang: "en",
            },
            {
              title: "Modelos de devolución: hacia un modelo integrador (2022)",
              url: "https://doi.org/10.1016/j.edurev.2021.100416",
              source: "Educational Research Review",
              kind: "investigación",
              note: "Compara catorce modelos de devolución y propone cinco elementos a cuidar: mensaje, implementación, estudiante, contexto y agentes. De acceso abierto.",
              lang: "en",
            },
          ],
        },
        {
          kind: "practica",
          title: "Tu plan formativo de una unidad",
          intro: "Primera pieza del entregable: tres momentos formativos planificados para una unidad.",
          steps: [
            "Elegí una unidad y marcá dos puntos críticos donde suelen aparecer errores.",
            "Usá la consigna de abajo para generar una pregunta bisagra por punto crítico.",
            "Revisá que cada opción incorrecta corresponda a un error real que ves en tus estudiantes.",
            "Agregá un ticket de salida para el cierre de la unidad.",
            "Ubicá los tres momentos en el cronograma, con fecha.",
          ],
          prompt: `Soy docente de [materia] en [nivel]. En la unidad [nombre], mis estudiantes suelen confundir [error frecuente 1] y [error frecuente 2].
Diseñá una pregunta bisagra de opción múltiple sobre [concepto], con 4 opciones:
- una correcta,
- tres incorrectas que correspondan a errores frecuentes (indicá cuál).
Para cada opción, decime qué significa que un estudiante la elija y qué haría yo en clase en ese caso.`,
          checklist: [
            "Cada pregunta bisagra se responde en menos de un minuto.",
            "Las opciones incorrectas reflejan errores reales.",
            "Sabés qué hacer según la respuesta mayoritaria.",
            "Los tres momentos tienen fecha en el cronograma.",
          ],
          entrega: {
            title: "Tu plan formativo de una unidad",
            ask: "Describí tus tres momentos formativos con su fecha: las dos preguntas bisagra (con sus opciones y qué error representa cada opción incorrecta) y el ticket de salida. Agregá qué vas a hacer con el grupo según lo que respondan.",
            maxWords: 500
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Para qué sirve la evaluación formativa?", back: "Para ajustar la enseñanza y el aprendizaje mientras todavía hay tiempo." },
            { front: "¿Cuáles son las tres preguntas de la devolución?", back: "¿Hacia dónde voy? ¿Cómo voy? ¿Qué sigue?" },
            { front: "¿Qué tipo de devolución ayuda más, según la investigación?", back: "La que informa sobre la tarea y el proceso y dice qué hacer después, no solo elogios o notas." },
            { front: "¿Qué es una pregunta bisagra?", back: "Una pregunta en un punto crítico de la clase cuyas opciones revelan errores frecuentes." },
            { front: "¿Qué hacés antes de usar un trabajo de un estudiante con IA?", back: "Lo anonimizás: sin nombre ni datos personales." },
          ],
        },
      ],
      bibliografia: [
        "Morris, R., Perry, T., & Wardle, L. (2021). Formative assessment and feedback for learning in higher education: A systematic review. *Review of Education, 9*(3), e3292. [https://doi.org/10.1002/rev3.3292](https://doi.org/10.1002/rev3.3292)",
        "Panadero, E., & Lipnevich, A. A. (2022). A review of feedback models and typologies: Towards an integrative model of feedback elements. *Educational Research Review, 35*, 100416. [https://doi.org/10.1016/j.edurev.2021.100416](https://doi.org/10.1016/j.edurev.2021.100416)",
      ],
      quiz: [
        {
          prompt: "¿Cuál es el propósito central de la evaluación formativa?",
          options: ["Calificar con más frecuencia para tener más notas", "Ajustar la enseñanza y el aprendizaje a tiempo", "Ordenar a los estudiantes según su rendimiento", "Cumplir con el reglamento de evaluación vigente"],
          correct: 1,
          explanation: "La formativa orienta el próximo paso y la sumativa certifica.",
        },
        {
          prompt: "¿Qué devolución es más útil?",
          options: ["«Muy bien, se nota el esfuerzo. Seguí trabajando así en las próximas entregas»", "«Revisar la redacción y la ortografía antes de volver a entregar»", "«Describís el caso sin usar los conceptos de la unidad: retomá X en el párrafo 2»", "«7/10: está aprobado, pero podría haber sido un trabajo más completo»"],
          correct: 2,
          explanation: "Dice cómo va respecto del criterio y qué hacer a continuación.",
        },
        {
          prompt: "En una pregunta bisagra, ¿cómo deben ser las opciones incorrectas?",
          options: ["Absurdas, para que la correcta se reconozca rápido", "Errores frecuentes de los estudiantes", "Más largas que la correcta", "Iguales entre sí, para no favorecer ninguna"],
          correct: 1,
          explanation: "Así cada respuesta te muestra qué error hay que trabajar.",
        },
        {
          prompt: "Querés que la IA agrupe errores frecuentes de 40 respuestas. ¿Qué hacés primero?",
          options: ["Subir las respuestas con nombre y apellido", "Anonimizar las respuestas con un código por estudiante", "Pedirle a la IA que no guarde las respuestas que le pasás", "Nada: la IA ya protege los datos que recibe"],
          correct: 1,
          explanation: "Los datos personales de estudiantes no se cargan en herramientas de IA.",
        },
        {
          prompt: "¿Cuándo sirve una devolución?",
          options: ["Al final del cuatrimestre, junto con la nota final", "Cuando llega a tiempo para usarla en la próxima tarea", "Solo en el examen final, que es cuando más importa", "Cuando es larga y comenta todos los errores del trabajo"],
          correct: 1,
          explanation: "Tiene que llegar a tiempo para poder usarse.",
        },
      ],
    },

    // ───────────────────────── MÓDULO 2 ─────────────────────────
    {
      title: "Consignas sumativas basadas en casos",
      goal: "Diseñar evaluaciones sumativas situadas, basadas en casos, que muestren comprensión y que sean difíciles de resolver solo con IA.",
      steps: [
        {
          kind: "lectura",
          title: "Casos que piden pensar",
          body: `La evaluación **sumativa** certifica lo aprendido al final de una unidad o materia. Con herramientas de IA al alcance de todos, una consigna que pide «explicar» o «resumir» se resuelve en segundos. La respuesta no es prohibir: es **rediseñar** la evaluación para que muestre lo que solo el estudiante puede mostrar.

## Por qué casos

Un **caso** presenta una situación concreta, con datos, actores y restricciones. Pide tomar decisiones fundamentadas. Exige aplicar conceptos, no repetirlos. Los casos funcionan especialmente bien cuando están **situados**: usan datos de la cursada, de la región, de la institución o de una experiencia compartida en clase.

:::idea Cinco rasgos de un buen caso
1. Tiene **datos** concretos (y algún dato irrelevante, como en la vida real).
2. Tiene una **tensión**: no hay una única respuesta obvia.
3. Pide una **decisión** y su fundamento.
4. Usa conceptos de la unidad, sin nombrarlos en la consigna.
5. Está **situado** en algo que ocurrió en la cursada.
:::

## Del caso a la consigna

| Componente | Ejemplo |
|---|---|
| Situación | Una escuela tiene un 30 % de abandono en primer año y tenés la asistencia de marzo a junio. |
| Rol | Sos parte del equipo de orientación. |
| Tarea | Proponé dos intervenciones y justificá cuál priorizarías. |
| Restricción | Contás con dos horas semanales de un profesional. |
| Evidencia del proceso | Entregá también tus notas de análisis. |
| Criterios | Uso de los conceptos de la unidad, coherencia con los datos, factibilidad. |

## La IA como diseñadora de casos

La IA es muy buena para **generar variantes**: el mismo caso con datos distintos para cada grupo, versiones con mayor o menor complejidad, o un caso con un dato engañoso que hay que detectar. También puede ayudarte a anticipar **respuestas débiles típicas** y a revisar si la consigna es ambigua.

:::atencion Probalo vos primero
Antes de usar un caso, pedile a una IA que lo resuelva. Si la respuesta obtiene una buena nota con tu rúbrica, la consigna necesita más situación, más proceso o una instancia oral.
:::

## Evidencias de proceso

Para que la evaluación muestre el aprendizaje del estudiante, sumá **evidencias de proceso**: borradores con fecha, notas de análisis, una breve defensa oral de la decisión, o una reflexión sobre qué cambió entre el borrador y la entrega. Y aclará en la consigna **qué uso de IA está permitido y cómo declararlo**.

:::pasos Diseñar el caso con la IA
1. Abrí una conversación (en Claude, dentro del proyecto de tu materia) y adjuntá con el botón **+** el programa o la lectura de la unidad.
2. Pedí tres casos breves con los cinco rasgos de esta lectura e indicá el nivel, el contexto y el producto que tiene que entregar el estudiante.
3. Elegí uno y pedí que lo ajuste: más datos ambiguos, una decisión real, una evidencia de proceso.
4. Resolvé vos el caso antes de usarlo. Si te lleva mucho más tiempo del previsto, pedí una versión más acotada.
5. Copiá la versión final a tu documento de clase y agregá qué uso de IA está permitido y cómo se declara.

Si no lo encontrás:
- [Guía oficial: subir archivos a Claude](https://support.claude.com/en/articles/8241126-upload-files-to-claude) (en inglés)
- [Guía oficial de Gemini: subir y analizar archivos](https://support.google.com/gemini/answer/14903178?hl=es-419)
- Pedile a la misma IA: «¿Dónde está la opción X en la versión actual de esta aplicación?». Si la respuesta no coincide con lo que ves, la guía oficial manda.
:::`,
        },
        {
          kind: "presentacion",
          title: "Del caso a la consigna evaluativa, paso a paso",
          intro: "Un recorrido visual por lo que leíste: cómo armar un caso situado y convertirlo en una consigna difícil de delegar.",
          slides: [
            {
              tipo: "portada",
              titulo: "Del caso a la consigna evaluativa",
              bajada: "Módulo 2 · Consignas sumativas basadas en casos",
            },
            {
              tipo: "tarjetas",
              titulo: "Cinco rasgos de un buen caso",
              tarjetas: [
                {
                  icono: "🔢",
                  titulo: "Datos concretos",
                  texto: "Y algún dato irrelevante, como en la vida real",
                },
                {
                  icono: "⚖️",
                  titulo: "Una tensión",
                  texto: "No hay una única respuesta obvia",
                },
                {
                  icono: "✅",
                  titulo: "Una decisión",
                  texto: "Con su fundamento",
                },
                {
                  icono: "🙈",
                  titulo: "Conceptos sin nombrar",
                  texto: "La consigna no los menciona",
                },
                {
                  icono: "📍",
                  titulo: "Situado",
                  texto: "En algo que ocurrió en la cursada",
                },
              ],
            },
            {
              tipo: "pedido",
              titulo: "Una consigna completa, parte por parte",
              fragmentos: [
                {
                  texto: "Una escuela tiene un 30 % de abandono en primer año y tenés la asistencia de marzo a junio. ",
                  etiqueta: "Situación",
                },
                {
                  texto: "Sos parte del equipo de orientación. ",
                  etiqueta: "Rol",
                },
                {
                  texto: "Proponé dos intervenciones y justificá cuál priorizarías. ",
                  etiqueta: "Tarea",
                },
                {
                  texto: "Contás con dos horas semanales de un profesional. ",
                  etiqueta: "Restricción",
                },
                {
                  texto: "Entregá también tus notas de análisis. ",
                  etiqueta: "Evidencia del proceso",
                },
                {
                  texto: "Se evalúan los conceptos, la coherencia con los datos y la factibilidad.",
                  etiqueta: "Criterios",
                },
              ],
            },
            {
              tipo: "tarjetas",
              titulo: "La IA como diseñadora de casos",
              tarjetas: [
                {
                  icono: "🔁",
                  titulo: "Variantes",
                  texto: "El mismo caso con datos distintos para cada grupo",
                },
                {
                  icono: "📶",
                  titulo: "Niveles",
                  texto: "Versiones con mayor o menor complejidad",
                },
                {
                  icono: "🕵️",
                  titulo: "Dato engañoso",
                  texto: "Un dato que el estudiante tiene que detectar",
                },
                {
                  icono: "🧪",
                  titulo: "Respuestas débiles",
                  texto: "Anticipar las típicas y revisar ambigüedades",
                },
              ],
            },
            {
              tipo: "pantalla",
              titulo: "Probalo vos primero",
              nota: "Antes de usar el caso, pedile a una IA que lo resuelva y corregí su respuesta con tu rúbrica.",
              encabezado: "Prueba de la consigna",
              pregunta: "La respuesta de la IA, corregida con tu rúbrica, obtiene:",
              opciones: [
                "4 de 10: le faltan datos de la cursada",
                "8 de 10: aprueba sin esfuerzo",
                "No puede resolverlo",
              ],
              elegida: 1,
              devolucion: "Si aprueba sin esfuerzo, sumá más situación, más evidencia del proceso o una instancia oral.",
            },
            {
              tipo: "tarjetas",
              titulo: "Evidencias del proceso",
              tarjetas: [
                {
                  icono: "📄",
                  titulo: "Borradores con fecha",
                  texto: "Muestran cómo avanzó el trabajo",
                },
                {
                  icono: "🗒️",
                  titulo: "Notas de análisis",
                  texto: "El razonamiento detrás de la decisión",
                },
                {
                  icono: "🎙️",
                  titulo: "Defensa oral breve",
                  texto: "Explicar y sostener la decisión",
                },
                {
                  icono: "🔄",
                  titulo: "Reflexión",
                  texto: "Qué cambió entre el borrador y la entrega",
                },
              ],
            },
            {
              tipo: "lista",
              titulo: "Antes de usar el caso",
              items: [
                "Tiene datos concretos y una tensión",
                "Pide una decisión fundamentada",
                "No nombra los conceptos de la unidad",
                "Aclara qué uso de IA está permitido y cómo declararlo",
              ],
            },
            {
              tipo: "cierre",
              frase: "Evaluá lo que solo tu estudiante puede mostrar.",
              bajada: "Seguí con el esquema: consigna fácil de delegar o consigna situada.",
            },
          ],
        },
        {
          kind: "esquema",
          title: "Consigna fácil de delegar o consigna situada",
          intro: "Qué cambia cuando la evaluación se rediseña.",
          diagram: {
            type: "comparacion",
            left: {
              title: "Fácil de delegar",
              items: ["«Explicá el concepto X»", "Sin datos ni contexto", "Solo cuenta el producto final", "Una respuesta correcta", "Sin reglas sobre el uso de IA"],
            },
            right: {
              title: "Situada y con proceso",
              items: ["«Decidí qué harías en este caso»", "Datos reales de la cursada o la región", "Borradores y defensa breve", "Varias decisiones posibles, fundamentadas", "Uso de IA permitido y declarado"],
            },
          },
        },
        {
          kind: "audiovisual",
            format: "podcast",
            title: "Podcast: un caso que la IA no resuelve sola",
            minutes: 8,
            script: [
              "Apertura: por qué las consignas de definir o resumir dejaron de mostrar aprendizaje.",
              "Qué tiene un buen caso: datos concretos, una tensión y una decisión fundamentada.",
              "Del caso a la consigna: situarlo con datos y situaciones de la cursada.",
              "La IA como diseñadora: variantes, respuestas débiles anticipadas y ambigüedades.",
              "La prueba: pedirle a una IA que lo resuelva y evaluar esa respuesta con tus criterios.",
              "Evidencias de proceso y la regla de uso de IA dentro de la consigna."
            ]
        },
        {
          kind: "infografia",
            title: "Mapa del módulo",
            intro: "Las piezas de una evaluación sumativa basada en casos.",
            map: {
              center: "Casos que piden pensar",
              branches: [
                {
                  title: "Un buen caso",
                  items: [
                    "Datos concretos",
                    "Una tensión o dilema",
                    "Una decisión fundamentada"
                  ]
                },
                {
                  title: "Situarlo",
                  items: [
                    "Datos y situaciones de tu cursada",
                    "Conceptos en juego sin nombrarlos",
                    "Variantes por grupo"
                  ]
                },
                {
                  title: "Probarlo con IA",
                  items: [
                    "Pedir que lo resuelva",
                    "Aplicar tus criterios a esa respuesta",
                    "Si aprueba fácil, ajustar"
                  ]
                },
                {
                  title: "Evidencias de proceso",
                  items: [
                    "Borradores y notas de análisis",
                    "Defensa oral breve",
                    "Regla de uso de IA y declaración"
                  ]
                }
              ]
            }
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Orientaciones internacionales sobre IA generativa en educación.",
          items: [
            {
              title: "Guía para el uso de IA generativa en educación e investigación",
              url: "https://unesdoc.unesco.org/ark:/48223/pf0000389227",
              source: "UNESCO",
              kind: "guía",
              note: "Recomendaciones para instituciones y docentes, incluida la revisión de la evaluación.",
            },
            {
              title: "Cómo citar la IA generativa en estilo APA",
              url: "https://apastyle.apa.org/blog/cite-generative-ai-references",
              source: "APA Style",
              kind: "guía",
              note: "Útil para pedir que los estudiantes declaren el uso de IA de forma consistente.",
              lang: "en",
            },
          ],
        },
        {
          kind: "practica",
          title: "Tu caso evaluativo",
          intro: "Segunda pieza del entregable: un caso sumativo situado, probado con IA.",
          steps: [
            "Elegí los conceptos de una unidad que querés evaluar.",
            "Usá la consigna de abajo para generar un primer caso y dos variantes.",
            "Situá el caso con datos o situaciones de tu cursada.",
            "Pedile a la IA que lo resuelva y evaluá esa respuesta con tus criterios.",
            "Si la respuesta aprueba fácilmente, agregá proceso, datos o una defensa oral.",
          ],
          prompt: `Soy docente de [materia] en [nivel]. Quiero evaluar si mis estudiantes pueden aplicar [conceptos] de la unidad [nombre].
Diseñá un caso evaluativo con: situación con datos concretos (incluí un dato irrelevante), rol del estudiante, tarea que pida una decisión fundamentada, una restricción realista y la evidencia de proceso que debe entregar.
No nombres los conceptos en la consigna.
Después, generá dos variantes del caso con datos distintos y la misma dificultad.`,
          checklist: [
            "El caso pide una decisión, no una definición.",
            "Tiene datos situados en tu cursada o tu región.",
            "Incluye al menos una evidencia de proceso.",
            "Aclara qué uso de IA está permitido y cómo declararlo.",
            "Una respuesta generada solo con IA no alcanza para aprobar.",
          ],
          entrega: {
            title: "Tu caso evaluativo",
            ask: "Pegá el caso final y su consigna. Contá qué respondió la IA al resolverlo, cómo la evaluaste con tus criterios y qué agregaste (datos, proceso o defensa oral) para que exija elaboración propia. Incluí la regla de uso de IA.",
            maxWords: 550
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Qué diferencia a un caso de una pregunta de definición?", back: "Presenta una situación con datos y pide una decisión fundamentada." },
            { front: "Nombrá tres rasgos de un buen caso.", back: "Datos concretos, una tensión, una decisión fundamentada (también: conceptos sin nombrarlos y situado)." },
            { front: "¿Qué es una evidencia de proceso?", back: "Borradores, notas de análisis, defensa oral o reflexión que muestran cómo se llegó al producto." },
            { front: "¿Qué hacés antes de usar un caso?", back: "Pedirle a una IA que lo resuelva y aplicar tu rúbrica a esa respuesta." },
            { front: "¿Para qué sirve la IA al diseñar casos?", back: "Para generar variantes, anticipar respuestas débiles y revisar ambigüedades." },
          ],
        },
      ],
      bibliografia: [
        "Miao, F., & Holmes, W. (2024). *Guía para el uso de IA generativa en educación e investigación*. UNESCO. [https://unesdoc.unesco.org/ark:/48223/pf0000389227](https://unesdoc.unesco.org/ark:/48223/pf0000389227)",
        "McAdoo, T., Denneny, S., & Lee, C. (2025, 9 de septiembre). *Citing generative AI in APA Style: Part 1—Reference formats*. APA Style Blog. [https://apastyle.apa.org/blog/cite-generative-ai-references](https://apastyle.apa.org/blog/cite-generative-ai-references)"
      ],
      quiz: [
        {
          prompt: "¿Cuál es la consigna más difícil de resolver solo con IA?",
          options: ["Definí abandono escolar según tres autores de la bibliografía y compará sus enfoques", "Resumí el capítulo 3 en una página y elaborá un esquema de sus ideas principales", "Con la asistencia de nuestra escuela, elegí una intervención y defendela en clase", "Enumerá tres autores que estudian la retención y resumí la teoría de cada uno"],
          correct: 2,
          explanation: "Situada, con decisión y defensa oral.",
        },
        {
          prompt: "¿Por qué incluir un dato irrelevante en el caso?",
          options: ["Para que la IA no pueda resolverlo aunque tenga el caso completo", "Porque en la realidad hay que seleccionar qué información importa", "Para que el caso parezca más largo y difícil", "No conviene: confunde al estudiante y le quita validez a la evaluación"],
          correct: 1,
          explanation: "Seleccionar la información pertinente es parte de la competencia.",
        },
        {
          prompt: "Una IA resuelve tu caso y la respuesta aprueba con tu rúbrica. ¿Qué hacés?",
          options: ["Lo usás igual, porque la rúbrica ya está bien definida", "Rediseñás: agregás datos situados, proceso o una instancia oral", "Prohibís la IA en la consigna y pedís una declaración firmada", "Subís la nota mínima de aprobación para compensar"],
          correct: 1,
          explanation: "Rediseñar es más efectivo que prohibir.",
        },
        {
          prompt: "¿Qué debe aclarar la consigna sobre la IA?",
          options: ["Nada: cada estudiante decide cómo la usa", "Qué uso está permitido y cómo declararlo", "Que está prohibida siempre, en cualquier tarea", "Qué herramienta de pago conviene usar en la materia"],
          correct: 1,
          explanation: "La transparencia evita malentendidos y permite evaluar con justicia.",
        },
        {
          prompt: "¿Qué tarea de diseño hace muy bien la IA?",
          options: ["Decidir la nota final de cada estudiante según la rúbrica", "Generar variantes del mismo caso con distintos datos", "Conocer a tus estudiantes y adaptar el caso a cada uno", "Validar sola que el caso evalúa lo que se propone"],
          correct: 1,
          explanation: "Las variantes cuestan mucho a mano y la IA las produce rápido.",
        },
      ],
    },

    // ───────────────────────── MÓDULO 3 ─────────────────────────
    {
      title: "Matrices de rúbricas",
      goal: "Construir rúbricas analíticas alineadas con los objetivos, calibrarlas con ejemplos y usarlas para evaluar y autoevaluar.",
      steps: [
        {
          kind: "lectura",
          title: "Rúbricas que orientan y evalúan",
          body: `Una **rúbrica** es una matriz que cruza **criterios** (qué se evalúa) con **niveles de logro** (qué tan bien) y describe en cada celda cómo se ve ese nivel. Bien construida, sirve para tres cosas a la vez: evaluar con más consistencia, dar devolución y que los estudiantes sepan qué se espera **antes** de empezar.

:::dato Qué dice la investigación
Un metaanálisis de 2023 encontró un efecto moderado y positivo de las rúbricas sobre el desempeño académico. Rinden más cuando son analíticas, específicas de la tarea y acompañadas de ejemplos, y cuando los estudiantes las usan para revisar su propio trabajo antes de entregar.
:::

## Analítica u holística

| | Analítica | Holística |
|---|---|---|
| Qué es | Un puntaje por criterio | Un juicio global |
| Ventaja | Devolución detallada | Rapidez |
| Cuándo | Trabajos complejos y formativos | Muchas entregas breves |

## Cómo construir una rúbrica analítica

1. **Partí del objetivo**: qué aprendizaje tiene que mostrar el trabajo.
2. **Elegí 3 a 5 criterios** distintos entre sí, sin superposiciones (por ejemplo, no «argumentación» y «calidad de los argumentos»).
3. **Definí 3 o 4 niveles** con nombres descriptivos: inicial, en desarrollo, logrado, destacado.
4. **Escribí descriptores observables**: qué se ve en el trabajo. Evitá adjetivos vagos («adecuado», «bueno», «pobre»).
5. **Calibrá**: aplicá la rúbrica a 3 trabajos reales (anonimizados) o de ejemplo. Si dudás entre dos niveles, el descriptor necesita precisión.

:::ejemplo Descriptor vago y descriptor observable
**Vago**: «Usa adecuadamente la bibliografía».
**Observable**: «Relaciona al menos dos autores de la unidad con datos del caso y señala una diferencia entre ellos».
:::

## Dónde ayuda la IA

- Proponer un primer borrador de la matriz a partir de tu objetivo y tu consigna.
- **Detectar descriptores vagos** y proponer versiones observables.
- Verificar que los niveles **progresen** de forma coherente (que cada nivel incluya más que el anterior en calidad, no solo en cantidad).
- Generar **ejemplos de trabajos** de distintos niveles para calibrar o para mostrar a los estudiantes.
- Redactar una **versión para estudiantes** en lenguaje claro, en forma de lista de autoevaluación.

:::atencion Corrección automática
Usar la IA para **calificar** trabajos reales exige mucho cuidado: puede ser inconsistente, puede tener sesgos y los datos de estudiantes no deben salir de los sistemas institucionales. En este curso la usamos para **diseñar y calibrar** la rúbrica. La evaluación sigue siendo docente.
:::

:::pasos De la conversación a una rúbrica en tabla
1. Pegá en la IA tu objetivo, la consigna y los criterios que ya tenés. Pedí la matriz como **tabla**, con criterios en filas y niveles en columnas.
2. Pedí una segunda pasada: que marque los descriptores vagos y proponga versiones observables.
3. Copiá la tabla de la respuesta y pegala en un documento o en Hojas de cálculo de Google: se pega con sus filas y columnas.
4. Ajustá los descriptores con tu criterio y probá la rúbrica con dos trabajos anonimizados de distinto nivel.
5. Pedí la versión para estudiantes como lista de autoevaluación y sumala a la consigna.

Si no lo encontrás:
- [Centro de ayuda de Claude](https://support.claude.com) (en inglés)
- Pedile a la misma IA: «¿Dónde está la opción X en la versión actual de esta aplicación?». Si la respuesta no coincide con lo que ves, la guía oficial manda.
:::

:::idea Para seguir aprendiendo
Una vez que tu rúbrica está calibrada, se puede convertir en una herramienta interactiva que calcula la nota y arma la devolución, o en una autoevaluación para estudiantes. Eso lo trabajamos con artefactos en el curso **Claude para Docencia e Investigación**.
:::`,
        },
        {
          kind: "esquema",
          title: "Anatomía de una rúbrica analítica",
          intro: "De lo general a lo observable.",
          diagram: {
            type: "capas",
            layers: [
              { title: "Objetivo", text: "Qué aprendizaje tiene que mostrar el trabajo." },
              { title: "Criterios", text: "De 3 a 5 dimensiones distintas, sin superposición." },
              { title: "Niveles", text: "De 3 a 4 niveles con nombres descriptivos." },
              { title: "Descriptores", text: "Lo que se ve en el trabajo, sin adjetivos vagos." },
              { title: "Calibración", text: "Prueba con trabajos reales o de ejemplo y ajuste." },
            ],
          },
        },
        {
          kind: "audiovisual",
            format: "video",
            title: "Video: de la rúbrica vaga a la rúbrica observable",
            minutes: 6,
            script: [
              "Apertura: qué es una rúbrica analítica y qué dice la investigación sobre su uso.",
              "Alinear criterios con los objetivos de la tarea, sin superposiciones.",
              "Del adjetivo vago al descriptor observable, con dos ejemplos.",
              "Calibrar: aplicar la rúbrica a dos ejemplos de distinta calidad y ajustar donde hubo duda.",
              "La versión para estudiantes como lista de autoevaluación, compartida antes de la tarea.",
              "Cierre: la IA ayuda a diseñar y calibrar, pero la evaluación sigue siendo docente."
            ]
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Investigación sobre el uso de rúbricas.",
          items: [
            {
              title: "Efectos de las rúbricas en el aprendizaje: metaanálisis (2023)",
              url: "https://doi.org/10.1007/s10648-023-09823-4",
              source: "Educational Psychology Review",
              kind: "investigación",
              note: "Encuentra un efecto moderado y positivo de las rúbricas sobre el desempeño académico. De acceso abierto.",
              lang: "en",
            },
            {
              title: "Modelos de devolución: hacia un modelo integrador (2022)",
              url: "https://doi.org/10.1016/j.edurev.2021.100416",
              source: "Educational Research Review",
              kind: "investigación",
              note: "Compara catorce modelos de devolución y propone cinco elementos a cuidar: mensaje, implementación, estudiante, contexto y agentes. De acceso abierto.",
              lang: "en",
            },
          ],
        },
        {
          kind: "practica",
          title: "La rúbrica de tu caso",
          intro: "Tercera pieza del entregable: la rúbrica analítica del caso del módulo 2, calibrada.",
          steps: [
            "Usá la consigna de abajo con el caso que diseñaste en el módulo 2.",
            "Revisá que los criterios no se superpongan y que los niveles progresen.",
            "Pedile a la IA dos respuestas de ejemplo (una floja y una muy buena) y aplicá la rúbrica.",
            "Ajustá los descriptores donde dudaste.",
            "Generá la versión para estudiantes como lista de autoevaluación.",
          ],
          prompt: `Te paso un caso evaluativo y su objetivo: [pegar].
Construí una rúbrica analítica con 4 criterios y 4 niveles (inicial, en desarrollo, logrado, destacado), en formato tabla.
Reglas: los criterios no se superponen. Cada descriptor describe algo observable en el trabajo. Evitá adjetivos como «adecuado», «bueno» o «correcto». Cada nivel muestra más calidad que el anterior, no solo más cantidad.
Al final, señalá el descriptor que te parezca más difícil de aplicar y por qué.`,
          checklist: [
            "Los criterios se desprenden del objetivo.",
            "No hay adjetivos vagos en los descriptores.",
            "La rúbrica se probó con al menos dos ejemplos.",
            "Hay una versión en lenguaje claro para estudiantes.",
          ],
          entrega: {
            title: "La rúbrica de tu caso",
            ask: "Pegá tu rúbrica (criterios, niveles y descriptores, en texto o tabla simple), contá qué descriptor ajustaste después de calibrarla con los dos ejemplos y pegá la versión para estudiantes.",
            maxWords: 600
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Qué cruza una rúbrica?", back: "Criterios (qué se evalúa) con niveles de logro (qué tan bien)." },
            { front: "¿Cuándo conviene una rúbrica analítica?", back: "En trabajos complejos y formativos, porque da devolución por criterio." },
            { front: "¿Qué es un descriptor observable?", back: "Uno que describe lo que se ve en el trabajo, sin adjetivos vagos." },
            { front: "¿Qué es calibrar una rúbrica?", back: "Aplicarla a trabajos reales o de ejemplo y ajustar donde hay dudas." },
            { front: "¿Qué encontró un metaanálisis reciente sobre rúbricas?", back: "Un efecto moderado y positivo sobre el desempeño académico." },
          ],
        },
      ],
      bibliografia: [
        "Panadero, E., & Lipnevich, A. A. (2022). A review of feedback models and typologies: Towards an integrative model of feedback elements. *Educational Research Review, 35*, 100416. [https://doi.org/10.1016/j.edurev.2021.100416](https://doi.org/10.1016/j.edurev.2021.100416)",
        "Panadero, E., Jonsson, A., Pinedo, L., & Fernández-Castilla, B. (2023). Effects of rubrics on academic performance, self-regulated learning, and self-efficacy: A meta-analytic review. *Educational Psychology Review, 35*(4), 113. [https://doi.org/10.1007/s10648-023-09823-4](https://doi.org/10.1007/s10648-023-09823-4)",
      ],
      quiz: [
        {
          prompt: "¿Cuál es un descriptor observable?",
          options: ["«Presenta una argumentación muy buena, sólida, clara y bien desarrollada»", "«Argumenta de manera adecuada y pertinente según lo esperado para el nivel»", "«Sostiene su decisión con dos datos del caso y un concepto de la unidad»", "«Realiza un excelente trabajo de análisis y demuestra un gran compromiso»"],
          correct: 2,
          explanation: "Describe algo que se puede verificar en el trabajo.",
        },
        {
          prompt: "Tenés los criterios «argumentación» y «calidad de los argumentos». ¿Cuál es el problema?",
          options: ["Ninguno: evalúan aspectos distintos", "Se superponen y evalúan lo mismo dos veces", "Son demasiado específicos para una rúbrica", "Les faltan niveles de desempeño intermedios"],
          correct: 1,
          explanation: "Los criterios tienen que ser distintos entre sí.",
        },
        {
          prompt: "Al calibrar, dudás entre dos niveles para un trabajo. ¿Qué indica?",
          options: ["Que el trabajo está mal resuelto y conviene desaprobarlo", "Que el descriptor de ese criterio necesita más precisión", "Que hay que sacar ese criterio de la rúbrica", "Nada: siempre hay casos que quedan en el medio de dos niveles"],
          correct: 1,
          explanation: "La duda señala un descriptor ambiguo.",
        },
        {
          prompt: "¿Qué uso de la IA es más apropiado en este módulo?",
          options: ["Calificar trabajos reales con nombre", "Diseñar y calibrar la rúbrica con ejemplos", "Reemplazar la devolución docente por comentarios automáticos", "Publicar las notas en el aula virtual con la rúbrica aplicada"],
          correct: 1,
          explanation: "Diseño y calibración, con la evaluación en manos docentes.",
        },
        {
          prompt: "¿Para qué sirve la versión para estudiantes de la rúbrica?",
          options: ["Para que sepan qué se espera y se autoevalúen", "Para reemplazar la consigna y ahorrar explicaciones", "Para no tener que corregir cada trabajo con detalle", "Para ocultar los pesos y que nadie calcule su nota"],
          correct: 0,
          explanation: "Favorece la autorregulación antes de la entrega.",
        },
      ],
    },

    // ───────────────────────── MÓDULO 4 ─────────────────────────
    {
      title: "Seguimiento del avance",
      goal: "Organizar un registro de seguimiento simple, con señales de alerta temprana e intervenciones definidas de antemano.",
      steps: [
        {
          kind: "lectura",
          title: "Ver a tiempo quién necesita ayuda",
          body: `El **seguimiento del avance** consiste en registrar de forma sistemática cómo avanza cada estudiante, para intervenir antes de que sea tarde. En los primeros años de una carrera, unas pocas semanas sin asistir o sin entregar pueden anticipar un abandono temprano.

## Indicadores simples, registrados siempre

No hace falta un sistema complejo. Un registro útil tiene pocas columnas que se completan siempre:

| Indicador | Qué registrar | Señal de alerta |
|---|---|---|
| Asistencia | Presente, ausente o conexión al aula virtual | Dos ausencias seguidas |
| Entregas | Entregó, entregó tarde, no entregó | Una entrega sin presentar |
| Momentos formativos | Resultado de tickets y preguntas bisagra | Dos resultados bajos seguidos |
| Participación | Participó en foro o clase | Sin participación en dos semanas |

:::idea Definí la alerta antes de ver los datos
Decidí de antemano qué combinación de señales dispara una acción (por ejemplo: dos ausencias **o** una entrega faltante). Así evitás sesgos y no dependés de la memoria.
:::

## Del dato a la acción

Una alerta solo sirve si tiene una **intervención** asociada:

1. **Contacto personal**: un mensaje breve, cálido y concreto («Vimos que no entregaste el trabajo 2. ¿Necesitás ayuda o más tiempo?»).
2. **Tutoría o espacio de consulta**: una instancia para retomar.
3. **Derivación**: al equipo de orientación o bienestar estudiantil si el problema excede la materia.

Registrá también **qué hiciste** y qué pasó después: es la base para saber qué funciona.

## Dónde ayuda la IA

- Diseñar la **estructura** de la planilla y las fórmulas que marcan alertas automáticamente.
- Redactar **mensajes de contacto** en distintos tonos para que los adaptes.
- Resumir tendencias de un grupo a partir de datos **agregados y anónimos** («el 30% no entregó el trabajo 2»).

:::atencion Datos personales
El registro de seguimiento contiene datos personales y debe quedar en los sistemas que tu institución habilita (por ejemplo, la planilla institucional). No lo subas a herramientas de IA. Si necesitás ayuda con fórmulas, usá una planilla de ejemplo con datos inventados. La Ley 25.326 regula el tratamiento de datos personales en Argentina.
:::

## Cuidado con las etiquetas

Una alerta indica que **algo** está pasando, no **quién es** un estudiante. Evitá rótulos como «estudiante en riesgo» en comunicaciones o reuniones: hablá de situaciones («tiene dos entregas pendientes») y no de personas.

Para quien quiera ir más allá, el curso **Indicadores Académicos y Tableros de Control con Power BI** muestra cómo llevar estos datos a un tablero institucional.

:::pasos Armar el registro con alertas en Hojas de cálculo de Google
1. En la fila 1, escribí los encabezados: Estudiante (código), Asistencia 1, Asistencia 2, Entrega 1 y las demás columnas que vayas a registrar.
2. Para cargar siempre igual, seleccioná una columna y elegí **Insertar** › **Desplegable** con las opciones P y A (o Entregó, Tarde, No entregó).
3. Para marcar alertas, seleccioná las filas de datos y entrá en **Formato** › **Formato condicional**.
4. En el panel de la derecha, elegí **La fórmula personalizada es** y escribí la regla de tu alerta. Por ejemplo, dos ausencias: =CONTAR.SI($B2:$C2;"A")>=2 (si tu hoja usa coma como separador, reemplazá el punto y coma por coma).
5. Elegí un color de relleno suave y tocá **Listo**. Probalo con datos inventados antes de cargar los reales.
6. Si una fórmula no te sale, describí tus columnas a la IA con datos inventados y pedile la regla.

Si no lo encontrás:
- [Guía oficial: reglas de formato condicional](https://support.google.com/docs/answer/78413?hl=es-419)
- También podés pedirle ayuda a Gemini desde el panel lateral de Hojas de cálculo, si tu cuenta lo tiene.
- Pedile a la misma IA: «¿Dónde está la opción X en la versión actual de esta aplicación?». Si la respuesta no coincide con lo que ves, la guía oficial manda.
:::`,
        },
        {
          kind: "esquema",
          title: "Ciclo de seguimiento",
          intro: "Un ciclo semanal breve, sostenido durante toda la cursada.",
          diagram: {
            type: "ciclo",
            center: "Seguimiento semanal",
            steps: [
              { title: "Registrar", text: "Asistencia, entregas y resultados formativos." },
              { title: "Detectar", text: "Alertas según reglas definidas de antemano." },
              { title: "Intervenir", text: "Contacto, tutoría o derivación." },
              { title: "Revisar", text: "Qué pasó después y qué ajustar." },
            ],
          },
        },
        {
          kind: "audiovisual",
            format: "podcast",
            title: "Podcast: una planilla de seguimiento que avisa a tiempo",
            minutes: 8,
            script: [
              "Apertura: para qué sirve el seguimiento del avance y por qué importa el primer tramo de la cursada.",
              "Indicadores simples, registrados siempre: asistencia, entregas y participación.",
              "Definir la regla de alerta antes de mirar los datos.",
              "Del dato a la acción: una intervención definida para cada alerta.",
              "Dónde ayuda la IA: fórmulas de alerta y mensajes de contacto, con datos ficticios.",
              "Cuidado con las etiquetas: la alerta describe una situación, no a una persona."
            ]
        },
        {
          kind: "infografia",
            title: "Mapa del módulo",
            intro: "El seguimiento del avance, del registro a la intervención.",
            map: {
              center: "Seguimiento que llega a tiempo",
              branches: [
                {
                  title: "Indicadores",
                  items: [
                    "3 o 4, simples",
                    "Registrados siempre",
                    "Asistencia, entregas, participación"
                  ]
                },
                {
                  title: "Alertas",
                  items: [
                    "Regla definida de antemano",
                    "Fórmula en la planilla",
                    "Formato condicional"
                  ]
                },
                {
                  title: "Intervenciones",
                  items: [
                    "Contacto personal",
                    "Tutoría o consulta",
                    "Derivación"
                  ]
                },
                {
                  title: "Cuidados",
                  items: [
                    "Datos reales en sistemas institucionales",
                    "Nada de datos reales en la IA",
                    "Describir situaciones, no rotular personas"
                  ]
                }
              ]
            }
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Investigación reciente sobre abandono y alerta temprana y el marco legal de protección de datos.",
          items: [
            {
              title: "Abandono en la educación superior en línea: revisión sistemática (2024)",
              url: "https://doi.org/10.1186/s41239-024-00450-9",
              source: "International Journal of Educational Technology in Higher Education",
              kind: "investigación",
              note: "Revisa 110 estudios sobre los factores que aumentan el riesgo de abandono en carreras y cursos en línea. De acceso abierto.",
              lang: "en",
            },
            {
              title: "Analíticas de aprendizaje y sistemas de alerta temprana (2024)",
              url: "https://doi.org/10.3390/educsci14020176",
              source: "Education Sciences",
              kind: "investigación",
              note: "Revisión sistemática sobre cómo los datos de cursada ayudan a intervenir a tiempo y a mejorar la devolución. De acceso abierto.",
              lang: "en",
            },
            {
              title: "Ley 25.326 de Protección de los Datos Personales",
              url: "https://servicios.infoleg.gob.ar/infolegInternet/anexos/60000-64999/64790/texact.htm",
              source: "InfoLEG, Ministerio de Justicia",
              kind: "documentación",
              note: "Texto actualizado de la ley que regula el tratamiento de datos personales en Argentina.",
            },
          ],
        },
        {
          kind: "practica",
          title: "Tu sistema de seguimiento",
          intro: "Cuarta pieza del entregable: un registro de seguimiento con alertas e intervenciones definidas.",
          steps: [
            "Definí 3 o 4 indicadores y la regla que dispara una alerta.",
            "Armá una planilla de ejemplo con 10 estudiantes ficticios.",
            "Usá la consigna de abajo para obtener las fórmulas de alerta y aplicalas.",
            "Escribí la intervención asociada a cada alerta y un mensaje modelo de contacto.",
          ],
          prompt: `Estoy armando una planilla de seguimiento en [Google Sheets o Excel] con estas columnas: Estudiante (código), Asistencia semana 1 a 8 (P o A), Trabajo 1, Trabajo 2 (Entregado, Tarde o No).
Escribí una fórmula para una columna «Alerta» que muestre SÍ cuando haya dos ausencias seguidas en cualquier momento o algún trabajo «No».
Explicá la fórmula paso a paso y cómo aplicar formato condicional para resaltar las filas con alerta.
Uso datos ficticios: no te voy a pasar datos reales.`,
          checklist: [
            "La regla de alerta está escrita antes de ver los datos.",
            "La planilla marca las alertas sola.",
            "Cada alerta tiene una intervención asociada.",
            "El mensaje de contacto es breve, cálido y concreto.",
            "Los datos reales quedan en los sistemas institucionales.",
          ],
          entrega: {
            title: "Tu sistema de seguimiento",
            ask: "Describí tus indicadores y la regla que dispara cada alerta, la fórmula que usaste en la planilla (con datos ficticios), la intervención asociada a cada alerta y el mensaje modelo de contacto.",
            maxWords: 500
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Para qué sirve el seguimiento del avance?", back: "Para detectar a tiempo a quien necesita ayuda e intervenir antes del abandono." },
            { front: "¿Por qué definir la alerta antes de mirar los datos?", back: "Para evitar sesgos y no depender de la memoria." },
            { front: "Nombrá tres tipos de intervención.", back: "Contacto personal, tutoría o espacio de consulta, derivación." },
            { front: "¿Dónde deben quedar los datos reales de seguimiento?", back: "En los sistemas habilitados por la institución, no en herramientas de IA." },
            { front: "¿Por qué evitar el rótulo «estudiante en riesgo»?", back: "Porque la alerta describe una situación, no a una persona." },
          ],
        },
      ],
      bibliografia: [
        "Ley 25.326 de Protección de los Datos Personales. (2000). Boletín Oficial de la República Argentina. [https://servicios.infoleg.gob.ar/infolegInternet/anexos/60000-64999/64790/texact.htm](https://servicios.infoleg.gob.ar/infolegInternet/anexos/60000-64999/64790/texact.htm)",
        "Rahmani, A. M., Groot, W., & Rahmani, H. (2024). Dropout in online higher education: A systematic literature review. *International Journal of Educational Technology in Higher Education, 21*, 19. [https://doi.org/10.1186/s41239-024-00450-9](https://doi.org/10.1186/s41239-024-00450-9)",
        "Sharif, H., & Atif, A. (2024). The evolving classroom: How learning analytics is shaping the future of education and feedback mechanisms. *Education Sciences, 14*(2), 176. [https://doi.org/10.3390/educsci14020176](https://doi.org/10.3390/educsci14020176)",
      ],
      quiz: [
        {
          prompt: "¿Qué regla de alerta está bien definida?",
          options: ["«Cuando parezca desmotivado o participe poco en clase»", "«Dos ausencias seguidas o una entrega faltante»", "«Cuando el equipo lo considere necesario»", "«Al final del cuatrimestre»"],
          correct: 1,
          explanation: "Es observable y se define antes de ver los datos.",
        },
        {
          prompt: "Detectás una alerta. ¿Qué es lo más efectivo?",
          options: ["Esperar al parcial para confirmar si es un problema real", "Un contacto personal breve, cálido y con una propuesta concreta", "Anunciarlo en clase para que el grupo tome conciencia", "Mandar un aviso formal automático desde el sistema"],
          correct: 1,
          explanation: "Una intervención temprana y personal ayuda a retomar.",
        },
        {
          prompt: "Necesitás ayuda con las fórmulas de la planilla. ¿Qué le pasás a la IA?",
          options: ["La planilla real con nombres, para que entienda bien el caso", "Una planilla de ejemplo con la misma estructura y datos ficticios", "La planilla real, sin los documentos de identidad", "Una captura de pantalla de la planilla real completa"],
          correct: 1,
          explanation: "Las fórmulas se diseñan igual con datos inventados.",
        },
        {
          prompt: "¿Por qué registrar qué intervención hiciste y qué pasó?",
          options: ["Porque lo exige la burocracia de la institución", "Para saber qué funciona y mejorar las próximas", "Para sancionar a quienes no respondieron al contacto", "No hace falta: lo importante es intervenir"],
          correct: 1,
          explanation: "El registro de intervenciones permite aprender del propio sistema.",
        },
        {
          prompt: "¿Qué frase es más adecuada en una reunión de equipo?",
          options: ["«Es un estudiante en riesgo»", "«Tiene dos entregas pendientes desde abril»", "«No va a terminar la cursada, ya se nota»", "«Es un caso perdido, no hay mucho que hacer»"],
          correct: 1,
          explanation: "Describe la situación, no etiqueta a la persona.",
        },
      ],
    },
  ],
  deliverable: {
    title: "Plan de evaluación y seguimiento de una unidad",
    description: "Un plan completo para evaluar y acompañar una unidad de tu materia, listo para aplicar.",
    steps: [
      "Tres momentos formativos con fecha (pregunta bisagra y ticket de salida) (módulo 1).",
      "Un caso evaluativo situado, con evidencia de proceso y regla de uso de IA (módulo 2).",
      "La rúbrica analítica calibrada y su versión para estudiantes (módulo 3).",
      "La planilla de seguimiento con alertas e intervenciones (módulo 4).",
      "Un párrafo sobre cómo se conectan las cuatro piezas en la cursada.",
    ],
    criteria: [
      "Los momentos formativos tienen devolución a tiempo.",
      "El caso pide decisiones fundamentadas y no se resuelve solo con IA.",
      "La rúbrica tiene descriptores observables y fue calibrada.",
      "El seguimiento tiene reglas de alerta e intervenciones definidas.",
      "No se usaron datos personales reales de estudiantes con herramientas de IA.",
    ],
    integracion: {
      ask: "Contá cómo se conectan las cuatro piezas a lo largo de la unidad: cuándo usás los momentos formativos, cuándo se resuelve el caso, cuándo compartís la rúbrica con tus estudiantes y cómo el seguimiento te avisa a quién acompañar.",
      maxWords: 300
    },
  },
  final: [
    {
      prompt: "¿Qué diferencia a la evaluación formativa de la sumativa?",
      options: ["La formativa no tiene criterios y la sumativa usa siempre una rúbrica", "La formativa orienta a tiempo y la sumativa certifica al final", "La sumativa es siempre oral y la formativa siempre escrita", "No hay diferencia: son dos nombres para la misma práctica"],
      correct: 1,
      explanation: "Distinto propósito y distinto momento.",
    },
    {
      prompt: "¿Qué pregunta de la devolución más se olvida?",
      options: ["¿Hacia dónde voy?", "¿Cómo voy?", "¿Qué sigue?", "¿Qué nota tengo?"],
      correct: 2,
      explanation: "La acción concreta para mejorar es la parte más útil y más olvidada.",
    },
    {
      prompt: "Según la investigación sobre devolución, ¿qué devolución tiene más efecto?",
      options: ["Elogios sobre la persona y su esfuerzo", "La nota con una comparación con el grupo", "Información sobre la tarea y el proceso", "Premios y sanciones según el resultado"],
      correct: 2,
      explanation: "La devolución informativa es la más efectiva.",
    },
    {
      prompt: "¿Qué rasgo hace a un caso evaluativo más robusto frente a la IA?",
      options: ["Que sea corto y se resuelva en poco tiempo, sin preparación previa", "Que use datos situados de la cursada y pida evidencias de proceso", "Que pida definiciones textuales de autores de la bibliografía", "Que no tenga criterios publicados para que no se pueda anticipar"],
      correct: 1,
      explanation: "La situación y el proceso muestran el aprendizaje propio.",
    },
    {
      prompt: "¿Cómo verificás si una consigna se puede delegar en la IA?",
      options: ["Preguntándole a un colega si cree que la IA podría resolverla", "Haciendo que una IA la resuelva y aplicando la rúbrica", "No se puede verificar: hay que confiar en el criterio docente", "Pasándola por un detector de textos generados con IA"],
      correct: 1,
      explanation: "Probarla es la forma más directa de saberlo.",
    },
    {
      prompt: "¿Cuántos criterios suele tener una rúbrica analítica manejable?",
      options: ["Uno solo", "De 3 a 5", "De 10 a 15", "Más de 20"],
      correct: 1,
      explanation: "Suficientes para dar devolución, sin superposiciones.",
    },
    {
      prompt: "¿Qué palabra conviene evitar en un descriptor de rúbrica?",
      options: ["«Relaciona»", "«Adecuado»", "«Identifica»", "«Compara»"],
      correct: 1,
      explanation: "«Adecuado» es vago: no dice qué se ve en el trabajo.",
    },
    {
      prompt: "¿Qué uso de la IA es más apropiado en relación con las rúbricas?",
      options: ["Calificar trabajos reales con nombre y apellido para ahorrar tiempo", "Diseñar, detectar descriptores vagos y generar ejemplos", "Decidir la aprobación de los casos que quedan en el límite", "Comunicar las notas a cada estudiante con la devolución"],
      correct: 1,
      explanation: "Diseño y calibración, con el juicio en manos docentes.",
    },
    {
      prompt: "¿Qué hace útil a una alerta de seguimiento?",
      options: ["Que se calcule automáticamente", "Que tenga una intervención asociada", "Que llegue a fin de año con todos los datos del curso", "Que la vea todo el curso para generar compromiso"],
      correct: 1,
      explanation: "Sin intervención, la alerta no cambia nada.",
    },
    {
      prompt: "¿Qué ley regula el tratamiento de datos personales en Argentina?",
      options: ["Ley 26.206", "Ley 24.521", "Ley 25.326", "Ley 27.275"],
      correct: 2,
      explanation: "La Ley 25.326 de Protección de los Datos Personales.",
    },
  ],
};

export default curso;
