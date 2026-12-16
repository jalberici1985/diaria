import type { CourseContent } from "./types";

const CLAUDE_AYUDA = "https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects";
const GEMINI_AYUDA = "https://support.google.com/gemini/answer/14903178?hl=es-419";
const SCHOLAR_AYUDA = "https://scholar.google.com/intl/es/scholar/help.html";
const DOCS_SUGERIR = "https://support.google.com/docs/answer/6033474?hl=es-419";

const curso: CourseContent = {
  slug: "tesis-trabajos-finales-ia",
  welcome:
    "Una tesis o un trabajo final no empiezan con la escritura: empiezan con una pregunta bien formulada. En este curso vas a recorrer el camino que va del tema al primer capítulo (problema, objetivos, estado del arte, diseño metodológico y escritura) con la IA como copiloto: ayuda a ordenar, discutir y revisar, pero el rumbo y las decisiones son tuyos. Sirve tanto para tu propia tesis como para acompañar a estudiantes que escriben la suya.",
  outcomes: [
    "Elegir el tipo de trabajo y pasar de un tema amplio a una pregunta que cumpla los criterios FINER, con objetivos coherentes.",
    "Usar la IA como copiloto en todo el proceso, con el rumbo y las decisiones en tus manos.",
    "Construir un estado del arte organizado en una matriz de antecedentes, con fuentes verificadas.",
    "Elegir un diseño metodológico justificado, con sus cuidados éticos.",
    "Escribir el borrador del primer capítulo con la IA como revisora, no como autora.",
    "Declarar el uso de IA según las normas de tu institución y de las publicaciones.",
  ],
  herramientas: [
    { name: "Claude", url: "https://claude.ai", note: "Asistente de IA para discutir el problema, revisar coherencia y dar devoluciones sobre borradores." },
    { name: "Gemini", url: "https://gemini.google.com", note: "Asistente de IA de Google, otra opción para las mismas tareas." },
    { name: "Google Académico", url: "https://scholar.google.com", note: "Buscador de bibliografía académica para el estado del arte." },
    { name: "Zotero", url: "https://www.zotero.org", note: "Gestor bibliográfico gratuito para guardar y citar las fuentes." },
  ],
  primerosPasos: `:::pasos Dejar listo tu espacio de trabajo
1. Elegí un asistente de IA para el curso: **Claude** (claude.ai) o **Gemini** (gemini.google.com). Los planes gratuitos alcanzan.
2. Creá un documento nuevo (en Documentos de Google o en tu procesador de texto) llamado «Proyecto»: ahí vas a ir armando el entregable.
3. Instalá **Zotero** y su conector para el navegador si todavía no los tenés. Vas a guardar ahí cada fuente que encuentres.
4. Buscá el reglamento de tesis o de trabajo final de tu institución: extensión, estructura, normas de citación y reglas sobre el uso de IA.

Si no lo encontrás:
- [Guía oficial: primeros pasos con Zotero](https://www.zotero.org/start) (en inglés: el navegador te ofrece traducirla)
- [Guía oficial: proyectos en Claude](${CLAUDE_AYUDA}) (en inglés)
- Si tu institución no publica el reglamento, pedíselo a la dirección de la carrera o a tu director de tesis.
:::`,
  modules: [
    // ───────────────────────── MÓDULO 1 ─────────────────────────
    {
      title: "Del tema al problema de investigación",
      goal: "Convertir un tema amplio en un problema de investigación delimitado, con una pregunta y objetivos coherentes entre sí.",
      steps: [
        {
          kind: "lectura",
          title: "Un tema no es un problema",
          body: `La dificultad más frecuente al comenzar una tesis no es escribir: es que el **tema** todavía no se convirtió en un **problema**. «La IA en la educación» es un tema. «¿Cómo usan los docentes de primer año de una facultad los asistentes de IA para preparar sus clases?» empieza a ser un problema investigable.

## Tipos de tesis y trabajos finales

Antes de delimitar, conviene saber qué tipo de trabajo te piden. El reglamento de tu carrera define el formato, pero hay una distinción general por **nivel**:

| Nivel | Qué se espera |
|---|---|
| Trabajo final de grado o tesina | Aplicar con rigor lo aprendido a un problema acotado |
| Trabajo final integrador de especialización | Integrar la formación en un problema de la práctica profesional |
| Tesis de maestría | Un aporte original y fundamentado, académico o profesional según la maestría |
| Tesis doctoral | Un aporte original al conocimiento de la disciplina |

Y otra por **tipo de trabajo**:

- **Empírico**: se recogen y analizan datos propios (encuestas, entrevistas, observaciones, registros).
- **De revisión**: se analiza de manera sistemática lo publicado sobre un tema.
- **Teórico o ensayo**: se discuten conceptos y posiciones a partir de la bibliografía.
- **Estudio de caso**: se analiza en profundidad una institución, un programa o una experiencia.
- **Proyecto de intervención o innovación**: se diseña, aplica y evalúa una propuesta en un contexto real.

El tipo de trabajo cambia el capítulo metodológico y la escritura, así que definilo desde el principio con tu director.

## Del tema a la pregunta

Delimitar es decidir **qué**, **quiénes**, **dónde** y **cuándo**. Cada recorte vuelve la investigación más chica y más posible:

| Paso | Ejemplo |
|---|---|
| Tema | La IA en la educación |
| Recorte de objeto | El uso de asistentes de IA para preparar clases |
| Recorte de sujetos | Docentes de primer año |
| Recorte de lugar y tiempo | Una facultad, durante 2026 |
| Pregunta | ¿Cómo usan los docentes de primer año de la facultad X los asistentes de IA para preparar sus clases? |

## Los criterios FINER

Para evaluar una pregunta de investigación se usan mucho los **criterios FINER**, difundidos en la investigación clínica y hoy aplicados en todas las disciplinas. Su nombre reúne las iniciales en inglés de cinco condiciones:

| Criterio | Pregunta para hacerte |
|---|---|
| **F**actible | ¿Tengo el tiempo, el acceso a los datos, los recursos y la formación para responderla? |
| **I**nteresante | ¿Me interesa a mí, a mi director y a mi campo lo suficiente para sostener el trabajo? |
| **N**ovedosa | ¿Aporta algo nuevo: confirma, amplía o discute lo que ya se sabe? |
| **É**tica | ¿Se puede investigar sin riesgos indebidos para las personas y con su consentimiento? |
| **R**elevante | ¿Su respuesta importa para la disciplina, la práctica o las políticas? |

A los cinco criterios sumale uno de forma: la pregunta tiene que estar **delimitada** (sujetos, lugar y tiempo) y, en general, ser **abierta**, es decir, no responderse con un sí o un no.

:::atencion La trampa de la pregunta enorme
Las preguntas que parecen más interesantes suelen ser las menos viables. Una tesis de maestría no resuelve un problema nacional: aporta una respuesta precisa a una pregunta acotada. Achicar no es empobrecer.
:::

## La coherencia interna

El problema, la pregunta, el objetivo general y los objetivos específicos tienen que contar la misma historia:

- El **objetivo general** responde a la pregunta principal, con un verbo como describir, analizar, comparar o explicar.
- Los **objetivos específicos** son los pasos necesarios para lograr el general. Si se cumplen todos, el general queda cumplido.
- La **justificación** explica por qué vale la pena responder esa pregunta y para quién.

:::ejemplo Objetivos coherentes
**General**: analizar cómo usan los docentes de primer año de la facultad X los asistentes de IA para preparar sus clases.
**Específicos**: describir qué tareas de preparación delegan en la IA, identificar qué criterios usan para revisar lo que produce y comparar los usos entre áreas disciplinares.
:::

## La IA como copiloto

En todo el curso vamos a usar la IA como un **copiloto**: acompaña, sugiere, revisa y avisa, pero el piloto sos vos. Vos elegís el rumbo (el tema y la pregunta), tomás las decisiones (el método, las fuentes, lo que se afirma) y respondés por el resultado. El copiloto nunca toma el volante: no escribe la tesis, no elige las fuentes por vos y no decide qué es relevante.

| La IA como copiloto | La IA como piloto (lo que no hay que hacer) |
|---|---|
| Te hace preguntas para delimitar el tema | Elige el tema por vos |
| Revisa la coherencia entre pregunta y objetivos | Escribe los objetivos |
| Ordena tu matriz de antecedentes | Inventa o elige las fuentes |
| Da devoluciones sobre tu borrador | Redacta el capítulo |

## Dónde ayuda la IA

En esta etapa, el copiloto puede ser un buen **interlocutor** para pensar el problema:

- **Hacer preguntas** sobre tu tema para ayudarte a delimitarlo.
- **Señalar incoherencias** entre la pregunta y los objetivos.
- **Revisar la pregunta con los criterios FINER**, uno por uno.

:::atencion Lo que la IA no puede decidir
La IA no conoce tu campo, tu institución ni el estado actual de tu tema. Puede sugerir preguntas muy parecidas a las que ya se respondieron o inventar que algo «no fue estudiado». La relevancia de una pregunta se decide con la bibliografía, no con la IA.
:::

:::pasos Un proyecto de tesis en tu asistente de IA
1. En Claude, creá un **proyecto** para tu tesis (en la barra lateral, **Proyectos**). En Gemini, abrí una conversación nueva y usala solo para la tesis.
2. En las **instrucciones del proyecto** escribí tu carrera, el tipo de trabajo que te piden, tu tema y que querés un copiloto crítico que te haga preguntas, no que escriba por vos.
3. Subí con el botón **+** el reglamento de tesis de tu institución.
4. Contá tu tema y pedí que te ayude a delimitarlo con preguntas sobre qué, quiénes, dónde y cuándo.
5. Cuando tengas pregunta y objetivos, pegalos y pedí que señale incoherencias.

Si no lo encontrás:
- [Guía oficial: proyectos en Claude](${CLAUDE_AYUDA}) (en inglés)
- [Guía oficial de Gemini: subir y analizar archivos](${GEMINI_AYUDA})
- Pedile a la misma IA: «¿Dónde está la opción X en la versión actual de esta aplicación?». Si la respuesta no coincide con lo que ves, la guía oficial manda.
:::`,
        },
        {
          kind: "esquema",
          title: "Del tema a los objetivos",
          intro: "Cada paso achica el foco y vuelve la investigación posible.",
          diagram: {
            type: "proceso",
            steps: [
              { title: "Tema", text: "El área amplia que te interesa." },
              { title: "Recorte", text: "Qué, quiénes, dónde y cuándo." },
              { title: "Pregunta", text: "Revisada con los criterios FINER." },
              { title: "Objetivo general", text: "Responde a la pregunta principal." },
              { title: "Objetivos específicos", text: "Los pasos necesarios para lograr el general." },
            ],
          },
        },
        {
          kind: "audiovisual",
          format: "video",
          title: "Video: de la idea a la pregunta",
          minutes: 5,
          script: [
            "Bienvenida al curso: qué vas a construir (el proyecto y el primer capítulo) y cómo está organizado el campus.",
            "La diferencia entre un tema y un problema de investigación, con un ejemplo.",
            "Cómo delimitar: qué, quiénes, dónde y cuándo.",
            "Los tipos de tesis y trabajos finales y los criterios FINER para evaluar una pregunta.",
            "La coherencia entre pregunta, objetivo general y objetivos específicos.",
            "La IA como copiloto: acompaña y revisa, pero el rumbo y las decisiones son tuyos.",
          ],
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Orientaciones para usar la IA en la investigación con criterio.",
          items: [
            {
              title: "Guía para el uso de IA generativa en educación e investigación",
              url: "https://unesdoc.unesco.org/ark:/48223/pf0000389227",
              source: "UNESCO",
              kind: "guía",
              note: "Orientaciones internacionales sobre el uso de la IA en la investigación, con sus riesgos y criterios éticos.",
            },
            {
              title: "ChatGPT para bien: oportunidades y desafíos de los modelos de lenguaje en educación (2023)",
              url: "https://doi.org/10.1016/j.lindif.2023.102274",
              source: "Learning and Individual Differences",
              kind: "investigación",
              note: "Analiza usos posibles de los modelos de lenguaje en la escritura y la investigación, junto con sus límites. De acceso abierto.",
              lang: "en",
            },
          ],
        },
        {
          kind: "practica",
          title: "El problema y los objetivos de tu investigación",
          intro: "Primera pieza del entregable: el problema delimitado, la pregunta, los objetivos y una justificación breve.",
          steps: [
            "Escribí tu tema en una línea y el tipo de trabajo que te pide tu carrera.",
            "Recortalo en qué, quiénes, dónde y cuándo hasta llegar a una pregunta.",
            "Redactá el objetivo general y tres o cuatro objetivos específicos.",
            "Usá la consigna de abajo para revisar la pregunta con los criterios FINER y la coherencia con los objetivos.",
            "Escribí una justificación breve: por qué vale la pena responder esta pregunta y para quién.",
          ],
          prompt: `Estoy por hacer una tesis (o trabajo final) de [carrera y nivel].
Mi tema es: [tema].
Mi pregunta de investigación es: [pregunta].
Mis objetivos son: [objetivo general y específicos].
Tipo de trabajo: [tesina, trabajo final integrador, tesis de maestría o doctoral; empírico, de revisión, estudio de caso, intervención].
Actuá como copiloto y director de tesis exigente:
1. Evaluá la pregunta con cada uno de los criterios FINER (factible, interesante, novedosa, ética y relevante) y decime si está delimitada.
2. Señalá incoherencias entre la pregunta y los objetivos.
3. Indicá qué información me falta para decidir si la pregunta es relevante.
No reescribas por mí: hacéme preguntas y marcá los problemas.`,
          checklist: [
            "La pregunta tiene sujetos, lugar y tiempo definidos.",
            "La pregunta cumple los criterios FINER, en especial el de factibilidad.",
            "El objetivo general responde a la pregunta principal.",
            "Si se cumplen los objetivos específicos, queda cumplido el general.",
            "La justificación dice para quién es relevante la respuesta.",
          ],
          entrega: {
            title: "El problema y los objetivos de tu investigación",
            ask: "Presentá el tipo de trabajo, el recorrido del tema a la pregunta (qué, quiénes, dónde y cuándo), la pregunta de investigación con su revisión según los criterios FINER, el objetivo general, los objetivos específicos y una justificación breve. Indicá qué cambiaste a partir de la revisión con IA y qué observación descartaste y por qué.",
            maxWords: 500,
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Cuál es la diferencia entre un tema y un problema?", back: "El tema es un área amplia. El problema es una pregunta delimitada que se puede investigar." },
            { front: "¿Qué cuatro recortes delimitan una pregunta?", back: "Qué, quiénes, dónde y cuándo." },
            { front: "¿Qué significan las letras FINER?", back: "Factible, interesante, novedosa, ética y relevante." },
            { front: "¿Qué distingue a la IA como copiloto?", back: "Acompaña, sugiere y revisa, pero el rumbo, las decisiones y la responsabilidad son tuyos." },
            { front: "¿Qué tipos de trabajo final hay según su enfoque?", back: "Empírico, de revisión, teórico o ensayo, estudio de caso y proyecto de intervención o innovación." },
            { front: "¿Qué relación hay entre los objetivos específicos y el general?", back: "Los específicos son los pasos necesarios: si se cumplen todos, queda cumplido el general." },
            { front: "¿Por qué la IA no puede decidir si una pregunta es relevante?", back: "Porque no conoce el estado actual del campo: la relevancia se decide con la bibliografía." },
          ],
        },
      ],
      bibliografia: [
        "Browner, W. S., Newman, T. B., Cummings, S. R., Grady, D. G., Huang, A. J., Kanaya, A. M., & Pletcher, M. J. (2022). *Designing clinical research* (5.ª ed.). Wolters Kluwer.",
        "Creswell, J. W., & Creswell, J. D. (2022). *Research design: Qualitative, quantitative, and mixed methods approaches* (6.ª ed.). SAGE.",
        "Kasneci, E., Seßler, K., Küchemann, S., Bannert, M., Dementieva, D., Fischer, F., Gasser, U., Groh, G., Günnemann, S., Hüllermeier, E., Krusche, S., Kutyniok, G., Michaeli, T., Nerdel, C., Pfeffer, J., Poquet, O., Sailer, M., Schmidt, A., Seidel, T., … Kasneci, G. (2023). ChatGPT for good? On opportunities and challenges of large language models for education. *Learning and Individual Differences, 103*, 102274. [https://doi.org/10.1016/j.lindif.2023.102274](https://doi.org/10.1016/j.lindif.2023.102274)",
      ],
      quiz: [
        {
          prompt: "¿Cuál de estas opciones es un problema de investigación y no solo un tema?",
          options: [
            "La evaluación en la universidad",
            "Las tecnologías digitales en la escuela secundaria",
            "¿Qué criterios usan los docentes de primer año de la facultad X para corregir informes en 2026?",
            "La formación docente en la Argentina",
          ],
          correct: 2,
          explanation: "Tiene objeto, sujetos, lugar y tiempo: es una pregunta delimitada.",
        },
        {
          prompt: "Tu pregunta requiere entrevistar a todos los rectores del país en tres meses. ¿Qué criterio FINER falla?",
          options: ["Interesante", "Factible", "Novedosa", "Relevante"],
          correct: 1,
          explanation: "Con el tiempo y el acceso disponibles, no se puede responder: no es factible.",
        },
        {
          prompt: "¿Qué relación tienen que tener los objetivos específicos con el general?",
          options: [
            "Ser temas distintos para ampliar la investigación",
            "Ser los pasos necesarios para lograr el general",
            "Repetir el general con otras palabras",
            "Plantear preguntas nuevas para investigaciones futuras",
          ],
          correct: 1,
          explanation: "Si se cumplen todos los específicos, queda cumplido el general.",
        },
        {
          prompt: "La IA te dice que tu tema «no fue estudiado todavía». ¿Qué hacés?",
          options: [
            "Lo incluís en la justificación como dato confirmado",
            "Lo verificás con una búsqueda en fuentes académicas",
            "Cambiás de tema porque seguro es poco relevante",
            "Le preguntás a otra IA para confirmarlo",
          ],
          correct: 1,
          explanation: "La IA no conoce el estado actual del campo: eso se decide con la bibliografía.",
        },
        {
          prompt: "¿Cuál es el mejor uso de la IA como copiloto en esta etapa?",
          options: [
            "Que elija el tema más original para tu carrera",
            "Que escriba la justificación con datos estadísticos",
            "Que te haga preguntas y marque incoherencias en tu planteo",
            "Que redacte los objetivos sin que tengas que pensarlos",
          ],
          correct: 2,
          explanation: "El copiloto pregunta y revisa: el rumbo y las decisiones quedan en tus manos.",
        },
      ],
    },

    // ───────────────────────── MÓDULO 2 ─────────────────────────
    {
      title: "Estado del arte y matriz de antecedentes",
      goal: "Buscar, organizar y analizar antecedentes en una matriz para construir un estado del arte que muestre el aporte de tu investigación.",
      steps: [
        {
          kind: "lectura",
          title: "Un estado del arte es un argumento",
          body: `El **estado del arte** no es una lista de resúmenes, uno detrás de otro. Es un **argumento**: muestra qué se sabe sobre tu problema, cómo se lo estudió, en qué coinciden y en qué difieren los estudios y qué queda sin responder. Ese hueco es el lugar de tu investigación.

## Buscar con método

Una búsqueda ordenada parte de la pregunta y se puede repetir:

1. **Conceptos centrales**: separá la pregunta en dos o tres conceptos (por ejemplo, «inteligencia artificial», «docentes», «preparación de clases»).
2. **Sinónimos y traducciones**: para cada concepto, sus variantes en castellano y en inglés.
3. **Combinaciones**: unir conceptos con Y (AND) y sinónimos con O (OR).
4. **Criterios de inclusión**: años, idiomas, tipo de estudio y nivel educativo.
5. **Registro**: anotá dónde buscaste, con qué palabras, cuántos resultados hubo y cuántos quedaron.

:::dato Una lógica tomada de las revisiones sistemáticas
La declaración PRISMA 2020, el estándar internacional para informar revisiones sistemáticas, pide registrar las fuentes, la estrategia de búsqueda, los criterios de selección y cuántos estudios se descartaron en cada etapa. Un estado del arte de tesis no tiene que ser una revisión sistemática, pero tomar esa lógica de registro lo vuelve más transparente y fácil de defender.
:::

## La matriz de antecedentes

La matriz es una tabla con una fila por estudio y columnas que permiten comparar:

| Referencia | Objetivo | Sujetos y contexto | Método | Hallazgos | Relación con mi pregunta |
|---|---|---|---|---|---|
| Autor (año) | Qué buscó | A quiénes y dónde | Cómo lo estudió | Qué encontró | Qué aporta o qué deja sin responder |

Con quince a veinte filas, la matriz empieza a mostrar **patrones**: métodos que se repiten, contextos que nadie estudió, resultados que se contradicen.

## De la matriz al texto

Escribir el estado del arte es organizar esos patrones por **ejes**, no por autores:

- **Débil**: «Pérez (2023) estudió… García (2024) estudió… López (2025) estudió…».
- **Con argumento**: «Los estudios sobre el tema coinciden en que… (Pérez, 2023, García, 2024). Sin embargo, casi todos se hicieron en… y ninguno analizó…».

## Dónde ayuda la IA y dónde no

La IA puede ayudarte a **ordenar** lo que ya leíste: proponer ejes para agrupar las filas de la matriz, señalar patrones o contradicciones y revisar si el texto argumenta o enumera.

:::atencion Las referencias inventadas
Los asistentes de IA generan referencias que no existen o con datos equivocados: un estudio publicado en una revista científica encontró que buena parte de las citas producidas por un asistente eran inventadas o tenían errores. Nunca incorpores a la matriz una fuente que no encontraste y abriste vos. La IA trabaja sobre tu matriz, no la llena.
:::

:::idea Para seguir aprendiendo
Si querés profundizar en la búsqueda en bases académicas, el armado de una biblioteca en Zotero y las fichas de lectura, eso lo trabajamos en el curso **IA para la Elaboración de Apuntes y la Gestión Bibliográfica**. Acá nos concentramos en convertir esas fuentes en un estado del arte para tu tesis.
:::

:::pasos Buscar en Google Académico y guardar en Zotero
1. En **Google Académico**, abrí el menú (las tres líneas de arriba a la izquierda) y elegí **Búsqueda avanzada** para combinar palabras, frases exactas y rango de años.
2. Usá el filtro de años de la columna izquierda para quedarte con lo reciente.
3. Abrí cada resultado que te interese: leé al menos el resumen en la fuente original antes de sumarlo.
4. Con el **conector de Zotero** instalado en el navegador, guardá la fuente con un clic en su ícono mientras tenés abierta la página del artículo.
5. Anotá en tu registro las palabras usadas y cuántos resultados quedaron.

Si no lo encontrás:
- [Ayuda oficial de Google Académico](${SCHOLAR_AYUDA})
- [Guía oficial de Zotero: primeros pasos](https://www.zotero.org/support/quick_start_guide) (en inglés)
- Pedile a la IA: «¿Dónde está la opción X en la versión actual de Google Académico (o de Zotero)?». Si la respuesta no coincide con lo que ves, la guía oficial manda.
:::`,
        },
        {
          kind: "presentacion",
          title: "De la búsqueda al estado del arte, paso a paso",
          intro: "Un recorrido visual por lo que leíste: buscar con método, ordenar en una matriz y escribir por ejes.",
          slides: [
            { tipo: "portada", titulo: "De la búsqueda al estado del arte", bajada: "Módulo 2 · Estado del arte y matriz de antecedentes" },
            {
              tipo: "tarjetas",
              titulo: "Buscar con método",
              tarjetas: [
                { icono: "🧩", titulo: "Conceptos", texto: "Dos o tres conceptos centrales de la pregunta" },
                { icono: "🔤", titulo: "Sinónimos", texto: "Variantes en castellano y en inglés" },
                { icono: "🔗", titulo: "Combinaciones", texto: "Y entre conceptos, O entre sinónimos" },
                { icono: "📝", titulo: "Registro", texto: "Dónde, con qué palabras y cuántos resultados" },
              ],
              nota: "Una búsqueda registrada se puede repetir y defender.",
            },
            {
              tipo: "tabla",
              titulo: "La matriz de antecedentes",
              columnas: ["Columna", "Qué anotar"],
              filas: [
                ["Referencia", "Autor y año"],
                ["Objetivo y método", "Qué buscó y cómo"],
                ["Sujetos y contexto", "A quiénes y dónde"],
                ["Hallazgos", "Qué encontró"],
                ["Relación", "Qué aporta a mi pregunta"],
              ],
              nota: "Con quince a veinte filas aparecen los patrones.",
            },
            {
              tipo: "comparacion",
              titulo: "Escribir el estado del arte",
              izq: { titulo: "Por autores", items: ["Un párrafo por estudio", "Resúmenes en fila", "Sin comparación", "El hueco no aparece"] },
              der: { titulo: "Por ejes", items: ["Un párrafo por tema", "Coincidencias y diferencias", "Métodos y contextos comparados", "El hueco justifica tu tesis"] },
            },
            {
              tipo: "pedido",
              titulo: "Un pedido a la IA sobre tu matriz",
              fragmentos: [
                { texto: "Te paso mi matriz de antecedentes con 18 estudios.", etiqueta: "Material propio" },
                { texto: "Proponé tres ejes para agruparlos", etiqueta: "Tarea" },
                { texto: "y señalá qué contextos o métodos no aparecen.", etiqueta: "Análisis" },
                { texto: "No agregues estudios que no estén en la matriz.", etiqueta: "Límite" },
              ],
            },
            {
              tipo: "lista",
              titulo: "Antes de sumar una fuente",
              items: [
                "La encontraste y la abriste vos",
                "Leíste al menos el resumen en la fuente original",
                "Está guardada en Zotero con sus datos completos",
                "Anotaste en la matriz qué aporta a tu pregunta",
              ],
              nota: "La IA trabaja sobre tu matriz, no la llena.",
            },
            { tipo: "cierre", frase: "El hueco del estado del arte es el lugar de tu tesis.", bajada: "Seguí con el esquema del módulo." },
          ],
        },
        {
          kind: "esquema",
          title: "Cuatro momentos del estado del arte",
          intro: "De la pregunta al hueco que justifica tu investigación.",
          diagram: {
            type: "proceso",
            steps: [
              { title: "Buscar", text: "Conceptos, sinónimos, combinaciones y criterios." },
              { title: "Registrar", text: "Fuentes, palabras y resultados en cada etapa." },
              { title: "Organizar", text: "Una fila por estudio en la matriz de antecedentes." },
              { title: "Argumentar", text: "Escribir por ejes y mostrar lo que falta saber." },
            ],
          },
        },
        {
          kind: "audiovisual",
          format: "podcast",
          title: "Podcast: qué se sabe y qué falta saber",
          minutes: 5,
          script: [
            "Apertura: por qué el estado del arte es un argumento y no una lista de resúmenes.",
            "Cómo buscar con método: conceptos, sinónimos, combinaciones y criterios de inclusión.",
            "La lógica de registro de las revisiones sistemáticas aplicada a una tesis.",
            "La matriz de antecedentes y los patrones que aparecen con quince o veinte estudios.",
            "Escribir por ejes y no por autores, con un ejemplo.",
            "La IA sobre tu matriz: ordenar sí, inventar fuentes nunca.",
          ],
        },
        {
          kind: "infografia",
          title: "Mapa del módulo",
          intro: "Las piezas de un estado del arte bien construido.",
          map: {
            center: "Estado del arte",
            branches: [
              { title: "Búsqueda", items: ["Conceptos y sinónimos", "Combinaciones con Y y O", "Criterios de inclusión"] },
              { title: "Registro", items: ["Fuentes consultadas", "Palabras usadas", "Resultados por etapa"] },
              { title: "Matriz", items: ["Una fila por estudio", "Método y contexto", "Relación con mi pregunta"] },
              { title: "Escritura", items: ["Por ejes, no por autores", "Coincidencias y diferencias", "El hueco de la tesis"] },
            ],
          },
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Estándares y evidencia para buscar y citar con cuidado.",
          items: [
            {
              title: "Declaración PRISMA 2020",
              url: "https://doi.org/10.1136/bmj.n71",
              source: "BMJ",
              kind: "guía",
              note: "Estándar internacional para informar revisiones sistemáticas, con su diagrama de flujo de selección de estudios. De acceso abierto.",
              lang: "en",
            },
            {
              title: "Invención y errores en las citas bibliográficas generadas por ChatGPT (2023)",
              url: "https://doi.org/10.1038/s41598-023-41032-5",
              source: "Scientific Reports",
              kind: "investigación",
              note: "Estudio que analizó cientos de referencias generadas por un asistente de IA y encontró muchas inventadas o con errores. De acceso abierto.",
              lang: "en",
            },
          ],
        },
        {
          kind: "practica",
          title: "Tu matriz de antecedentes",
          intro: "Segunda pieza del entregable: la búsqueda registrada, la matriz y un primer texto del estado del arte organizado por ejes.",
          steps: [
            "Separá tu pregunta en conceptos y armá la lista de sinónimos en castellano y en inglés.",
            "Buscá en al menos dos fuentes académicas y registrá palabras, resultados y criterios.",
            "Cargá en la matriz entre diez y veinte estudios que hayas abierto y leído.",
            "Usá la consigna de abajo para proponer ejes y detectar lo que falta.",
            "Escribí dos párrafos del estado del arte organizados por ejes, no por autores.",
          ],
          prompt: `Te paso mi pregunta de investigación y mi matriz de antecedentes.
Pregunta: [tu pregunta]
Matriz: [pegá la tabla con referencia, objetivo, sujetos y contexto, método, hallazgos y relación con mi pregunta]
1. Proponé tres o cuatro ejes para agrupar los estudios.
2. Señalá coincidencias y contradicciones entre los hallazgos.
3. Indicá qué contextos, sujetos o métodos no aparecen en la matriz.
No agregues estudios que no estén en la tabla ni inventes datos sobre ellos.`,
          checklist: [
            "La búsqueda está registrada: fuentes, palabras, resultados y criterios.",
            "Cada estudio de la matriz fue encontrado y abierto por vos.",
            "La matriz tiene la columna de relación con tu pregunta completa.",
            "Los párrafos están organizados por ejes y muestran lo que falta saber.",
          ],
          entrega: {
            title: "Tu matriz de antecedentes",
            ask: "Presentá el registro de tu búsqueda (fuentes, palabras, resultados y criterios), la matriz de antecedentes (o un resumen de ella si es muy extensa) y dos párrafos del estado del arte organizados por ejes. Cerrá indicando qué hueco encontraste y cómo se relaciona con tu pregunta.",
            maxWords: 700,
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Por qué el estado del arte es un argumento?", back: "Porque muestra qué se sabe, cómo se estudió, en qué difieren los estudios y qué queda sin responder." },
            { front: "¿Qué se anota en el registro de la búsqueda?", back: "Las fuentes, las palabras usadas, los resultados y los criterios de inclusión." },
            { front: "¿Qué columnas tiene la matriz de antecedentes?", back: "Referencia, objetivo, sujetos y contexto, método, hallazgos y relación con mi pregunta." },
            { front: "¿Cómo se organiza la escritura del estado del arte?", back: "Por ejes temáticos, no por autores." },
            { front: "¿Qué regla vale para las fuentes que sugiere la IA?", back: "Ninguna entra a la matriz si no la encontraste y la abriste vos." },
          ],
        },
      ],
      bibliografia: [
        "Page, M. J., McKenzie, J. E., Bossuyt, P. M., Boutron, I., Hoffmann, T. C., Mulrow, C. D., Shamseer, L., Tetzlaff, J. M., Akl, E. A., Brennan, S. E., Chou, R., Glanville, J., Grimshaw, J. M., Hróbjartsson, A., Lalu, M. M., Li, T., Loder, E. W., Mayo-Wilson, E., McDonald, S., … Moher, D. (2021). The PRISMA 2020 statement: An updated guideline for reporting systematic reviews. *BMJ, 372*, n71. [https://doi.org/10.1136/bmj.n71](https://doi.org/10.1136/bmj.n71)",
        "Walters, W. H., & Wilder, E. I. (2023). Fabrication and errors in the bibliographic citations generated by ChatGPT. *Scientific Reports, 13*, 14045. [https://doi.org/10.1038/s41598-023-41032-5](https://doi.org/10.1038/s41598-023-41032-5)",
      ],
      quiz: [
        {
          prompt: "¿Qué distingue a un buen estado del arte?",
          options: [
            "Que resume cada estudio en un párrafo, en orden cronológico",
            "Que compara los estudios y muestra lo que queda sin responder",
            "Que incluye la mayor cantidad posible de referencias",
            "Que se limita a estudios publicados en castellano",
          ],
          correct: 1,
          explanation: "Es un argumento que termina mostrando el hueco donde se ubica tu investigación.",
        },
        {
          prompt: "¿Para qué sirve registrar la búsqueda?",
          options: [
            "Para cumplir con un requisito formal sin otra utilidad",
            "Para que la búsqueda se pueda repetir y defender",
            "Para reemplazar la lectura de los estudios encontrados",
            "Para que la IA pueda completar la matriz sola",
          ],
          correct: 1,
          explanation: "La lógica de registro de PRISMA vuelve transparente la selección de estudios.",
        },
        {
          prompt: "Al buscar, ¿cómo se combinan los sinónimos de un mismo concepto?",
          options: ["Con Y (AND)", "Con O (OR)", "Con comillas siempre", "No se combinan"],
          correct: 1,
          explanation: "O amplía con variantes de un concepto. Y une conceptos distintos.",
        },
        {
          prompt: "La IA te sugiere un estudio que encaja perfecto con tu pregunta. ¿Qué hacés?",
          options: [
            "Lo sumás a la matriz con los datos que te dio",
            "Lo buscás y solo lo sumás si lo encontrás y lo abrís",
            "Lo citás aclarando que lo sugirió la IA",
            "Le pedís el resumen completo para no tener que leerlo",
          ],
          correct: 1,
          explanation: "Los asistentes de IA inventan referencias: solo entran las fuentes verificadas.",
        },
        {
          prompt: "¿Cuál es un párrafo de estado del arte organizado por ejes?",
          options: [
            "«Pérez estudió A. Luego García estudió B. López estudió C.»",
            "«Los estudios coinciden en A, pero casi todos se hicieron en B y ninguno analizó C.»",
            "«Hay muchos estudios sobre el tema, todos muy interesantes.»",
            "«El tema fue investigado desde hace años en diferentes países.»",
          ],
          correct: 1,
          explanation: "Compara, agrupa y muestra lo que falta: eso es argumentar.",
        },
      ],
    },

    // ───────────────────────── MÓDULO 3 ─────────────────────────
    {
      title: "Diseño metodológico y ética de la investigación",
      goal: "Elegir y justificar un diseño metodológico coherente con la pregunta, con sus instrumentos y los cuidados éticos que requiere.",
      steps: [
        {
          kind: "lectura",
          title: "El método se elige por la pregunta",
          body: `El **diseño metodológico** es el plan para responder la pregunta: con qué enfoque, a quiénes, con qué instrumentos y cómo se van a analizar los datos. No se elige por preferencia personal sino por lo que la pregunta pide.

## Tres enfoques

| Enfoque | Cuándo conviene | Datos típicos |
|---|---|---|
| Cuantitativo | Medir, comparar grupos o buscar relaciones entre variables | Cuestionarios cerrados, registros, pruebas |
| Cualitativo | Comprender sentidos, experiencias o procesos en su contexto | Entrevistas, observaciones, documentos |
| Mixto | Combinar la amplitud de los números con la profundidad de los relatos | Ambos, integrados en el análisis |

La pista está en el verbo de la pregunta: «¿cuántos?», «¿en qué medida?» o «¿qué relación hay?» suelen pedir un enfoque cuantitativo. «¿Cómo?» o «¿qué sentido le dan?» suelen pedir uno cualitativo.

## Las piezas del diseño

- **Tipo de estudio**: descriptivo, exploratorio, explicativo, estudio de caso, entre otros.
- **Población y muestra**: a quiénes se estudia y cómo se los elige.
- **Instrumentos**: cuestionario, guía de entrevista, grilla de observación.
- **Procedimiento**: cómo y cuándo se recogen los datos.
- **Análisis**: qué se hace con los datos para responder la pregunta.

:::ejemplo La coherencia en una línea
Pregunta: ¿cómo usan los docentes de primer año los asistentes de IA para preparar clases? → Enfoque cualitativo, estudio de caso en una facultad, entrevistas semiestructuradas a doce docentes de distintas áreas, análisis temático de las entrevistas.
:::

## La ética no es un trámite

Investigar con personas exige cuidados que se planifican desde el diseño:

- **Consentimiento informado**: cada participante sabe de qué se trata, qué se le pide, qué riesgos hay y que puede retirarse sin consecuencias.
- **Confidencialidad**: los datos se guardan de forma segura y los resultados no permiten identificar a nadie.
- **Evaluación ética**: muchas instituciones exigen que un comité de ética revise el proyecto antes de empezar. Averiguá si es tu caso.

:::atencion Datos de participantes y herramientas de IA
Nunca subas a un asistente de IA entrevistas, cuestionarios o registros con datos que permitan identificar a los participantes. Si vas a usar IA en el análisis, anonimizá primero y verificá que el consentimiento informado lo permita. En la Argentina, la Ley 25.326 protege los datos personales.
:::

## Dónde ayuda la IA

- **Discutir alternativas** de diseño para tu pregunta y sus ventajas y límites.
- **Revisar instrumentos**: preguntas ambiguas, dobles o que inducen la respuesta.
- **Redactar un borrador** de consentimiento informado en lenguaje claro, que después ajustás al modelo de tu institución.

La decisión metodológica, en cambio, la defendés vos ante el jurado: tenés que poder explicar cada elección.

:::pasos Revisar un instrumento con tu asistente de IA
1. Abrí el **proyecto** de tu tesis en Claude (o la conversación de la tesis en Gemini).
2. Pegá la pregunta, los objetivos y el borrador del instrumento (cuestionario o guía de entrevista).
3. Pedí que marque preguntas ambiguas, dobles o que inducen la respuesta, y que indique qué objetivo cubre cada una.
4. Pedí un borrador de consentimiento informado en lenguaje claro y compáralo con el modelo de tu institución.
5. Probá el instrumento con dos o tres personas parecidas a los participantes antes de usarlo.

Si no lo encontrás:
- [Guía oficial: proyectos en Claude](${CLAUDE_AYUDA}) (en inglés)
- [Guía oficial de Gemini: subir y analizar archivos](${GEMINI_AYUDA})
- Para el consentimiento informado, el comité de ética o la secretaría de investigación de tu institución suele tener un modelo.
:::`,
        },
        {
          kind: "esquema",
          title: "Tres enfoques de investigación",
          intro: "La pregunta indica cuál conviene.",
          diagram: {
            type: "capas",
            layers: [
              { title: "Cuantitativo", text: "Medir, comparar y buscar relaciones entre variables." },
              { title: "Cualitativo", text: "Comprender sentidos, experiencias y procesos en contexto." },
              { title: "Mixto", text: "Integrar números y relatos en un mismo análisis." },
            ],
          },
        },
        {
          kind: "audiovisual",
          format: "video",
          title: "Video: elegir el método y cuidar a los participantes",
          minutes: 5,
          script: [
            "Apertura: el diseño metodológico como plan para responder la pregunta.",
            "Los tres enfoques y cómo el verbo de la pregunta orienta la elección.",
            "Las piezas del diseño: tipo de estudio, muestra, instrumentos, procedimiento y análisis.",
            "Un ejemplo de coherencia entre pregunta y diseño.",
            "Ética: consentimiento informado, confidencialidad y comité de ética.",
            "La IA para revisar instrumentos, con los datos de los participantes siempre protegidos.",
          ],
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Orientaciones sobre IA, datos e integridad en la investigación.",
          items: [
            {
              title: "Guía para el uso de IA generativa en educación e investigación",
              url: "https://unesdoc.unesco.org/ark:/48223/pf0000389227",
              source: "UNESCO",
              kind: "guía",
              note: "Incluye criterios sobre protección de datos y validación humana al usar IA en la investigación.",
            },
            {
              title: "Autoría y herramientas de IA",
              url: "https://publicationethics.org/cope-position-statements/ai-author",
              source: "COPE",
              kind: "guía",
              note: "Posición del Comité de Ética en Publicaciones sobre el uso de IA en la investigación y la escritura.",
              lang: "en",
            },
          ],
        },
        {
          kind: "practica",
          title: "El diseño metodológico de tu investigación",
          intro: "Tercera pieza del entregable: el diseño completo, un instrumento revisado y los cuidados éticos.",
          steps: [
            "Elegí el enfoque y justificalo a partir del verbo de tu pregunta.",
            "Definí tipo de estudio, población y muestra, instrumentos, procedimiento y análisis.",
            "Escribí el borrador de un instrumento y revisalo con la consigna de abajo.",
            "Redactá el consentimiento informado o adaptá el modelo de tu institución.",
            "Averiguá si tu proyecto necesita la evaluación de un comité de ética.",
          ],
          prompt: `Mi pregunta de investigación es: [pregunta].
Mis objetivos son: [objetivos].
Pensé este diseño: [enfoque, tipo de estudio, muestra, instrumentos y análisis].
Este es el borrador de mi instrumento: [pegá las preguntas, sin datos de participantes].
1. Decime si el diseño es coherente con la pregunta y qué alternativas habría.
2. Marcá preguntas ambiguas, dobles o que inducen la respuesta.
3. Indicá qué objetivo cubre cada pregunta y si algún objetivo queda sin cubrir.`,
          checklist: [
            "El enfoque está justificado por la pregunta.",
            "Cada objetivo tiene al menos una fuente de datos.",
            "El instrumento no tiene preguntas ambiguas, dobles ni inductivas.",
            "El consentimiento informado explica propósito, riesgos y derecho a retirarse.",
            "Ningún dato que identifique a participantes pasó por herramientas de IA.",
          ],
          entrega: {
            title: "El diseño metodológico de tu investigación",
            ask: "Presentá el diseño metodológico (enfoque justificado, tipo de estudio, población y muestra, instrumentos, procedimiento y análisis), las principales preguntas del instrumento después de la revisión y los cuidados éticos previstos (consentimiento, confidencialidad y evaluación ética si corresponde).",
            maxWords: 600,
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Qué decide el enfoque metodológico?", back: "La pregunta: lo que pide responder." },
            { front: "¿Qué preguntas suelen pedir un enfoque cualitativo?", back: "Las que preguntan «¿cómo?» o «¿qué sentido le dan?»." },
            { front: "¿Cuáles son las piezas del diseño?", back: "Tipo de estudio, población y muestra, instrumentos, procedimiento y análisis." },
            { front: "¿Qué tiene que decir un consentimiento informado?", back: "De qué se trata, qué se pide, qué riesgos hay y que se puede retirar sin consecuencias." },
            { front: "¿Qué hacés antes de usar IA con datos de participantes?", back: "Anonimizar y verificar que el consentimiento lo permita." },
          ],
        },
      ],
      bibliografia: [
        "Creswell, J. W., & Creswell, J. D. (2022). *Research design: Qualitative, quantitative, and mixed methods approaches* (6.ª ed.). SAGE.",
        "Hernández-Sampieri, R., & Mendoza, C. P. (2023). *Metodología de la investigación: las rutas cuantitativa, cualitativa y mixta* (2.ª ed.). McGraw-Hill.",
        "Miao, F., & Holmes, W. (2024). *Guía para el uso de IA generativa en educación e investigación*. UNESCO. [https://unesdoc.unesco.org/ark:/48223/pf0000389227](https://unesdoc.unesco.org/ark:/48223/pf0000389227)",
      ],
      quiz: [
        {
          prompt: "La pregunta es «¿qué relación hay entre las horas de estudio y las notas en primer año?». ¿Qué enfoque conviene?",
          options: ["Cualitativo", "Cuantitativo", "Ninguno: es una pregunta cerrada", "Solo un estudio de caso"],
          correct: 1,
          explanation: "Buscar relaciones entre variables medibles pide un enfoque cuantitativo.",
        },
        {
          prompt: "La pregunta es «¿qué sentido le dan los docentes a la evaluación entre pares?». ¿Qué enfoque conviene?",
          options: ["Cuantitativo con una prueba", "Cualitativo con entrevistas", "Un experimento con grupo control", "Un análisis de registros de notas"],
          correct: 1,
          explanation: "Comprender sentidos y experiencias pide un enfoque cualitativo.",
        },
        {
          prompt: "¿Qué problema tiene la pregunta «¿Te parece útil y fácil la plataforma?»?",
          options: ["Es demasiado larga", "Es doble: pregunta dos cosas a la vez", "Es abierta", "No tiene problemas"],
          correct: 1,
          explanation: "Útil y fácil son dos cosas distintas: cada una necesita su pregunta.",
        },
        {
          prompt: "¿Qué hacés antes de usar IA para analizar entrevistas?",
          options: [
            "Subirlas completas para que el análisis sea preciso",
            "Anonimizarlas y verificar que el consentimiento lo permita",
            "Pedir permiso al comité después de analizarlas",
            "Nada, si la herramienta es de una empresa conocida",
          ],
          correct: 1,
          explanation: "Los datos que identifican a participantes no pasan por herramientas de IA.",
        },
        {
          prompt: "¿Qué no puede faltar en un consentimiento informado?",
          options: [
            "La hipótesis completa de la investigación",
            "El derecho a retirarse sin consecuencias",
            "Los resultados esperados del estudio",
            "La bibliografía del proyecto",
          ],
          correct: 1,
          explanation: "La participación es voluntaria y se puede abandonar en cualquier momento.",
        },
      ],
    },

    // ───────────────────────── MÓDULO 4 ─────────────────────────
    {
      title: "Escritura del primer capítulo con integridad",
      goal: "Escribir el borrador del primer capítulo con voz propia, usar la IA como revisora y declarar su uso según las normas vigentes.",
      steps: [
        {
          kind: "lectura",
          title: "Escribir con voz propia",
          body: `Con el problema, el estado del arte y el diseño en mano, llega el momento de escribir. El **primer capítulo** (o la introducción, según el reglamento de tu institución) presenta el problema, la pregunta, los objetivos, la justificación y la organización del trabajo. Es lo primero que lee el jurado y lo último que conviene dar por terminado.

## La estructura del primer capítulo

| Parte | Qué hace |
|---|---|
| Presentación del problema | Sitúa el tema y muestra la situación que motiva la investigación |
| Pregunta y objetivos | Dice con precisión qué se va a responder |
| Justificación | Explica por qué vale la pena y para quién |
| Alcances y límites | Aclara qué abarca la investigación y qué no |
| Organización del trabajo | Anticipa qué hay en cada capítulo |

## Párrafos que avanzan

Cada párrafo académico tiene una **idea principal** al comienzo, la desarrolla con evidencia o argumentos y se **conecta** con el siguiente. Una prueba sencilla: si leés solo la primera oración de cada párrafo, tendría que entenderse el recorrido del capítulo.

## La IA como revisora, no como autora

La diferencia entre usar la IA con integridad y no hacerlo está en **quién escribe**. La IA puede revisar un texto tuyo y darte devoluciones:

- **Coherencia**: si la justificación responde a la pregunta, si los objetivos coinciden con lo que promete el capítulo.
- **Claridad**: oraciones demasiado largas, términos usados con sentidos distintos.
- **Estructura**: párrafos sin idea principal, saltos sin conexión.
- **Lector crítico**: qué preguntaría un jurado al leer el capítulo.

:::atencion Lo que no se delega
Las ideas, los argumentos, el análisis y la redacción son tuyos. Las posiciones internacionales sobre ética en publicaciones coinciden en que una herramienta de IA no puede ser autora, porque no puede asumir responsabilidad por el trabajo, y en que quien escribe responde por todo el contenido, incluido lo que produjo con ayuda de la IA.
:::

## Declarar el uso de IA

Cada vez más instituciones y revistas piden **declarar** cómo se usó la IA. Una buena declaración dice:

- **Qué herramienta** se usó.
- **Para qué** (por ejemplo, revisar la coherencia del capítulo o detectar ambigüedades en un instrumento).
- **Qué no** hizo (por ejemplo, no redactó el texto ni produjo referencias).
- Que **quien escribe** revisó todo y asume la responsabilidad del contenido.

Si citás un texto producido por la IA, seguí el formato de tu norma de citación: la guía de estilo APA publica cómo hacerlo.

:::idea Para seguir aprendiendo
Si querés un protocolo completo para verificar referencias, citas y datos antes de entregar, ese es el eje del módulo 4 del curso **IA para la Elaboración de Apuntes y la Gestión Bibliográfica**.
:::

## Dónde ayuda la IA

- **Devoluciones sobre un borrador** a partir de criterios que vos definís.
- **Simular un jurado** que hace preguntas difíciles.
- **Detectar inconsistencias** entre el primer capítulo y los objetivos.

:::pasos Pedir y gestionar devoluciones sobre tu borrador
1. Escribí el borrador del capítulo vos, en Documentos de Google o en tu procesador de texto.
2. En el **proyecto** de la tesis en Claude (o en la conversación de Gemini), pegá el borrador y los criterios de la consigna de esta práctica. Pedí devoluciones, no reescritura.
3. Si compartís el borrador con tu director, pedile que use el **modo Sugerencias** de Documentos de Google: cada cambio queda marcado y vos decidís si lo aceptás.
4. Para cambiar de modo, usá el selector de modo de edición de la esquina superior derecha del documento y elegí **Sugerencias**.
5. Al terminar, escribí la declaración de uso de IA y guardala junto al borrador.

Si no lo encontrás:
- [Guía oficial: sugerir cambios en Documentos de Google](${DOCS_SUGERIR})
- [Guía oficial: proyectos en Claude](${CLAUDE_AYUDA}) (en inglés)
- Pedile a la IA: «¿Dónde está la opción X en la versión actual de Documentos de Google?». Si la respuesta no coincide con lo que ves, la guía oficial manda.
:::`,
        },
        {
          kind: "esquema",
          title: "Quién hace qué al escribir",
          intro: "La línea entre apoyo e integridad está en quién escribe.",
          diagram: {
            type: "comparacion",
            left: {
              title: "Lo hacés vos",
              items: ["Las ideas y los argumentos", "El análisis de los datos", "La redacción del capítulo", "La selección de fuentes", "La responsabilidad por todo el texto"],
            },
            right: {
              title: "Puede ayudar la IA",
              items: ["Revisar coherencia", "Marcar ambigüedades", "Señalar párrafos sin idea principal", "Simular preguntas del jurado", "Siempre declarada"],
            },
          },
        },
        {
          kind: "audiovisual",
          format: "podcast",
          title: "Podcast: la IA como lectora crítica de tu tesis",
          minutes: 5,
          script: [
            "Apertura: por qué el primer capítulo es lo primero que lee el jurado y lo último que se termina.",
            "La estructura del primer capítulo: problema, pregunta, objetivos, justificación, alcances y organización.",
            "Párrafos que avanzan: la prueba de leer solo las primeras oraciones.",
            "La IA como revisora y no como autora: qué se puede pedir y qué no se delega.",
            "Cómo escribir una declaración de uso de IA.",
            "Cierre: el proyecto completo y los próximos pasos con tu director.",
          ],
        },
        {
          kind: "infografia",
          title: "Mapa del módulo",
          intro: "Las piezas de un primer capítulo escrito con integridad.",
          map: {
            center: "Primer capítulo",
            branches: [
              { title: "Estructura", items: ["Problema", "Pregunta y objetivos", "Justificación", "Alcances y organización"] },
              { title: "Escritura", items: ["Idea principal al comienzo", "Evidencia y argumentos", "Conexión entre párrafos"] },
              { title: "IA como revisora", items: ["Coherencia y claridad", "Preguntas del jurado", "Sin reescribir por vos"] },
              { title: "Integridad", items: ["La IA no es autora", "Declaración de uso", "Responsabilidad de quien escribe"] },
            ],
          },
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Normas internacionales sobre autoría, IA y citación.",
          items: [
            {
              title: "Autoría y herramientas de IA",
              url: "https://publicationethics.org/cope-position-statements/ai-author",
              source: "COPE",
              kind: "guía",
              note: "Por qué una herramienta de IA no puede figurar como autora y cómo declarar su uso.",
              lang: "en",
            },
            {
              title: "Cómo citar la IA generativa en estilo APA",
              url: "https://apastyle.apa.org/blog/cite-generative-ai-references",
              source: "APA Style",
              kind: "guía",
              note: "Formatos de referencia actualizados para citar textos producidos con herramientas de IA.",
              lang: "en",
            },
          ],
        },
        {
          kind: "practica",
          title: "El borrador de tu primer capítulo",
          intro: "Cuarta pieza del entregable: el primer capítulo escrito por vos, revisado con IA y con su declaración de uso.",
          steps: [
            "Armá el esquema del capítulo con sus cinco partes.",
            "Escribí el borrador completo vos, sin pedirle a la IA que redacte.",
            "Usá la consigna de abajo para pedir devoluciones sobre el borrador.",
            "Decidí qué devoluciones tomás y cuáles no, y corregí.",
            "Escribí la declaración de uso de IA de todo el proyecto.",
          ],
          prompt: `Te paso el borrador del primer capítulo de mi tesis (o trabajo final). Lo escribí yo.
[pegá el borrador]
Mi pregunta y mis objetivos son: [pregunta y objetivos].
Actuá como lector crítico y dame devoluciones, sin reescribir el texto:
1. ¿La justificación responde a la pregunta? ¿Los objetivos coinciden con lo que promete el capítulo?
2. Marcá párrafos sin idea principal o sin conexión con el siguiente.
3. Señalá oraciones confusas y términos usados con sentidos distintos.
4. Escribí tres preguntas difíciles que haría un jurado al leer el capítulo.`,
          checklist: [
            "El capítulo tiene problema, pregunta y objetivos, justificación, alcances y organización.",
            "Leyendo solo las primeras oraciones se entiende el recorrido.",
            "El texto es tuyo: la IA dio devoluciones, no redactó.",
            "Todas las referencias citadas fueron verificadas.",
            "La declaración de uso de IA dice qué herramienta, para qué y qué no hizo.",
          ],
          entrega: {
            title: "El borrador de tu primer capítulo",
            ask: "Presentá un fragmento representativo del borrador del primer capítulo (o un resumen de cada una de sus partes), las devoluciones de la IA que tomaste y las que descartaste con su porqué, y la declaración de uso de IA de tu proyecto.",
            maxWords: 700,
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Qué partes tiene el primer capítulo?", back: "Problema, pregunta y objetivos, justificación, alcances y límites, y organización del trabajo." },
            { front: "¿Qué prueba muestra si los párrafos avanzan?", back: "Leer solo la primera oración de cada uno: tendría que entenderse el recorrido." },
            { front: "¿Por qué la IA no puede ser autora?", back: "Porque no puede asumir responsabilidad por el trabajo." },
            { front: "¿Qué dice una buena declaración de uso de IA?", back: "Qué herramienta, para qué, qué no hizo y que quien escribe revisó y responde por todo." },
            { front: "¿Qué le pedís a la IA sobre tu borrador?", back: "Devoluciones sobre coherencia, claridad y estructura, no que lo reescriba." },
          ],
        },
      ],
      bibliografia: [
        "Committee on Publication Ethics. (2023, 13 de febrero). *Authorship and AI tools*. [https://publicationethics.org/cope-position-statements/ai-author](https://publicationethics.org/cope-position-statements/ai-author)",
        "McAdoo, T., Denneny, S., & Lee, C. (2025, 9 de septiembre). *Citing generative AI in APA Style: Part 1—Reference formats*. APA Style Blog. [https://apastyle.apa.org/blog/cite-generative-ai-references](https://apastyle.apa.org/blog/cite-generative-ai-references)",
      ],
      quiz: [
        {
          prompt: "¿Qué hace la sección de alcances y límites del primer capítulo?",
          options: [
            "Presenta los resultados principales de la investigación",
            "Aclara qué abarca la investigación y qué no",
            "Enumera la bibliografía consultada",
            "Describe los instrumentos de recolección de datos",
          ],
          correct: 1,
          explanation: "Delimita el trabajo para que el lector sepa qué esperar.",
        },
        {
          prompt: "¿Cuál es un uso íntegro de la IA en la escritura de la tesis?",
          options: [
            "Pedirle que redacte la justificación a partir de tus notas",
            "Pedirle devoluciones sobre la coherencia de tu borrador",
            "Pedirle que complete las referencias que faltan",
            "Pedirle que reescriba el capítulo con mejor estilo",
          ],
          correct: 1,
          explanation: "La IA revisa un texto tuyo: las ideas y la redacción siguen siendo propias.",
        },
        {
          prompt: "Según las posiciones de ética en publicaciones, ¿por qué la IA no puede ser autora?",
          options: [
            "Porque escribe con errores de ortografía",
            "Porque no puede asumir responsabilidad por el trabajo",
            "Porque sus textos son siempre demasiado breves",
            "Porque no sabe citar en formato APA",
          ],
          correct: 1,
          explanation: "La autoría implica responder por el contenido, algo que una herramienta no puede hacer.",
        },
        {
          prompt: "¿Qué no puede faltar en una declaración de uso de IA?",
          options: [
            "La conversación completa con la herramienta",
            "Qué herramienta se usó y para qué",
            "El precio del plan de la herramienta",
            "Una opinión sobre la calidad de la IA",
          ],
          correct: 1,
          explanation: "La declaración dice qué herramienta, para qué, qué no hizo y quién responde.",
        },
        {
          prompt: "Tu director quiere proponerte cambios sin borrar tu texto. ¿Qué le pedís?",
          options: [
            "Que edite directamente el documento",
            "Que use el modo Sugerencias del documento",
            "Que te mande los cambios en un mensaje aparte",
            "Que imprima el borrador y lo corrija a mano",
          ],
          correct: 1,
          explanation: "Cada sugerencia queda marcada y vos decidís si la aceptás.",
        },
      ],
    },
  ],
  deliverable: {
    title: "Proyecto de tesis o trabajo final y borrador del primer capítulo",
    description: "Un proyecto de investigación completo y coherente (problema, estado del arte y diseño metodológico) junto con el borrador del primer capítulo y la declaración de uso de IA.",
    steps: [
      "El problema delimitado, la pregunta, los objetivos y la justificación (módulo 1).",
      "La búsqueda registrada, la matriz de antecedentes y un primer texto del estado del arte (módulo 2).",
      "El diseño metodológico con un instrumento revisado y los cuidados éticos (módulo 3).",
      "El borrador del primer capítulo con la declaración de uso de IA (módulo 4).",
      "Un texto de integración que explique la coherencia del proyecto.",
    ],
    criteria: [
      "La pregunta es investigable, delimitada y viable, y los objetivos son coherentes con ella.",
      "El estado del arte argumenta por ejes y todas sus fuentes están verificadas.",
      "El diseño metodológico está justificado por la pregunta y prevé los cuidados éticos.",
      "El capítulo tiene voz propia y la IA se usó como revisora, con declaración de uso.",
      "No se usaron datos que identifiquen a participantes con herramientas de IA.",
    ],
    integracion: {
      ask: "Explicá la coherencia de tu proyecto: cómo el estado del arte justifica la pregunta, por qué el diseño metodológico permite responderla y qué decisiones tomaste vos frente a las devoluciones de la IA. Cerrá con los próximos pasos que vas a encarar con tu director.",
      maxWords: 300,
    },
  },
  final: [
    {
      prompt: "¿Qué convierte un tema en un problema de investigación?",
      options: [
        "Elegir un tema de actualidad",
        "Delimitarlo en una pregunta con objeto, sujetos, lugar y tiempo",
        "Encontrar muchas fuentes sobre el tema",
        "Plantearlo con un título atractivo",
      ],
      correct: 1,
      explanation: "La delimitación lo vuelve investigable.",
    },
    {
      prompt: "¿Qué criterio FINER pregunta si la investigación se puede hacer sin riesgos indebidos para las personas?",
      options: ["Factible", "Ética", "Novedosa", "Interesante"],
      correct: 1,
      explanation: "El criterio ético pide proteger a los participantes y contar con su consentimiento.",
    },
    {
      prompt: "¿Qué muestra al final un buen estado del arte?",
      options: [
        "La cantidad de fuentes consultadas",
        "El hueco donde se ubica la investigación",
        "Los autores más citados del campo",
        "La historia completa del tema",
      ],
      correct: 1,
      explanation: "Lo que queda sin responder justifica la tesis.",
    },
    {
      prompt: "¿Qué estándar internacional ofrece una lógica de registro útil para la búsqueda bibliográfica?",
      options: ["WCAG 2.2", "PRISMA 2020", "ISO 9001", "APA 7"],
      correct: 1,
      explanation: "PRISMA 2020 pide registrar fuentes, estrategia, criterios y descartes.",
    },
    {
      prompt: "¿Cómo se organiza la matriz de antecedentes?",
      options: [
        "Una fila por estudio y columnas para comparar",
        "Un párrafo por autor en orden alfabético",
        "Una lista de títulos sin otros datos",
        "Un resumen general de todos los estudios",
      ],
      correct: 0,
      explanation: "Las columnas permiten ver patrones entre estudios.",
    },
    {
      prompt: "¿Qué orienta la elección del enfoque metodológico?",
      options: ["La preferencia del tesista", "Lo que pide la pregunta", "La moda en el campo", "La herramienta de IA disponible"],
      correct: 1,
      explanation: "El método se elige por la pregunta.",
    },
    {
      prompt: "¿Qué cuidado ético se planifica antes de recoger datos?",
      options: [
        "El consentimiento informado de los participantes",
        "La elección del título de la tesis",
        "El formato de la bibliografía",
        "La cantidad de capítulos",
      ],
      correct: 0,
      explanation: "Cada participante tiene que saber de qué se trata y poder retirarse.",
    },
    {
      prompt: "¿Cuál de estos pedidos a la IA respeta la integridad académica?",
      options: [
        "«Escribí la introducción de mi tesis»",
        "«Marcá los párrafos de mi borrador que no tienen idea principal»",
        "«Agregá diez referencias recientes sobre mi tema»",
        "«Analizá estas entrevistas con nombres reales»",
      ],
      correct: 1,
      explanation: "Pedir devoluciones sobre un texto propio es usar la IA como revisora.",
    },
    {
      prompt: "Si la IA es tu copiloto, ¿quién responde por el contenido de la tesis?",
      options: ["La herramienta de IA", "El director de tesis", "Quien la escribe", "La institución"],
      correct: 2,
      explanation: "Quien escribe asume la responsabilidad por todo el contenido.",
    },
    {
      prompt: "¿Qué hacés con una referencia que te dio la IA y no lograste encontrar?",
      options: ["La citás igual", "No la usás", "La citás aclarando la duda", "Le pedís a la IA que la confirme"],
      correct: 1,
      explanation: "Las fuentes que no se pueden verificar no se usan.",
    },
  ],
};

export default curso;
