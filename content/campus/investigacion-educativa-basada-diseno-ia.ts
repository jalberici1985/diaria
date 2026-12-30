import type { CourseContent } from "./types";

const CLAUDE_AYUDA = "https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects";
const GEMINI_AYUDA = "https://support.google.com/gemini/answer/14903178?hl=es-419";
const SCHOLAR_AYUDA = "https://scholar.google.com/intl/es/scholar/help.html";
const SHEETS_AYUDA = "https://support.google.com/docs/table/25273?hl=es-419";
const TINOCA = "https://doi.org/10.3390/educsci12060410";
const CELA = "https://doi.org/10.14742/ajet.10380";
const GUISASOLA = "https://doi.org/10.25267/Rev_Eureka_ensen_divulg_cienc.2024.v21.i2.2801";
const OCCELLI = "https://doi.org/10.59524/2344-9225.v26.n1.36551";
const MCKENNEY = "https://doi.org/10.4324/9781315105642";
const BERA = "https://www.bera.ac.uk/publication/ethical-guidelines-for-educational-research-fifth-edition-2024";
const UNESCO = "https://doi.org/10.54675/EWZM9535";
const PERKINS = "https://doi.org/10.37074/jalt.2024.7.1.22";
const WALTERS = "https://doi.org/10.1038/s41598-023-41032-5";
const LAU = "https://doi.org/10.1002/cesm.70050";

