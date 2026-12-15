import type { CourseContent } from "./types";

const curso: CourseContent = {
  slug: "gemini-notebook-educacion-superior",
  welcome:
    "Gemini Notebook (la herramienta de Google que hasta julio de 2026 se llamaba NotebookLM) trabaja sobre las fuentes que vos le das: tu programa, tu bibliografía, tus reglamentos. En este curso vas a armar el cuaderno de una unidad de tu materia, aprender a hacerle preguntas que crucen documentos con citas verificables y producir una guía de estudio y un resumen en audio para tus estudiantes.",
  outcomes: [
    "Seleccionar y organizar las fuentes de una unidad en un cuaderno bien curado.",
    "Hacer consultas que crucen varios documentos y verificar cada cita.",
    "Diseñar guías de estudio, tarjetas y cuestionarios orientados a la práctica de recuperación.",
    "Producir y revisar un resumen en audio de una unidad, pensado para tus estudiantes.",
  ],
  herramientas: [
    { name: "Gemini Notebook (ex NotebookLM)", url: "https://notebooklm.google.com", note: "Entrás con tu cuenta de Google. La dirección anterior redirige sola a la herramienta." },
    { name: "Centro de ayuda de Gemini Notebook", url: "https://support.google.com/notebooklm", note: "Ayuda oficial de Google sobre fuentes, cuadernos y resúmenes en audio." },
  ],
  primerosPasos: `:::pasos Entrar a Gemini Notebook y dejarlo listo
1. Entrá en notebooklm.google.com con tu cuenta de Google (personal o institucional). En el celular, instalá la app de Gemini Notebook.
2. Si la página no está en castellano, cambiá el idioma desde la configuración de tu cuenta de Google.
3. Prepará en una carpeta (o en Google Drive) las fuentes de una unidad de tu materia: programa, dos o tres lecturas en PDF y, si querés, un video público de YouTube con subtítulos.
4. Revisá que ninguna fuente tenga datos personales de estudiantes.

Si no lo encontrás:
- [Guía oficial: crear un cuaderno](https://support.google.com/notebooklm/answer/16206563?hl=es-419)
- Pedile a Gemini: «¿Dónde está la opción X en la versión actual de Gemini Notebook?». Si la respuesta no coincide con lo que ves, la guía oficial manda.
:::`,
  modules: [
    // ───────────────────────── MÓDULO 1 ─────────────────────────
    {
      title: "Curaduría de fuentes propias",
      goal: "Armar el cuaderno de una unidad con fuentes seleccionadas, nombradas y descriptas, listo para trabajar con citas confiables.",
      steps: [
        {
          kind: "lectura",
          title: "El cuaderno vale lo que valen sus fuentes",
          body: `Gemini Notebook es un cuaderno de investigación con IA: cargás documentos (PDF, documentos y presentaciones de Google, páginas web, videos de YouTube, archivos de audio, textos pegados) y la herramienta responde **a partir de esas fuentes**, con citas numeradas que te llevan al fragmento original. A esto se lo llama trabajar con **material cerrado**: la IA no responde "de memoria", sino sobre lo que vos elegiste.

Por eso el primer trabajo no es técnico, sino de **curaduría**: decidir qué entra y qué no.

:::idea Principio de curaduría
Un cuaderno chico y bien elegido responde mejor que uno grande y desordenado. Cada fuente tiene que tener un motivo para estar.
:::

## Un cuaderno por unidad

Conviene armar **un cuaderno por unidad temática** (no uno para toda la materia). Así las respuestas se concentran en lo relevante y es más fácil revisar las citas. Un cuaderno típico de una unidad puede tener:

| Tipo de fuente | Para qué sirve | Ejemplo |
|---|---|---|
| Programa de la materia | Encuadre: objetivos, contenidos, evaluación | Programa 2026, unidad 3 |
| Bibliografía obligatoria | Núcleo conceptual | Capítulos y artículos de la unidad |
| Material propio | Tu mirada y tus ejemplos | Presentaciones, apuntes de clase |
| Normativa o reglamentos | Reglas de juego | Reglamento de cursada, régimen de evaluación |
| Fuente de contraste | Otra perspectiva | Un artículo con una postura distinta |

## Criterios para elegir

- **Pertinencia**: ¿responde a los objetivos de la unidad?
- **Autoridad**: ¿quién lo escribió y dónde se publicó?
- **Actualidad**: ¿sigue vigente para tu disciplina?
- **Legibilidad para la herramienta**: un PDF escaneado como imagen o con mala calidad puede leerse mal. Si podés, usá versiones con texto seleccionable.
- **Diversidad**: incluí al menos una fuente con otra mirada, para que las síntesis no sean de un solo autor.

## Nombrar y describir

Los nombres de archivo importan: "Documento1.pdf" no le dice nada a nadie. Usá un formato fijo, por ejemplo **Autor (año) – Título breve**. Y sumá una **nota de guía** al cuaderno: un texto breve donde explicás qué es cada fuente, por qué está y cómo se relaciona con los objetivos. Esa nota ayuda a la herramienta y a cualquier colega que use el cuaderno.

:::atencion Derechos y datos personales
Cargá material que tengas derecho a usar con tus estudiantes. No subas planillas con datos personales (nombres, documentos, notas) de estudiantes: un cuaderno de estudio no los necesita. Revisá también las condiciones de uso de tu institución.
:::

## Lo que cambió en 2026

En julio de 2026, NotebookLM pasó a llamarse **Gemini Notebook**. Según Google, es el mismo producto: los cuadernos y los enlaces anteriores siguen funcionando. Ahora también se puede llegar a ellos desde la app de Gemini y la Búsqueda, además de ejecutar código para analizar datos. Si encontrás material o tutoriales que dicen «NotebookLM», hablan de esta misma herramienta. Los nombres de menús y los límites de fuentes varían según el plan y la versión, así que en este curso nos concentramos en **criterios** que sirven más allá de dónde esté cada botón, y en cada módulo te dejamos los pasos generales con la guía oficial.

:::pasos Crear el cuaderno y cargar las fuentes
1. En la pantalla de inicio, elegí crear un cuaderno nuevo. Se abre una ventana para subir la primera fuente.
2. Subí los PDF, elegí documentos de Google Drive, pegá un enlace web o de YouTube, o pegá texto copiado.
3. Para sumar más, usá **+ Agregar** en el panel **Fuentes**.
4. Cambiá el título del cuaderno por uno que diga la materia y la unidad (tocá el título arriba a la izquierda).
5. Abrí cada fuente desde el panel para revisar que se haya leído bien. Si un PDF escaneado aparece vacío o con errores, buscá una versión con texto.
6. Con las casillas de cada fuente elegís cuáles usa el chat en cada pregunta.

Si no lo encontrás:
- [Guía oficial: agregar fuentes a tu cuaderno](https://support.google.com/notebooklm/answer/16215270?hl=es-419)
- Pedile a Gemini: «¿Dónde está la opción X en la versión actual de Gemini Notebook?». Si la respuesta no coincide con lo que ves, la guía oficial manda.
:::`,
        },
        {
          kind: "esquema",
          title: "De la carpeta desordenada al cuaderno curado",
          intro: "Cuatro pasos antes de hacer la primera pregunta.",
          diagram: {
            type: "proceso",
            steps: [
              { title: "Seleccionar", text: "Elegí 5 a 12 fuentes pertinentes para la unidad, con al menos una de contraste." },
              { title: "Preparar", text: "Versiones con texto legible, sin datos personales." },
              { title: "Nombrar", text: "Autor (año) – Título breve, siempre igual." },
              { title: "Describir", text: "Una nota de guía: qué es cada fuente y para qué está." },
            ],
          },
        },
        {
          kind: "audiovisual",
            format: "video",
            title: "Video: armar el cuaderno de una unidad",
            minutes: 6,
            script: [
              "Apertura: un cuaderno responde tan bien como las fuentes que le das: la idea de material cerrado.",
              "Criterios de curaduría: qué fuentes entran, cuáles quedan afuera y por qué.",
              "Nombrar cada fuente con autor, año y título breve. Describirla en una línea.",
              "La nota de guía: qué trabaja la unidad y qué preguntas orientan el estudio.",
              "La primera pregunta de control y cómo revisar que las citas lleven al párrafo correcto.",
              "Cierre: derechos sobre el material y nada de datos personales de estudiantes."
            ]
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Documentación oficial y guías de uso.",
          items: [
            {
              title: "Información sobre NotebookLM (centro de ayuda)",
              url: "https://support.google.com/notebooklm/answer/16164461",
              source: "Google",
              kind: "documentación",
              note: "Qué tipos de fuentes acepta y qué formatos puede generar a partir de ellas.",
            },
            {
              title: "8 consejos de expertos para empezar con NotebookLM",
              url: "https://blog.google/technology/ai/notebooklm-beginner-tips/",
              source: "Google",
              kind: "guía",
              note: "Recomendaciones del equipo del producto para organizar cuadernos y fuentes.",
              lang: "en",
            },
          ],
        },
        {
          kind: "practica",
          title: "Tu cuaderno de una unidad",
          intro: "Primera pieza del entregable: el cuaderno curado de una unidad de tu materia.",
          steps: [
            "Elegí una unidad y juntá sus fuentes en una carpeta. Descartá lo que no responde a los objetivos.",
            "Renombrá cada archivo con el formato Autor (año) – Título breve.",
            "Creá el cuaderno en Gemini Notebook y cargá las fuentes.",
            "Agregá una nota de guía con la consigna de abajo como punto de partida y corregila.",
            "Hacé una pregunta de control: «¿Qué fuentes tratan el concepto X?» y revisá las citas.",
          ],
          prompt: `A partir de las fuentes de este cuaderno, redactá una nota de guía para la unidad [nombre] de la materia [nombre].
Para cada fuente indicá: autor y año, tipo de documento, idea central en una oración y con qué objetivo de la unidad se relaciona.
Al final, señalá si hay algún objetivo de la unidad que ninguna fuente cubra bien.
Usá solo la información de las fuentes y citá cada afirmación.`,
          checklist: [
            "El cuaderno tiene entre 5 y 12 fuentes, todas pertinentes.",
            "Los nombres siguen el mismo formato.",
            "Hay al menos una fuente con otra perspectiva.",
            "No hay datos personales de estudiantes.",
            "La nota de guía fue revisada y corregida por vos.",
          ],
          entrega: {
            title: "Tu cuaderno curado",
            ask: "Listá las fuentes de tu cuaderno (autor, año, título breve y una línea de descripción de cada una), pegá tu nota de guía y contá qué respondió a tu pregunta de control y si las citas llevaban al lugar correcto.",
            maxWords: 450
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Qué significa trabajar con «material cerrado»?", back: "Que la herramienta responde a partir de las fuentes que vos cargaste, con citas al fragmento original." },
            { front: "¿Por qué conviene un cuaderno por unidad y no uno por materia?", back: "Porque las respuestas se concentran en lo relevante y las citas son más fáciles de revisar." },
            { front: "Nombrá tres criterios de selección de fuentes.", back: "Pertinencia, autoridad, actualidad (también legibilidad y diversidad)." },
            { front: "¿Qué es la nota de guía?", back: "Un texto breve que explica qué es cada fuente, por qué está y con qué objetivo se relaciona." },
            { front: "¿Qué nombre tiene NotebookLM desde 2026?", back: "Gemini Notebook." },
          ],
        },
      ],
      bibliografia: [
        "Google. (s. f.). *Información sobre NotebookLM* [Centro de ayuda de NotebookLM]. [https://support.google.com/notebooklm/answer/16164461](https://support.google.com/notebooklm/answer/16164461)",
        "Miao, F., & Holmes, W. (2024). *Guía para el uso de IA generativa en educación e investigación*. UNESCO. [https://unesdoc.unesco.org/ark:/48223/pf0000389227](https://unesdoc.unesco.org/ark:/48223/pf0000389227)"
      ],
      quiz: [
        {
          prompt: "¿Qué diferencia principal tiene Gemini Notebook frente a un chat general?",
          options: ["Responde más rápido porque usa un modelo más liviano", "Responde a partir de las fuentes que cargaste, con citas", "Funciona sin conexión a internet una vez descargado", "Busca en más sitios web y combina todos los resultados"],
          correct: 1,
          explanation: "Trabaja con material cerrado y cita el fragmento de origen.",
        },
        {
          prompt: "¿Cuál es el nombre de archivo más útil?",
          options: ["scan_0034_capitulo_dos_version_corregida.pdf", "Final final v2 (la buena) - revisar después.pdf", "Rahmani y otros (2024) – Abandono en la educación en línea.pdf", "Lectura obligatoria unidad 1 - semana 3 - copia.pdf"],
          correct: 2,
          explanation: "El formato Autor (año) – Título permite identificar cada fuente en las citas.",
        },
        {
          prompt: "Tenés un PDF escaneado de baja calidad. ¿Qué riesgo hay?",
          options: ["Ninguno: la herramienta mejora sola la calidad de cualquier imagen", "Que la herramienta lo lea mal y las citas no sean confiables", "Que se borre del cuaderno al cabo de unos días", "Que ocupe todo el espacio disponible del cuaderno"],
          correct: 1,
          explanation: "Si el texto no es legible, la herramienta puede interpretarlo mal.",
        },
        {
          prompt: "¿Por qué incluir una fuente de contraste?",
          options: ["Para que el cuaderno tenga más material", "Para que las síntesis no reflejen una sola mirada", "Porque la herramienta necesita al menos dos autores", "Para que las respuestas sean más cortas"],
          correct: 1,
          explanation: "La diversidad de perspectivas mejora la calidad de las síntesis.",
        },
        {
          prompt: "¿Qué no deberías cargar en un cuaderno de estudio?",
          options: ["El programa de la materia con objetivos y contenidos", "Capítulos de la bibliografía", "Una planilla con nombres y notas de estudiantes", "Tus presentaciones de clase en formato de diapositivas"],
          correct: 2,
          explanation: "Los datos personales de estudiantes no tienen que estar en un cuaderno de estudio.",
        },
      ],
    },

    // ───────────────────────── MÓDULO 2 ─────────────────────────
    {
      title: "Síntesis cruzada de documentos",
      goal: "Formular preguntas que comparen y relacionen varias fuentes y verificar cada cita antes de usar la respuesta.",
      steps: [
        {
          kind: "lectura",
          title: "Preguntar entre documentos y verificar",
          body: `La potencia de un cuaderno aparece cuando le pedís que **relacione** fuentes: comparar autores, encontrar acuerdos y tensiones, rastrear un concepto a lo largo de la bibliografía o contrastar lo que dice el reglamento con lo que dice el programa. A eso lo llamamos **síntesis cruzada**.

## Cinco tipos de preguntas que cruzan fuentes

| Tipo | Ejemplo |
|---|---|
| Comparar | ¿En qué coinciden y en qué difieren las dos revisiones sobre el abandono universitario? |
| Rastrear | ¿Cómo se define «evaluación formativa» en cada una de las fuentes? |
| Contrastar | ¿El programa y el reglamento dicen lo mismo sobre la condición de regularidad? |
| Detectar huecos | ¿Qué objetivo de la unidad no está cubierto por la bibliografía? |
| Aplicar | Con los conceptos de las fuentes, ¿cómo analizarías este caso? [pegar caso] |

:::idea La forma de la pregunta
Pedí explícitamente que **cite cada afirmación** y que **diga cuando algo no está en las fuentes**. Si la pregunta es amplia, pedí la respuesta en tabla: obliga a separar autor por autor.
:::

## Las citas no son garantía: son una invitación a verificar

Cada afirmación de la respuesta trae un número que te lleva al fragmento original. Eso no significa que la afirmación sea correcta: la herramienta puede **resumir mal**, sacar una frase de contexto o atribuirle a un autor algo que el autor cita para criticarlo. Por eso, para todo lo que vaya a usarse con estudiantes, aplicá una **rutina de verificación**:

1. Abrí la cita y leé el párrafo completo, no solo la frase resaltada.
2. Comprobá que el autor **sostiene** la idea (y no que la menciona para discutirla).
3. Revisá que la síntesis no **mezcle** ideas de dos fuentes como si fueran de una.
4. Si algo no tiene cita, tratalo como opinión de la herramienta, no como información de las fuentes.

:::atencion Frases que conviene revisar dos veces
«Todos los autores coinciden en...», «Es ampliamente aceptado que...», «Siempre...». Las generalizaciones suelen ser donde la síntesis se aleja de lo que dicen realmente las fuentes.
:::

## Del chat a la nota

Cuando una respuesta te sirve, guardala como **nota** dentro del cuaderno. Las notas guardadas pueden volver a usarse como fuente. También te permiten construir de a poco una síntesis de la unidad verificada por vos. Marcá en cada nota si ya la verificaste.

## Uso con estudiantes

Una actividad muy formativa es darles a tus estudiantes una respuesta del cuaderno **con un error plantado** y pedirles que lo encuentren con las citas. Entrena exactamente la habilidad que más necesitan con estas herramientas: leer críticamente y volver a la fuente.

:::pasos Preguntar, verificar y guardar notas
1. Marcá en el panel **Fuentes** los documentos que querés cruzar.
2. Escribí la pregunta en el cuadro del chat, abajo al centro.
3. En la respuesta, tocá los números de cita: se abre el fragmento exacto de la fuente. Leelo completo antes de dar la afirmación por buena.
4. Si la respuesta te sirve, guardala como **nota** con la opción que aparece debajo de la respuesta.
5. Las notas aparecen en el panel de la derecha (**Studio**). Desde ahí podés editarlas y anotar si ya las verificaste.

Si no lo encontrás:
- [Guía oficial: usar el chat](https://support.google.com/notebooklm/answer/16179559?hl=es-419)
- Pedile a Gemini: «¿Dónde está la opción X en la versión actual de Gemini Notebook?». Si la respuesta no coincide con lo que ves, la guía oficial manda.
:::

:::idea Para seguir aprendiendo
Si querés llevar estas síntesis a fichas de lectura y a un apunte propio citado en APA, con una biblioteca ordenada en Zotero, eso lo trabajamos en el curso **IA para la Elaboración de Apuntes y la Gestión Bibliográfica**.
:::`,
        },
        {
          kind: "presentacion",
          title: "Preguntar cruzando fuentes, paso a paso",
          intro: "Un recorrido visual por lo que leíste: cómo formular preguntas que relacionen fuentes y cómo verificar cada cita.",
          slides: [
            {
              tipo: "portada",
              titulo: "Preguntar cruzando fuentes",
              bajada: "Módulo 2 · Síntesis cruzada de documentos",
            },
            {
              tipo: "tarjetas",
              titulo: "Cinco preguntas que cruzan fuentes",
              tarjetas: [
                {
                  icono: "⚖️",
                  titulo: "Comparar",
                  texto: "¿En qué coinciden y en qué difieren dos autores?",
                },
                {
                  icono: "🔎",
                  titulo: "Rastrear",
                  texto: "¿Cómo define cada fuente un mismo concepto?",
                },
                {
                  icono: "📑",
                  titulo: "Contrastar",
                  texto: "¿El programa y el reglamento dicen lo mismo?",
                },
                {
                  icono: "🕳️",
                  titulo: "Detectar huecos",
                  texto: "¿Qué objetivo no cubre la bibliografía?",
                },
                {
                  icono: "🧩",
                  titulo: "Aplicar",
                  texto: "¿Cómo analizarías este caso con las fuentes?",
                },
              ],
            },
            {
              tipo: "pedido",
              titulo: "Una pregunta bien formulada, parte por parte",
              fragmentos: [
                {
                  texto: "Compará lo que dicen las dos revisiones sobre el abandono universitario. ",
                  etiqueta: "Pregunta",
                },
                {
                  texto: "Respondé en una tabla con aspecto, revisión A, revisión B y si coinciden o difieren. ",
                  etiqueta: "Formato",
                },
                {
                  texto: "Citá cada afirmación. ",
                  etiqueta: "Citas",
                },
                {
                  texto: "Si una fuente no trata un aspecto, escribí «no lo trata».",
                  etiqueta: "Límites",
                },
              ],
            },
            {
              tipo: "pantalla",
              titulo: "Una respuesta con citas: ¿qué revisarías primero?",
              nota: "Cada afirmación trae un número que lleva al fragmento original. Lo que no tiene cita no viene de tus fuentes.",
              encabezado: "Cuaderno · Unidad 2",
              pregunta: "¿En qué coinciden las dos revisiones?",
              opciones: [
                "Ambas destacan el peso del primer año [1] [2]",
                "Una prioriza las causas económicas [1]",
                "Todos los autores coinciden en que el abandono es inevitable",
              ],
              elegida: 2,
              devolucion: "Esta afirmación no tiene cita y generaliza: tratala como opinión de la herramienta y volvé a las fuentes.",
            },
            {
              tipo: "lista",
              titulo: "La rutina de verificación",
              items: [
                "Abrí la cita y leé el párrafo completo",
                "Comprobá que el autor sostiene la idea y no que la critica",
                "Revisá que no mezcle ideas de dos fuentes",
                "Lo que no tiene cita es opinión de la herramienta",
              ],
            },
            {
              tipo: "tarjetas",
              titulo: "Frases que conviene revisar dos veces",
              tarjetas: [
                {
                  icono: "⚠️",
                  titulo: "«Todos los autores coinciden en...»",
                  texto: "¿Lo dicen todos o solo algunos?",
                },
                {
                  icono: "⚠️",
                  titulo: "«Es ampliamente aceptado que...»",
                  texto: "¿Aceptado por quién? Buscá la cita.",
                },
                {
                  icono: "⚠️",
                  titulo: "«Siempre...»",
                  texto: "Las fuentes rara vez son tan absolutas.",
                },
              ],
              nota: "En las generalizaciones la síntesis suele alejarse de lo que dicen las fuentes.",
            },
            {
              tipo: "comparacion",
              titulo: "Del chat a la nota verificada",
              izq: {
                titulo: "Respuesta en el chat",
                items: [
                  "Queda en la conversación",
                  "Todavía sin revisar",
                  "Difícil de reutilizar",
                ],
              },
              der: {
                titulo: "Nota guardada",
                items: [
                  "Vuelve a usarse como fuente",
                  "Marcada como verificada",
                  "Arma de a poco la síntesis de la unidad",
                ],
              },
            },
            {
              tipo: "cierre",
              frase: "Una cita es una invitación a verificar.",
              bajada: "Seguí con el esquema: la rutina de verificación de citas.",
            },
          ],
        },
        {
          kind: "esquema",
          title: "Rutina de verificación de citas",
          intro: "Cuatro preguntas para cada afirmación que vayas a usar.",
          diagram: {
            type: "ciclo",
            center: "Verificar antes de usar",
            steps: [
              { title: "Abrir", text: "Ir a la cita y leer el párrafo completo." },
              { title: "Sostener", text: "¿El autor sostiene la idea o la critica?" },
              { title: "Separar", text: "¿Mezcla ideas de dos fuentes?" },
              { title: "Marcar", text: "Guardar como nota verificada o corregir." },
            ],
          },
        },
        {
          kind: "audiovisual",
            format: "podcast",
            title: "Podcast: cuando la síntesis esconde un error",
            minutes: 8,
            script: [
              "Apertura: qué es una síntesis cruzada y por qué es lo más valioso de trabajar con un cuaderno.",
              "Cinco tipos de preguntas que cruzan fuentes: comparar, rastrear un concepto, contrastar, detectar huecos y aplicar a un caso.",
              "Por qué una respuesta con citas no es automáticamente correcta.",
              "La rutina de verificación en cuatro pasos, contada con un ejemplo de dos autores.",
              "Las frases que merecen doble revisión: «todos los autores coinciden», «es ampliamente aceptado».",
              "Del chat a la nota verificada. La actividad del error plantado para estudiantes."
            ]
        },
        {
          kind: "infografia",
            title: "Mapa del módulo",
            intro: "La síntesis cruzada y su verificación, de un vistazo.",
            map: {
              center: "Síntesis cruzada verificada",
              branches: [
                {
                  title: "Preguntas que cruzan",
                  items: [
                    "Comparar dos autores",
                    "Rastrear un concepto",
                    "Detectar huecos entre fuentes"
                  ]
                },
                {
                  title: "Citas",
                  items: [
                    "Permiten verificar",
                    "No garantizan que el resumen sea fiel",
                    "Cada una lleva a un párrafo concreto"
                  ]
                },
                {
                  title: "Rutina de verificación",
                  items: [
                    "Abrir la cita y leer el párrafo",
                    "¿El autor sostiene la idea?",
                    "¿Mezcla fuentes?",
                    "Marcar o corregir"
                  ]
                },
                {
                  title: "Con estudiantes",
                  items: [
                    "Notas verificadas para compartir",
                    "Actividad del error plantado",
                    "Leer críticamente y volver a la fuente"
                  ]
                }
              ]
            }
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Fuentes oficiales y una lectura sobre retención útil para practicar comparaciones.",
          items: [
            {
              title: "6 formas de usar NotebookLM para dominar cualquier tema",
              url: "https://blog.google/technology/google-labs/notebooklm-student-features/",
              source: "Google",
              kind: "guía",
              note: "Funciones de estudio, incluida la guía de aprendizaje que responde con preguntas abiertas.",
              lang: "en",
            },
            {
              title: "Abandono en la educación superior en línea: revisión sistemática (2024)",
              url: "https://doi.org/10.1186/s41239-024-00450-9",
              source: "International Journal of Educational Technology in Higher Education",
              kind: "investigación",
              note: "Revisión reciente sobre abandono universitario, de acceso abierto: útil como fuente para practicar preguntas comparativas.",
              lang: "en",
            },
          ],
        },
        {
          kind: "practica",
          title: "Tres preguntas cruzadas, verificadas",
          intro: "Segunda pieza del entregable: tres notas verificadas que cruzan fuentes de tu unidad.",
          steps: [
            "En el cuaderno de tu unidad, hacé una pregunta de comparación usando la consigna de abajo.",
            "Hacé una pregunta de rastreo de un concepto y una de detección de huecos.",
            "Aplicá la rutina de verificación a cada respuesta y corregí lo necesario.",
            "Guardá las tres respuestas como notas y marcá en el título «verificada».",
          ],
          prompt: `Compará lo que dicen [autor A] y [autor B] sobre [concepto].
Respondé en una tabla con estas columnas: Aspecto | Autor A | Autor B | Coinciden o difieren.
Citá cada afirmación. Si alguna de las fuentes no trata un aspecto, escribí «no lo trata» en lugar de completar.
Al final, señalá una tensión entre ambos que podría servir para un debate en clase.`,
          checklist: [
            "Cada afirmación de la tabla tiene cita.",
            "Leíste el párrafo completo de cada cita.",
            "Corregiste al menos una imprecisión (si no hubo ninguna, revisá de nuevo las generalizaciones).",
            "Las tres notas quedaron guardadas y marcadas como verificadas.",
          ],
          entrega: {
            title: "Tres preguntas cruzadas, verificadas",
            ask: "Para cada una de tus tres preguntas cruzadas, escribí la pregunta, un resumen de la respuesta en dos o tres líneas y qué encontraste al verificar las citas (si algo estaba mal, qué corregiste).",
            maxWords: 450
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Qué es una síntesis cruzada?", back: "Una respuesta que relaciona varias fuentes: compara, rastrea, contrasta o detecta huecos." },
            { front: "¿Una respuesta con citas es siempre correcta?", back: "No. La cita permite verificar, pero la síntesis puede resumir mal o sacar frases de contexto." },
            { front: "¿Cuáles son los cuatro pasos de la rutina de verificación?", back: "Abrir la cita y leer el párrafo, ver si el autor sostiene la idea, revisar que no mezcle fuentes, marcar o corregir." },
            { front: "¿Qué frases conviene revisar dos veces?", back: "Generalizaciones como «todos los autores coinciden» o «es ampliamente aceptado»." },
            { front: "¿Qué es la actividad del error plantado?", back: "Dar a los estudiantes una respuesta con un error a propósito para que lo encuentren usando las citas." },
          ],
        },
      ],
      bibliografia: [
        "Google. (s. f.). *Información sobre NotebookLM* [Centro de ayuda de NotebookLM]. [https://support.google.com/notebooklm/answer/16164461](https://support.google.com/notebooklm/answer/16164461)",
        "Rahmani, A. M., Groot, W., & Rahmani, H. (2024). Dropout in online higher education: A systematic literature review. *International Journal of Educational Technology in Higher Education, 21*, 19. [https://doi.org/10.1186/s41239-024-00450-9](https://doi.org/10.1186/s41239-024-00450-9)",
        "Walters, W. H., & Wilder, E. I. (2023). Fabrication and errors in the bibliographic citations generated by ChatGPT. *Scientific Reports, 13*, 14045. [https://doi.org/10.1038/s41598-023-41032-5](https://doi.org/10.1038/s41598-023-41032-5)",
      ],
      quiz: [
        {
          prompt: "¿Qué pregunta es de «detección de huecos»?",
          options: ["¿Qué dice el primer texto sobre el abandono en primer año?", "¿Qué objetivo de la unidad no cubre ninguna fuente?", "Resumí el programa en cinco puntos para la primera clase", "¿Quién escribió el capítulo 2?"],
          correct: 1,
          explanation: "Busca lo que falta en el cuaderno respecto de los objetivos.",
        },
        {
          prompt: "La respuesta dice que un autor defiende una idea, pero en el párrafo citado la menciona para criticarla. ¿Qué paso de la rutina lo detecta?",
          options: ["Abrir", "Sostener", "Separar", "Marcar"],
          correct: 1,
          explanation: "Verificar si el autor sostiene o discute la idea.",
        },
        {
          prompt: "¿Por qué pedir la respuesta en tabla para comparar autores?",
          options: ["Porque la herramienta solo cita dentro de tablas", "Porque obliga a separar lo que dice cada autor", "Porque así la respuesta es más corta y fácil de copiar", "Porque las tablas no se pueden inventar"],
          correct: 1,
          explanation: "La tabla evita mezclar ideas de distintas fuentes.",
        },
        {
          prompt: "Una afirmación de la respuesta no tiene cita. ¿Cómo la tratás?",
          options: ["Como información de las fuentes, aunque no lleve el número", "Como un aporte de la herramienta, que hay que verificar o descartar", "La copiás igual, porque el resto de la respuesta sí tiene citas", "La citás a nombre de Google, como autor de la herramienta"],
          correct: 1,
          explanation: "Sin cita no hay respaldo en las fuentes.",
        },
        {
          prompt: "¿Qué ventaja tiene guardar respuestas como notas?",
          options: ["Ninguna: las notas se borran al cerrar la sesión de trabajo", "Construir una síntesis verificada que se puede reutilizar", "Ocultarlas para que no aparezcan en las próximas respuestas", "Que se conviertan solas en fuentes con citas propias"],
          correct: 1,
          explanation: "Las notas verificadas se acumulan y pueden volver a usarse.",
        },
      ],
    },

    // ───────────────────────── MÓDULO 3 ─────────────────────────
    {
      title: "Guías de estudio",
      goal: "Diseñar con el cuaderno una guía de lectura con preguntas orientadoras, tarjetas y un cuestionario de práctica, revisados con tu criterio.",
      steps: [
        {
          kind: "lectura",
          title: "Guías que hacen practicar, no solo leer",
          body: `Gemini Notebook puede generar, a partir de tus fuentes, varios formatos de estudio: guías de estudio, documentos de síntesis, preguntas frecuentes, líneas de tiempo, mapas mentales, **tarjetas** y **cuestionarios**. La tentación es generar todo y compartirlo. La propuesta de este módulo es otra: elegir **qué formato sirve para qué** y revisarlo antes de que llegue a tus estudiantes.

## Qué dice la investigación sobre estudiar

:::dato Técnicas con más respaldo
Las revisiones recientes coinciden: la **práctica de recuperación** (autoevaluarse, intentar recordar) mejora el aprendizaje también en aulas reales y los cuestionarios breves y frecuentes elevan el rendimiento. Rinde todavía más si se combina con la **práctica distribuida** (repasar en varias sesiones separadas). El subrayado y la relectura, lo que más hacen los estudiantes, ayudan mucho menos.
:::

Esto cambia cómo conviene diseñar una guía: menos resúmenes para leer y más **preguntas para responder**.

## Qué formato elegir

| Formato | Sirve para | Cuidado con |
|---|---|---|
| Guía de lectura con preguntas | Orientar la lectura antes y durante | Preguntas que se responden copiando una frase |
| Tarjetas | Práctica de recuperación de conceptos | Tarjetas con definiciones de memoria sin aplicación |
| Cuestionario | Autoevaluación con devolución | Opciones incorrectas absurdas, fáciles de descartar |
| Mapa mental | Ver relaciones entre conceptos | Mapas enormes que nadie lee |
| Línea de tiempo | Procesos históricos o normativos | Fechas sin verificar |
| Preguntas frecuentes | Dudas típicas de la unidad | Respuestas demasiado largas |

## Preguntas orientadoras

Una buena guía de lectura combina tres tipos de preguntas:

1. **Antes de leer**: activan lo que el estudiante ya sabe. «¿Qué creés que significa retención estudiantil? ¿Conocés a alguien que haya dejado una carrera?»
2. **Durante la lectura**: orientan la atención. «¿Qué dos factores destaca el autor? Anotá la página.»
3. **Después de leer**: piden relacionar y aplicar. «¿Cuál de los factores te parece más presente en tu institución? Justificá con el texto.»

## El rol docente: revisar y ajustar

Antes de compartir cualquier formato generado:

- Verificá las respuestas de las tarjetas y del cuestionario con las fuentes.
- Revisá que las preguntas no se respondan copiando una frase textual.
- Mejorá las **opciones incorrectas** del cuestionario: tienen que ser errores frecuentes y verosímiles, no opciones absurdas.
- Ajustá la cantidad: mejor 10 tarjetas buenas que 60 genéricas.

:::ejemplo Para tus estudiantes
Proponé un esquema de práctica distribuida: tarjetas el día de la clase, el cuestionario a los 3 días y las preguntas de después de leer antes de la clase siguiente.
:::

## La guía de aprendizaje

Según la versión, el cuaderno también ofrece un modo de **guía de aprendizaje** que, en lugar de dar respuestas, hace preguntas abiertas y acompaña paso a paso. Es una buena opción para que tus estudiantes estudien con el cuaderno sin que la herramienta piense por ellos.

:::pasos Generar la guía y los materiales de práctica
1. En el panel **Studio** (a la derecha), buscá los **informes** y elegí **Guía de estudio**, o la opción de crear un informe propio para escribir tus instrucciones.
2. Para tarjetas, cuestionarios o mapas mentales, usá los botones del mismo panel. Muchos tienen un ícono de lápiz para personalizar antes de generar: indicá el nivel, el foco y la cantidad.
3. Abrí lo generado y revisalo con la tabla de esta lectura: corregí preguntas que se respondan copiando una frase o opciones absurdas.
4. Para usarlo en clase, copiá el texto a tu documento o compartí el cuaderno (botón **Compartir**, arriba a la derecha) con permiso de lectura.

Si no lo encontrás:
- [Guía oficial: crear un cuaderno y usar sus funciones](https://support.google.com/notebooklm/answer/16206563?hl=es-419)
- Pedile a Gemini: «¿Dónde está la opción X en la versión actual de Gemini Notebook?». Si la respuesta no coincide con lo que ves, la guía oficial manda.
:::

:::idea Para seguir aprendiendo
Una guía de estudio acompaña a un texto, no lo reemplaza. Si lo que necesitás es escribir tu propio apunte de la materia, con tu voz y bibliografía verificada, el curso **IA para la Elaboración de Apuntes y la Gestión Bibliográfica** se dedica a eso.
:::`,
        },
        {
          kind: "esquema",
          title: "Qué formato para qué propósito",
          intro: "Elegí según lo que el estudiante tiene que hacer, no según lo que la herramienta puede generar.",
          diagram: {
            type: "matriz",
            xLabel: "Más práctica activa",
            yLabel: "Más relación entre ideas",
            cells: [
              { title: "Mapa mental", text: "Ver cómo se conectan los conceptos." },
              { title: "Preguntas de aplicación", text: "Relacionar y aplicar: el formato más potente." },
              { title: "Resumen o síntesis", text: "Útil para repasar, poco efectivo como única estrategia." },
              { title: "Tarjetas y cuestionarios", text: "Práctica de recuperación de conceptos centrales." },
            ],
          },
          caption: "Arriba a la derecha: las actividades que más aprendizaje generan.",
        },
        {
          kind: "audiovisual",
            format: "video",
            title: "Video: de las tarjetas genéricas a la buena práctica",
            minutes: 6,
            script: [
              "Apertura: qué formatos de estudio puede generar un cuaderno a partir de las fuentes.",
              "Lo que dice la investigación: práctica de recuperación y práctica distribuida.",
              "Cómo reconocer una tarjeta que solo pide repetir una definición.",
              "Reescribir tarjetas para que pidan aplicar, con dos ejemplos.",
              "Cuestionarios con opciones incorrectas que reflejan errores reales.",
              "Un esquema de repaso distribuido en varios días para tus estudiantes."
            ]
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "La evidencia reciente sobre técnicas de estudio y la documentación de la herramienta.",
          items: [
            {
              title: "La práctica de recuperación beneficia el aprendizaje en el aula (2021)",
              url: "https://doi.org/10.1007/s10648-021-09595-9",
              source: "Educational Psychology Review",
              kind: "investigación",
              note: "Revisión sistemática de 50 experimentos en escuelas y aulas reales: la mayoría muestra beneficios medianos o grandes de intentar recordar antes de releer.",
              lang: "en",
            },
            {
              title: "Las pruebas breves mejoran el aprendizaje en el aula (2021)",
              url: "https://doi.org/10.1037/bul0000309",
              source: "Psychological Bulletin",
              kind: "investigación",
              note: "Metaanálisis de 222 estudios con casi 50.000 estudiantes: los cuestionarios frecuentes elevan el rendimiento en una medida moderada.",
              lang: "en",
            },
            {
              title: "Retrieval Practice",
              url: "https://www.retrievalpractice.org",
              source: "RetrievalPractice.org",
              kind: "guía",
              note: "Guías prácticas y estrategias de práctica de recuperación para el aula.",
              lang: "en",
            },
            {
              title: "Información sobre NotebookLM",
              url: "https://support.google.com/notebooklm/answer/16164461",
              source: "Google",
              kind: "documentación",
              note: "Formatos que se pueden generar desde las fuentes: guías, mapas, tarjetas y más.",
            },
          ],
        },
        {
          kind: "practica",
          title: "La guía de lectura de tu unidad",
          intro: "Tercera pieza del entregable: una guía de lectura con preguntas orientadoras, diez tarjetas y un cuestionario corto.",
          steps: [
            "Usá la consigna de abajo para generar el borrador de la guía de lectura.",
            "Revisá que las preguntas no se respondan copiando una frase. Reescribí las que fallen.",
            "Generá tarjetas y quedate con las 10 mejores. Reescribí al menos dos para que pidan aplicar.",
            "Generá un cuestionario de 5 preguntas y mejorá las opciones incorrectas.",
            "Armá un documento con la guía, las tarjetas, el cuestionario y el esquema de práctica distribuida.",
          ],
          prompt: `Con las fuentes de este cuaderno, prepará una guía de lectura para estudiantes de [nivel] sobre la unidad [nombre].
Incluí tres secciones:
1. Antes de leer: 2 preguntas que activen lo que ya saben.
2. Durante la lectura: 1 pregunta por fuente obligatoria, indicando dónde buscar.
3. Después de leer: 3 preguntas que pidan relacionar fuentes o aplicar a un caso.
Ninguna pregunta tiene que poder responderse copiando una frase textual. Citá la fuente de cada pregunta.`,
          checklist: [
            "La guía tiene preguntas de antes, durante y después de leer.",
            "Las preguntas de después piden relacionar o aplicar.",
            "Las 10 tarjetas fueron verificadas con las fuentes.",
            "Las opciones incorrectas del cuestionario son errores verosímiles.",
            "Incluiste un esquema de repaso distribuido en varios días.",
          ],
          entrega: {
            title: "La guía de lectura de tu unidad",
            ask: "Pegá las preguntas de antes, durante y después de la lectura, tres de tus mejores tarjetas (indicando cuáles reescribiste para que pidan aplicar), una pregunta del cuestionario con sus opciones y tu esquema de repaso distribuido.",
            maxWords: 550
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Qué dos técnicas de estudio tienen más respaldo en la investigación?", back: "La práctica de recuperación y la práctica distribuida." },
            { front: "¿Qué tres momentos tiene una buena guía de lectura?", back: "Antes, durante y después de leer." },
            { front: "¿Cómo tienen que ser las opciones incorrectas de un cuestionario?", back: "Errores frecuentes y verosímiles, no opciones absurdas." },
            { front: "¿Qué es la guía de aprendizaje del cuaderno?", back: "Un modo que acompaña con preguntas abiertas en lugar de dar respuestas." },
            { front: "¿Qué conviene más: 60 tarjetas generadas o 10 revisadas?", back: "10 revisadas: verificadas, pertinentes y que pidan aplicar." },
          ],
        },
      ],
      bibliografia: [
        "Agarwal, P. K., Nunes, L. D., & Blunt, J. R. (2021). Retrieval practice consistently benefits student learning: A systematic review of applied research in schools and classrooms. *Educational Psychology Review, 33*, 1409–1453. [https://doi.org/10.1007/s10648-021-09595-9](https://doi.org/10.1007/s10648-021-09595-9)",
        "Google. (s. f.). *Información sobre NotebookLM* [Centro de ayuda de NotebookLM]. [https://support.google.com/notebooklm/answer/16164461](https://support.google.com/notebooklm/answer/16164461)",
        "Yang, C., Luo, L., Vadillo, M. A., Yu, R., & Shanks, D. R. (2021). Testing (quizzing) boosts classroom learning: A systematic and meta-analytic review. *Psychological Bulletin, 147*(4), 399–435. [https://doi.org/10.1037/bul0000309](https://doi.org/10.1037/bul0000309)",
      ],
      quiz: [
        {
          prompt: "Según la evidencia, ¿cuál es la técnica de estudio menos útil de estas?",
          options: ["Práctica de recuperación", "Práctica distribuida", "Releer y subrayar", "Autoevaluarse con preguntas"],
          correct: 2,
          explanation: "Releer y subrayar ayudan mucho menos que intentar recordar.",
        },
        {
          prompt: "¿Qué pregunta corresponde a «después de leer»?",
          options: ["¿Qué sabés del tema y qué esperás encontrar en el texto?", "¿Qué dos factores destaca el autor en la página 4?", "¿Qué factor ves más en tu institución? Justificá con el texto.", "¿Cuántas páginas tiene el texto y cuánto vas a tardar en leerlo?"],
          correct: 2,
          explanation: "Pide relacionar y aplicar lo leído.",
        },
        {
          prompt: "¿Qué formato sirve mejor para ver relaciones entre conceptos?",
          options: ["Línea de tiempo", "Mapa mental", "Preguntas frecuentes", "Tarjeta de definición"],
          correct: 1,
          explanation: "El mapa mental muestra cómo se conectan las ideas.",
        },
        {
          prompt: "Un cuestionario generado tiene una opción incorrecta absurda. ¿Qué hacés?",
          options: ["La dejás porque facilita aprobar y baja la ansiedad del grupo", "La reemplazás por un error frecuente y verosímil entre estudiantes", "Eliminás la pregunta completa y generás un cuestionario nuevo", "Agregás más opciones absurdas para equilibrar la dificultad"],
          correct: 1,
          explanation: "Las opciones incorrectas verosímiles hacen que la pregunta mida comprensión.",
        },
        {
          prompt: "¿Qué es la práctica distribuida?",
          options: ["Estudiar todo en una sola sesión larga la noche anterior", "Repasar el mismo material en varias sesiones separadas en el tiempo", "Dividir el texto entre compañeros y después compartir resúmenes", "Leer en voz alta varias veces el mismo fragmento seguido"],
          correct: 1,
          explanation: "Espaciar las sesiones de repaso mejora la retención.",
        },
      ],
    },

    // ───────────────────────── MÓDULO 4 ─────────────────────────
    {
      title: "Resúmenes en audio",
      goal: "Producir, personalizar y revisar un resumen en audio de una unidad y decidir cómo integrarlo en la cursada.",
      steps: [
        {
          kind: "lectura",
          title: "El resumen en audio como puerta de entrada",
          body: `El **resumen en audio** (Audio Overview) es una de las funciones más conocidas de la herramienta: a partir de tus fuentes, genera una conversación entre dos voces que presentan y discuten los temas centrales. Puede generarse en castellano y, según la versión, en distintos formatos (por ejemplo, un análisis en profundidad, un resumen breve, una crítica o un debate) y con instrucciones de personalización.

## Para qué sirve (y para qué no)

| Sirve para | No sirve para |
|---|---|
| Anticipar de qué trata la unidad | Reemplazar la lectura de la bibliografía |
| Repasar después de la clase | Estudiar detalles, fechas o fórmulas |
| Estudiantes que procesan mejor lo oral | Presentarlo como palabra del equipo docente |

Funciona muy bien como **puerta de entrada**: escucharlo en el colectivo antes de leer ayuda a anticipar de qué trata la unidad. También sirve para **repasar** y para estudiantes que procesan mejor la información oral. No reemplaza la lectura: es una síntesis hecha por una herramienta, con sus simplificaciones.

## Personalizar antes de generar

La diferencia entre un audio genérico y uno útil está en las instrucciones. Podés indicar:

- **Audiencia**: «para estudiantes de primer año que todavía no leyeron el texto».
- **Foco**: «concentrate en los tres factores de retención y en el debate entre los dos autores».
- **Tono**: «claro, con ejemplos de la vida universitaria en Argentina».
- **Qué evitar**: «no agregues información que no esté en las fuentes».
- **Cierre**: «terminá con dos preguntas para pensar antes de la clase».

## Escuchar con oído docente

Antes de compartirlo, **escuchalo entero**. Anotá:

1. ¿Hay afirmaciones que no están en las fuentes o que las simplifican de más?
2. ¿Pronuncia bien los nombres de autores y términos técnicos?
3. ¿Se entiende para el nivel de tus estudiantes?
4. ¿La duración es razonable? Entre 6 y 12 minutos suele ser suficiente para una unidad.

Si algo falla, ajustá las instrucciones y volvé a generar. Siempre acompañalo de un texto breve que diga **qué es** (un resumen generado con IA a partir de la bibliografía), **para qué usarlo** y **qué no reemplaza**.

:::dato Qué dice la investigación
Los principios del aprendizaje multimedia recomiendan **segmentar** (partes breves), **señalizar** (anticipar la estructura) y evitar información accesoria. Un audio corto, con estructura anunciada y foco en lo central, respeta estos principios mejor que uno largo y general.
:::

## Más allá del audio

Según el plan, la herramienta también puede generar **resúmenes en video** con imágenes y diagramas a partir de las fuentes. Valen los mismos criterios: personalizar, revisar completo y presentar como lo que es.

## Integrarlo en la cursada

Tres usos que funcionan:

- **Antes de la clase**: el audio como anticipación, con dos preguntas para traer respondidas.
- **Después de la clase**: el audio como repaso, junto con las tarjetas del módulo anterior.
- **Como objeto de análisis**: pedir a los estudiantes que encuentren una simplificación o un error del audio comparándolo con el texto.

:::pasos Personalizar, generar y descargar el resumen en audio
1. En el panel **Studio**, buscá **Resumen en audio** y tocá el ícono de lápiz para personalizarlo antes de generar.
2. Elegí el formato (conversación en profundidad, resumen breve, crítica o debate), el idioma y la duración.
3. Escribí en el cuadro de instrucciones la audiencia, el foco, el tono, qué evitar y el cierre.
4. Generá y esperá unos minutos. Podés seguir trabajando mientras tanto.
5. Escuchalo entero con la lista de esta lectura. Si hay que corregir, ajustá las instrucciones y generá de nuevo.
6. Para compartirlo, usá el menú de tres puntos del audio: ahí está la opción de descarga.

Si no lo encontrás:
- [Guía oficial: generar un resumen en audio](https://support.google.com/notebooklm/answer/16212820?hl=es-419)
- Pedile a Gemini: «¿Dónde está la opción X en la versión actual de Gemini Notebook?». Si la respuesta no coincide con lo que ves, la guía oficial manda.
:::`,
        },
        {
          kind: "esquema",
          title: "Del cuaderno al audio que vale la pena compartir",
          intro: "Cuatro pasos para que el audio sume y no confunda.",
          diagram: {
            type: "proceso",
            steps: [
              { title: "Personalizar", text: "Audiencia, foco, tono, límites y cierre con preguntas." },
              { title: "Generar", text: "En castellano, con el formato adecuado a la unidad." },
              { title: "Escuchar entero", text: "Precisión, pronunciación, nivel y duración." },
              { title: "Presentar", text: "Qué es, para qué usarlo y qué no reemplaza." },
            ],
          },
        },
        {
          kind: "audiovisual",
            format: "podcast",
            title: "Podcast: un resumen en audio con oído docente",
            minutes: 8,
            script: [
              "Apertura: para qué sirve un resumen en audio y para qué no.",
              "Personalizar antes de generar: audiencia, foco, tono, límites y cierre.",
              "Escuchar con oído docente: precisión, pronunciación, nivel y duración.",
              "Qué recomiendan los principios del aprendizaje multimedia: segmentar, señalizar y evitar lo accesorio.",
              "Tres formas de integrarlo en la cursada: antes de leer, como repaso y como objeto de análisis.",
              "Cierre: presentarlo con honestidad como un resumen generado con IA."
            ]
        },
        {
          kind: "infografia",
            title: "Mapa del módulo",
            intro: "El resumen en audio de una unidad, de la personalización a la cursada.",
            map: {
              center: "Resumen en audio de una unidad",
              branches: [
                {
                  title: "Para qué sirve",
                  items: [
                    "Puerta de entrada antes de leer",
                    "Repaso después de la clase",
                    "No reemplaza la lectura"
                  ]
                },
                {
                  title: "Personalizar",
                  items: [
                    "Audiencia y nivel",
                    "Foco y tono",
                    "Límites y cierre"
                  ]
                },
                {
                  title: "Escuchar con oído docente",
                  items: [
                    "Precisión respecto de las fuentes",
                    "Pronunciación y nivel",
                    "Duración razonable"
                  ]
                },
                {
                  title: "Integrarlo",
                  items: [
                    "Presentarlo como generado con IA",
                    "Combinarlo con tarjetas",
                    "Pedir que encuentren una simplificación"
                  ]
                }
              ]
            }
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Documentación oficial del resumen en audio y principios de diseño multimedia.",
          items: [
            {
              title: "Generar un resumen en audio (centro de ayuda)",
              url: "https://support.google.com/notebooklm/answer/16212820",
              source: "Google",
              kind: "documentación",
              note: "Cómo generar, personalizar, cambiar la velocidad y compartir el resumen en audio.",
            },
          ],
        },
        {
          kind: "practica",
          title: "El resumen en audio de tu unidad",
          intro: "Cuarta pieza del entregable: un resumen en audio personalizado, revisado y presentado.",
          steps: [
            "En el cuaderno de tu unidad, pedí un resumen en audio y buscá sus opciones de personalización.",
            "Pegá las instrucciones de abajo, completando los corchetes.",
            "Escuchalo entero y completá la lista de control.",
            "Si hubo problemas, ajustá las instrucciones y regeneralo.",
            "Escribí el texto de presentación para tus estudiantes (qué es, para qué usarlo, qué no reemplaza).",
          ],
          prompt: `Audiencia: estudiantes de [nivel] que todavía no leyeron la bibliografía de la unidad [nombre].
Foco: [conceptos centrales] y la diferencia entre [autor A] y [autor B].
Tono: claro y cercano, con ejemplos de la vida universitaria en Argentina.
Límites: no agregues información que no esté en las fuentes. Si algo es una interpretación, decilo.
Duración: breve, alrededor de 8 minutos.
Cierre: terminá con dos preguntas para pensar antes de la próxima clase.`,
          checklist: [
            "No encontraste afirmaciones ajenas a las fuentes (o las corregiste regenerando).",
            "Los nombres de autores y términos se entienden.",
            "La duración es adecuada para una unidad.",
            "Termina con preguntas que conectan con la clase.",
            "Tiene un texto de presentación honesto para los estudiantes.",
          ],
          entrega: {
            title: "El resumen en audio de tu unidad",
            ask: "Pegá las instrucciones de personalización que usaste, contá qué encontraste al escucharlo (al menos un problema y cómo lo resolviste) y pegá el texto de presentación para tus estudiantes.",
            maxWords: 450
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Para qué sirve mejor un resumen en audio?", back: "Como puerta de entrada antes de leer y como repaso. No reemplaza la lectura." },
            { front: "Nombrá tres aspectos que podés personalizar.", back: "Audiencia, foco y tono (también límites y cierre)." },
            { front: "¿Qué revisás al escuchar el audio?", back: "Precisión respecto de las fuentes, pronunciación, nivel y duración." },
            { front: "¿Qué recomiendan los principios del aprendizaje multimedia?", back: "Segmentar, señalizar la estructura y evitar información accesoria." },
            { front: "¿Qué tiene que decir el texto de presentación?", back: "Qué es (un resumen generado con IA), para qué usarlo y qué no reemplaza." },
          ],
        },
      ],
      bibliografia: [
        "Google. (s. f.). *Generar un resumen en audio* [Centro de ayuda de NotebookLM]. [https://support.google.com/notebooklm/answer/16212820](https://support.google.com/notebooklm/answer/16212820)",
        "Mayer, R. E. (2021). *Multimedia learning* (3.ª ed.). Cambridge University Press."
      ],
      quiz: [
        {
          prompt: "¿Cuál es el mejor uso de un resumen en audio de la unidad?",
          options: ["Reemplazar la bibliografía", "Anticipar la lectura y repasar", "Tomar el parcial oral a partir de lo que dice el audio", "Reemplazar la clase de esa semana"],
          correct: 1,
          explanation: "Funciona como puerta de entrada y repaso, no como sustituto.",
        },
        {
          prompt: "¿Qué instrucción de personalización ayuda a evitar información inventada?",
          options: ["«Hacelo divertido y con muchos ejemplos de la vida cotidiana»", "«No agregues información que no esté en las fuentes cargadas»", "«Que dure una hora para que cubra toda la unidad»", "«Usá un tono formal, como en una conferencia académica»"],
          correct: 1,
          explanation: "Los límites explícitos orientan a la herramienta a quedarse en las fuentes.",
        },
        {
          prompt: "Antes de compartir el audio, ¿qué es imprescindible?",
          options: ["Escucharlo entero y anotar los errores", "Escuchar solo el comienzo", "Subirlo a redes para ver qué opinan", "Cambiarle el nombre"],
          correct: 0,
          explanation: "Solo escuchándolo entero podés detectar simplificaciones o errores.",
        },
        {
          prompt: "Según los principios del aprendizaje multimedia, ¿qué audio es preferible?",
          options: ["Largo y con muchos temas, para no tener que hacer otro", "Breve, con estructura anunciada y foco central", "Sin estructura para que sea natural", "Con música de fondo fuerte para sostener la atención"],
          correct: 1,
          explanation: "Segmentar, señalizar y evitar lo accesorio mejora el aprendizaje.",
        },
        {
          prompt: "¿Qué actividad usa el audio como objeto de análisis?",
          options: ["Escucharlo dos veces seguidas y tomar apuntes de lo que dice", "Pedir que encuentren una simplificación comparándolo con el texto", "Transcribirlo completo y entregarlo como trabajo práctico", "Escucharlo en velocidad doble para repasar más rápido"],
          correct: 1,
          explanation: "Comparar con la fuente desarrolla lectura crítica.",
        },
      ],
    },
  ],
  deliverable: {
    title: "Cuaderno curado y guía de lectura con resumen en audio",
    description: "El material de estudio completo de una unidad de tu materia, listo para compartir con tus estudiantes.",
    steps: [
      "Cuaderno de la unidad con fuentes nombradas y nota de guía (módulo 1).",
      "Tres notas de síntesis cruzada verificadas (módulo 2).",
      "Guía de lectura con preguntas de antes, durante y después, diez tarjetas y un cuestionario (módulo 3).",
      "Resumen en audio personalizado, revisado y con su texto de presentación (módulo 4).",
      "Un párrafo final sobre cómo vas a integrar estos materiales en la cursada.",
    ],
    criteria: [
      "Todas las fuentes son pertinentes y ninguna tiene datos personales.",
      "Lo que vas a compartir con estudiantes fue verificado con las fuentes.",
      "La guía hace practicar (recuperación) y no solo leer.",
      "El audio está presentado honestamente como resumen generado con IA.",
      "Se entiende cómo se usa cada material y en qué momento de la cursada.",
    ],
    integracion: {
      ask: "Contá cómo vas a integrar estos materiales en la cursada: en qué momento compartís el cuaderno o las notas verificadas, cuándo usan la guía y las tarjetas, cuándo escuchan el audio y cómo vas a presentar a tus estudiantes el uso de IA.",
      maxWords: 300
    },
  },
  final: [
    {
      prompt: "¿Qué distingue a Gemini Notebook de un chat general?",
      options: ["Busca en más sitios de internet", "Responde sobre tus fuentes y cita el fragmento", "Solo genera audios y videos a partir de un tema", "Nunca se equivoca porque usa tus documentos"],
      correct: 1,
      explanation: "El material cerrado y las citas son su rasgo central.",
    },
    {
      prompt: "¿Cuál es la mejor organización?",
      options: ["Un cuaderno para todas las materias", "Un cuaderno por unidad temática", "Un cuaderno por archivo, para no mezclar fuentes", "Ninguno: todo en el chat"],
      correct: 1,
      explanation: "Un cuaderno por unidad concentra las respuestas y facilita verificar.",
    },
    {
      prompt: "¿Qué hace la nota de guía?",
      options: ["Reemplaza la bibliografía con un resumen de cada fuente", "Explica qué es cada fuente del cuaderno y para qué está", "Califica a los estudiantes según lo que preguntan", "Traduce los textos al castellano antes de responder"],
      correct: 1,
      explanation: "Orienta a la herramienta y a cualquier colega que use el cuaderno.",
    },
    {
      prompt: "Una respuesta tiene citas. ¿Qué hacés antes de usarla con estudiantes?",
      options: ["Nada: si tiene citas, la respuesta ya está verificada", "Abrís cada cita y comprobás que el autor sostiene la idea", "La copiás textual, con las citas, para no alterarla", "Le pedís que la repita y comparás si coinciden"],
      correct: 1,
      explanation: "Las citas permiten verificar, pero no garantizan una síntesis correcta.",
    },
    {
      prompt: "«¿El programa y el reglamento dicen lo mismo sobre la regularidad?» es una pregunta de:",
      options: ["Rastreo", "Contraste", "Aplicación", "Resumen"],
      correct: 1,
      explanation: "Contrasta lo que dicen dos fuentes sobre un mismo tema.",
    },
    {
      prompt: "¿Qué técnica de estudio tiene más respaldo según la investigación?",
      options: ["Releer varias veces el texto", "Subrayar las ideas principales", "Práctica de recuperación", "Copiar resúmenes hechos por otros"],
      correct: 2,
      explanation: "Intentar recordar y autoevaluarse es de lo más efectivo.",
    },
    {
      prompt: "¿Qué cambio mejora una tarjeta que solo pide una definición?",
      options: ["Hacerla más larga, con la definición textual completa", "Pedir que se aplique el concepto a un caso concreto", "Agregar colores e imágenes para que sea más atractiva", "Quitarle la respuesta para que no haya pistas"],
      correct: 1,
      explanation: "Aplicar exige comprensión, no solo memoria.",
    },
    {
      prompt: "¿Qué debe incluir el texto que acompaña un resumen en audio?",
      options: ["Solo el título y la duración del audio", "Qué es, para qué usarlo y qué no reemplaza", "La fecha del examen y los temas que entran", "La lista de estudiantes que lo deben escuchar"],
      correct: 1,
      explanation: "Transparenta la naturaleza del recurso y su uso adecuado.",
    },
    {
      prompt: "¿Qué duración suele ser adecuada para el audio de una unidad?",
      options: ["Menos de un minuto, como un aviso", "Entre 6 y 12 minutos, según la unidad", "Más de una hora, para cubrir todo", "No importa, si se escucha entero"],
      correct: 1,
      explanation: "Breve y segmentado, según los principios multimedia.",
    },
    {
      prompt: "¿Cuál es una actividad que desarrolla lectura crítica con el cuaderno?",
      options: ["Pedir que copien la respuesta del cuaderno y la memoricen para el parcial", "Darles una respuesta con un error plantado para que lo encuentren", "Prohibir el cuaderno y pedir que lean solo los textos impresos", "Leer solo los resúmenes generados en lugar de los textos completos"],
      correct: 1,
      explanation: "Obliga a volver a la fuente y leer críticamente.",
    },
  ],
};

export default curso;
