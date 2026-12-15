import type { CourseContent } from "./types";

const curso: CourseContent = {
  slug: "redaccion-academica-ia",
  welcome:
    "Elaborar buenos apuntes y sostener una bibliografía ordenada lleva horas. En este curso vas a combinar buscadores académicos, un gestor bibliográfico como Zotero y herramientas de IA para buscar, sistematizar, fichar y convertir lecturas en material didáctico, con una regla que atraviesa todo el curso: ninguna referencia se usa sin verificar.",
  outcomes: [
    "Buscar bibliografía académica con estrategias y fuentes confiables.",
    "Organizar una biblioteca en Zotero con colecciones, etiquetas y citas automáticas.",
    "Elaborar fichas de lectura con ayuda de IA, conservando la lectura propia.",
    "Convertir lecturas en apuntes y material didáctico claros para tus estudiantes.",
    "Verificar referencias y declarar el uso de IA según las normas APA.",
  ],
  herramientas: [
    { name: "Zotero", url: "https://www.zotero.org/download/", note: "Gestor bibliográfico gratuito: la aplicación y el conector para el navegador." },
    { name: "Google Académico", url: "https://scholar.google.com", note: "Buscador de bibliografía académica." },
    { name: "Claude", url: "https://claude.ai", note: "Asistente de IA para fichar lecturas y armar apuntes." },
    { name: "Gemini", url: "https://gemini.google.com", note: "Asistente de IA de Google, otra opción para las mismas tareas." },
  ],
  primerosPasos: `:::pasos Instalar Zotero y su conector
1. Descargá **Zotero** desde el enlace de «Lo que vas a usar» e instalalo en tu computadora (Windows, Mac o Linux). Es gratuito.
2. Desde la misma página, instalá el **Zotero Connector** para tu navegador (Chrome, Firefox, Edge o Safari). Aparece como un botón nuevo en la barra del navegador.
3. Creá una cuenta gratuita en zotero.org y, en la configuración de Zotero, activá la **sincronización** con esa cuenta. Así tu biblioteca queda respaldada.
4. Si usás Word, cerralo antes de abrir Zotero por primera vez: Zotero instala solo su complemento y aparece una pestaña **Zotero** en Word.
5. Si Zotero no está en castellano, cambiá el idioma desde su configuración (sección **General**) y reinicialo.

Si no lo encontrás:
- [Guía oficial: primeros pasos con Zotero](https://www.zotero.org/start) (en inglés: el navegador te ofrece traducirla)
- Pedile a Claude o a Gemini: «¿Dónde está la opción X en la versión actual de Zotero?». Si la respuesta no coincide con lo que ves, la guía oficial manda.
:::`,
  modules: [
    // ───────────────────────── MÓDULO 1 ─────────────────────────
    {
      title: "Búsqueda y sistematización bibliográfica",
      goal: "Buscar bibliografía en fuentes académicas confiables y sistematizarla en una biblioteca de Zotero lista para citar.",
      steps: [
        {
          kind: "lectura",
          title: "Buscar bien y guardar mejor",
          body: `Una buena bibliografía empieza por una buena **búsqueda** y se sostiene con una buena **organización**. La IA puede ayudar en ambas, pero tiene un límite importante: los chats generales pueden **inventar referencias** que parecen reales.

:::dato Qué dice la investigación
Un estudio publicado en 2023 analizó 636 citas generadas por ChatGPT para trabajos académicos: el 55% de las citas de GPT-3.5 y el 18% de las de GPT-4 eran inventadas. Además, muchas de las reales tenían errores. Los modelos mejoraron desde entonces, pero la regla sigue vigente: **toda referencia se verifica en una fuente académica**.
:::

## Dónde buscar

| Fuente | Para qué sirve |
|---|---|
| Google Académico | Búsqueda amplia, citas recibidas, versiones de acceso abierto |
| Semantic Scholar | Búsqueda con resúmenes breves y artículos relacionados |
| Crossref | Verificar metadatos y DOI de un artículo |
| Repositorios institucionales y SciELO, Redalyc | Producción académica de América Latina, en castellano |
| Catálogo de tu biblioteca | Libros y bases de datos suscriptas por tu institución |

## Estrategia de búsqueda

1. Escribí tu **pregunta** en una oración.
2. Extraé los **conceptos** centrales y sus sinónimos (también en inglés).
3. Combinalos: comillas para frases exactas («evaluación formativa»), OR para sinónimos y filtros por año.
4. Leé títulos y resúmenes. Seguí las **referencias** de los artículos más útiles y las publicaciones que **los citan**.

:::idea La IA para buscar, no para inventar
Usá la IA para **ampliar palabras de búsqueda**, traducir conceptos o sugerir autores para rastrear. Después buscá cada sugerencia en una fuente académica. Las herramientas que buscan en bases reales y enlazan cada fuente son más seguras que un chat general, pero igual conviene abrir cada enlace.
:::

## Zotero: tu biblioteca

**Zotero** es un gestor bibliográfico gratuito y de código abierto. Desde 2026 publica versiones nuevas cada pocas semanas (en enero salió Zotero 8, con un diálogo de citas renovado). Todo lo de este curso funciona en las versiones recientes. Con su conector para el navegador, guardás una referencia con un clic desde Google Académico, una revista o un catálogo, con sus metadatos y, si está disponible, el PDF. Después:

- Organizás en **colecciones** (por proyecto, materia o unidad) y **etiquetas** (por tema o estado de lectura).
- Leés y **subrayás** los PDF dentro de Zotero y las anotaciones quedan guardadas.
- Insertás **citas y bibliografía** en Word, LibreOffice o Google Docs en el estilo que elijas (APA 7, por ejemplo).
- Sumás **complementos** para tareas como verificar DOI o ver cómo citan otros artículos a una fuente.

:::atencion Los metadatos también se verifican
Zotero guarda lo que encuentra en la página. Revisá autor, año, título y DOI de cada referencia antes de citar: un error en los metadatos se repite en todas las bibliografías.
:::

:::pasos Guardar referencias y ordenar tu biblioteca
1. Abrí Zotero (tiene que estar abierto para que el conector guarde).
2. Creá una **colección** para el curso: clic derecho sobre **Mi biblioteca** › nueva colección.
3. Buscá en Google Académico o en una revista. En la página del artículo, tocá el botón del **Zotero Connector** en el navegador: se guarda la referencia con sus datos y, si está disponible, el PDF.
4. Si tenés un DOI, usá el botón de la varita mágica de Zotero (agregar elemento por identificador) y pegalo.
5. Si arrastrás un PDF suelto, hacé clic derecho sobre él y elegí recuperar los metadatos del PDF.
6. Revisá en el panel derecho autor, año, título y DOI de cada referencia, y agregá **etiquetas** abajo (por tema o «por leer»).

Si no lo encontrás:
- [Guía oficial: lo básico de Zotero](https://www.zotero.org/support/quick_start_guide) (en inglés: el navegador te ofrece traducirla)
- Pedile a Claude o a Gemini: «¿Dónde está la opción X en la versión actual de Zotero?». Si la respuesta no coincide con lo que ves, la guía oficial manda.
:::`,
        },
        {
          kind: "esquema",
          title: "De la pregunta a la biblioteca",
          intro: "Cinco pasos para una bibliografía que se puede usar.",
          diagram: {
            type: "proceso",
            steps: [
              { title: "Pregunta", text: "Qué necesitás saber, en una oración." },
              { title: "Conceptos", text: "Palabras de búsqueda, sinónimos y traducciones (la IA ayuda)." },
              { title: "Fuentes", text: "Google Académico, Semantic Scholar, SciELO, tu biblioteca." },
              { title: "Guardar", text: "Conector de Zotero, colección y etiquetas." },
              { title: "Verificar", text: "Metadatos y DOI revisados antes de citar." },
            ],
          },
        },
        {
          kind: "audiovisual",
            format: "video",
            title: "Video: de una pregunta a diez referencias verificadas",
            minutes: 7,
            script: [
              "Apertura: por qué no conviene pedirle bibliografía a un chat de IA sin verificar.",
              "Formular una pregunta de búsqueda y ampliar palabras y sinónimos con ayuda de la IA.",
              "Dónde buscar: buscadores académicos, catálogos y repositorios, con comillas y filtros.",
              "Guardar cada referencia en una biblioteca de Zotero, en una colección por unidad.",
              "Verificar autor, año, título y DOI antes de citar.",
              "Cierre: una biblioteca ordenada evita repetir errores en todas las bibliografías."
            ]
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Fuentes de búsqueda, Zotero y la evidencia sobre referencias inventadas.",
          items: [
            {
              title: "Zotero 8: novedades",
              url: "https://www.zotero.org/blog/zotero-8/",
              source: "Zotero",
              kind: "documentación",
              note: "La versión de enero de 2026: nuevo diálogo para insertar citas, notas al guardar desde el conector y un ciclo de actualizaciones más rápido.",
              lang: "en",
            },
            {
              title: "Complementos de Zotero",
              url: "https://www.zotero.org/support/plugins",
              source: "Zotero",
              kind: "documentación",
              note: "Listado oficial de complementos, entre ellos los de gestión de DOI.",
              lang: "en",
            },
            {
              title: "Fabrication and errors in the bibliographic citations generated by ChatGPT (2023)",
              url: "https://doi.org/10.1038/s41598-023-41032-5",
              source: "Scientific Reports",
              kind: "investigación",
              note: "El estudio sobre citas inventadas por modelos de lenguaje. Acceso abierto.",
              lang: "en",
            },
            {
              title: "Google Académico",
              url: "https://scholar.google.com",
              source: "Google",
              kind: "documentación",
              note: "Buscador académico general, con citas recibidas y versiones de acceso abierto.",
            },
            {
              title: "Semantic Scholar",
              url: "https://www.semanticscholar.org",
              source: "Allen Institute for AI",
              kind: "documentación",
              note: "Buscador académico con resúmenes breves y artículos relacionados.",
              lang: "en",
            },
          ],
        },
        {
          kind: "practica",
          title: "Tu biblioteca de una unidad",
          intro: "Primera pieza del entregable: una colección de Zotero con al menos 10 referencias verificadas.",
          steps: [
            "Descargá Zotero y su conector para el navegador desde el sitio oficial (zotero.org).",
            "Escribí la pregunta de búsqueda de una unidad de tu materia.",
            "Usá la consigna de abajo para ampliar las palabras de búsqueda.",
            "Buscá en al menos dos fuentes y guardá 10 referencias en una colección.",
            "Verificá autor, año, título y DOI de cada una. Después etiquetalas por tema.",
          ],
          prompt: `Estoy buscando bibliografía académica para esta pregunta: [pregunta].
Proponé:
1. Los conceptos centrales, con sinónimos en castellano y su traducción al inglés.
2. Tres cadenas de búsqueda para Google Académico usando comillas y OR.
3. Áreas o autores de referencia que conviene rastrear.
No inventes referencias ni títulos de artículos: solo términos y estrategias de búsqueda.`,
          checklist: [
            "La colección tiene al menos 10 referencias de fuentes académicas.",
            "Cada referencia tiene metadatos verificados.",
            "Hay etiquetas por tema o estado de lectura.",
            "Ninguna referencia viene solo de un chat de IA sin verificar.",
          ],
          entrega: {
            title: "Tu biblioteca de una unidad",
            ask: "Escribí tu pregunta de búsqueda, las palabras que usaste y en qué fuentes buscaste. Pegá tus diez referencias en APA 7 (podés exportarlas desde Zotero) y marcá con un asterisco las que verificaste por DOI.",
            maxWords: 650
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Qué encontró el estudio de 2023 sobre citas generadas por ChatGPT?", back: "Que un 55% (GPT-3.5) y un 18% (GPT-4) de las citas generadas eran inventadas." },
            { front: "¿Para qué conviene usar la IA en la búsqueda?", back: "Para ampliar palabras de búsqueda, traducir conceptos y sugerir qué rastrear, no para obtener referencias." },
            { front: "¿Para qué sirve Crossref?", back: "Para verificar metadatos y DOI de un artículo." },
            { front: "¿Qué hace el conector de Zotero?", back: "Guarda la referencia con sus metadatos (y el PDF si está disponible) con un clic." },
            { front: "¿Qué revisás de cada referencia guardada?", back: "Autor, año, título y DOI." },
          ],
        },
      ],
      bibliografia: [
        "Walters, W. H., & Wilder, E. I. (2023). Fabrication and errors in the bibliographic citations generated by ChatGPT. *Scientific Reports, 13*, 14045. [https://doi.org/10.1038/s41598-023-41032-5](https://doi.org/10.1038/s41598-023-41032-5)",
        "Zotero. (2026). *Zotero 8* [Entrada de blog]. [https://www.zotero.org/blog/zotero-8/](https://www.zotero.org/blog/zotero-8/)"
      ],
      quiz: [
        {
          prompt: "Un chat de IA te sugiere un artículo con autor, año y revista. ¿Qué hacés?",
          options: ["Lo citás, porque tiene todos los datos de una referencia", "Lo buscás en una fuente académica antes de usarlo", "Lo agregás a la bibliografía sin leerlo", "Le pedís que confirme que el artículo existe"],
          correct: 1,
          explanation: "Las referencias generadas pueden ser inventadas.",
        },
        {
          prompt: "¿Qué fuente usás para verificar el DOI de un artículo?",
          options: ["Un chat general de IA", "Crossref", "Una red académica", "Wikipedia"],
          correct: 1,
          explanation: "Crossref registra los metadatos de los DOI.",
        },
        {
          prompt: "¿Para qué sirven las comillas en una búsqueda?",
          options: ["Para buscar una frase exacta", "Para excluir palabras de los resultados", "Para traducir los términos", "Para buscar sinónimos de cada palabra"],
          correct: 0,
          explanation: "Buscan la frase tal como está escrita.",
        },
        {
          prompt: "¿Qué ventaja tiene Zotero para citar?",
          options: ["Redacta párrafos con las ideas de cada fuente guardada", "Inserta citas y bibliografía en el estilo elegido", "Completa solo las referencias que tienen datos faltantes", "Traduce los artículos guardados al castellano"],
          correct: 1,
          explanation: "Las citas se generan desde la biblioteca, en APA u otro estilo.",
        },
        {
          prompt: "¿Dónde buscás producción académica latinoamericana en castellano?",
          options: ["Solo en bases en inglés, que incluyen todo lo publicado", "SciELO, Redalyc y repositorios institucionales", "En redes sociales y grupos de docentes", "En los resultados de un chat general de IA"],
          correct: 1,
          explanation: "Son fuentes centrales de la región.",
        },
      ],
    },

    // ───────────────────────── MÓDULO 2 ─────────────────────────
    {
      title: "Fichas de lectura",
      goal: "Elaborar fichas de lectura completas con ayuda de IA, separando lo que dice el autor de tu propia interpretación.",
      steps: [
        {
          kind: "lectura",
          title: "Fichar para pensar",
          body: `Una **ficha de lectura** registra lo central de un texto para poder usarlo después: en una clase, un apunte o una publicación. Bien hecha, ahorra releer y evita citar de memoria.

## Qué tiene una ficha completa

| Campo | Contenido |
|---|---|
| Referencia | En formato APA, desde Zotero |
| Tema y pregunta | De qué trata y qué pregunta responde |
| Tesis | La idea principal del autor, en una oración |
| Argumentos | Los principales apoyos de la tesis |
| Conceptos | Términos centrales con su definición en el texto |
| Citas textuales | Entre comillas, con página |
| Comentario propio | Tu lectura: acuerdos, dudas, relación con otros autores |
| Uso posible | En qué clase o actividad lo vas a usar |

:::idea Tres voces separadas
En la ficha conviven tres voces: **lo que dice el autor** (paráfrasis), **cómo lo dice** (cita textual con página) y **lo que pensás vos** (comentario). Mantenerlas separadas evita el plagio involuntario y te permite usar la ficha con confianza meses después.
:::

## La IA como asistente de fichado

Con el texto cargado en una herramienta que trabaje sobre tus documentos (por ejemplo, Gemini Notebook o un proyecto de Claude), podés pedir un **primer borrador** de los campos descriptivos: tema, tesis, argumentos, conceptos. Ahorra tiempo, sobre todo con textos largos.

Pero hay campos que **no se delegan**:

- **Citas textuales**: verificalas con el PDF, palabra por palabra y con la página. Los modelos pueden alterar una frase y presentarla como textual.
- **Comentario propio**: es tu lectura. Si lo escribe la IA, deja de ser tuyo.
- **Uso posible**: depende de tu materia y tus estudiantes.

:::atencion Leer sigue siendo necesario
Un resumen generado no reemplaza la lectura: puede omitir matices, aplanar debates o atribuir al autor ideas que el autor discute. Usá el borrador para **orientar** tu lectura, no para evitarla.
:::

## Fichas en Zotero

Podés guardar la ficha como **nota** dentro de la referencia en Zotero. Así queda junto al PDF y sus subrayados. Además, aparece cuando buscás por autor, tema o etiqueta. Las anotaciones hechas en el lector de Zotero pueden convertirse en una nota, con el número de página incluido.

:::pasos Fichar dentro de Zotero
1. Hacé doble clic sobre el PDF de una referencia: se abre el lector de Zotero.
2. Subrayá con los colores de la barra superior. Podés usar un color por tipo de idea (tesis, dato, cita textual).
3. Para comentar un subrayado, escribí en la anotación que aparece en el panel izquierdo.
4. Para la ficha, creá una **nota** asociada a la referencia (botón de nota en el panel derecho o clic derecho sobre la referencia).
5. Para llevar tus subrayados a la ficha, usá la opción de agregar nota a partir de las anotaciones: cada fragmento queda con su número de página.
6. Completá la ficha con las tres voces separadas: lo que dice el autor, la cita textual y tu comentario.

Si no lo encontrás:
- [Guía oficial: lo básico de Zotero](https://www.zotero.org/support/quick_start_guide) (en inglés: el navegador te ofrece traducirla)
- Pedile a Claude o a Gemini: «¿Dónde está la opción X en la versión actual de Zotero?». Si la respuesta no coincide con lo que ves, la guía oficial manda.
:::

:::idea Para seguir aprendiendo
Acá fichamos texto por texto. Si querés trabajar con varias fuentes a la vez, hacer preguntas que las comparen y verificar cada cita en un mismo cuaderno, ese es el centro del curso **Gemini Notebook en Educación Superior**.
:::`,
        },
        {
          kind: "esquema",
          title: "Qué se delega y qué no",
          intro: "La IA acelera los campos descriptivos. Los campos interpretativos son tuyos.",
          diagram: {
            type: "comparacion",
            left: {
              title: "Borrador con IA (y revisión)",
              items: ["Tema y pregunta del texto", "Tesis en una oración", "Argumentos principales", "Conceptos y definiciones"],
            },
            right: {
              title: "Siempre propio",
              items: ["Citas textuales verificadas con página", "Comentario y postura", "Relación con otros autores", "Uso posible en la materia"],
            },
          },
        },
        {
          kind: "audiovisual",
            format: "podcast",
            title: "Podcast: una ficha de lectura con tres voces",
            minutes: 8,
            script: [
              "Apertura: para qué sirve fichar en tiempos de resúmenes automáticos.",
              "Las tres voces de una ficha: lo que dice el autor, cómo lo dice y lo que pensás vos.",
              "Qué campos se pueden pedir en borrador a la IA y cuáles escribe siempre el docente.",
              "Por qué verificar cada cita textual con el documento y su página.",
              "Guardar las fichas como notas en Zotero, junto al documento y sus anotaciones.",
              "Cierre: un resumen generado no reemplaza la lectura."
            ]
        },
        {
          kind: "infografia",
            title: "Mapa del módulo",
            intro: "Las partes de una ficha de lectura y el lugar de la IA.",
            map: {
              center: "Ficha de lectura con tres voces",
              branches: [
                {
                  title: "Lo que dice el autor",
                  items: [
                    "Tema y tesis",
                    "Argumentos y conceptos",
                    "Paráfrasis con cita"
                  ]
                },
                {
                  title: "Cómo lo dice",
                  items: [
                    "Citas textuales con página",
                    "Verificadas en el documento"
                  ]
                },
                {
                  title: "Lo que pensás vos",
                  items: [
                    "Comentario propio",
                    "Relación con otros textos",
                    "Uso posible en tu materia"
                  ]
                },
                {
                  title: "La IA ayuda",
                  items: [
                    "Borrador de campos descriptivos",
                    "Siempre revisado",
                    "Nunca reemplaza la lectura"
                  ]
                }
              ]
            }
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Normas para citar y parafrasear.",
          items: [
            {
              title: "Cómo citar la IA generativa en estilo APA",
              url: "https://apastyle.apa.org/blog/cite-generative-ai-references",
              source: "APA Style",
              kind: "guía",
              note: "Actualización de 2025 sobre cómo citar y declarar el uso de herramientas de IA.",
              lang: "en",
            },
            {
              title: "Zotero 7: lector de PDF y anotaciones",
              url: "https://www.zotero.org/blog/zotero-7/",
              source: "Zotero",
              kind: "documentación",
              note: "Cómo leer, anotar y convertir anotaciones en notas.",
              lang: "en",
            },
          ],
        },
        {
          kind: "practica",
          title: "Tres fichas de lectura",
          intro: "Segunda pieza del entregable: tres fichas completas de textos de tu biblioteca.",
          steps: [
            "Elegí tres textos centrales de la colección del módulo 1.",
            "Cargá el primero en una herramienta que trabaje sobre documentos y usá la consigna de abajo.",
            "Leé el texto y corregí el borrador. Verificá cada cita textual con el PDF.",
            "Escribí el comentario propio y el uso posible.",
            "Repetí con los otros dos textos y guardá las fichas como notas en Zotero.",
          ],
          prompt: `Con el documento cargado, prepará el borrador de una ficha de lectura con estos campos:
Tema y pregunta del texto | Tesis en una oración | Argumentos principales (3 a 5) | Conceptos centrales con su definición según el texto | 3 citas textuales con número de página.
Reglas: usá solo el documento y separá con claridad paráfrasis y cita textual. Si un dato no está en el texto, escribí «no consta».
No escribas comentario personal ni valoración: esa parte la hago yo.`,
          checklist: [
            "Cada ficha tiene la referencia APA desde Zotero.",
            "Las citas textuales fueron verificadas con el PDF, con página.",
            "La paráfrasis, la cita y el comentario están separados.",
            "El comentario propio y el uso posible son tuyos.",
          ],
          entrega: {
            title: "Tres fichas de lectura",
            ask: "Pegá tus tres fichas. En cada una: referencia en APA, tesis en una oración, dos argumentos, una cita textual con página verificada, tu comentario propio y el uso posible en tu materia.",
            maxWords: 700
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Cuáles son las tres voces de una ficha?", back: "Lo que dice el autor (paráfrasis), cómo lo dice (cita textual) y lo que pensás vos (comentario)." },
            { front: "¿Qué campos podés pedir en borrador a la IA?", back: "Tema, tesis, argumentos y conceptos, siempre revisados." },
            { front: "¿Por qué verificar las citas textuales?", back: "Porque los modelos pueden alterar frases y presentarlas como textuales." },
            { front: "¿Dónde conviene guardar las fichas?", back: "Como notas en Zotero, junto al PDF y sus anotaciones." },
            { front: "¿Un resumen generado reemplaza la lectura?", back: "No: puede omitir matices o atribuir ideas que el autor discute." },
          ],
        },
      ],
      bibliografia: [
        "Walters, W. H., & Wilder, E. I. (2023). Fabrication and errors in the bibliographic citations generated by ChatGPT. *Scientific Reports, 13*, 14045. [https://doi.org/10.1038/s41598-023-41032-5](https://doi.org/10.1038/s41598-023-41032-5)",
        "Zotero. (s. f.). *Zotero documentation*. [https://www.zotero.org/support/](https://www.zotero.org/support/)"
      ],
      quiz: [
        {
          prompt: "¿Qué campo de la ficha no se delega en la IA?",
          options: ["Tema central", "Conceptos principales", "Comentario propio", "Argumentos del autor"],
          correct: 2,
          explanation: "El comentario es tu lectura.",
        },
        {
          prompt: "La IA te da una cita textual con página. ¿Qué hacés?",
          options: ["La copiás tal cual, con la página indicada", "La verificás palabra por palabra en el PDF", "La parafraseás para no tener que verificarla", "Le pedís que te confirme la página exacta"],
          correct: 1,
          explanation: "Los modelos pueden alterar las frases.",
        },
        {
          prompt: "¿Para qué separar paráfrasis, cita y comentario?",
          options: ["Por estética, para que la ficha se lea mejor", "Para evitar el plagio involuntario y usar la ficha con confianza", "Porque Zotero exige ese formato para guardar las notas", "Para que la IA pueda leer mejor la ficha después"],
          correct: 1,
          explanation: "Saber de quién es cada idea es la base de la escritura académica.",
        },
        {
          prompt: "¿Qué instrucción reduce el riesgo de datos inventados en el borrador?",
          options: ["«Hacelo creativo y completo, con tus propios ejemplos»", "«Si un dato no está en el texto, escribí no consta»", "«Agregá contexto de internet donde el texto no alcance»", "«Completá todos los campos de la ficha, sin dejar vacíos»"],
          correct: 1,
          explanation: "Da a la herramienta una salida honesta cuando falta información.",
        },
        {
          prompt: "¿Qué ventaja tiene guardar la ficha como nota en Zotero?",
          options: ["Ninguna: las notas no se pueden buscar después", "Queda junto a la referencia, el PDF y las anotaciones", "Se publica sola en el perfil público de Zotero", "Se convierte sola en una cita en formato APA"],
          correct: 1,
          explanation: "Todo el material de la fuente queda en un solo lugar.",
        },
      ],
    },

    // ───────────────────────── MÓDULO 3 ─────────────────────────
    {
      title: "Apuntes y material didáctico",
      goal: "Convertir fichas y lecturas en un apunte propio, claro y bien citado, con actividades de estudio integradas.",
      steps: [
        {
          kind: "lectura",
          title: "Del texto académico al apunte de clase",
          body: `Un **apunte** es un texto escrito para tus estudiantes que organiza los contenidos de una unidad con tu voz: selecciona, ordena, explica y conecta con la bibliografía. No reemplaza las lecturas: las **acompaña** y las hace accesibles.

## Estructura de un buen apunte

1. **Propósito**: qué van a poder hacer al terminar de leerlo.
2. **Mapa**: un esquema o índice breve de lo que viene.
3. **Desarrollo**: secciones cortas, cada una con un concepto, un ejemplo y la referencia a la bibliografía.
4. **Recuadros**: definiciones, ejemplos, errores frecuentes.
5. **Actividades de estudio**: preguntas para responder sin mirar, ejercicios de aplicación.
6. **Bibliografía**: en APA, generada desde Zotero.

## Escribir para aprender

Algunos principios con respaldo en la investigación:

- **Ejemplos resueltos**: para quien se inicia en un tema, ver un problema resuelto paso a paso es más eficaz que resolver solo desde el comienzo.
- **Ejemplos concretos** de conceptos abstractos, preferentemente situados en la realidad de tus estudiantes.
- **Preguntas de práctica de recuperación** al final de cada sección: la investigación reciente ubica la autoevaluación (intentar recordar) entre las técnicas de estudio más útiles.
- **Señalización**: títulos que digan la idea, negritas con criterio, un esquema al inicio.

:::ejemplo Un título que dice la idea
**En lugar de**: «Evaluación formativa».
**Mejor**: «La evaluación formativa sirve para ajustar la enseñanza mientras hay tiempo».
:::

## La IA como coautora supervisada

La IA ayuda mucho en el apunte, si vos conservás la dirección:

- Proponer una **estructura** a partir de tus fichas.
- Generar **ejemplos** y **analogías** que después elegís y ajustás.
- **Adaptar el nivel** de un párrafo («explicalo para primer año, sin perder precisión»).
- Escribir **preguntas de práctica** y sus respuestas, que verificás.
- Revisar **claridad y extensión** de cada sección.

:::atencion Citas y autoría
Cada idea tomada de un autor lleva su cita, aunque la paráfrasis la haya redactado la IA. Si usaste IA para elaborar el apunte, decilo en una nota al inicio o al final, siguiendo las orientaciones de APA y de tu institución. Y revisá que el texto no reproduzca fragmentos extensos de obras protegidas.
:::

## Formatos complementarios

El mismo contenido puede convertirse en una presentación, una guía de estudio, una infografía o un resumen en audio. Conviene producir primero el **apunte** (el texto completo y citado) y derivar los otros formatos desde ahí.

:::pasos Citar y armar la bibliografía en tu apunte
1. Abrí tu procesador de texto con Zotero abierto. En Word aparece la pestaña **Zotero**. En Google Docs, el menú **Zotero** lo agrega el conector.
2. Ubicá el cursor donde va la cita y elegí agregar o editar cita. La primera vez, elegí el estilo **APA 7.ª edición**.
3. En la ventana de búsqueda, escribí el autor o una palabra del título, elegí la referencia y, si hace falta, agregá la página.
4. Al final del documento, elegí agregar o editar bibliografía: se arma sola con todo lo que citaste y se actualiza si sumás citas.
5. No edites la bibliografía a mano: si algo está mal, corregilo en Zotero y actualizá el documento desde la misma pestaña.

Si no lo encontrás:
- [Guía oficial: Zotero con Google Docs](https://www.zotero.org/support/google_docs) (en inglés: el navegador te ofrece traducirla)
- [Guía oficial: si no aparece la pestaña en Word](https://www.zotero.org/support/word_processor_plugin_troubleshooting) (en inglés: el navegador te ofrece traducirla)
- Pedile a Claude o a Gemini: «¿Dónde está la opción X en la versión actual de Zotero?». Si la respuesta no coincide con lo que ves, la guía oficial manda.
:::

:::idea Para seguir aprendiendo
Guías de estudio, tarjetas y resúmenes en audio generados a partir de tus fuentes se trabajan en profundidad en el curso **Gemini Notebook en Educación Superior**. Este curso se concentra en el apunte propio y su bibliografía.
:::`,
        },
        {
          kind: "esquema",
          title: "Anatomía de un apunte",
          intro: "De lo general a la práctica.",
          diagram: {
            type: "capas",
            layers: [
              { title: "Propósito y mapa", text: "Qué van a poder hacer y cómo se organiza el texto." },
              { title: "Secciones breves", text: "Concepto, ejemplo y referencia a la bibliografía." },
              { title: "Recuadros", text: "Definiciones, ejemplos resueltos y errores frecuentes." },
              { title: "Práctica", text: "Preguntas de recuperación y ejercicios de aplicación." },
              { title: "Bibliografía", text: "APA 7 desde Zotero, con declaración de uso de IA." },
            ],
          },
        },
        {
          kind: "audiovisual",
            format: "video",
            title: "Video: de tres fichas a un apunte",
            minutes: 7,
            script: [
              "Apertura: qué hace que un apunte propio sea mejor que un resumen.",
              "Partes de un buen apunte: propósito, estructura, desarrollo con voz propia, ejemplos y actividades.",
              "Pedirle a la IA una estructura a partir de tus fichas y ajustarla con tu criterio.",
              "Ejemplos situados y preguntas de práctica al final de cada sección.",
              "Citas y bibliografía desde Zotero. La nota de uso de IA.",
              "Cierre: primero el apunte completo y después los otros formatos."
            ]
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Evidencia reciente sobre técnicas de estudio para diseñar actividades.",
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
              title: "Guía para el uso de IA generativa en educación e investigación",
              url: "https://unesdoc.unesco.org/ark:/48223/pf0000389227",
              source: "UNESCO",
              kind: "guía",
              note: "Orientaciones sobre autoría, transparencia y uso responsable.",
            },
          ],
        },
        {
          kind: "practica",
          title: "Tu apunte de una unidad",
          intro: "Tercera pieza del entregable: un apunte de 4 a 8 páginas, citado y con actividades.",
          steps: [
            "Usá la consigna de abajo con tus tres fichas para obtener una estructura.",
            "Ajustá la estructura y redactá cada sección con tu voz.",
            "Pedí ejemplos y elegí los que mejor se ajusten a tus estudiantes.",
            "Agregá preguntas de práctica al final de cada sección y verificá las respuestas.",
            "Insertá citas y bibliografía desde Zotero y la nota de uso de IA.",
          ],
          prompt: `Te paso tres fichas de lectura de la unidad [nombre] de [materia], para estudiantes de [nivel]: [pegar fichas].
Proponé la estructura de un apunte de 4 a 8 páginas: propósito, mapa inicial, secciones (título que diga la idea, concepto central, ejemplo sugerido, autor a citar) y 2 preguntas de práctica por sección.
No redactes el apunte completo: solo la estructura, para que yo lo escriba.
Usá solo las ideas de las fichas y señalá qué autor sostiene cada una.`,
          checklist: [
            "El apunte tiene propósito, mapa, secciones y práctica.",
            "Cada idea de un autor está citada.",
            "Los títulos dicen la idea.",
            "Hay preguntas de recuperación con respuestas verificadas.",
            "La bibliografía está en APA y hay una nota sobre el uso de IA.",
          ],
          entrega: {
            title: "Tu apunte de una unidad",
            ask: "Pegá el índice de tu apunte, la introducción completa (con su propósito), una sección desarrollada con sus preguntas de práctica y la nota de uso de IA. El apunte completo queda en tu documento.",
            maxWords: 800
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Qué hace un apunte respecto de la bibliografía?", back: "La acompaña y la hace accesible, pero no la reemplaza." },
            { front: "¿Qué tiene cada sección del apunte?", back: "Un concepto, un ejemplo y la referencia a la bibliografía." },
            { front: "¿Por qué incluir preguntas al final de cada sección?", back: "Porque la práctica de recuperación es una de las técnicas de estudio más útiles." },
            { front: "¿Qué es un título que dice la idea?", back: "Uno que enuncia el mensaje («La evaluación formativa sirve para ajustar…») y no solo el tema." },
            { front: "Si la IA redactó una paráfrasis, ¿hay que citar al autor?", back: "Sí: la idea sigue siendo del autor." },
          ],
        },
      ],
      bibliografia: [
        "Agarwal, P. K., Nunes, L. D., & Blunt, J. R. (2021). Retrieval practice consistently benefits student learning: A systematic review of applied research in schools and classrooms. *Educational Psychology Review, 33*, 1409–1453. [https://doi.org/10.1007/s10648-021-09595-9](https://doi.org/10.1007/s10648-021-09595-9)",
        "McAdoo, T., Denneny, S., & Lee, C. (2025, 9 de septiembre). *Citing generative AI in APA Style: Part 1—Reference formats*. APA Style Blog. [https://apastyle.apa.org/blog/cite-generative-ai-references](https://apastyle.apa.org/blog/cite-generative-ai-references)",
      ],
      quiz: [
        {
          prompt: "¿Cuál es la relación entre apunte y bibliografía?",
          options: ["El apunte reemplaza la bibliografía", "El apunte acompaña y hace accesible la bibliografía", "No tienen relación: el apunte resume la clase", "La bibliografía pasa a ser opcional si hay apunte"],
          correct: 1,
          explanation: "El apunte orienta la lectura, no la sustituye.",
        },
        {
          prompt: "¿Qué recurso ayuda más a quien se inicia en un tema?",
          options: ["Problemas abiertos, sin ejemplos previos", "Ejemplos resueltos paso a paso", "Textos más largos y con más detalle", "Más bibliografía para cada tema"],
          correct: 1,
          explanation: "Los ejemplos resueltos reducen la carga inicial.",
        },
        {
          prompt: "¿Qué pedido a la IA conserva tu autoría del apunte?",
          options: ["«Escribí el apunte completo y después lo reviso»", "«Proponé una estructura a partir de mis fichas»", "«Reescribí el capítulo con otras palabras»", "«Agregá ejemplos y autores que conozcas»"],
          correct: 1,
          explanation: "Vos redactás y la IA ayuda a organizar.",
        },
        {
          prompt: "Usaste IA para elaborar el apunte. ¿Qué corresponde?",
          options: ["Ocultarlo, porque el contenido final lo revisaste vos", "Declararlo en una nota, según APA y tu institución", "Poner a la IA como coautora en la portada del apunte", "Nada, si no usaste más de la mitad del texto generado"],
          correct: 1,
          explanation: "La transparencia es parte de la integridad académica.",
        },
        {
          prompt: "¿Qué formato conviene producir primero?",
          options: ["La presentación de diapositivas", "El apunte completo y citado", "La infografía de la unidad", "El resumen en audio"],
          correct: 1,
          explanation: "Los demás formatos se derivan del apunte.",
        },
      ],
    },

    // ───────────────────────── MÓDULO 4 ─────────────────────────
    {
      title: "Revisión y verificación de fuentes",
      goal: "Verificar referencias, citas y datos con un protocolo y declarar el uso de IA de forma correcta.",
      steps: [
        {
          kind: "lectura",
          title: "Ninguna referencia sin verificar",
          body: `Antes de compartir un apunte, una presentación o una publicación, conviene aplicar una **revisión final** con un protocolo fijo. Los errores más frecuentes cuando se trabaja con IA son referencias inexistentes, citas alteradas, datos sin fuente y atribuciones equivocadas.

## Protocolo de verificación en cuatro pasos

1. **Existencia**: cada referencia existe. Buscala por título exacto en Google Académico o por DOI en Crossref.
2. **Metadatos**: autor, año, título, revista, volumen y páginas coinciden con la fuente.
3. **Contenido**: la fuente dice lo que le atribuís. Abrí el texto y buscá el pasaje.
4. **Cita textual**: las palabras y la página coinciden exactamente.

:::idea Señales de una referencia inventada
Título que suena demasiado justo para tu tema, DOI que no resuelve o lleva a otro artículo, revista real con un volumen que no corresponde al año, autores reales combinados en un artículo que no escribieron juntos.
:::

## Herramientas que ayudan

| Herramienta | Uso |
|---|---|
| Crossref | Buscar por título o DOI y comparar metadatos |
| Google Académico | Confirmar existencia y encontrar versiones |
| Semantic Scholar | Ver resumen y referencias del artículo |
| Complementos de Zotero | Recuperar o validar DOI en toda una colección |
| Herramientas de citas contextualizadas | Ver si un artículo fue apoyado o discutido por publicaciones posteriores |

## Declarar el uso de IA

Las normas **APA 7** distinguen dos situaciones:

- **Citar** una herramienta de IA cuando reproducís o parafraseás su respuesta: se cita al desarrollador como autor, con el nombre y la versión del modelo. En el texto se describe la consigna utilizada.
- **Declarar** el uso de IA en la elaboración del trabajo (por ejemplo, para organizar, revisar o traducir), en una nota o sección de métodos, según lo que pida la institución o la revista.

En septiembre de 2025, APA actualizó sus orientaciones: el autor de la referencia es la empresa que desarrolla la herramienta. Si solo usaste la IA para revisar tu propia escritura puede alcanzar con una referencia general a la herramienta en lugar de citar cada conversación. Revisá la guía vigente antes de cerrar un trabajo.

:::atencion La IA no es autora
Las herramientas de IA no pueden figurar como autoras: no pueden asumir responsabilidad por el contenido. La responsabilidad por cada afirmación y cada referencia es de quien firma.
:::

## Lista final antes de compartir

- Todas las referencias pasaron el protocolo.
- Todas las citas textuales tienen página y fueron comparadas con la fuente.
- Los datos numéricos tienen fuente.
- El uso de IA está declarado.
- La bibliografía y las citas en el texto coinciden (sin referencias huérfanas).

:::pasos Verificar una referencia de punta a punta
1. Copiá el título exacto entre comillas y buscalo en Google Académico. Si no aparece en ninguna parte, desconfiá.
2. Si tiene DOI, pegalo en el navegador después de https://doi.org/ y comprobá que abra el artículo correcto.
3. Compará autor, año, título y revista con la referencia que tenés. Corregí en Zotero lo que no coincida.
4. Abrí el texto y buscá la cita o el dato que vas a usar (en un PDF, con Ctrl+F o Cmd+F). Anotá la página.
5. En Zotero, marcá la referencia con una etiqueta «verificada».

Si no lo encontrás:
- [Guía oficial: lo básico de Zotero](https://www.zotero.org/support/quick_start_guide) (en inglés: el navegador te ofrece traducirla)
- Pedile a Claude o a Gemini: «¿Dónde está la opción X en la versión actual de Zotero?». Si la respuesta no coincide con lo que ves, la guía oficial manda.
:::`,
        },
        {
          kind: "presentacion",
          title: "Verificar fuentes antes de compartir, paso a paso",
          intro: "Un recorrido visual por lo que leíste: cómo detectar referencias inventadas, verificarlas y declarar el uso de IA.",
          slides: [
            {
              tipo: "portada",
              titulo: "Verificar fuentes antes de compartir",
              bajada: "Módulo 4 · Revisión y verificación de fuentes",
            },
            {
              tipo: "tarjetas",
              titulo: "Los errores más frecuentes al trabajar con IA",
              tarjetas: [
                {
                  icono: "👻",
                  titulo: "Referencias inexistentes",
                  texto: "Parecen reales, pero nadie las publicó",
                },
                {
                  icono: "✂️",
                  titulo: "Citas alteradas",
                  texto: "Palabras o páginas que no coinciden",
                },
                {
                  icono: "🔢",
                  titulo: "Datos sin fuente",
                  texto: "Números que nadie puede rastrear",
                },
                {
                  icono: "🔀",
                  titulo: "Atribuciones equivocadas",
                  texto: "Una idea puesta en boca de otro autor",
                },
              ],
            },
            {
              tipo: "tarjetas",
              titulo: "Señales de una referencia inventada",
              tarjetas: [
                {
                  icono: "🎯",
                  titulo: "Título demasiado justo",
                  texto: "Suena hecho a medida para tu tema",
                },
                {
                  icono: "🔗",
                  titulo: "DOI que falla",
                  texto: "No resuelve o lleva a otro artículo",
                },
                {
                  icono: "📅",
                  titulo: "Volumen que no cierra",
                  texto: "No corresponde al año de la revista",
                },
                {
                  icono: "👥",
                  titulo: "Autores combinados",
                  texto: "Reales, pero nunca escribieron juntos",
                },
              ],
            },
            {
              tipo: "pantalla",
              titulo: "Comparar la referencia con la fuente",
              nota: "Buscás por título exacto o por DOI y comparás dato por dato con lo que figura en tu bibliografía.",
              encabezado: "Búsqueda por DOI",
              pregunta: "¿Los datos coinciden con tu referencia?",
              opciones: [
                "Autores: coinciden",
                "Año: 2021 en tu referencia, 2019 en la fuente",
                "Título y revista: coinciden",
              ],
              elegida: 1,
              devolucion: "El año no coincide: corregí la referencia según la fuente original antes de compartir el apunte.",
            },
            {
              tipo: "tabla",
              titulo: "Qué herramienta usar para cada control",
              columnas: [
                "Herramienta",
                "Para qué",
              ],
              filas: [
                [
                  "Crossref",
                  "Comparar metadatos por título o DOI",
                ],
                [
                  "Google Académico",
                  "Confirmar que existe y encontrar versiones",
                ],
                [
                  "Semantic Scholar",
                  "Ver el resumen y las referencias",
                ],
                [
                  "Zotero",
                  "Validar los DOI de toda una colección",
                ],
              ],
            },
            {
              tipo: "tarjetas",
              titulo: "Declarar el uso de IA según APA 7",
              tarjetas: [
                {
                  icono: "💬",
                  titulo: "Citar la herramienta",
                  texto: "Si reproducís o parafraseás su respuesta. Autor: la empresa que la desarrolla, con nombre y versión del modelo.",
                },
                {
                  icono: "📝",
                  titulo: "Declarar el uso",
                  texto: "Si la usaste para organizar, revisar o traducir: en una nota o en métodos, según pida la institución.",
                },
              ],
              nota: "La IA no puede figurar como autora: no puede asumir responsabilidad por el contenido.",
            },
            {
              tipo: "lista",
              titulo: "Lista final antes de compartir",
              items: [
                "Todas las referencias pasaron el protocolo",
                "Las citas textuales tienen página y fueron comparadas",
                "Los datos numéricos tienen fuente",
                "El uso de IA está declarado",
                "Citas y bibliografía coinciden, sin referencias huérfanas",
              ],
            },
            {
              tipo: "cierre",
              frase: "La responsabilidad es de quien firma.",
              bajada: "Seguí con el esquema: el protocolo de verificación en cuatro pasos.",
            },
          ],
        },
        {
          kind: "esquema",
          title: "Protocolo de verificación",
          intro: "Cuatro pasos para cada referencia.",
          diagram: {
            type: "proceso",
            steps: [
              { title: "Existencia", text: "La referencia existe: título exacto o DOI." },
              { title: "Metadatos", text: "Autor, año, título y revista coinciden." },
              { title: "Contenido", text: "La fuente dice lo que le atribuís." },
              { title: "Cita textual", text: "Palabras y página exactas." },
            ],
          },
        },
        {
          kind: "audiovisual",
            format: "podcast",
            title: "Podcast: cazar una referencia inventada",
            minutes: 8,
            script: [
              "Apertura: qué encontró un estudio de 2023 sobre citas inventadas por modelos de lenguaje.",
              "El protocolo en cuatro pasos: existencia, metadatos, contenido y cita textual.",
              "Las señales de alarma: un DOI que no resuelve o lleva a otro artículo, un volumen que no corresponde al año.",
              "Herramientas que ayudan a verificar: buscadores académicos y bases de DOI.",
              "Cómo declarar el uso de IA según APA y por qué una IA no puede ser autora.",
              "Cierre: la lista final antes de compartir el apunte."
            ]
        },
        {
          kind: "infografia",
            title: "Mapa del módulo",
            intro: "El protocolo de verificación y la declaración de uso de IA.",
            map: {
              center: "Bibliografía verificada",
              branches: [
                {
                  title: "Protocolo",
                  items: [
                    "Existencia",
                    "Metadatos",
                    "Contenido",
                    "Cita textual"
                  ]
                },
                {
                  title: "Señales de alarma",
                  items: [
                    "DOI que no resuelve",
                    "Volumen que no corresponde",
                    "Autores reales con títulos ajenos"
                  ]
                },
                {
                  title: "Declarar el uso de IA",
                  items: [
                    "Qué herramienta y para qué",
                    "Cita APA si se reproduce su respuesta",
                    "La IA no es autora"
                  ]
                },
                {
                  title: "Antes de compartir",
                  items: [
                    "Datos numéricos con fuente",
                    "Sin referencias huérfanas",
                    "Citas y bibliografía coinciden"
                  ]
                }
              ]
            }
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Herramientas de verificación y normas de citación.",
          items: [
            {
              title: "Búsqueda de metadatos en Crossref",
              url: "https://search.crossref.org",
              source: "Crossref",
              kind: "documentación",
              note: "Buscá por título o DOI para verificar una referencia.",
              lang: "en",
            },
            {
              title: "Cómo citar la IA generativa en estilo APA",
              url: "https://apastyle.apa.org/blog/cite-generative-ai-references",
              source: "APA Style",
              kind: "guía",
              note: "Orientaciones actualizadas para citar y declarar el uso de IA.",
              lang: "en",
            },
            {
              title: "Fabrication and errors in the bibliographic citations generated by ChatGPT (2023)",
              url: "https://doi.org/10.1038/s41598-023-41032-5",
              source: "Scientific Reports",
              kind: "investigación",
              note: "Tipos de errores frecuentes en referencias generadas.",
              lang: "en",
            },
          ],
        },
        {
          kind: "practica",
          title: "Auditoría de tu apunte",
          intro: "Cuarta pieza del entregable: el apunte del módulo 3 auditado, con su registro de verificación.",
          steps: [
            "Hacé una tabla con todas las referencias del apunte y los cuatro pasos del protocolo como columnas.",
            "Verificá cada referencia y marcá el resultado.",
            "Usá la consigna de abajo para una segunda revisión de coherencia entre citas y bibliografía.",
            "Corregí lo que haga falta y redactá la declaración de uso de IA.",
          ],
          prompt: `Te paso un apunte con sus citas en el texto y su bibliografía: [pegar].
Revisá solo la coherencia formal:
1. Citas en el texto que no tienen entrada en la bibliografía.
2. Entradas de la bibliografía que no se citan en el texto.
3. Diferencias de año o autor entre la cita y la entrada.
4. Citas textuales sin número de página.
No corrijas ni completes referencias por tu cuenta: solo señalá los problemas para que yo los verifique.`,
          checklist: [
            "Todas las referencias pasaron los cuatro pasos.",
            "No hay referencias huérfanas.",
            "Todas las citas textuales tienen página.",
            "La declaración de uso de IA sigue APA y las reglas de tu institución.",
          ],
          entrega: {
            title: "Auditoría de tu apunte",
            ask: "Pegá tu tabla de verificación (cada referencia con el resultado de los cuatro pasos), contá qué corregiste y pegá tu declaración de uso de IA.",
            maxWords: 650
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Cuáles son los cuatro pasos del protocolo?", back: "Existencia, metadatos, contenido y cita textual." },
            { front: "Nombrá dos señales de una referencia inventada.", back: "DOI que no resuelve o lleva a otro artículo. Volumen que no corresponde al año (también: autores reales combinados)." },
            { front: "¿Cuándo se cita una herramienta de IA en APA?", back: "Cuando reproducís o parafraseás su respuesta: el desarrollador figura como autor." },
            { front: "¿Puede una IA figurar como autora?", back: "No: no puede asumir responsabilidad por el contenido." },
            { front: "¿Qué es una referencia huérfana?", back: "Una entrada de la bibliografía que no se cita en el texto, o una cita sin entrada." },
          ],
        },
      ],
      bibliografia: [
        "Walters, W. H., & Wilder, E. I. (2023). Fabrication and errors in the bibliographic citations generated by ChatGPT. *Scientific Reports, 13*, 14045. [https://doi.org/10.1038/s41598-023-41032-5](https://doi.org/10.1038/s41598-023-41032-5)",
        "McAdoo, T., Denneny, S., & Lee, C. (2025, 9 de septiembre). *Citing generative AI in APA Style: Part 1—Reference formats*. APA Style Blog. [https://apastyle.apa.org/blog/cite-generative-ai-references](https://apastyle.apa.org/blog/cite-generative-ai-references)",
        "Miao, F., & Holmes, W. (2024). *Guía para el uso de IA generativa en educación e investigación*. UNESCO. [https://unesdoc.unesco.org/ark:/48223/pf0000389227](https://unesdoc.unesco.org/ark:/48223/pf0000389227)"
      ],
      quiz: [
        {
          prompt: "El DOI de una referencia lleva a otro artículo. ¿Qué indica?",
          options: ["Nada: los DOI suelen cambiar con el tiempo", "Una posible referencia inventada o con errores", "Que el artículo es muy citado y tiene varias versiones", "Que es de acceso abierto y se publicó en otra revista"],
          correct: 1,
          explanation: "Es una señal típica de referencia fabricada o mal registrada.",
        },
        {
          prompt: "¿Qué paso del protocolo comprueba que la fuente dice lo que le atribuís?",
          options: ["Existencia", "Metadatos", "Contenido", "Cita textual"],
          correct: 2,
          explanation: "Hay que abrir el texto y encontrar el pasaje.",
        },
        {
          prompt: "¿Quién figura como autor al citar una respuesta de una herramienta de IA en APA?",
          options: ["Vos, como quien hizo la consulta", "El desarrollador de la herramienta", "Nadie: se cita sin autor", "La institución donde trabajás"],
          correct: 1,
          explanation: "El desarrollador figura como autor, con el nombre del modelo.",
        },
        {
          prompt: "Le pedís a la IA que revise tu bibliografía. ¿Qué instrucción es la más segura?",
          options: ["«Completá los datos que falten en cada referencia»", "«Señalá problemas sin corregir ni completar por tu cuenta»", "«Agregá fuentes actuales donde la bibliografía sea vieja»", "«Reescribí la bibliografía completa en formato APA 7»"],
          correct: 1,
          explanation: "Evita que introduzca referencias o datos inventados.",
        },
        {
          prompt: "¿Quién es responsable de las referencias de un apunte elaborado con IA?",
          options: ["La herramienta que las generó", "Quien firma el apunte", "La institución que publica el apunte", "Nadie, si se declara el uso de IA"],
          correct: 1,
          explanation: "La responsabilidad es siempre de la persona autora.",
        },
      ],
    },
  ],
  deliverable: {
    title: "Apunte de una unidad con bibliografía verificada",
    description: "Un apunte propio para tus estudiantes, respaldado por una biblioteca ordenada y un registro de verificación.",
    steps: [
      "Colección de Zotero con al menos 10 referencias verificadas (módulo 1).",
      "Tres fichas de lectura completas (módulo 2).",
      "Apunte de 4 a 8 páginas con actividades de estudio (módulo 3).",
      "Tabla de verificación de referencias y declaración de uso de IA (módulo 4).",
    ],
    criteria: [
      "Todas las referencias existen y sus metadatos son correctos.",
      "Las citas textuales tienen página y coinciden con la fuente.",
      "El apunte tiene voz propia, propósito, ejemplos y práctica.",
      "La bibliografía está en APA 7 y no hay referencias huérfanas.",
      "El uso de IA está declarado.",
    ],
    integracion: {
      ask: "Contá cómo vas a usar el apunte en tu materia: en qué momento lo compartís, cómo se relaciona con las fichas y la biblioteca, qué actividades van a hacer tus estudiantes con él y cómo vas a mantener la bibliografía actualizada.",
      maxWords: 300
    },
  },
  final: [
    {
      prompt: "¿Cuál es la regla central del curso?",
      options: ["Usar IA en todas las etapas del trabajo", "Ninguna referencia se usa sin verificar", "Citar solo fuentes en inglés con DOI", "Dejar que la IA arme la bibliografía"],
      correct: 1,
      explanation: "La verificación atraviesa todos los módulos.",
    },
    {
      prompt: "Según el estudio de 2023, ¿qué proporción de citas de GPT-3.5 era inventada?",
      options: ["Alrededor del 5%", "Alrededor del 18%", "Alrededor del 55%", "Menos del 1%"],
      correct: 2,
      explanation: "El 55% en GPT-3.5 y el 18% en GPT-4.",
    },
    {
      prompt: "¿Para qué es más útil la IA en la búsqueda bibliográfica?",
      options: ["Para obtener referencias listas para citar en APA", "Para ampliar palabras de búsqueda y estrategias", "Para reemplazar las bases de datos de la biblioteca", "Para leer los artículos y decidir cuáles sirven"],
      correct: 1,
      explanation: "Las referencias se buscan en fuentes académicas.",
    },
    {
      prompt: "¿Qué permite el conector de Zotero?",
      options: ["Escribir párrafos con las ideas de cada artículo", "Guardar referencias con metadatos y PDF con un clic", "Traducir artículos completos al castellano", "Evaluar la calidad de cada fuente guardada"],
      correct: 1,
      explanation: "Es la puerta de entrada a la biblioteca.",
    },
    {
      prompt: "En una ficha de lectura, ¿qué campo es siempre propio?",
      options: ["Tema central", "Comentario personal", "Conceptos principales", "Argumentos del autor"],
      correct: 1,
      explanation: "Es tu interpretación del texto.",
    },
    {
      prompt: "¿Qué hacés con una cita textual que te dio la IA?",
      options: ["La usás tal cual, con la página que indica la IA", "La comparás palabra por palabra con el PDF y anotás la página", "La resumís con tus palabras para evitar el problema", "Le pedís a la IA que confirme la página y la usás"],
      correct: 1,
      explanation: "Las citas pueden estar alteradas.",
    },
    {
      prompt: "¿Qué técnica conviene incluir al final de cada sección de un apunte?",
      options: ["Más texto que amplíe la sección", "Preguntas de práctica de recuperación", "Imágenes decorativas que acompañen la lectura", "Un resumen idéntico al de la introducción"],
      correct: 1,
      explanation: "La autoevaluación es de lo más efectivo para estudiar.",
    },
    {
      prompt: "¿Cuál es el orden del protocolo de verificación?",
      options: ["Contenido, existencia, cita, metadatos", "Existencia, metadatos, contenido, cita textual", "Cita, contenido, metadatos, existencia", "No tiene un orden fijo: depende de la fuente"],
      correct: 1,
      explanation: "Primero que exista, después que coincida y que diga lo que se le atribuye.",
    },
    {
      prompt: "¿Puede una herramienta de IA figurar como autora de un apunte?",
      options: ["Sí, si generó la mayor parte del texto y se declara", "No: no puede asumir responsabilidad por el contenido", "Solo si la institución lo autoriza por escrito", "Sí, como coautora junto a quien revisó el texto"],
      correct: 1,
      explanation: "La autoría implica responsabilidad.",
    },
    {
      prompt: "¿Qué es una referencia huérfana?",
      options: ["Una referencia sin autor ni fecha, que no se puede verificar", "Una entrada de la bibliografía que no se cita, o una cita sin entrada", "Una referencia con más de diez años, que conviene actualizar", "Una referencia en otro idioma, sin traducción publicada"],
      correct: 1,
      explanation: "Citas y bibliografía tienen que coincidir.",
    },
  ],
};

export default curso;