const curso: CourseContent = {
  slug: "investigacion-educativa-basada-diseno-ia",
  welcome:
    "Muchas mejoras de la enseñanza nacen de una idea que se prueba en el aula y se ajusta sobre la marcha. La investigación basada en diseño convierte ese recorrido en investigación: se parte de un problema real, se diseña una propuesta fundamentada, se la prueba en ciclos, se recogen datos y se extraen principios que otros pueden usar. En este curso vas a armar paso a paso un proyecto de investigación educativa con este enfoque, con la IA como asistente para buscar, ordenar y analizar. Cada decisión queda en tus manos.",
  outcomes: [
    "Explicar qué es la investigación basada en diseño y en qué se diferencia de otros enfoques.",
    "Formular un problema, una pregunta y objetivos de investigación a partir de una situación de enseñanza.",
    "Diseñar una intervención con conjeturas y principios de diseño para luego planificar sus ciclos.",
    "Elegir instrumentos de recolección de datos y resolver los cuidados éticos del proyecto.",
    "Analizar datos con apoyo de la IA verificando cada resultado y comunicar el proyecto.",
  ],
  herramientas: [
    { name: "Claude", url: "https://claude.ai", note: "Asistente de IA para ordenar ideas, revisar borradores y apoyar el análisis de datos." },
    { name: "Gemini", url: "https://gemini.google.com", note: "Asistente de IA de Google, otra opción para las mismas tareas." },
    { name: "Google Académico", url: "https://scholar.google.com", note: "Buscador de bibliografía académica para el estado de la cuestión." },
    { name: "Hojas de cálculo de Google", url: "https://sheets.google.com", note: "Para la matriz de antecedentes, el plan de ciclos y el registro de datos." },
  ],
  primerosPasos: `:::pasos Dejar listo el espacio de trabajo
1. Elegí un asistente de IA para el curso: **Claude** (claude.ai) o **Gemini** (gemini.google.com). Los planes gratuitos alcanzan.
2. Abrí una **hoja de cálculo** nueva con tu cuenta de Google: ahí vas a armar la matriz de antecedentes y el plan de ciclos.
3. Anotá en un documento una situación de tu enseñanza que te preocupe o que quieras mejorar, con el curso, el nivel y los estudiantes involucrados.
4. Averiguá si tu institución tiene un comité de ética o un procedimiento para aprobar proyectos de investigación.

Si no lo encontrás:
- [Guía oficial: proyectos en Claude](${CLAUDE_AYUDA}) (en inglés)
- [Ayuda oficial de Google Académico](${SCHOLAR_AYUDA})
- Si tu institución no tiene comité de ética, el módulo 3 explica cómo resolver igual el consentimiento y el cuidado de los datos.
:::`,
  modules: [
    // ───────────────────────── MÓDULO 1 ─────────────────────────
    {
      title: "La investigación basada en diseño y el problema de investigación",
      goal: "Reconocer las características de la investigación basada en diseño y formular el problema, la pregunta y los objetivos de tu proyecto.",
      steps: [
        {
          kind: "lectura",
          title: "Investigar mientras se mejora la enseñanza",
          body: `La **investigación basada en diseño** (en inglés, *design-based research* o *educational design research*) es un enfoque que estudia propuestas de enseñanza en su contexto real. Se diseña una intervención para resolver un problema concreto, se la prueba en el aula, se analizan los resultados y se la mejora en sucesivos **ciclos**. Al final quedan dos productos: una propuesta que funciona mejor y **principios de diseño** que sirven para otros contextos parecidos.

## Sus rasgos distintivos

- **Parte de un problema real** de la práctica, no de una pregunta de laboratorio.
- **Es iterativa**: la intervención se prueba, se revisa y se vuelve a probar.
- **Trabaja con quienes enseñan**: docentes e investigadores diseñan juntos y muchas veces son las mismas personas.
- **Usa métodos mixtos**: observación, entrevistas, producciones de los estudiantes, cuestionarios.
- **Produce teoría útil**: principios que explican por qué la propuesta funciona y en qué condiciones.

## Qué muestran las revisiones recientes

Una revisión sistemática de 2022 analizó 163 estudios publicados entre 2013 y 2020 y confirmó que el enfoque se consolidó en el campo educativo, sobre todo para integrar tecnologías y renovar propuestas de enseñanza. Otra revisión, de 2025, estudió 180 trabajos de educación superior publicados entre 2019 y 2023 y encontró que la mayoría se ubica en las ciencias sociales y jurídicas. Las dos señalan el mismo punto débil: muchos estudios no explicitan bien sus ciclos ni los principios que obtienen.

## En qué se diferencia de otros enfoques

| Enfoque | Qué busca | Cómo trabaja |
|---|---|---|
| Experimento | Comprobar si una intervención produce un efecto | Grupos comparables y variables controladas |
| Investigación-acción | Mejorar la propia práctica | Ciclos de planificación, acción, observación y reflexión |
| Investigación basada en diseño | Mejorar una propuesta y obtener principios transferibles | Ciclos de diseño y prueba, fundamentados en teoría |

:::idea Una diferencia central
La investigación-acción se concentra en el cambio de la práctica de quien investiga. La investigación basada en diseño suma un compromiso con la **teoría**: explicar por qué la propuesta funciona y dejar principios que otros puedan probar.
:::

## Del problema a la pregunta

Un proyecto empieza con una inquietud del aula («mis estudiantes no leen los textos antes de clase») y la convierte en un **problema de investigación**: qué pasa, a quiénes, en qué contexto y por qué importa. De ahí sale una **pregunta** que se puede responder con datos.

:::ejemplo De la inquietud a la pregunta
**Inquietud**: «Los estudiantes de primer año no comprenden los textos académicos».
**Problema**: estudiantes ingresantes de un profesorado tienen dificultades para identificar la tesis y los argumentos de textos académicos.
**Pregunta**: ¿qué características de una secuencia de lectura guiada con preguntas favorecen la identificación de la tesis y los argumentos en estudiantes ingresantes?
:::

La pregunta típica de este enfoque no pregunta solo «si funciona», sino **qué características** de la propuesta funcionan, **cómo** y **en qué condiciones**.

## El estado de la cuestión

Antes de diseñar hay que saber qué se investigó sobre el problema. La búsqueda se registra en una **matriz de antecedentes**: autor, año, contexto, intervención, resultados y aporte para tu proyecto.

## Dónde ayuda la IA

- **Reformular** la pregunta y detectar si es demasiado amplia o difícil de responder.
- **Sugerir** términos de búsqueda en castellano y en inglés.
- **Resumir** artículos que ya encontraste y verificaste.

:::atencion La IA inventa referencias
Un estudio de 2023 encontró que más de la mitad de las citas que daba una versión de ChatGPT eran inventadas y casi una de cada cinco en una versión más nueva. Otro estudio de 2025 mostró que una herramienta de búsqueda con IA todavía no encuentra todo lo que encuentra una búsqueda tradicional. Cada referencia se busca y se abre en Google Académico o en la revista antes de entrar a la matriz.
:::

:::pasos El problema y la pregunta con IA
1. En Claude, creá un **proyecto** para el curso (en la barra lateral, **Proyectos**). En Gemini, abrí una conversación nueva y usala solo para este curso.
2. En las **instrucciones del proyecto** escribí tu nivel educativo, tu asignatura y que vas a armar un proyecto de investigación basada en diseño.
3. Contá la inquietud de tu aula y pedí tres formulaciones posibles del problema y de la pregunta.
4. Elegí una y pedí términos de búsqueda en castellano y en inglés.
5. Buscá esos términos en **Google Académico**, abrí cada artículo y cargá en tu hoja de cálculo solo los que verificaste.

Si no lo encontrás:
- [Guía oficial: proyectos en Claude](${CLAUDE_AYUDA}) (en inglés)
- [Ayuda oficial de Google Académico](${SCHOLAR_AYUDA})
- Pedile a la misma IA: «¿Dónde está la opción X en la versión actual de esta aplicación?». Si la respuesta no coincide con lo que ves, la guía oficial manda.
:::

:::idea Para seguir aprendiendo
Si tu proyecto es parte de una tesis, el curso **Desarrollo de Tesis y Trabajos Finales con Soporte de IA** profundiza en la escritura de cada capítulo. Para la búsqueda y el orden de la bibliografía, el curso **IA para la Elaboración de Apuntes y la Gestión Bibliográfica**.
:::`,
        },
        {
          kind: "esquema",
          title: "Los ciclos de la investigación basada en diseño",
          intro: "Cada vuelta del ciclo mejora la propuesta y afina los principios de diseño.",
          diagram: {
            type: "ciclo",
            center: "Problema real del aula",
            steps: [
              { title: "Análisis", text: "Problema, contexto y estado de la cuestión." },
              { title: "Diseño", text: "Intervención fundamentada y conjeturas." },
              { title: "Prueba", text: "Implementación en el aula con recolección de datos." },
              { title: "Reflexión", text: "Análisis, ajustes y principios de diseño." },
            ],
          },
          caption: "Fases de un ciclo de investigación basada en diseño.",
        },
        {
          kind: "audiovisual",
          format: "video",
          title: "Video: investigar mientras se mejora la enseñanza",
          minutes: 5,
          script: [
            "Bienvenida al curso: qué vas a construir (un proyecto de investigación basada en diseño) y cómo está organizado el campus.",
            "Qué es la investigación basada en diseño y sus rasgos: problema real, ciclos, trabajo con docentes, métodos mixtos y principios.",
            "Qué muestran las revisiones de 2022 y 2025 con el punto débil que señalan.",
            "Diferencias con el experimento y con la investigación-acción.",
            "De la inquietud del aula a la pregunta de investigación, con un ejemplo.",
            "La IA para reformular y buscar. Por qué cada referencia se verifica.",
          ],
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Dos revisiones sistemáticas para conocer cómo se usa hoy el enfoque.",
          items: [
            {
              title: "Design-Based Research in the Educational Field: A Systematic Literature Review",
              url: TINOCA,
              source: "Education Sciences (2022)",
              kind: "investigación",
              note: "Revisión de 163 estudios con este enfoque, de libre acceso.",
              lang: "en",
            },
            {
              title: "Design-based research in higher education: A systematic literature review between 2019 and 2023",
              url: CELA,
              source: "Australasian Journal of Educational Technology (2025)",
              kind: "investigación",
              note: "Cómo se usa el enfoque en la universidad, con criterios de calidad y principios de diseño.",
              lang: "en",
            },
          ],
        },
        {
          kind: "practica",
          title: "El problema de tu proyecto",
          intro: "Primera pieza del entregable: el problema, la pregunta, los objetivos y los primeros antecedentes.",
          steps: [
            "Describí la situación de enseñanza que querés mejorar, con su contexto y sus destinatarios.",
            "Formulá el problema, la pregunta y un objetivo general con dos o tres específicos.",
            "Buscá al menos cinco antecedentes y cargalos en tu matriz, después de abrir y leer cada uno.",
            "Explicá por qué la investigación basada en diseño es el enfoque adecuado para tu pregunta.",
            "Usá la consigna de abajo para revisar la formulación.",
          ],
          prompt: `Soy docente de [asignatura] en [nivel e institución].
Quiero armar un proyecto de investigación basada en diseño sobre esta situación: [describí la inquietud].
1. Proponé tres formulaciones del problema y de la pregunta, centradas en qué características de una propuesta funcionan y en qué condiciones.
2. Para la que te parezca más investigable, sugerí un objetivo general y tres específicos.
3. Dame términos de búsqueda en castellano y en inglés.
No me des referencias bibliográficas: las busco yo.`,
          checklist: [
            "El problema dice qué pasa, a quiénes, en qué contexto y por qué importa.",
            "La pregunta pregunta por características, procesos o condiciones de una propuesta.",
            "Los objetivos se pueden alcanzar con los datos que vas a poder recoger.",
            "Cada antecedente de la matriz fue abierto y leído.",
          ],
          entrega: {
            title: "El problema de tu proyecto",
            ask: "Presentá la situación de enseñanza, el problema, la pregunta, los objetivos y al menos cinco antecedentes verificados, con una breve justificación de por qué elegís la investigación basada en diseño.",
            maxWords: 600,
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Qué dos productos deja la investigación basada en diseño?", back: "Una propuesta mejorada y principios de diseño transferibles." },
            { front: "¿Qué la diferencia de la investigación-acción?", back: "Su compromiso con la teoría: explicar por qué la propuesta funciona." },
            { front: "¿Qué pregunta típica plantea?", back: "Qué características de una propuesta funcionan, cómo y en qué condiciones." },
            { front: "¿Qué punto débil señalan las revisiones?", back: "Muchos estudios no explicitan sus ciclos ni sus principios." },
            { front: "¿Qué se hace con una referencia que propone la IA?", back: "Se busca y se abre antes de usarla: puede ser inventada." },
          ],
        },
      ],
      bibliografia: [
        `Cela-Ranilla, J. M., Esteve-Mon, F. M., & Sánchez-Caballé, A. (2025). Design-based research in higher education: A systematic literature review between 2019 and 2023. *Australasian Journal of Educational Technology, 41*(4). [${CELA}](${CELA})`,
        `Tinoca, L., Piedade, J., Santos, S., Pedro, A., & Gomes, S. (2022). Design-based research in the educational field: A systematic literature review. *Education Sciences, 12*(6), 410. [${TINOCA}](${TINOCA})`,
        `Walters, W. H., & Wilder, E. I. (2023). Fabrication and errors in the bibliographic citations generated by ChatGPT. *Scientific Reports, 13*, 14045. [${WALTERS}](${WALTERS})`,
        `Lau, O., & Golder, S. (2025). Comparison of Elicit AI and traditional literature searching in evidence syntheses using four case studies. *Cochrane Evidence Synthesis and Methods*. [${LAU}](${LAU})`,
      ],
      quiz: [
        {
          prompt: "¿Qué caracteriza a la investigación basada en diseño?",
          options: [
            "Estudia propuestas en el laboratorio con variables controladas",
            "Prueba y mejora una propuesta en ciclos dentro del contexto real",
            "Se limita a describir lo que pasa en el aula",
            "Solo usa cuestionarios",
          ],
          correct: 1,
          explanation: "Es iterativa y trabaja en el contexto real de enseñanza.",
        },
        {
          prompt: "¿Qué agrega este enfoque respecto de la investigación-acción?",
          options: ["Grupos de control", "Principios de diseño fundamentados en teoría", "Menos participación docente", "Un solo ciclo"],
          correct: 1,
          explanation: "Busca explicar por qué funciona la propuesta y dejar principios transferibles.",
        },
        {
          prompt: "¿Cuál de estas preguntas es más propia de la investigación basada en diseño?",
          options: [
            "¿Cuántos estudiantes aprueban la materia?",
            "¿Qué características de una secuencia de lectura guiada favorecen la comprensión y en qué condiciones?",
            "¿Les gusta a los estudiantes leer?",
            "¿Qué opinan los docentes de la lectura?",
          ],
          correct: 1,
          explanation: "Pregunta por características y condiciones de una propuesta.",
        },
        {
          prompt: "¿Qué punto débil señalan las revisiones sistemáticas recientes?",
          options: [
            "Que el enfoque no se usa en educación",
            "Que muchos estudios no explicitan sus ciclos ni sus principios",
            "Que solo se usa en primaria",
            "Que no admite datos cualitativos",
          ],
          correct: 1,
          explanation: "Por eso conviene documentar cada ciclo y cada principio.",
        },
        {
          prompt: "La IA te sugiere cinco artículos sobre tu tema. ¿Qué hacés?",
          options: [
            "Los cargás en la matriz",
            "Los buscás y los abrís antes de usarlos",
            "Los citás solo si tienen DOI",
            "Le pedís a la IA que confirme que existen",
          ],
          correct: 1,
          explanation: "Las IA generativas pueden inventar referencias con apariencia real.",
        },
      ],
    },

    // ───────────────────────── MÓDULO 2 ─────────────────────────
    {
      title: "Diseñar la intervención y sus principios",
      goal: "Diseñar una intervención fundamentada, explicitar sus conjeturas y principios de diseño y planificar los ciclos de prueba.",
      steps: [
        {
          kind: "lectura",
          title: "De la teoría a una propuesta que se puede probar",
          body: `En la investigación basada en diseño, la **intervención** es lo que se diseña y se prueba: una secuencia didáctica, un recurso, una forma de evaluar, una tutoría con IA, un taller. No se arma por intuición: se apoya en la teoría y en los antecedentes que reuniste en el módulo 1.

## Las conjeturas de diseño

Una **conjetura** es una hipótesis sobre cómo la intervención va a producir el aprendizaje buscado. Une tres elementos:

1. **Las características del diseño**: qué tiene la propuesta (tareas, materiales, roles, tiempos).
2. **Los procesos que se esperan**: qué hacen y qué piensan los estudiantes mientras trabajan.
3. **Los resultados**: qué aprendizajes deberían aparecer.

:::ejemplo Una conjetura
Si cada texto se acompaña de **tres preguntas guía** que piden identificar la tesis, un argumento y una objeción (**característica**), los estudiantes van a releer buscando la estructura del texto (**proceso**) y van a mejorar la identificación de la tesis y los argumentos (**resultado**).
:::

Escribir las conjeturas tiene una ventaja central: después se pueden **contrastar con los datos**. Si el resultado no aparece, se puede revisar en qué eslabón falló la cadena.

## Los principios de diseño

Los **principios de diseño** son la forma de comunicar lo aprendido para que otros lo usen. Suelen tener una estructura fija: «Para lograr **tal propósito** en **tal contexto**, conviene que la propuesta tenga **tal característica**, porque **tal razón teórica o empírica**». Al principio del proyecto son provisorios. Cada ciclo los confirma, los corrige o los descarta.

## Planificar los ciclos

| Ciclo | Propósito | Escala |
|---|---|---|
| 1 | Probar si la propuesta es viable | Un grupo chico o una clase |
| 2 | Ajustar y ver si produce los procesos esperados | Un curso completo |
| 3 | Ver si funciona en otro contexto | Otro curso, otro docente u otra institución |

No todos los proyectos llegan a tres ciclos. Para una convocatoria o un trabajo final, **dos ciclos** bien documentados ya permiten mostrar el aporte. Lo importante es que entre un ciclo y otro haya un análisis y una decisión registrada.

:::idea Los desafíos del enfoque
Un artículo de 2024 en castellano revisó las críticas más frecuentes: falta de rigor en el método, marcos teóricos débiles y dificultad para generalizar. La respuesta es la misma en los tres casos: explicitar la teoría que sostiene el diseño, documentar cada ciclo y formular principios claros.
:::

## Dónde ayuda la IA

- **Proponer variantes** de la intervención para que elijas.
- **Ordenar** la conjetura en la cadena característica, proceso y resultado.
- **Detectar** eslabones poco claros o resultados que no se podrán observar.
- **Preparar materiales** de la intervención, que después revisás.

:::atencion El diseño es tuyo
La IA no conoce a tus estudiantes ni tu institución. Sus propuestas son puntos de partida. La fundamentación de cada decisión tiene que salir de la teoría y de los antecedentes que leíste.
:::

:::pasos La conjetura de diseño con IA
1. Abrí el **proyecto** del curso en Claude (o la conversación del curso en Gemini), donde ya está tu problema.
2. Subí con el botón **+** tu matriz de antecedentes o pegá las ideas principales de cada uno.
3. Pedí dos o tres versiones de la intervención fundamentadas en esos antecedentes.
4. Elegí una y pedí que la ordene como conjetura: características, procesos y resultados.
5. Copiá la conjetura a tu documento y escribí al lado de cada elemento en qué antecedente o teoría se apoya.

Si no lo encontrás:
- [Guía oficial: proyectos en Claude](${CLAUDE_AYUDA}) (en inglés)
- [Guía oficial de Gemini: subir y analizar archivos](${GEMINI_AYUDA})
- Pedile a la misma IA: «¿Dónde está la opción X en la versión actual de esta aplicación?». Si la respuesta no coincide con lo que ves, la guía oficial manda.
:::`,
        },
        {
          kind: "presentacion",
          title: "Diseñar la intervención, paso a paso",
          intro: "Un recorrido visual por lo que leíste: de los antecedentes al plan de ciclos.",
          slides: [
            { tipo: "portada", titulo: "Diseñar la intervención", bajada: "Módulo 2 · Conjeturas y principios" },
            {
              tipo: "tarjetas",
              titulo: "Antes de diseñar",
              tarjetas: [
                { icono: "🧩", titulo: "Problema", texto: "Qué querés mejorar y en qué contexto" },
                { icono: "📚", titulo: "Antecedentes", texto: "Qué se sabe y qué funcionó en otros lugares" },
                { icono: "🎯", titulo: "Objetivos", texto: "Qué aprendizajes buscás" },
              ],
              nota: "El diseño se apoya en lo que ya se investigó.",
            },
            {
              tipo: "tarjetas",
              titulo: "La conjetura de diseño",
              tarjetas: [
                { icono: "🛠️", titulo: "Característica", texto: "Qué tiene la propuesta" },
                { icono: "🔄", titulo: "Proceso", texto: "Qué hacen y piensan los estudiantes" },
                { icono: "✅", titulo: "Resultado", texto: "Qué aprendizaje debería aparecer" },
              ],
            },
            {
              tipo: "comparacion",
              titulo: "Principios de diseño",
              izq: { titulo: "Vago", items: ["Usar preguntas en la lectura", "Sin contexto", "Sin razón"] },
              der: { titulo: "Claro", items: ["Para qué propósito", "En qué contexto", "Qué característica y por qué"] },
            },
            {
              tipo: "tabla",
              titulo: "Un plan de ciclos",
              columnas: ["Ciclo", "Propósito", "Escala"],
              filas: [
                ["1", "Viabilidad", "Un grupo chico"],
                ["2", "Ajuste y procesos", "Un curso"],
                ["3", "Otro contexto", "Otro curso o docente"],
              ],
              nota: "Dos ciclos bien documentados ya muestran el aporte.",
            },
            {
              tipo: "pedido",
              titulo: "Un pedido a la IA para la conjetura",
              fragmentos: [
                { texto: "Con mi problema y estos antecedentes,", etiqueta: "Material propio" },
                { texto: "proponé dos versiones de la intervención", etiqueta: "Tarea" },
                { texto: "ordenadas en característica, proceso y resultado.", etiqueta: "Formato" },
                { texto: "Señalá qué resultados no se podrían observar.", etiqueta: "Revisión" },
              ],
            },
            { tipo: "cierre", frase: "Una conjetura explícita se puede contrastar con los datos.", bajada: "Seguí con el esquema del módulo." },
          ],
        },
        {
          kind: "esquema",
          title: "La cadena de una conjetura",
          intro: "Cada eslabón se puede observar y contrastar con los datos.",
          diagram: {
            type: "proceso",
            steps: [
              { title: "Teoría y antecedentes", text: "Lo que fundamenta el diseño." },
              { title: "Características", text: "Tareas, materiales, roles y tiempos." },
              { title: "Procesos", text: "Lo que hacen y piensan los estudiantes." },
              { title: "Resultados", text: "Los aprendizajes esperados." },
              { title: "Principio de diseño", text: "Lo que se comunica para otros contextos." },
            ],
          },
        },
        {
          kind: "audiovisual",
          format: "podcast",
          title: "Podcast: de la teoría a una propuesta que se puede probar",
          minutes: 5,
          script: [
            "Apertura: qué es la intervención y por qué no se diseña por intuición.",
            "Las conjeturas de diseño: características, procesos y resultados, con un ejemplo de lectura guiada.",
            "Los principios de diseño y su estructura: propósito, contexto, característica y razón.",
            "Cómo planificar los ciclos y por qué dos ciclos bien documentados alcanzan.",
            "Las críticas al enfoque y cómo responderlas.",
            "La IA para proponer variantes y revisar la conjetura, con el diseño en manos del docente.",
          ],
        },
        {
          kind: "infografia",
          title: "Mapa del módulo",
          intro: "Las piezas del diseño de una intervención.",
          map: {
            center: "Intervención",
            branches: [
              { title: "Fundamento", items: ["Teoría", "Antecedentes", "Contexto del aula"] },
              { title: "Conjetura", items: ["Características", "Procesos", "Resultados"] },
              { title: "Ciclos", items: ["Viabilidad", "Ajuste", "Otro contexto"] },
              { title: "Principios", items: ["Propósito y contexto", "Característica", "Razón"] },
            ],
          },
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Lecturas en castellano sobre el enfoque, una de ellas con una referente argentina.",
          items: [
            {
              title: "La investigación basada en el diseño: algunos desafíos y perspectivas",
              url: GUISASOLA,
              source: "Revista Eureka sobre Enseñanza y Divulgación de las Ciencias (2024)",
              kind: "artículo",
              note: "Críticas frecuentes al enfoque y cómo responderlas, de libre acceso.",
            },
            {
              title: "Investigación Basada en Diseño (DBR). Entrevista a la Dra. María Cristina Rinaudo",
              url: OCCELLI,
              source: "Revista de Educación en Biología (2023)",
              kind: "artículo",
              note: "Una investigadora argentina explica el enfoque y su uso en el país.",
            },
          ],
        },
        {
          kind: "practica",
          title: "El diseño de tu intervención",
          intro: "Segunda pieza del entregable: la intervención, sus conjeturas, sus principios provisorios y el plan de ciclos.",
          steps: [
            "Describí la intervención: tareas, materiales, roles, tiempos y lugar donde se va a probar.",
            "Escribí al menos una conjetura completa con características, procesos y resultados.",
            "Formulá dos principios de diseño provisorios con la estructura del módulo.",
            "Armá el plan de ciclos con su propósito y su escala.",
            "Usá la consigna de abajo para revisar la coherencia.",
          ],
          prompt: `Estoy diseñando una intervención para este problema: [problema y pregunta].
Estos son mis antecedentes principales: [ideas de cada antecedente].
Esta es mi intervención: [descripción].
1. Ordená mi propuesta como conjetura: características, procesos esperados y resultados.
2. Señalá eslabones poco claros o resultados que no se puedan observar.
3. Ayudame a escribir dos principios de diseño provisorios con la estructura «Para [propósito] en [contexto], conviene [característica], porque [razón]».`,
          checklist: [
            "La intervención se apoya en antecedentes o teoría citados.",
            "La conjetura une características, procesos y resultados observables.",
            "Los principios dicen propósito, contexto, característica y razón.",
            "El plan prevé al menos dos ciclos con un análisis entre ellos.",
          ],
          entrega: {
            title: "El diseño de tu intervención",
            ask: "Presentá la intervención, al menos una conjetura de diseño completa, dos principios de diseño provisorios y el plan de ciclos, explicando en qué antecedentes o teorías se apoya cada decisión.",
            maxWords: 700,
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Qué une una conjetura de diseño?", back: "Características de la propuesta, procesos esperados y resultados." },
            { front: "¿Para qué sirve escribir las conjeturas?", back: "Para contrastarlas con los datos y ver dónde falla la cadena." },
            { front: "¿Qué estructura tiene un principio de diseño?", back: "Propósito, contexto, característica y razón." },
            { front: "¿Cuántos ciclos alcanzan para un proyecto o un trabajo final?", back: "Dos ciclos bien documentados." },
            { front: "¿Cómo se responde a las críticas al enfoque?", back: "Explicitando la teoría, documentando cada ciclo y formulando principios claros." },
          ],
        },
      ],
      bibliografia: [
        `Guisasola, J. (2024). La investigación basada en el diseño: algunos desafíos y perspectivas. *Revista Eureka sobre Enseñanza y Divulgación de las Ciencias, 21*(2), 2801. [${GUISASOLA}](${GUISASOLA})`,
        `McKenney, S., & Reeves, T. C. (2019). *Conducting educational design research* (2.ª ed.). Routledge. [${MCKENNEY}](${MCKENNEY}) (referencia vigente del área)`,
        `Occelli, M. (2023). Investigación basada en diseño (DBR). Entrevista a la Dra. María Cristina Rinaudo. *Revista de Educación en Biología, 26*(1), 95–103. [${OCCELLI}](${OCCELLI})`,
      ],
      quiz: [
        {
          prompt: "¿Qué une una conjetura de diseño?",
          options: [
            "Los objetivos con la bibliografía",
            "Características de la propuesta, procesos esperados y resultados",
            "El cronograma con el presupuesto",
            "La pregunta con el título",
          ],
          correct: 1,
          explanation: "La cadena permite contrastar cada eslabón con los datos.",
        },
        {
          prompt: "¿Cuál es un principio de diseño bien formulado?",
          options: [
            "Usar preguntas en la lectura",
            "Para mejorar la identificación de argumentos en ingresantes, conviene acompañar cada texto con preguntas guía sobre su estructura, porque orientan la relectura",
            "La lectura es importante",
            "Los estudiantes deben leer más",
          ],
          correct: 1,
          explanation: "Dice propósito, contexto, característica y razón.",
        },
        {
          prompt: "¿Qué tiene que haber entre un ciclo y el siguiente?",
          options: ["Un cambio de tema", "Un análisis y una decisión registrada", "Un grupo de control", "Una nueva pregunta"],
          correct: 1,
          explanation: "Así se documenta cómo evoluciona la propuesta.",
        },
        {
          prompt: "¿Cuál es una crítica frecuente al enfoque?",
          options: ["Que es demasiado breve", "La falta de rigor en el método y de marco teórico", "Que no se puede usar en el aula", "Que no admite docentes"],
          correct: 1,
          explanation: "Se responde explicitando la teoría y documentando los ciclos.",
        },
        {
          prompt: "¿Qué papel tiene la IA en el diseño de la intervención?",
          options: [
            "Decide la intervención",
            "Propone variantes y revisa la coherencia mientras el docente fundamenta y decide",
            "Reemplaza los antecedentes",
            "Aplica la intervención",
          ],
          correct: 1,
          explanation: "La IA no conoce el contexto: sus propuestas son puntos de partida.",
        },
      ],
    },

    // ───────────────────────── MÓDULO 3 ─────────────────────────
    {
      title: "Datos, instrumentos y ética",
      goal: "Elegir y construir los instrumentos para recoger datos en cada ciclo y resolver los cuidados éticos del proyecto.",
      steps: [
        {
          kind: "lectura",
          title: "Qué datos recoger y cómo cuidar a quienes participan",
          body: `Cada conjetura del módulo 2 dice qué tendría que pasar. Los **datos** son la forma de saber si pasó. Por eso los instrumentos se eligen mirando la conjetura: un instrumento para las **características** (¿la intervención se aplicó como estaba prevista?), otro para los **procesos** (¿qué hicieron los estudiantes?) y otro para los **resultados** (¿qué aprendieron?).

## Los instrumentos más usados

| Instrumento | Qué permite ver | Cuándo conviene |
|---|---|---|
| Registro de observación | Lo que pasa en clase mientras se aplica la propuesta | En todos los ciclos |
| Diario del docente | Decisiones, imprevistos y ajustes | En todos los ciclos |
| Producciones de los estudiantes | El aprendizaje en tareas reales | Para los resultados |
| Entrevistas o grupos focales | Cómo vivieron la propuesta | Al final de cada ciclo |
| Cuestionarios | Opiniones o conocimientos de muchos a la vez | Antes y después |

La combinación de varias fuentes se llama **triangulación** y da más solidez a las conclusiones: si la observación, las producciones y las entrevistas dicen lo mismo, la conclusión es más confiable.

:::dato Una matriz de recolección
Armá una tabla con cada eslabón de la conjetura en las filas y en las columnas el instrumento, el momento del ciclo y quién lo aplica. Así ves de un vistazo si algún eslabón quedó sin datos.
:::

## La ética de la investigación educativa

Investigar con estudiantes exige cuidados propios, porque quien investiga suele ser también quien enseña y evalúa. Las pautas éticas de la Asociación Británica de Investigación Educativa (BERA), en su quinta edición de 2024, son hoy una referencia internacional y tienen traducción al castellano. Sus principios centrales:

- **Consentimiento informado**: las personas saben qué se investiga, para qué y cómo se usan sus datos. Con esa información aceptan participar.
- **Asentimiento** de menores, además del consentimiento de sus familias.
- **Participación voluntaria**: no participar no puede afectar la nota ni el trato.
- **Derecho a retirarse** en cualquier momento.
- **Confidencialidad y anonimato**: nombres reemplazados por códigos y datos guardados con cuidado.
- **Atención al poder**: si sos docente del grupo, conviene que otra persona recoja los consentimientos o que los datos se analicen después de cerrar las notas.

:::atencion Qué nunca se sube a una IA
Producciones con nombres, grabaciones, fotos, correos o cualquier dato que permita identificar a un estudiante. La guía de la UNESCO de 2023 sobre IA generativa en educación e investigación advierte sobre la protección de datos y pide validar estas herramientas antes de usarlas. Si vas a usar IA en el análisis, primero quitá todo dato identificatorio y decilo en el consentimiento.
:::

## El comité de ética

Muchas universidades y ministerios exigen la aprobación de un **comité de ética** antes de empezar. Si tu institución no tiene uno, dejá igual por escrito el procedimiento de consentimiento, el resguardo de los datos y el plan para devolver los resultados a quienes participaron.

## Dónde ayuda la IA

- **Redactar borradores** de guías de observación, guiones de entrevista y cuestionarios.
- **Revisar** que las preguntas no sean ambiguas ni induzcan la respuesta.
- **Preparar** un modelo de consentimiento en lenguaje claro, que después revisa tu institución.

:::pasos Los instrumentos con IA
1. Abrí el **proyecto** del curso en Claude (o la conversación del curso en Gemini), donde están tu problema y tu conjetura.
2. Pedí una matriz de recolección con cada eslabón de la conjetura, el instrumento, el momento y quién lo aplica.
3. Pedí un borrador de cada instrumento por separado: guía de observación, guion de entrevista o cuestionario.
4. Pedí un modelo de consentimiento y otro de asentimiento en lenguaje claro.
5. Pasá todo a tu hoja de cálculo o a un documento y revisalo con un colega antes del primer ciclo.

Si no lo encontrás:
- [Guía oficial: proyectos en Claude](${CLAUDE_AYUDA}) (en inglés)
- [Lista oficial de funciones de Hojas de cálculo de Google](${SHEETS_AYUDA})
- Pedile a la misma IA: «¿Dónde está la opción X en la versión actual de esta aplicación?». Si la respuesta no coincide con lo que ves, la guía oficial manda.
:::`,
        },
        {
          kind: "esquema",
          title: "Instrumentos para cada eslabón",
          intro: "La conjetura indica qué datos hacen falta.",
          diagram: {
            type: "comparacion",
            left: { title: "Qué querés saber", items: ["¿Se aplicó como estaba previsto?", "¿Qué hicieron los estudiantes?", "¿Qué aprendieron?", "¿Cómo lo vivieron?"] },
            right: { title: "Con qué instrumento", items: ["Diario del docente y observación", "Registro de observación", "Producciones y cuestionarios", "Entrevistas o grupos focales"] },
          },
        },
        {
          kind: "audiovisual",
          format: "video",
          title: "Video: datos, instrumentos y ética",
          minutes: 5,
          script: [
            "Bienvenida al módulo 3: los datos dicen si la conjetura se cumplió.",
            "Un instrumento para cada eslabón: características, procesos y resultados.",
            "Los instrumentos más usados y la triangulación.",
            "La matriz de recolección como herramienta para no dejar eslabones sin datos.",
            "Los principios éticos de BERA: consentimiento, asentimiento, voluntariedad, retiro, confidencialidad y poder.",
            "Qué nunca se sube a una IA y cómo usarla para preparar instrumentos y consentimientos.",
          ],
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Las referencias para resolver la ética del proyecto y el uso de la IA.",
          items: [
            {
              title: "Ethical Guidelines for Educational Research, fifth edition (2024)",
              url: BERA,
              source: "British Educational Research Association (2024)",
              kind: "guía",
              note: "Las pautas éticas de referencia en investigación educativa, con traducción al castellano.",
              lang: "en",
            },
            {
              title: "Guidance for generative AI in education and research",
              url: UNESCO,
              source: "UNESCO (2023)",
              kind: "guía",
              note: "Riesgos, protección de datos y recomendaciones para usar IA generativa en educación e investigación.",
              lang: "en",
            },
          ],
        },
        {
          kind: "practica",
          title: "Tu plan de datos y de ética",
          intro: "Tercera pieza del entregable: la matriz de recolección, los instrumentos y los cuidados éticos.",
          steps: [
            "Armá la matriz de recolección a partir de tu conjetura.",
            "Prepará al menos dos instrumentos completos.",
            "Redactá el consentimiento informado y, si hay menores, el asentimiento.",
            "Escribí cómo vas a resguardar los datos y qué vas a hacer con la IA.",
            "Usá la consigna de abajo para preparar los borradores.",
          ],
          prompt: `Mi conjetura de diseño es: [características, procesos y resultados].
Voy a probar la intervención con [destinatarios] en [contexto].
1. Armá una matriz de recolección con cada eslabón, el instrumento, el momento del ciclo y quién lo aplica.
2. Escribí un borrador de guía de observación y un guion de entrevista de 6 a 8 preguntas abiertas.
3. Escribí un modelo de consentimiento informado en lenguaje claro: qué se investiga, para qué, qué se pide, cómo se cuidan los datos y el derecho a retirarse.
Revisá que ninguna pregunta induzca la respuesta.`,
          checklist: [
            "Cada eslabón de la conjetura tiene al menos un instrumento.",
            "Hay al menos dos fuentes de datos para triangular.",
            "El consentimiento explica propósito, participación voluntaria, retiro y resguardo de datos.",
            "El plan dice qué datos nunca se suben a una IA y cómo se anonimizan.",
          ],
          entrega: {
            title: "Tu plan de datos y de ética",
            ask: "Presentá la matriz de recolección, al menos dos instrumentos, el modelo de consentimiento (y de asentimiento si corresponde) y el procedimiento para resguardar los datos y usar la IA sin exponer a quienes participan.",
            maxWords: 700,
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Cómo se eligen los instrumentos?", back: "Mirando cada eslabón de la conjetura: características, procesos y resultados." },
            { front: "¿Qué es la triangulación?", back: "Combinar varias fuentes de datos para que las conclusiones sean más sólidas." },
            { front: "¿Qué agrega el asentimiento?", back: "La aceptación de los menores, además del consentimiento de sus familias." },
            { front: "¿Cómo se atiende el poder del docente investigador?", back: "Con otra persona que recoja los consentimientos o analizando después de cerrar las notas." },
            { front: "¿Qué datos no se suben a una IA?", back: "Ningún dato que permita identificar a un estudiante." },
          ],
        },
      ],
      bibliografia: [
        `British Educational Research Association. (2024). *Ethical guidelines for educational research* (5.ª ed.). BERA. [${BERA}](${BERA})`,
        `UNESCO. (2023). *Guidance for generative AI in education and research*. UNESCO. [${UNESCO}](${UNESCO})`,
      ],
      quiz: [
        {
          prompt: "¿Qué guía la elección de los instrumentos?",
          options: ["La comodidad del docente", "Los eslabones de la conjetura de diseño", "Lo que usó otro estudio", "La cantidad de estudiantes"],
          correct: 1,
          explanation: "Cada eslabón necesita datos que permitan contrastarlo.",
        },
        {
          prompt: "¿Para qué sirve la triangulación?",
          options: [
            "Para recoger menos datos",
            "Para dar más solidez a las conclusiones con varias fuentes",
            "Para no pedir consentimiento",
            "Para reemplazar el análisis",
          ],
          correct: 1,
          explanation: "Si varias fuentes coinciden, la conclusión es más confiable.",
        },
        {
          prompt: "Un estudiante no quiere participar de la investigación. ¿Qué corresponde?",
          options: [
            "Bajarle la nota",
            "Respetar su decisión sin consecuencias en la nota ni en el trato",
            "Usar sus datos igual de forma anónima",
            "Pedirle que lo justifique",
          ],
          correct: 1,
          explanation: "La participación es voluntaria y no puede afectar la evaluación.",
        },
        {
          prompt: "Sos docente del grupo que investigás. ¿Qué cuidado conviene?",
          options: [
            "Ninguno",
            "Que otra persona recoja los consentimientos o analizar después de cerrar las notas",
            "No avisar que se investiga",
            "Investigar solo a los que aprueban",
          ],
          correct: 1,
          explanation: "Así se reduce la presión sobre los estudiantes.",
        },
        {
          prompt: "Querés usar IA para analizar entrevistas. ¿Qué hacés antes?",
          options: [
            "Subís las grabaciones completas",
            "Quitás todo dato identificatorio y lo informás en el consentimiento",
            "Nada, la IA es privada",
            "Pedís a los estudiantes que suban sus propias entrevistas",
          ],
          correct: 1,
          explanation: "La protección de datos es una condición para usar estas herramientas.",
        },
      ],
    },

    // ───────────────────────── MÓDULO 4 ─────────────────────────
    {
      title: "Analizar, mejorar y comunicar",
      goal: "Analizar los datos con apoyo de la IA verificando cada resultado, decidir los ajustes entre ciclos y comunicar el proyecto completo.",
      steps: [
        {
          kind: "lectura",
          title: "Del dato al principio de diseño",
          body: `Al terminar cada ciclo hay datos de distinto tipo: registros, producciones, entrevistas, respuestas a cuestionarios. El análisis busca responder una pregunta concreta: **¿se cumplió la conjetura?** Y si no se cumplió, **¿en qué eslabón falló?**

## El análisis de datos cualitativos

Buena parte de los datos de este enfoque son textos. El procedimiento más usado es el **análisis temático**:

1. **Leer** todo el material varias veces.
2. **Codificar**: marcar fragmentos con etiquetas breves («relee buscando la tesis», «abandona la tarea»).
3. **Agrupar** los códigos en **temas**.
4. **Revisar** los temas contra los datos y contra la conjetura.
5. **Escribir** cada tema con ejemplos textuales.

Los datos numéricos (puntajes antes y después, respuestas cerradas) se resumen con frecuencias, porcentajes y promedios. Con pocos estudiantes no se buscan conclusiones estadísticas, sino tendencias que se interpretan junto con los datos cualitativos.

## La IA en el análisis

Un estudio de 2024 comparó el análisis temático hecho por investigadores con el hecho con ChatGPT sobre los mismos datos. Los trabajos de este tipo coinciden en una conclusión: la IA puede **proponer códigos y temas** y servir como **segunda mirada**, pero no reemplaza la interpretación de quien conoce el contexto.

:::idea La IA como segundo codificador
Codificá primero vos una parte del material. Después pedile a la IA que codifique el mismo fragmento y compará. Las diferencias son la parte valiosa: te obligan a justificar cada código o a descubrir algo que no habías visto.
:::

:::atencion Verificar cada resultado
La IA puede atribuir a los datos cosas que no dicen. Cada tema que proponga tiene que tener fragmentos textuales que lo sostengan. Vos tenés que encontrarlos en el material original. Si no aparecen, el tema se descarta. Y siempre con los datos sin nombres ni otra información identificatoria.
:::

## Del análisis a la decisión

Al cerrar el ciclo se registra:

- **Qué se cumplió** de la conjetura y con qué evidencia.
- **Qué no se cumplió** y en qué eslabón.
- **Qué se cambia** en la intervención para el ciclo siguiente.
- **Cómo cambian** los principios de diseño.

## Comunicar el proyecto

El proyecto de investigación basada en diseño tiene partes reconocibles por cualquier comité o convocatoria:

| Parte | Qué incluye |
|---|---|
| Problema y fundamentación | Contexto, pregunta, objetivos y estado de la cuestión |
| Enfoque | Por qué investigación basada en diseño |
| Intervención | Diseño, conjeturas y principios provisorios |
| Ciclos | Plan, escala y criterios para ajustar |
| Datos y ética | Instrumentos, análisis, consentimiento y resguardo |
| Resultados esperados | Propuesta mejorada y principios de diseño |
| Cronograma | Tiempos de cada ciclo y del análisis |

Cuando el proyecto ya tiene resultados, el mismo material sirve para un relato de experiencia, una ponencia o un artículo.

:::idea Para seguir aprendiendo
Para convertir tu proyecto terminado en un artículo, el curso **Del Trabajo Final al Artículo Científico con Ayuda de la IA** recorre la elección de la revista, la escritura, el envío y la respuesta a los evaluadores.
:::

:::pasos El análisis con la IA como segundo codificador
1. Quitá de tus datos los nombres y cualquier información que identifique a alguien. Reemplazalos por códigos (E1, E2).
2. Codificá vos una parte del material y anotá tus códigos en la hoja de cálculo.
3. Abrí el **proyecto** del curso en Claude (o la conversación del curso en Gemini) y subí con el botón **+** el mismo fragmento anonimizado.
4. Pedí códigos y temas con fragmentos textuales que los sostengan.
5. Compará con tus códigos, buscá cada fragmento en el original y registrá qué aceptás, qué descartás y por qué.

Si no lo encontrás:
- [Guía oficial de Gemini: subir y analizar archivos](${GEMINI_AYUDA})
- [Guía oficial: proyectos en Claude](${CLAUDE_AYUDA}) (en inglés)
- Pedile a la misma IA: «¿Dónde está la opción X en la versión actual de esta aplicación?». Si la respuesta no coincide con lo que ves, la guía oficial manda.
:::`,
        },
        {
          kind: "esquema",
          title: "Cerrar un ciclo",
          intro: "Del análisis a las decisiones que alimentan el ciclo siguiente.",
          diagram: {
            type: "proceso",
            steps: [
              { title: "Datos anonimizados", text: "Sin nombres ni datos identificatorios." },
              { title: "Codificación", text: "Primero vos, después la IA como segunda mirada." },
              { title: "Temas", text: "Cada uno con fragmentos que lo sostienen." },
              { title: "Contraste", text: "¿Se cumplió la conjetura? ¿Dónde falló?" },
              { title: "Decisiones", text: "Ajustes de la intervención y de los principios." },
            ],
          },
        },
        {
          kind: "audiovisual",
          format: "podcast",
          title: "Podcast: del dato al principio de diseño",
          minutes: 5,
          script: [
            "Apertura: el análisis responde si se cumplió la conjetura y dónde falló.",
            "El análisis temático en cinco pasos y el lugar de los datos numéricos.",
            "Qué muestran los estudios que comparan el análisis humano con el de la IA.",
            "La IA como segundo codificador y la verificación de cada tema en los datos originales.",
            "Cómo se registra el cierre de un ciclo y cómo cambian los principios.",
            "Las partes del proyecto para un comité o una convocatoria.",
          ],
        },
        {
          kind: "infografia",
          title: "Mapa del módulo",
          intro: "Las piezas del análisis y la comunicación del proyecto.",
          map: {
            center: "Cierre del ciclo",
            branches: [
              { title: "Análisis temático", items: ["Leer y codificar", "Agrupar en temas", "Revisar contra los datos"] },
              { title: "La IA", items: ["Segundo codificador", "Fragmentos que sostienen", "Datos anonimizados"] },
              { title: "Decisiones", items: ["Qué se cumplió", "Qué se cambia", "Principios revisados"] },
              { title: "Comunicar", items: ["Proyecto", "Ponencia", "Artículo"] },
            ],
          },
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "La IA en el análisis de datos cualitativos.",
          items: [
            {
              title: "The use of Generative AI in qualitative analysis: Inductive thematic analysis with ChatGPT",
              url: PERKINS,
              source: "Journal of Applied Learning & Teaching (2024)",
              kind: "investigación",
              note: "Compara el análisis temático hecho por investigadores con el hecho con ChatGPT, de libre acceso.",
              lang: "en",
            },
            {
              title: "Design-based research in higher education: A systematic literature review between 2019 and 2023",
              url: CELA,
              source: "Australasian Journal of Educational Technology (2025)",
              kind: "investigación",
              note: "Criterios de calidad y principios de diseño en los estudios recientes.",
              lang: "en",
            },
          ],
        },
        {
          kind: "practica",
          title: "El análisis y el proyecto completo",
          intro: "Cuarta pieza del entregable: el plan de análisis, los criterios para ajustar entre ciclos y el cronograma.",
          steps: [
            "Describí cómo vas a analizar cada tipo de dato.",
            "Explicá cómo vas a usar la IA como segundo codificador y cómo vas a verificar sus propuestas.",
            "Definí los criterios para decidir los ajustes entre ciclos.",
            "Armá el cronograma de los ciclos y del análisis.",
            "Usá la consigna de abajo para practicar con datos inventados.",
          ],
          prompt: `Te paso fragmentos inventados de entrevistas a estudiantes sobre una propuesta de lectura guiada: [fragmentos con códigos E1, E2].
1. Proponé entre 5 y 8 códigos y agrupalos en temas.
2. Para cada tema, citá textualmente los fragmentos que lo sostienen.
3. Señalá qué temas apoyan esta conjetura y cuáles la cuestionan: [conjetura].
No agregues información que no esté en los fragmentos.`,
          checklist: [
            "Cada tipo de dato tiene un procedimiento de análisis.",
            "La IA se usa como segunda mirada, después de tu propia codificación.",
            "Cada tema se verifica con fragmentos del material original.",
            "Los criterios para ajustar entre ciclos están definidos de antemano.",
          ],
          entrega: {
            title: "El análisis y el proyecto completo",
            ask: "Presentá el plan de análisis de cada tipo de dato, el uso de la IA como segundo codificador con su procedimiento de verificación, los criterios para ajustar la intervención entre ciclos y el cronograma del proyecto.",
            maxWords: 600,
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Qué pregunta responde el análisis de cada ciclo?", back: "Si se cumplió la conjetura y, si no, en qué eslabón falló." },
            { front: "¿Cuáles son los pasos del análisis temático?", back: "Leer, codificar, agrupar en temas, revisar y escribir con ejemplos." },
            { front: "¿Cómo se usa la IA como segundo codificador?", back: "Codificás vos primero, la IA codifica lo mismo y comparás las diferencias." },
            { front: "¿Qué se hace con un tema de la IA sin fragmentos que lo sostengan?", back: "Se descarta." },
            { front: "¿Qué se registra al cerrar un ciclo?", back: "Qué se cumplió, qué no, qué se cambia y cómo cambian los principios." },
          ],
        },
      ],
      bibliografia: [
        `Perkins, M., & Roe, J. (2024). The use of generative AI in qualitative analysis: Inductive thematic analysis with ChatGPT. *Journal of Applied Learning & Teaching, 7*(1), 390–395. [${PERKINS}](${PERKINS})`,
        `Cela-Ranilla, J. M., Esteve-Mon, F. M., & Sánchez-Caballé, A. (2025). Design-based research in higher education: A systematic literature review between 2019 and 2023. *Australasian Journal of Educational Technology, 41*(4). [${CELA}](${CELA})`,
      ],
      quiz: [
        {
          prompt: "¿Qué busca el análisis al final de cada ciclo?",
          options: [
            "Demostrar que la propuesta es perfecta",
            "Saber si se cumplió la conjetura y en qué eslabón falló",
            "Calificar a los estudiantes",
            "Elegir un tema nuevo",
          ],
          correct: 1,
          explanation: "El análisis alimenta las decisiones del ciclo siguiente.",
        },
        {
          prompt: "¿Qué es codificar en el análisis temático?",
          options: [
            "Pasar los datos a números",
            "Marcar fragmentos con etiquetas breves",
            "Borrar los datos que no sirven",
            "Traducir las entrevistas",
          ],
          correct: 1,
          explanation: "Los códigos después se agrupan en temas.",
        },
        {
          prompt: "¿Cuál es el uso recomendado de la IA en el análisis?",
          options: [
            "Que haga todo el análisis",
            "Que funcione como segunda mirada después de tu propia codificación",
            "Que invente datos faltantes",
            "Que escriba las conclusiones sin revisión",
          ],
          correct: 1,
          explanation: "Las diferencias entre tu codificación y la de la IA son lo valioso.",
        },
        {
          prompt: "La IA propone un tema, pero no encontrás fragmentos que lo sostengan. ¿Qué hacés?",
          options: ["Lo incluís igual", "Lo descartás", "Le pedís que invente un ejemplo", "Lo ponés como conclusión principal"],
          correct: 1,
          explanation: "Cada tema necesita evidencia en el material original.",
        },
        {
          prompt: "Con pocos estudiantes, ¿cómo se usan los datos numéricos?",
          options: [
            "Para conclusiones estadísticas generales",
            "Para ver tendencias que se interpretan junto con los datos cualitativos",
            "No se usan",
            "Solo para el cronograma",
          ],
          correct: 1,
          explanation: "Se resumen con frecuencias y promedios y se leen junto con lo cualitativo.",
        },
      ],
    },
  ],
  deliverable: {
    title: "Proyecto de investigación educativa basada en diseño",
    description: "Un proyecto completo de investigación basada en diseño, listo para presentar a una convocatoria, a un comité de ética o como base de un trabajo final.",
    steps: [
      "El problema, la pregunta, los objetivos y los antecedentes (módulo 1).",
      "La intervención, sus conjeturas, los principios provisorios y el plan de ciclos (módulo 2).",
      "La matriz de recolección, los instrumentos y los cuidados éticos (módulo 3).",
      "El plan de análisis, los criterios de ajuste y el cronograma (módulo 4).",
      "Un texto de integración que muestre la coherencia del proyecto.",
    ],
    criteria: [
      "La pregunta se refiere a características y condiciones de una propuesta en un contexto real.",
      "La intervención se fundamenta en antecedentes verificados y se expresa en conjeturas explícitas.",
      "Cada eslabón de la conjetura tiene instrumentos y hay triangulación de fuentes.",
      "El consentimiento y el resguardo de los datos están resueltos. Ningún dato identificatorio pasa por la IA.",
      "El análisis usa la IA como segunda mirada y verifica cada resultado en los datos originales.",
    ],
    integracion: {
      ask: "Explicá la coherencia de tu proyecto: cómo se conecta el problema con la intervención, las conjeturas con los instrumentos y el análisis con los principios de diseño que esperás obtener. Contá también en qué momentos usaste la IA y cómo verificaste lo que propuso.",
      maxWords: 300,
    },
  },
  final: [
    {
      prompt: "¿Qué distingue a la investigación basada en diseño?",
      options: [
        "Que se hace en laboratorio",
        "Que prueba y mejora una propuesta en ciclos y deja principios de diseño",
        "Que no usa teoría",
        "Que solo describe",
      ],
      correct: 1,
      explanation: "Combina la mejora de la práctica con la producción de teoría útil.",
    },
    {
      prompt: "¿Qué se registra en la matriz de antecedentes?",
      options: [
        "Las notas de los estudiantes",
        "Autor, año, contexto, intervención, resultados y aporte de cada estudio",
        "El cronograma del proyecto",
        "Los consentimientos",
      ],
      correct: 1,
      explanation: "Ordena el estado de la cuestión que fundamenta el diseño.",
    },
    {
      prompt: "¿Qué hacés con una referencia que te propone una IA?",
      options: ["La citás", "La buscás y la abrís antes de usarla", "La copiás en la matriz", "La descartás siempre"],
      correct: 1,
      explanation: "Las IA generativas pueden inventar referencias.",
    },
    {
      prompt: "¿Qué une una conjetura de diseño?",
      options: [
        "Problema y título",
        "Características de la propuesta, procesos y resultados",
        "Objetivos y presupuesto",
        "Instrumentos y cronograma",
      ],
      correct: 1,
      explanation: "La cadena se contrasta con los datos en cada ciclo.",
    },
    {
      prompt: "¿Qué estructura tiene un principio de diseño?",
      options: [
        "Título y resumen",
        "Propósito, contexto, característica y razón",
        "Pregunta y respuesta",
        "Autor y año",
      ],
      correct: 1,
      explanation: "Así otros pueden probarlo en contextos parecidos.",
    },
    {
      prompt: "¿Cuántos ciclos bien documentados alcanzan para un proyecto o un trabajo final?",
      options: ["Uno", "Dos", "Cinco", "Diez"],
      correct: 1,
      explanation: "Dos ciclos con análisis entre ellos ya muestran el aporte.",
    },
    {
      prompt: "¿Qué es la triangulación?",
      options: [
        "Usar tres preguntas",
        "Combinar varias fuentes de datos",
        "Hacer tres ciclos",
        "Pedir tres consentimientos",
      ],
      correct: 1,
      explanation: "Da más solidez a las conclusiones.",
    },
    {
      prompt: "¿Qué condición ética corresponde cuando investigás a tu propio grupo?",
      options: [
        "Que participar sea obligatorio",
        "Que no participar no afecte la nota y que se atienda la relación de poder",
        "Que no se informe la investigación",
        "Que solo participen quienes aprueban",
      ],
      correct: 1,
      explanation: "La participación es voluntaria y el poder del docente se cuida.",
    },
    {
      prompt: "¿Qué datos se pueden usar con una IA durante el análisis?",
      options: [
        "Grabaciones con nombres",
        "Datos anonimizados, informándolo en el consentimiento",
        "Correos de los estudiantes",
        "Fotos de las producciones con nombres",
      ],
      correct: 1,
      explanation: "Ningún dato identificatorio pasa por la IA.",
    },
    {
      prompt: "¿Qué se registra al cerrar un ciclo?",
      options: [
        "Solo las notas",
        "Qué se cumplió, qué no, qué se cambia y cómo cambian los principios",
        "Solo los errores de los estudiantes",
        "El nombre de la herramienta de IA",
      ],
      correct: 1,
      explanation: "Ese registro documenta la evolución de la propuesta.",
    },
  ],
};

export default curso;
