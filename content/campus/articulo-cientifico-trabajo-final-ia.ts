import type { CourseContent } from "./types";

const CLAUDE_AYUDA = "https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects";
const GEMINI_AYUDA = "https://support.google.com/gemini/answer/14903178?hl=es-419";
const SCHOLAR_AYUDA = "https://scholar.google.com/intl/es/scholar/help.html";
const DOCS_SUGERIR = "https://support.google.com/docs/answer/6033474?hl=es-419";
const CREDIT = "https://doi.org/10.3789/ansi.niso.z39.104-2022";
const LATINDEX = "https://latindex.unam.mx/latindex/documentos/pdfs/Catalogo_2.0_metodologia_v5.pdf";
const TCS = "https://thinkchecksubmit.org";
const DOAJ = "https://doaj.org";
const COPE = "https://publicationethics.org/guidance/cope-position/authorship-and-ai-tools";
const ICMJE = "https://www.icmje.org/icmje-recommendations.pdf";
const ELSEVIER = "https://www.elsevier.com/about/policies-and-standards/generative-ai-policies-for-journals";
const SCIELO_IA = "https://wp.scielo.org/wp-content/uploads/Guia-de-uso-de-herramientas-y-recursos-de-IA-20230914.pdf";
const WALTERS = "https://doi.org/10.1038/s41598-023-41032-5";
const SALAH = "https://doi.org/10.12688/f1000research.154614.3";
const TF_REVISORES = "https://authorservices.taylorandfrancis.com/blog/peer-review/how-to-respond-to-reviewer-comments/";

const curso: CourseContent = {
  slug: "articulo-cientifico-trabajo-final-ia",
  welcome:
    "Muchas tesis, proyectos y experiencias valiosas quedan guardadas en un cajón porque el paso al artículo parece otro trabajo entero. En realidad es un trabajo de recorte y de escritura con reglas conocidas: elegir qué contar, encontrar la revista adecuada, escribir cada sección como la esperan los evaluadores, enviar y responder. En este curso vas a recorrer ese camino con un trabajo propio, con la IA como ayuda para ordenar y revisar. La autoría y la responsabilidad quedan siempre en tus manos.",
  outcomes: [
    "Recortar un trabajo final, un proyecto o una experiencia en un artículo con un aporte claro.",
    "Elegir una revista adecuada y confiable a partir de su alcance, su indexación y sus normas.",
    "Escribir el título, el resumen y cada sección del artículo con la estructura que esperan las revistas.",
    "Usar la IA como apoyo para ordenar y revisar, declarando su uso según las normas de la revista.",
    "Preparar el envío y responder a los evaluadores con una carta punto por punto.",
  ],
  herramientas: [
    { name: "Claude", url: "https://claude.ai", note: "Asistente de IA para recortar, ordenar y revisar borradores." },
    { name: "Gemini", url: "https://gemini.google.com", note: "Asistente de IA de Google, otra opción para las mismas tareas." },
    { name: "Google Académico", url: "https://scholar.google.com", note: "Para verificar referencias y ver dónde publican los autores de tu tema." },
    { name: "Documentos de Google", url: "https://docs.google.com", note: "Para escribir el manuscrito y recibir comentarios de colegas." },
    { name: "DOAJ", url: DOAJ, note: "Directorio de revistas de acceso abierto con criterios de calidad." },
  ],
  primerosPasos: `:::pasos Dejar listo el espacio de trabajo
1. Elegí un asistente de IA para el curso: **Claude** (claude.ai) o **Gemini** (gemini.google.com). Los planes gratuitos alcanzan.
2. Juntá en una carpeta el trabajo del que vas a partir: tesis, trabajo final, proyecto, informe o relato de experiencia.
3. Abrí un **documento** nuevo de Google: ahí vas a escribir el artículo.
4. Anotá dos o tres revistas donde publican los autores que más citás en tu trabajo.

Si no lo encontrás:
- [Guía oficial: proyectos en Claude](${CLAUDE_AYUDA}) (en inglés)
- [Ayuda oficial de Google Académico](${SCHOLAR_AYUDA})
- Si todavía no tenés un trabajo terminado, podés hacer el curso con un proyecto en marcha y escribir un artículo de revisión o un relato de experiencia.
:::`,
  modules: [
    // ───────────────────────── MÓDULO 1 ─────────────────────────
    {
      title: "Del trabajo final al artículo",
      goal: "Recortar el trabajo de partida en un artículo con un aporte claro y definir su tipo, su estructura y su autoría.",
      steps: [
        {
          kind: "lectura",
          title: "Qué se recorta y qué historia cuenta el artículo",
          body: `Una tesis o un trabajo final demuestran que la persona sabe investigar: por eso son largos, tienen un marco teórico extenso y cuentan todo. Un artículo hace otra cosa: **comunica un aporte** a la comunidad de un campo en pocas páginas. El primer paso no es escribir, sino **recortar**.

## Las diferencias que importan

| Trabajo final | Artículo |
|---|---|
| Demuestra formación | Comunica un aporte |
| Marco teórico extenso | Antecedentes justos para entender el aporte |
| Todos los resultados | Los resultados que responden una pregunta |
| Lo lee un jurado | Lo leen colegas que buscan algo útil |
| 80 a 300 páginas | 6.000 a 9.000 palabras, según la revista |

## Una pregunta, un artículo

De un trabajo final pueden salir uno o varios artículos. Cada uno responde **una sola pregunta** y defiende **un solo aporte**. Una forma de encontrarlo es completar esta frase: «Este artículo muestra que ______, lo que importa porque ______».

:::ejemplo Del trabajo final al aporte
**Trabajo final**: tesis de maestría sobre el uso de tutores de IA en un profesorado, con encuestas, entrevistas y análisis de producciones.
**Aporte posible**: «Este artículo muestra que las preguntas socráticas del tutor mejoran la argumentación escrita cuando el docente revisa las conversaciones, lo que importa porque orienta cómo integrar estas herramientas en la formación docente».
:::

## Los tipos de artículo

- **Artículo de investigación**: presenta resultados propios con método explícito.
- **Artículo de revisión**: sintetiza lo que se sabe sobre un tema con un método de búsqueda.
- **Relato de experiencia**: describe y analiza una práctica innovadora.
- **Ensayo o artículo de reflexión**: argumenta una posición con fundamentos.

## La estructura IMRyD

La mayoría de los artículos de investigación siguen la estructura **IMRyD**: **I**ntroducción (qué problema y por qué importa), **M**étodo (cómo se estudió), **R**esultados (qué se encontró) y **D**iscusión (qué significa, con qué se relaciona y qué límites tiene). Se completa con el título, el resumen, los descriptores y las referencias.

## La autoría

Firmar un artículo es asumir la responsabilidad por todo su contenido. Muchas revistas piden declarar qué hizo cada autor con la taxonomía **CRediT**, una norma de 2022 con **14 roles** (conceptualización, metodología, análisis formal, redacción del borrador original, revisión y edición, supervisión, entre otros). Si el trabajo final tuvo director, conviene conversar desde el principio si va a figurar como coautor.

:::atencion La IA no es autora
COPE (el comité internacional de ética de la publicación) y el ICMJE (que fija las reglas de las revistas médicas) coinciden en que una IA no puede ser autora, porque no puede hacerse responsable del trabajo. Su uso se declara, como se ve en el módulo 3.
:::

## Dónde ayuda la IA

- **Proponer aportes posibles** a partir del resumen de tu trabajo final.
- **Sugerir qué partes recortar** y cuáles conservar para cada aporte.
- **Armar un esqueleto** del artículo con la estructura IMRyD.

:::pasos El recorte del artículo con IA
1. En Claude, creá un **proyecto** para el curso (en la barra lateral, **Proyectos**). En Gemini, abrí una conversación nueva y usala solo para este curso.
2. En las **instrucciones del proyecto** escribí tu campo, el tipo de trabajo de partida y que vas a escribir un artículo.
3. Subí con el botón **+** el resumen, el índice y las conclusiones de tu trabajo (no hace falta el texto completo).
4. Pedí tres aportes posibles completando la frase «Este artículo muestra que… lo que importa porque…».
5. Elegí uno y pedí un esqueleto IMRyD con lo que conviene conservar de tu trabajo en cada sección.

Si no lo encontrás:
- [Guía oficial: proyectos en Claude](${CLAUDE_AYUDA}) (en inglés)
- [Guía oficial de Gemini: subir y analizar archivos](${GEMINI_AYUDA})
- Pedile a la misma IA: «¿Dónde está la opción X en la versión actual de esta aplicación?». Si la respuesta no coincide con lo que ves, la guía oficial manda.
:::

:::idea Para seguir aprendiendo
Si todavía estás escribiendo la tesis, el curso **Desarrollo de Tesis y Trabajos Finales con Soporte de IA** acompaña ese proceso desde el tema hasta el primer capítulo.
:::`,
        },
        {
          kind: "esquema",
          title: "La estructura IMRyD",
          intro: "Cada sección responde una pregunta del lector.",
          diagram: {
            type: "proceso",
            steps: [
              { title: "Introducción", text: "¿Qué problema y por qué importa?" },
              { title: "Método", text: "¿Cómo se estudió?" },
              { title: "Resultados", text: "¿Qué se encontró?" },
              { title: "Discusión", text: "¿Qué significa y qué límites tiene?" },
            ],
          },
          caption: "Estructura de un artículo de investigación.",
        },
        {
          kind: "audiovisual",
          format: "video",
          title: "Video: del trabajo final al artículo",
          minutes: 5,
          script: [
            "Bienvenida al curso: qué vas a construir (un artículo listo para enviar) y cómo está organizado el campus.",
            "Las diferencias entre un trabajo final y un artículo.",
            "Una pregunta, un aporte: la frase para encontrar el artículo dentro del trabajo, con un ejemplo.",
            "Los tipos de artículo y la estructura IMRyD.",
            "La autoría, los roles CRediT y por qué la IA no puede ser autora.",
            "La IA para proponer aportes y armar el esqueleto, con la decisión en tus manos.",
          ],
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Las normas sobre autoría que piden muchas revistas.",
          items: [
            {
              title: "CRediT, Contributor Roles Taxonomy (ANSI/NISO Z39.104-2022)",
              url: CREDIT,
              source: "NISO (2022)",
              kind: "documentación",
              note: "Los 14 roles para declarar qué hizo cada autor del artículo.",
              lang: "en",
            },
            {
              title: "Authorship and AI tools",
              url: COPE,
              source: "COPE (2023)",
              kind: "guía",
              note: "Posición del comité internacional de ética de la publicación sobre IA y autoría.",
              lang: "en",
            },
          ],
        },
        {
          kind: "practica",
          title: "El recorte de tu artículo",
          intro: "Primera pieza del entregable: el aporte, el tipo de artículo, el esqueleto y la autoría.",
          steps: [
            "Resumí en cinco renglones el trabajo del que partís.",
            "Escribí el aporte del artículo con la frase del módulo.",
            "Elegí el tipo de artículo y armá el esqueleto con lo que conservás en cada sección.",
            "Definí quiénes firman y qué rol CRediT tiene cada uno.",
            "Usá la consigna de abajo para explorar aportes posibles.",
          ],
          prompt: `Escribí un trabajo final sobre [tema] en el campo de [disciplina]. Este es su resumen: [resumen].
Estas son sus conclusiones principales: [conclusiones].
1. Proponé tres aportes posibles para un artículo, completando: «Este artículo muestra que… lo que importa porque…».
2. Para el aporte que te parezca más sólido, sugerí qué tipo de artículo conviene.
3. Armá un esqueleto IMRyD indicando qué partes de mi trabajo conservar en cada sección y cuáles dejar afuera.`,
          checklist: [
            "El aporte cabe en una frase y responde una sola pregunta.",
            "El tipo de artículo es coherente con el aporte.",
            "El esqueleto deja afuera lo que no sirve para ese aporte.",
            "La autoría está acordada y no incluye a la IA.",
          ],
          entrega: {
            title: "El recorte de tu artículo",
            ask: "Presentá el trabajo de partida, el aporte del artículo en una frase, el tipo de artículo elegido, el esqueleto con lo que conservás en cada sección y la autoría con los roles CRediT de cada firmante.",
            maxWords: 500,
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Qué hace un artículo que no hace una tesis?", back: "Comunica un solo aporte a colegas en pocas páginas." },
            { front: "¿Qué frase ayuda a encontrar el aporte?", back: "«Este artículo muestra que… lo que importa porque…»." },
            { front: "¿Qué significa IMRyD?", back: "Introducción, Método, Resultados y Discusión." },
            { front: "¿Para qué sirve la taxonomía CRediT?", back: "Para declarar qué hizo cada autor, con 14 roles." },
            { front: "¿Puede una IA ser autora?", back: "No: no puede hacerse responsable del trabajo. Su uso se declara." },
          ],
        },
      ],
      bibliografia: [
        `Committee on Publication Ethics. (2023). *Authorship and AI tools*. COPE. [${COPE}](${COPE})`,
        `National Information Standards Organization. (2022). *CRediT, Contributor Roles Taxonomy* (ANSI/NISO Z39.104-2022). NISO. [${CREDIT}](${CREDIT})`,
      ],
      quiz: [
        {
          prompt: "¿Cuál es la principal diferencia entre un trabajo final y un artículo?",
          options: [
            "El artículo es más largo",
            "El artículo comunica un solo aporte a colegas del campo",
            "El artículo no tiene método",
            "El artículo no tiene referencias",
          ],
          correct: 1,
          explanation: "El trabajo final demuestra formación, el artículo comunica un aporte.",
        },
        {
          prompt: "De una tesis con varios resultados, ¿cuántos aportes conviene defender en cada artículo?",
          options: ["Todos", "Uno", "Tres como mínimo", "Ninguno"],
          correct: 1,
          explanation: "Cada artículo responde una pregunta y defiende un aporte.",
        },
        {
          prompt: "¿Qué sección del artículo responde «¿qué significa y qué límites tiene?»?",
          options: ["Introducción", "Método", "Resultados", "Discusión"],
          correct: 3,
          explanation: "La discusión interpreta los resultados y reconoce sus límites.",
        },
        {
          prompt: "¿Qué permite la taxonomía CRediT?",
          options: [
            "Calcular el impacto de la revista",
            "Declarar qué hizo cada autor",
            "Detectar plagio",
            "Traducir el artículo",
          ],
          correct: 1,
          explanation: "Tiene 14 roles de contribución.",
        },
        {
          prompt: "Usaste IA para armar el esqueleto del artículo. ¿Cómo figura?",
          options: ["Como coautora", "Se declara su uso, no figura como autora", "En los agradecimientos como autora", "No se menciona nunca"],
          correct: 1,
          explanation: "La IA no puede hacerse responsable del trabajo.",
        },
      ],
    },

    // ───────────────────────── MÓDULO 2 ─────────────────────────
    {
      title: "Elegir la revista",
      goal: "Elegir una revista adecuada y confiable para el artículo según su alcance, su indexación, sus costos y sus normas.",
      steps: [
        {
          kind: "lectura",
          title: "La revista adecuada y confiable",
          body: `Elegir la revista **antes** de escribir el artículo ahorra mucho trabajo: cada revista tiene su público, su extensión, su estilo de citas y su forma de organizar el texto. Además, la causa más frecuente de **rechazo sin revisión** (cuando el editor devuelve el artículo sin mandarlo a evaluar) es que el artículo no corresponde al **alcance** de la revista.

## Qué mirar de una revista

1. **Alcance y enfoque** (*aims and scope*): qué temas y qué tipos de artículo publica.
2. **Público**: si la leen docentes, investigadores de un campo o especialistas.
3. **Indexación**: en qué bases y catálogos está incluida.
4. **Evaluación**: si usa revisión por pares y de qué tipo (doble ciego, abierta).
5. **Costos**: si cobra por publicar y cuánto.
6. **Tiempos**: cuánto tarda en responder y en publicar.
7. **Normas para autores**: extensión, estructura, estilo de citas y política sobre IA.

## Los catálogos y las bases de la región

- **Latindex** es un sistema regional de información sobre revistas de América Latina, el Caribe, España y Portugal. Su **Catálogo 2.0**, vigente desde 2018, solo incluye revistas en línea que cumplen criterios de calidad editorial.
- **SciELO** y **Redalyc** son bibliotecas de revistas de acceso abierto con procesos de admisión.
- **DOAJ** es el directorio internacional de revistas de acceso abierto con criterios de calidad.
- **Scopus** y **Web of Science** son bases internacionales que muchas instituciones usan para evaluar la producción.

## Las revistas no confiables

Hay revistas que cobran por publicar y no hacen una evaluación real. Se las llama **revistas depredadoras**. La campaña **Think. Check. Submit.** (pensá, verificá, enviá), sostenida por organizaciones como DOAJ y COPE, propone una lista de preguntas antes de enviar:

- ¿Vos o tus colegas conocen la revista y leyeron artículos suyos?
- ¿Es fácil identificar y contactar a la editorial?
- ¿La revista explica con claridad su proceso de revisión?
- ¿Los artículos están indexados en servicios reconocidos?
- ¿Está claro qué cobra y por qué?
- ¿Los integrantes del comité editorial son reconocidos en el campo y figuran en sus propias instituciones?

:::atencion Señales de alarma
Correos que invitan a publicar con elogios genéricos, promesas de aceptación en pocos días, comités editoriales sin afiliación verificable, ISSN ausente o «en trámite» y cobros que aparecen recién después de la aceptación.
:::

## Dónde ayuda la IA

- **Comparar** el alcance de varias revistas con tu aporte.
- **Resumir** las normas para autores en una lista de verificación.
- **Adaptar** el esqueleto del módulo 1 a la estructura de la revista elegida.

:::idea La IA no conoce la revista de hoy
Las normas, los costos y la indexación cambian. Todo dato sobre una revista se confirma en su propio sitio y en los catálogos, no en lo que responde la IA.
:::

:::pasos Elegir la revista
1. En **Google Académico**, buscá los artículos más citados de tu tema y anotá en qué revistas se publicaron.
2. Para cada revista, abrí su sitio y copiá en un documento el alcance, la indexación, los costos y las normas para autores.
3. Confirmá la indexación en **DOAJ** o en el catálogo de **Latindex**.
4. Pasá la lista de preguntas de Think. Check. Submit.
5. Abrí el **proyecto** del curso en Claude (o la conversación en Gemini), pegá los datos de las revistas y pedí una comparación con tu aporte.

Si no lo encontrás:
- [Ayuda oficial de Google Académico](${SCHOLAR_AYUDA})
- [Sitio oficial de Think. Check. Submit.](${TCS}) (en inglés)
- [Directorio de revistas de acceso abierto DOAJ](${DOAJ}) (en inglés)
:::`,
        },
        {
          kind: "presentacion",
          title: "Elegir la revista, paso a paso",
          intro: "Un recorrido visual por lo que leíste: de los candidatos a la revista elegida.",
          slides: [
            { tipo: "portada", titulo: "Elegir la revista", bajada: "Módulo 2 · Alcance, indexación y confianza" },
            {
              tipo: "tarjetas",
              titulo: "Dónde buscar candidatas",
              tarjetas: [
                { icono: "🔎", titulo: "Tus referencias", texto: "Dónde publican los autores que citás" },
                { icono: "📚", titulo: "Catálogos", texto: "Latindex, SciELO, Redalyc y DOAJ" },
                { icono: "👥", titulo: "Colegas", texto: "Revistas que conocen y leen" },
              ],
            },
            {
              tipo: "lista",
              titulo: "Qué mirar de cada revista",
              items: [
                "Alcance, enfoque y público",
                "Indexación y tipo de revisión",
                "Costos y tiempos",
                "Normas para autores y política sobre IA",
              ],
            },
            {
              tipo: "comparacion",
              titulo: "Confiable o no confiable",
              izq: { titulo: "Señales de alarma", items: ["Invitaciones con elogios genéricos", "Aceptación en pocos días", "Cobros que aparecen al final"] },
              der: { titulo: "Señales de confianza", items: ["Revisión explicada", "Indexación verificable", "Costos claros desde el inicio"] },
            },
            {
              tipo: "tabla",
              titulo: "Una comparación de candidatas",
              columnas: ["Revista", "Alcance", "Indexación", "Costo"],
              filas: [
                ["A", "Coincide", "Latindex y DOAJ", "Sin cargo"],
                ["B", "Parcial", "SciELO", "Sin cargo"],
                ["C", "Coincide", "No verificable", "Alto"],
              ],
              nota: "Datos de ejemplo. La C no pasa la verificación.",
            },
            {
              tipo: "pedido",
              titulo: "Un pedido a la IA para comparar",
              fragmentos: [
                { texto: "Con el aporte de mi artículo y estos datos de tres revistas,", etiqueta: "Material propio" },
                { texto: "compará su alcance con mi aporte", etiqueta: "Tarea" },
                { texto: "en una tabla con ventajas y riesgos.", etiqueta: "Formato" },
                { texto: "Usá solo los datos que te paso.", etiqueta: "Límite" },
              ],
            },
            { tipo: "cierre", frase: "La revista se elige antes de escribir.", bajada: "Seguí con el esquema del módulo." },
          ],
        },
        {
          kind: "esquema",
          title: "Del aporte a la revista elegida",
          intro: "Una secuencia para decidir con datos verificados.",
          diagram: {
            type: "proceso",
            steps: [
              { title: "Candidatas", text: "Dónde publica tu campo." },
              { title: "Alcance", text: "Si tu aporte corresponde." },
              { title: "Verificación", text: "Indexación y lista de Think. Check. Submit." },
              { title: "Normas", text: "Extensión, estructura, citas y política de IA." },
              { title: "Elección", text: "Una revista principal y una alternativa." },
            ],
          },
        },
        {
          kind: "audiovisual",
          format: "podcast",
          title: "Podcast: la revista adecuada y confiable",
          minutes: 5,
          script: [
            "Apertura: por qué la revista se elige antes de escribir y qué es el rechazo sin revisión.",
            "Los siete aspectos para mirar de una revista.",
            "Latindex, SciELO, Redalyc, DOAJ y las bases internacionales.",
            "Las revistas depredadoras y la lista de Think. Check. Submit.",
            "Las señales de alarma más frecuentes.",
            "La IA para comparar y resumir normas, con cada dato confirmado en el sitio de la revista.",
          ],
        },
        {
          kind: "infografia",
          title: "Mapa del módulo",
          intro: "Las piezas para elegir la revista.",
          map: {
            center: "Revista elegida",
            branches: [
              { title: "Adecuada", items: ["Alcance", "Público", "Tipo de artículo"] },
              { title: "Confiable", items: ["Indexación verificable", "Revisión explicada", "Costos claros"] },
              { title: "Catálogos", items: ["Latindex", "SciELO y Redalyc", "DOAJ"] },
              { title: "Normas", items: ["Extensión y estructura", "Estilo de citas", "Política de IA"] },
            ],
          },
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Las herramientas para verificar una revista.",
          items: [
            {
              title: "Think. Check. Submit.",
              url: TCS,
              source: "Think. Check. Submit.",
              kind: "guía",
              note: "Lista de preguntas para elegir revistas confiables, sostenida por DOAJ, COPE y otras organizaciones.",
              lang: "en",
            },
            {
              title: "Catálogo 2.0: metodología",
              url: LATINDEX,
              source: "Latindex",
              kind: "documentación",
              note: "Los criterios de calidad editorial que cumplen las revistas del catálogo regional.",
            },
          ],
        },
        {
          kind: "practica",
          title: "La revista de tu artículo",
          intro: "Segunda pieza del entregable: la comparación de candidatas, la revista elegida y sus normas.",
          steps: [
            "Reuní al menos tres revistas candidatas.",
            "Completá para cada una alcance, público, indexación, revisión, costos, tiempos y normas.",
            "Pasá la lista de Think. Check. Submit. y descartá las que no la superen.",
            "Elegí una revista principal y una alternativa.",
            "Usá la consigna de abajo para comparar con tu aporte.",
          ],
          prompt: `El aporte de mi artículo es: [frase del módulo 1]. Es un [tipo de artículo].
Estos son los datos que copié del sitio de tres revistas: [alcance, indexación, costos y normas de cada una].
1. Compará en una tabla cuánto coincide el alcance de cada revista con mi aporte.
2. Señalá ventajas y riesgos de cada una.
3. Hacé una lista de verificación con las normas para autores de la revista que mejor coincida.
Usá solo los datos que te paso y señalá lo que falte.`,
          checklist: [
            "Las candidatas salen de dónde publica tu campo.",
            "La indexación se confirmó en catálogos y no en lo que dice la IA.",
            "Todas las elegidas superan la lista de Think. Check. Submit.",
            "Tenés la lista de verificación de las normas de la revista principal.",
          ],
          entrega: {
            title: "La revista de tu artículo",
            ask: "Presentá la comparación de al menos tres revistas candidatas, cómo verificaste su confiabilidad, la revista principal y la alternativa con la justificación de la elección y la lista de verificación de las normas para autores.",
            maxWords: 600,
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Cuál es la causa más frecuente de rechazo sin revisión?", back: "Que el artículo no corresponde al alcance de la revista." },
            { front: "¿Qué es Latindex?", back: "Un sistema regional de información sobre revistas, con un catálogo de calidad editorial." },
            { front: "¿Qué es una revista depredadora?", back: "Una que cobra por publicar sin hacer una evaluación real." },
            { front: "¿Qué propone Think. Check. Submit.?", back: "Una lista de preguntas para verificar una revista antes de enviar." },
            { front: "¿Dónde se confirman los datos de una revista?", back: "En su sitio y en los catálogos, no en la respuesta de la IA." },
          ],
        },
      ],
      bibliografia: [
        `Latindex. (s. f.). *Catálogo 2.0: metodología* (versión 5). Latindex. [${LATINDEX}](${LATINDEX})`,
        `Think. Check. Submit. (s. f.). *Think. Check. Submit.* [${TCS}](${TCS})`,
      ],
      quiz: [
        {
          prompt: "¿Por qué conviene elegir la revista antes de escribir?",
          options: [
            "Porque así se publica más rápido",
            "Porque cada revista tiene su alcance, extensión, estructura y estilo de citas",
            "Porque la IA lo exige",
            "Porque es más barato",
          ],
          correct: 1,
          explanation: "Así el artículo se escribe a la medida de la revista.",
        },
        {
          prompt: "¿Qué suele producir un rechazo sin revisión?",
          options: ["Un título largo", "Que el artículo no corresponda al alcance de la revista", "Tener muchas referencias", "Usar tablas"],
          correct: 1,
          explanation: "El editor devuelve el artículo sin mandarlo a evaluar.",
        },
        {
          prompt: "Recibís un correo con elogios genéricos que promete aceptar tu artículo en una semana. ¿Qué señal es?",
          options: ["De prestigio", "De alarma", "De rapidez editorial normal", "De indexación"],
          correct: 1,
          explanation: "Es un rasgo frecuente de las revistas depredadoras.",
        },
        {
          prompt: "¿Dónde confirmás la indexación de una revista?",
          options: ["En la respuesta de la IA", "En los catálogos y bases, como DOAJ o Latindex", "En el correo de invitación", "En redes sociales"],
          correct: 1,
          explanation: "La IA puede dar datos desactualizados o incorrectos.",
        },
        {
          prompt: "¿Qué incluye el Catálogo 2.0 de Latindex?",
          options: [
            "Todas las revistas impresas",
            "Revistas en línea que cumplen criterios de calidad editorial",
            "Solo revistas en inglés",
            "Revistas que cobran por publicar",
          ],
          correct: 1,
          explanation: "Desde 2018 se aplica solo a revistas en línea.",
        },
      ],
    },

    // ───────────────────────── MÓDULO 3 ─────────────────────────
    {
      title: "Escribir con IA sin perder la autoría",
      goal: "Escribir el título, el resumen y las secciones del artículo con apoyo de la IA, verificando cada referencia y declarando su uso.",
      steps: [
        {
          kind: "lectura",
          title: "Cada sección y el uso declarado de la IA",
          body: `Con el aporte claro y la revista elegida, empieza la escritura. Conviene escribir en este orden: **método y resultados** primero (son lo más concreto), después la **discusión**, luego la **introducción** y al final el **título** y el **resumen**, cuando ya se sabe bien qué dice el artículo.

## Lo que se espera de cada sección

| Sección | Qué tiene que lograr |
|---|---|
| Título | Decir el tema y el aporte en pocas palabras, sin siglas sin explicar |
| Resumen | Problema, objetivo, método, resultados principales y conclusión, en 150 a 250 palabras |
| Descriptores | 4 a 6 términos que usaría alguien para buscar el artículo |
| Introducción | Problema, qué se sabe, qué falta saber y la pregunta del artículo |
| Método | Lo necesario para que otro entienda y pueda repetir el estudio |
| Resultados | Lo que se encontró, sin interpretar, con tablas y figuras claras |
| Discusión | Qué significan los resultados, cómo dialogan con otros estudios y qué límites tienen |

:::dato Descriptores que funcionan
Los descriptores se eligen pensando en quien busca. Conviene revisar los tesauros de la disciplina (en educación, por ejemplo, el de la UNESCO o el de ERIC) y no repetir palabras del título.
:::

## Dónde ayuda la IA al escribir

- **Ordenar** ideas sueltas en párrafos con una secuencia lógica.
- **Revisar** claridad, repeticiones y oraciones demasiado largas.
- **Ajustar** el texto a la extensión que pide la revista.
- **Señalar** afirmaciones sin respaldo o saltos en el argumento.
- **Traducir** el resumen al inglés como borrador, que después revisa alguien que domina el idioma.

## Lo que la IA no hace

- **No inventa referencias.** Un estudio de 2023 mostró que más de la mitad de las citas producidas por una versión de ChatGPT eran inventadas y casi una de cada cinco en una versión más nueva. Ninguna referencia entra al artículo sin que la hayas buscado y abierto.
- **No produce resultados.** Los datos y su análisis son del estudio.
- **No reemplaza tu voz.** Un texto que la IA reescribe entero pierde el modo de argumentar de quien investiga y los evaluadores lo notan.

## La declaración de uso

Las editoriales y los organismos de ética coinciden en tres reglas:

1. **La IA no es autora**: no puede hacerse responsable del contenido.
2. **El uso se declara**: qué herramienta, para qué y con qué supervisión. COPE pide hacerlo en el método o en una sección similar. El ICMJE pide que las revistas lo pregunten al recibir el artículo. Elsevier pide una declaración aparte dentro del manuscrito y no exige declarar la corrección ortográfica y gramatical de rutina.
3. **Los autores responden por todo**, también por lo que produjo la herramienta.

La red SciELO publicó en 2023 una guía propia en castellano para las revistas de la región. Pero cada revista tiene su política: **la que manda es la de la revista elegida**.

:::ejemplo Una declaración de uso
«Durante la preparación de este trabajo, los autores usaron Claude (Anthropic) para revisar la claridad de la redacción y ajustar la extensión del resumen. Después de usar esta herramienta, los autores revisaron y editaron el contenido y asumen la responsabilidad total por el contenido de la publicación.»
:::

:::atencion Imágenes y figuras
Varias editoriales prohíben usar IA generativa para crear o modificar figuras de resultados. Revisá la política de la revista antes de usarla para cualquier imagen.
:::

:::pasos Revisar el manuscrito con IA
1. Escribí el borrador de una sección en tu **documento** de Google.
2. Abrí el **proyecto** del curso en Claude (o la conversación en Gemini) y pegá la sección junto con las normas de la revista.
3. Pedí comentarios sobre claridad, extensión y afirmaciones sin respaldo, sin que reescriba el texto.
4. Hacé vos los cambios en el documento con el **modo sugerencia** activado, así queda el registro de qué cambiaste.
5. Anotá en una lista cada uso de la IA para escribir después la declaración.

Si no lo encontrás:
- [Guía oficial de Documentos de Google: sugerir cambios](${DOCS_SUGERIR})
- [Guía oficial: proyectos en Claude](${CLAUDE_AYUDA}) (en inglés)
- Pedile a la misma IA: «¿Dónde está la opción X en la versión actual de esta aplicación?». Si la respuesta no coincide con lo que ves, la guía oficial manda.
:::`,
        },
        {
          kind: "esquema",
          title: "El orden de escritura",
          intro: "De lo más concreto a lo que resume todo.",
          diagram: {
            type: "proceso",
            steps: [
              { title: "Método y resultados", text: "Lo que se hizo y lo que se encontró." },
              { title: "Discusión", text: "Qué significa y qué límites tiene." },
              { title: "Introducción", text: "Problema, vacío y pregunta." },
              { title: "Título y resumen", text: "Cuando ya se sabe qué dice el artículo." },
              { title: "Declaración de uso", text: "Qué hizo la IA y con qué supervisión." },
            ],
          },
        },
        {
          kind: "audiovisual",
          format: "video",
          title: "Video: escribir con IA sin perder la autoría",
          minutes: 5,
          script: [
            "Bienvenida al módulo 3: el orden de escritura y por qué el resumen va al final.",
            "Lo que se espera del título, el resumen, los descriptores y cada sección.",
            "Dónde ayuda la IA al escribir: ordenar, revisar, ajustar y señalar.",
            "Lo que la IA no hace: inventar referencias, producir resultados o reemplazar tu voz.",
            "Las tres reglas sobre IA de COPE, ICMJE, Elsevier y SciELO. La política de cada revista manda.",
            "Cómo escribir la declaración de uso, con un ejemplo.",
          ],
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Las políticas sobre IA de referencia para quien publica.",
          items: [
            {
              title: "Guía de uso de herramientas y recursos de IA en la comunicación de investigaciones en la Red SciELO",
              url: SCIELO_IA,
              source: "SciELO (2023)",
              kind: "guía",
              note: "Orientaciones en castellano para autores y revistas de la región.",
            },
            {
              title: "Generative AI policies for journals",
              url: ELSEVIER,
              source: "Elsevier",
              kind: "documentación",
              note: "Qué se declara, dónde y qué usos de la IA no se permiten en las figuras.",
              lang: "en",
            },
          ],
        },
        {
          kind: "practica",
          title: "El manuscrito",
          intro: "Tercera pieza del entregable: el título, el resumen, los descriptores y la declaración de uso, con el manuscrito escrito.",
          steps: [
            "Escribí el método, los resultados, la discusión y la introducción, en ese orden.",
            "Escribí el título, el resumen y los descriptores según las normas de la revista.",
            "Revisá cada sección con la IA pidiendo comentarios, no reescritura.",
            "Verificá cada referencia en Google Académico o en la revista donde se publicó.",
            "Escribí la declaración de uso de IA siguiendo la política de la revista.",
          ],
          prompt: `Estas son las normas de la revista a la que voy a enviar mi artículo: [normas].
Este es el borrador de mi resumen: [resumen].
1. Revisá si incluye problema, objetivo, método, resultados principales y conclusión.
2. Señalá oraciones poco claras y afirmaciones que no estén respaldadas por los resultados.
3. Indicá si cumple la extensión pedida.
No reescribas el resumen: dame comentarios para que yo lo corrija.`,
          checklist: [
            "El resumen tiene problema, objetivo, método, resultados y conclusión.",
            "Los descriptores no repiten el título y salen de un tesauro de la disciplina.",
            "Cada referencia fue buscada y abierta.",
            "La declaración de uso dice qué herramienta, para qué y con qué supervisión.",
          ],
          entrega: {
            title: "El manuscrito",
            ask: "Presentá el título, el resumen, los descriptores, un resumen de cómo quedó cada sección del manuscrito, el procedimiento con que verificaste las referencias y la declaración de uso de IA según la política de la revista elegida.",
            maxWords: 700,
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿En qué orden conviene escribir el artículo?", back: "Método y resultados, discusión, introducción y al final título y resumen." },
            { front: "¿Qué incluye un buen resumen?", back: "Problema, objetivo, método, resultados principales y conclusión." },
            { front: "¿Qué pide la IA cuando revisás un texto?", back: "Comentarios, no reescritura: los cambios los hacés vos." },
            { front: "¿Qué dice una declaración de uso de IA?", back: "Qué herramienta, para qué se usó y cómo se supervisó." },
            { front: "¿Qué política manda sobre el uso de la IA?", back: "La de la revista elegida." },
          ],
        },
      ],
      bibliografia: [
        `Elsevier. (s. f.). *Generative AI policies for journals*. Elsevier. [${ELSEVIER}](${ELSEVIER})`,
        `International Committee of Medical Journal Editors. (s. f.). *Recommendations for the conduct, reporting, editing, and publication of scholarly work in medical journals*. ICMJE. [${ICMJE}](${ICMJE})`,
        `SciELO. (2023). *Guía de uso de herramientas y recursos de inteligencia artificial en la comunicación de investigaciones en la Red SciELO*. SciELO. [${SCIELO_IA}](${SCIELO_IA})`,
        `Walters, W. H., & Wilder, E. I. (2023). Fabrication and errors in the bibliographic citations generated by ChatGPT. *Scientific Reports, 13*, 14045. [${WALTERS}](${WALTERS})`,
      ],
      quiz: [
        {
          prompt: "¿Por qué conviene escribir el resumen al final?",
          options: [
            "Porque es lo menos importante",
            "Porque recién entonces se sabe bien qué dice el artículo",
            "Porque lo exige la IA",
            "Porque se escribe en inglés",
          ],
          correct: 1,
          explanation: "El resumen sintetiza el artículo terminado.",
        },
        {
          prompt: "¿Qué sección presenta lo que se encontró sin interpretarlo?",
          options: ["Introducción", "Resultados", "Discusión", "Resumen"],
          correct: 1,
          explanation: "La interpretación va en la discusión.",
        },
        {
          prompt: "¿Cuál es un uso adecuado de la IA al escribir?",
          options: [
            "Generar las referencias",
            "Pedir comentarios sobre claridad y extensión",
            "Producir los resultados",
            "Reescribir todo el artículo con su estilo",
          ],
          correct: 1,
          explanation: "La IA revisa y señala, los cambios los hace quien escribe.",
        },
        {
          prompt: "Según Elsevier, ¿qué uso de la IA no hace falta declarar?",
          options: [
            "La reescritura de párrafos",
            "La corrección ortográfica y gramatical de rutina",
            "La traducción del resumen",
            "La generación de figuras",
          ],
          correct: 1,
          explanation: "La reescritura sustancial sí se declara.",
        },
        {
          prompt: "La política de IA de tu revista es más estricta que la guía de SciELO. ¿Cuál seguís?",
          options: ["La de SciELO", "La de la revista", "La más flexible", "Ninguna"],
          correct: 1,
          explanation: "La política que manda es la de la revista elegida.",
        },
      ],
    },

    // ───────────────────────── MÓDULO 4 ─────────────────────────
    {
      title: "Enviar y responder a los evaluadores",
      goal: "Preparar el envío con su carta al editor y responder a los evaluadores con una carta punto por punto.",
      steps: [
        {
          kind: "lectura",
          title: "El envío, las decisiones y la respuesta",
          body: `Con el manuscrito listo, falta el **envío**. La mayoría de las revistas usa un sistema en línea (muchas de la región trabajan con Open Journal Systems) donde se carga el artículo, los datos de los autores y una **carta al editor**.

## Antes de enviar

- El manuscrito cumple **todas** las normas: extensión, estructura, estilo de citas y formato.
- Si la revisión es **doble ciego**, el archivo no tiene nombres, afiliaciones ni datos que identifiquen a los autores.
- Las **referencias** están verificadas y completas, con DOI cuando lo tienen.
- Están listas la **declaración de uso de IA**, la de **conflictos de interés**, la de **financiamiento** y, si corresponde, la aprobación del **comité de ética**.
- Cada autor tiene su identificador **ORCID**.

## La carta al editor

Es breve (media página a una página) y dice:

1. El título del artículo y el tipo de artículo.
2. El aporte en una o dos oraciones.
3. Por qué corresponde al alcance de la revista.
4. Que el artículo es original y no está enviado a otra revista.
5. Las declaraciones que pide la revista.

## Las decisiones posibles

| Decisión | Qué significa |
|---|---|
| Rechazo sin revisión | El editor no lo manda a evaluar, en general por alcance o calidad |
| Rechazo después de la revisión | Los evaluadores encontraron problemas de fondo |
| Revisiones mayores | Se acepta si se hacen cambios importantes |
| Revisiones menores | Se acepta con cambios puntuales |
| Aceptación | Pasa a la edición y publicación |

:::idea Un rechazo no es el final
Un rechazo con comentarios es una revisión gratuita del artículo. Se mejora con esos comentarios y se envía a la revista alternativa del módulo 2.
:::

## La carta de respuesta a los evaluadores

Cuando hay revisiones, se envía el artículo corregido junto con una **carta de respuesta**. Las guías editoriales recomiendan:

- **Dejar pasar uno o dos días** antes de responder, sobre todo si los comentarios molestaron.
- **Agradecer** al editor y a los evaluadores.
- Pensar a los evaluadores como **consultores**, no como adversarios.
- **Copiar cada comentario textual** y responder debajo, uno por uno, sin resumirlos.
- **Empezar por las revisiones mayores**.
- Indicar **dónde** está cada cambio (página y renglón).
- Si no estás de acuerdo con un comentario, **argumentar con respeto** y con evidencia.

:::ejemplo Una respuesta punto por punto
**Comentario 2 del evaluador 1**: «No queda claro cómo se seleccionaron los participantes».
**Respuesta**: Agradecemos la observación. Ampliamos la sección de método con los criterios de inclusión y el procedimiento de invitación (página 6, renglones 12 a 24).
:::

## Dónde ayuda la IA

- **Ordenar** los comentarios de los evaluadores en una tabla por tipo y prioridad.
- **Revisar** el tono de las respuestas para que sea cordial y firme.
- **Controlar** que ningún comentario quede sin respuesta.
- **Preparar** un borrador de la carta al editor, que después ajustás.

:::atencion Lo que no se sube
Los comentarios de los evaluadores y el manuscrito en revisión son confidenciales. Antes de pegarlos en una IA, revisá si la política de la revista lo permite y quitá los datos que identifiquen a otras personas.
:::

:::pasos La carta de respuesta con IA
1. Copiá en tu **documento** de Google cada comentario de los evaluadores, numerado.
2. Abrí el **proyecto** del curso en Claude (o la conversación en Gemini) y pedí una tabla con cada comentario, su tipo (mayor o menor) y una prioridad.
3. Escribí vos la respuesta y el cambio de cada comentario.
4. Pedí a la IA que revise el tono de tus respuestas y que señale comentarios sin responder.
5. Agregá página y renglón de cada cambio y armá la carta final en el documento.

Si no lo encontrás:
- [Guía oficial: proyectos en Claude](${CLAUDE_AYUDA}) (en inglés)
- [Guía oficial de Documentos de Google: sugerir cambios](${DOCS_SUGERIR})
- Pedile a la misma IA: «¿Dónde está la opción X en la versión actual de esta aplicación?». Si la respuesta no coincide con lo que ves, la guía oficial manda.
:::`,
        },
        {
          kind: "esquema",
          title: "Del envío a la publicación",
          intro: "Cada decisión de la revista tiene su camino.",
          diagram: {
            type: "ciclo",
            center: "Tu artículo",
            steps: [
              { title: "Envío", text: "Manuscrito, carta al editor y declaraciones." },
              { title: "Evaluación", text: "Editor y evaluadores." },
              { title: "Decisión", text: "Rechazo, revisiones o aceptación." },
              { title: "Respuesta", text: "Cambios y carta punto por punto." },
            ],
          },
        },
        {
          kind: "audiovisual",
          format: "podcast",
          title: "Podcast: el envío, las decisiones y la respuesta",
          minutes: 5,
          script: [
            "Apertura: el envío en línea y lo que hay que revisar antes.",
            "La carta al editor y sus cinco partes.",
            "Las decisiones posibles de una revista y por qué un rechazo no es el final.",
            "Cómo responder a los evaluadores: tiempo, agradecimiento, comentario por comentario y lugar de cada cambio.",
            "Cómo argumentar cuando no estás de acuerdo con un comentario.",
            "La IA para ordenar comentarios y revisar el tono, cuidando la confidencialidad.",
          ],
        },
        {
          kind: "infografia",
          title: "Mapa del módulo",
          intro: "Las piezas del envío y de la respuesta.",
          map: {
            center: "Envío y respuesta",
            branches: [
              { title: "Antes de enviar", items: ["Normas cumplidas", "Archivo anónimo", "Declaraciones y ORCID"] },
              { title: "Carta al editor", items: ["Aporte", "Alcance", "Originalidad"] },
              { title: "Decisiones", items: ["Rechazo", "Revisiones", "Aceptación"] },
              { title: "Carta de respuesta", items: ["Comentario textual", "Respuesta y cambio", "Página y renglón"] },
            ],
          },
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Dos guías para responder a los evaluadores.",
          items: [
            {
              title: "Key Guidelines for Responding to Reviewers",
              url: SALAH,
              source: "F1000Research (2024)",
              kind: "artículo",
              note: "Recomendaciones prácticas para responder a los evaluadores, de libre acceso.",
              lang: "en",
            },
            {
              title: "How to respond to reviewer comments",
              url: TF_REVISORES,
              source: "Taylor & Francis Author Services",
              kind: "guía",
              note: "Cómo organizar la carta de respuesta para el editor y cada evaluador.",
              lang: "en",
            },
          ],
        },
        {
          kind: "practica",
          title: "El envío de tu artículo",
          intro: "Cuarta pieza del entregable: la lista previa al envío, la carta al editor y un modelo de carta de respuesta.",
          steps: [
            "Completá la lista previa al envío con las normas de tu revista.",
            "Escribí la carta al editor.",
            "Pedí a un colega que lea el artículo como evaluador y te deje comentarios.",
            "Respondé esos comentarios con una carta punto por punto.",
            "Usá la consigna de abajo para ordenar los comentarios y revisar el tono.",
          ],
          prompt: `Estos son los comentarios que recibí sobre mi artículo, numerados: [comentarios sin datos de otras personas].
1. Ordenalos en una tabla con el número, el tipo (mayor o menor) y una prioridad.
2. Estas son mis respuestas: [respuestas]. Revisá que el tono sea cordial y firme y señalá las que suenen defensivas.
3. Indicá si algún comentario quedó sin responder.
No escribas las respuestas por mí.`,
          checklist: [
            "El manuscrito cumple todas las normas y el archivo es anónimo si la revisión es doble ciego.",
            "La carta al editor dice el aporte, el alcance y la originalidad.",
            "Cada comentario está copiado textual con su respuesta debajo.",
            "Cada cambio indica página y renglón.",
          ],
          entrega: {
            title: "El envío de tu artículo",
            ask: "Presentá la lista previa al envío completa, la carta al editor y la carta de respuesta a los comentarios de un colega que leyó tu artículo como evaluador, con cada comentario, su respuesta y el lugar del cambio.",
            maxWords: 700,
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Qué hay que quitar del archivo si la revisión es doble ciego?", back: "Nombres, afiliaciones y todo dato que identifique a los autores." },
            { front: "¿Qué dice la carta al editor?", back: "Título y tipo, aporte, por qué corresponde al alcance, originalidad y declaraciones." },
            { front: "¿Qué significa «revisiones mayores»?", back: "Que se acepta si se hacen cambios importantes." },
            { front: "¿Cómo se responde a cada comentario?", back: "Se copia textual y se responde debajo, con página y renglón del cambio." },
            { front: "¿Qué se cuida antes de pegar comentarios en una IA?", back: "La política de la revista y los datos de otras personas." },
          ],
        },
      ],
      bibliografia: [
        `Salah, S., Kamoun, H., Hidouri, S., Jellad, A., & Ben Saad, H. (2024). Key guidelines for responding to reviewers. *F1000Research, 13*, 921. [${SALAH}](${SALAH})`,
        `Taylor & Francis Author Services. (s. f.). *How to respond to reviewer comments*. Taylor & Francis. [${TF_REVISORES}](${TF_REVISORES})`,
      ],
      quiz: [
        {
          prompt: "La revista usa revisión doble ciego. ¿Qué hacés con el archivo?",
          options: [
            "Agregás tu ORCID en la primera página",
            "Quitás nombres, afiliaciones y datos que identifiquen a los autores",
            "Lo enviás en PDF",
            "Nada",
          ],
          correct: 1,
          explanation: "Así los evaluadores no saben quién escribió el artículo.",
        },
        {
          prompt: "¿Qué no debería faltar en la carta al editor?",
          options: [
            "El currículum completo",
            "El aporte y por qué corresponde al alcance de la revista",
            "Una lista de evaluadores amigos",
            "El texto completo del artículo",
          ],
          correct: 1,
          explanation: "La carta presenta el artículo y justifica su envío.",
        },
        {
          prompt: "Recibís un rechazo con comentarios. ¿Qué conviene?",
          options: [
            "Abandonar el artículo",
            "Mejorarlo con los comentarios y enviarlo a la revista alternativa",
            "Enviarlo igual a la misma revista",
            "Responder con una queja",
          ],
          correct: 1,
          explanation: "Los comentarios son una revisión que mejora el artículo.",
        },
        {
          prompt: "¿Cómo se responde a un comentario de un evaluador?",
          options: [
            "Con un resumen general de los cambios",
            "Copiando el comentario textual y respondiendo debajo con el lugar del cambio",
            "Solo con los cambios en el manuscrito",
            "Ignorando los menores",
          ],
          correct: 1,
          explanation: "Así el editor puede controlar cada cambio.",
        },
        {
          prompt: "No estás de acuerdo con un comentario. ¿Qué hacés?",
          options: [
            "Lo ignorás",
            "Argumentás con respeto y con evidencia",
            "Pedís otro evaluador",
            "Retirás el artículo",
          ],
          correct: 1,
          explanation: "Se puede discrepar si se fundamenta.",
        },
      ],
    },
  ],
  deliverable: {
    title: "Artículo listo para enviar",
    description: "Un artículo escrito a partir de tu trabajo, con la revista elegida, el manuscrito según sus normas, la declaración de uso de IA, la carta al editor y la experiencia de responder a una evaluación.",
    steps: [
      "El aporte, el tipo de artículo, el esqueleto y la autoría (módulo 1).",
      "La comparación de revistas, la revista elegida y sus normas (módulo 2).",
      "El título, el resumen, los descriptores, el manuscrito y la declaración de uso de IA (módulo 3).",
      "La lista previa al envío, la carta al editor y la carta de respuesta (módulo 4).",
      "Un texto de integración que explique las decisiones del artículo.",
    ],
    criteria: [
      "El artículo defiende un solo aporte, formulado con claridad.",
      "La revista corresponde al aporte y su confiabilidad fue verificada.",
      "El manuscrito sigue las normas de la revista y cada referencia fue verificada.",
      "La declaración de uso de IA dice qué herramienta, para qué y con qué supervisión.",
      "La carta de respuesta trata cada comentario con respeto, evidencia y el lugar del cambio.",
    ],
    integracion: {
      ask: "Explicá las decisiones de tu artículo: por qué elegiste ese aporte y esa revista, qué dejaste afuera del trabajo de partida, en qué momentos usaste la IA y cómo verificaste lo que propuso. Contá también qué cambió en el artículo después de la lectura de tu colega.",
      maxWords: 300,
    },
  },
  final: [
    {
      prompt: "¿Qué distingue a un artículo de un trabajo final?",
      options: [
        "Tiene más páginas",
        "Comunica un solo aporte a colegas del campo",
        "No tiene referencias",
        "No tiene método",
      ],
      correct: 1,
      explanation: "El recorte es el primer paso para escribir el artículo.",
    },
    {
      prompt: "¿Qué estructura siguen la mayoría de los artículos de investigación?",
      options: ["Índice, capítulos y anexos", "IMRyD: introducción, método, resultados y discusión", "Pregunta y respuesta", "Libre"],
      correct: 1,
      explanation: "Cada sección responde una pregunta del lector.",
    },
    {
      prompt: "¿Por qué una IA no puede ser autora de un artículo?",
      options: [
        "Porque escribe mal",
        "Porque no puede hacerse responsable del trabajo",
        "Porque las revistas no la conocen",
        "Porque es cara",
      ],
      correct: 1,
      explanation: "Es la posición de COPE y del ICMJE.",
    },
    {
      prompt: "¿Cuál es la causa más frecuente de rechazo sin revisión?",
      options: ["El idioma", "Que el artículo no corresponde al alcance de la revista", "La cantidad de autores", "Las tablas"],
      correct: 1,
      explanation: "Por eso la revista se elige antes de escribir.",
    },
    {
      prompt: "¿Qué propone Think. Check. Submit.?",
      options: [
        "Un ranking de revistas",
        "Una lista de preguntas para verificar una revista antes de enviar",
        "Un sistema de envío",
        "Un detector de plagio",
      ],
      correct: 1,
      explanation: "Ayuda a evitar las revistas depredadoras.",
    },
    {
      prompt: "¿Qué hacés con una referencia que propone la IA?",
      options: ["La citás", "La buscás y la abrís antes de usarla", "La ponés al final", "Le pedís que confirme que existe"],
      correct: 1,
      explanation: "Las IA generativas pueden inventar referencias.",
    },
    {
      prompt: "¿Qué incluye una declaración de uso de IA?",
      options: [
        "El costo de la herramienta",
        "Qué herramienta, para qué se usó y cómo se supervisó",
        "La conversación completa",
        "Solo el nombre de la herramienta",
      ],
      correct: 1,
      explanation: "Los autores siguen siendo responsables de todo el contenido.",
    },
    {
      prompt: "¿Qué sección del artículo se escribe al final?",
      options: ["Método", "Resultados", "Título y resumen", "Discusión"],
      correct: 2,
      explanation: "Resumen el artículo terminado.",
    },
    {
      prompt: "¿Qué tiene que tener cada respuesta a un evaluador?",
      options: [
        "Un agradecimiento y nada más",
        "El comentario textual, la respuesta y el lugar del cambio",
        "Una crítica al evaluador",
        "Una nueva referencia",
      ],
      correct: 1,
      explanation: "Así el editor controla cada cambio.",
    },
    {
      prompt: "¿Qué se cuida antes de pegar en una IA los comentarios de los evaluadores?",
      options: [
        "Nada",
        "La política de la revista y los datos de otras personas",
        "Que estén en inglés",
        "Que sean cortos",
      ],
      correct: 1,
      explanation: "El proceso de revisión es confidencial.",
    },
  ],
};

export default curso;
