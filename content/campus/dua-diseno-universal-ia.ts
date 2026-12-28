import type { CourseContent } from "./types";

const UDL = "https://udlguidelines.cast.org/";
const KING_SEARS = "https://doi.org/10.1016/j.tate.2022.103956";
const ALMEQDAD = "https://doi.org/10.1080/2331186X.2023.2218191";
const RAO = "https://doi.org/10.51869/101/kr";
const TAI = "https://doi.org/10.1080/13603116.2021.2011441";
const OCDE_EQUIDAD = "https://doi.org/10.1787/15df715b-en";
const ISO_CLARO = "https://www.iso.org/standard/78907.html";
const NOTEBOOK_AUDIO = "https://support.google.com/notebooklm/answer/16212820?hl=es-419";
const LECTOR_INMERSIVO = "https://support.microsoft.com/es-ES/Education/use-immersive-reader-in-microsoft-edge";
const GEMINI_CANVAS = "https://support.google.com/gemini/answer/16047321?hl=es-419";
const CLAUDE_ARTEFACTOS = "https://support.claude.com/en/articles/9487310-what-are-artifacts-and-how-do-i-use-them";
const FORMS_AYUDA = "https://support.google.com/docs/answer/6281888?hl=es-419";
const GEMINI_AYUDA = "https://support.google.com/gemini?hl=es-419";

const curso: CourseContent = {
  slug: "dua-diseno-universal-ia",
  welcome:
    "En toda aula hay estudiantes que aprenden de maneras distintas: quien entiende mejor con una imagen, quien necesita escuchar, quien se pierde en un texto largo, quien se luce hablando pero se traba escribiendo. Adaptar todo caso por caso, cuando ya surgió la dificultad, es agotador y llega tarde. El Diseño Universal para el Aprendizaje (DUA) propone lo contrario: planificar desde el inicio una clase con opciones, para que todos puedan acceder, participar y mostrar lo que aprendieron. En este curso vas a conocer el DUA en su versión más reciente, usar la IA para generar en minutos las distintas formas de presentar un tema, diseñar actividades con opciones reales y evaluar de forma justa y flexible. Al final vas a tener una clase o unidad de tu materia rediseñada con DUA, con su evaluación.",
  outcomes: [
    "Explicar los tres principios del DUA y sus pautas actualizadas y reconocer las barreras de una clase.",
    "Presentar un mismo tema en varios formatos con ayuda de la IA: texto claro, audio, esquema, glosario y ejemplos.",
    "Diseñar actividades con opciones de participación y de expresión, con apoyos para planificar y sostener el esfuerzo.",
    "Evaluar con DUA: separar lo que se evalúa del formato, ofrecer opciones con una rúbrica común y dar devoluciones frecuentes.",
    "Integrar todo en una unidad de tu materia, con metas firmes y medios flexibles.",
  ],
  herramientas: [
    { name: "Claude", url: "https://claude.ai", note: "Para analizar barreras, generar versiones de un texto y armar rúbricas. Plan gratuito con límite diario." },
    { name: "Gemini", url: "https://gemini.google.com", note: "Alternativa gratuita con cuenta de Google. Canvas para crear materiales y actividades." },
    { name: "Gemini Notebook", url: "https://notebooklm.google.com", note: "Ex NotebookLM: resúmenes en audio, mapas mentales y guías de estudio a partir de tus materiales. Gratis." },
    { name: "Lector inmersivo", url: LECTOR_INMERSIVO, note: "En Microsoft Edge y Word: lectura en voz alta, espaciado y resaltado de líneas. Gratis." },
    { name: "Formularios de Google", url: "https://forms.google.com", note: "Para autoevaluaciones con devolución inmediata y elección de formato." },
  ],
  primerosPasos: `:::pasos Elegir la unidad y abrir las pautas
1. Elegí **una unidad o una clase** de tu materia que vayas a dar pronto. Todo el curso gira alrededor de ella.
2. Juntá en una carpeta el material de esa unidad: el programa, el texto principal, las consignas y la evaluación que usás.
3. Abrí el sitio de las **pautas del DUA**, el documento de referencia del enfoque. Lo publica CAST, la organización de investigación de Estados Unidos que creó el DUA, y su versión actual es la 3.0, de 2024. Mirá la tabla de los tres principios. Hay versiones descargables en varios idiomas.
4. Entrá a **Claude** o **Gemini** con tu cuenta y a **Gemini Notebook** con tu cuenta de Google.
5. Creá un documento llamado «Mi unidad con DUA» y anotá el tema, el curso y el objetivo principal de la unidad.

Si no lo encontrás:
- [Sitio oficial de las pautas del DUA](${UDL}) (en inglés, con descargas en otros idiomas)
- [Guía oficial de Gemini](${GEMINI_AYUDA})
- [Guía oficial de Gemini Notebook: resúmenes en audio](${NOTEBOOK_AUDIO})
:::`,
  modules: [
    // ───────────────────────── MÓDULO 1 ─────────────────────────
    {
      title: "Qué es el DUA y por qué diseñar para todos",
      goal: "Comprender los tres principios del DUA y sus pautas actualizadas, reconocer las barreras de una clase y escribir una meta firme con medios flexibles.",
      steps: [
        {
          kind: "lectura",
          title: "La barrera está en el diseño, no en el estudiante",
          body: `El Diseño Universal nació en la arquitectura. Una rampa pensada para personas en silla de ruedas termina sirviendo a quien empuja un cochecito, a quien lleva una valija o a quien tiene una pierna enyesada. En educación, la idea es la misma: **si diseñamos la clase pensando en la diversidad desde el principio, más estudiantes pueden aprender sin necesitar una adaptación posterior**.

El Diseño Universal para el Aprendizaje (DUA) lo desarrolló CAST, una organización de investigación de Estados Unidos. Se apoya en un hecho simple: **la variabilidad es la norma**. No existe el «estudiante promedio». Cada persona tiene fortalezas y dificultades distintas según el tema, el momento y el contexto.

CAST publica además las **pautas del DUA**, el documento de referencia del enfoque. Ordenan los tres principios en pautas concretas, con ejemplos de qué ofrecer en la clase. La versión actual es la 3.0, de 2024, y la vas a usar durante todo el curso.

## De adaptar a anticipar

| Enfoque tradicional | Enfoque DUA |
|---|---|
| Se planifica para el estudiante «típico» | Se planifica para la diversidad real del grupo |
| La adaptación llega cuando aparece la dificultad | Las opciones están desde el inicio |
| Se cambia el material para algunos | El material ya ofrece caminos distintos para todos |
| El problema está en el estudiante | La barrera está en el diseño |

El DUA **no reemplaza** los ajustes individuales que algunos estudiantes necesitan: los reduce y los hace más simples, porque buena parte del camino ya está hecho.

## Los tres principios

Cada principio responde a una pregunta sobre el aprendizaje:

1. **Implicación (el porqué):** cómo despertar el interés, sostener el esfuerzo y ayudar a regular las emociones. Ofrecer elección, relevancia, desafíos graduados y un clima donde cada estudiante se sienta bienvenido.
2. **Representación (el qué):** cómo presentar la información. Ofrecerla en varios formatos (texto, audio, imagen), aclarar el lenguaje y los símbolos y ayudar a construir el conocimiento a partir de lo que ya se sabe.
3. **Acción y expresión (el cómo):** cómo los estudiantes participan y muestran lo que aprendieron. Ofrecer distintas formas de responder, herramientas de apoyo y ayudas para planificar y organizarse.

## Lo nuevo de las pautas 3.0

En 2024 CAST publicó la versión 3.0 de las pautas después de un proceso de consulta de cuatro años. Mantiene los tres principios y agrega con más fuerza la **identidad**, los **sesgos** y el **aprendizaje colectivo**: reconoce que los prejuicios individuales e institucionales también son barreras y pone como meta que los estudiantes desarrollen **agencia** (que sean capaces de decidir y dirigir su propio aprendizaje).

:::idea Metas firmes, medios flexibles
Es la frase que resume el DUA. La meta de aprendizaje no cambia para nadie: lo que se flexibiliza es el camino para llegar y la forma de mostrar que se llegó. Por eso todo empieza por escribir bien la meta.
:::

## Escribir una meta firme

Una buena meta dice **qué** tiene que poder hacer el estudiante, **sin atarlo a un medio** que no es parte del aprendizaje:

- «Escribir un informe sobre la fotosíntesis» ata la meta a la escritura.
- «**Explicar** el proceso de la fotosíntesis y su importancia para los seres vivos» deja abierta la forma: un texto, una explicación oral, un esquema comentado.

Si la escritura **es** el objetivo (por ejemplo, en Lengua), entonces sí se mantiene y se flexibilizan otras cosas: el tema, los apoyos, el tiempo.

## Qué dice la investigación

Un metaanálisis de veinte estudios experimentales encontró un efecto positivo moderado del DUA en los logros académicos (King-Sears et al., 2023). Otra revisión también encontró efectos favorables, aunque advierte que muchos estudios tienen diseños débiles (Almeqdad et al., 2023). La conclusión prudente: el DUA tiene respaldo y es coherente con lo que sabemos sobre cómo se aprende, pero importa **cómo** se aplica.

:::atencion El DUA no es hacer todo para todos
No se trata de ofrecer diez versiones de cada cosa. Se trata de identificar las barreras más importantes de una clase y ofrecer dos o tres opciones bien pensadas donde más hace falta. La IA ayuda a que eso no lleve horas.
:::

:::pasos Analizar las barreras de una clase con IA
1. Abrí **Claude** o **Gemini** y empezá una conversación nueva.
2. Describí una clase de tu unidad paso por paso: cómo presentás el tema, qué hacen los estudiantes y cómo muestran lo que aprendieron.
3. Pegá el pedido de la práctica de este módulo para que la IA identifique barreras según los tres principios del DUA.
4. Comparalo con lo que ves en tu aula: quedate con las barreras reales y descartá las genéricas.
5. Abrí el sitio de las pautas del DUA y buscá la pauta que corresponde a cada barrera que elegiste.

Si no lo encontrás:
- [Sitio oficial de las pautas del DUA](${UDL}) (en inglés, con descargas en otros idiomas)
- [Guía oficial de Gemini](${GEMINI_AYUDA})
- Preguntale a la misma IA: «¿A qué pauta del DUA 3.0 corresponde esta barrera?» y verificalo en el sitio de CAST.
:::`,
        },
        {
          kind: "esquema",
          title: "Los tres principios del DUA",
          intro: "Cada principio responde a una pregunta sobre el aprendizaje.",
          diagram: {
            type: "proceso",
            steps: [
              { title: "Implicación: el porqué", text: "Interés, esfuerzo sostenido y regulación emocional. Elección y relevancia." },
              { title: "Representación: el qué", text: "Varios formatos, lenguaje claro y conexión con lo que ya se sabe." },
              { title: "Acción y expresión: el cómo", text: "Distintas formas de responder, herramientas y apoyos para planificar." },
              { title: "La meta: agencia", text: "Estudiantes capaces de decidir y dirigir su propio aprendizaje." },
            ],
          },
        },
        {
          kind: "audiovisual",
          format: "video",
          title: "Video: el DUA, diseñar desde el principio para todos",
          minutes: 5,
          script: [
            "Bienvenida al curso: vas a rediseñar una unidad de tu materia con DUA, con su evaluación. En la portada están las herramientas, cómo se aprueba y los módulos.",
            "La idea de la rampa: lo que se diseña para algunos termina sirviendo a todos. La variabilidad como norma.",
            "De adaptar a anticipar: la comparación entre el enfoque tradicional y el DUA.",
            "Los tres principios: implicación, representación y acción y expresión, con un ejemplo de cada uno.",
            "Lo nuevo de la versión 3.0: identidad, sesgos, aprendizaje colectivo y agencia.",
            "Metas firmes y medios flexibles: cómo escribir una meta que no ate el aprendizaje a un formato. Qué dice la investigación.",
          ],
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Las pautas oficiales y la investigación sobre el DUA.",
          items: [
            {
              title: "Pautas del Diseño Universal para el Aprendizaje 3.0",
              url: UDL,
              source: "CAST",
              kind: "guía",
              note: "El sitio oficial, con cada principio, pauta y consideración. Descargas en varios idiomas.",
              lang: "en",
            },
            {
              title: "Logros de estudiantes con enseñanza DUA: metaanálisis",
              url: KING_SEARS,
              source: "Teaching and Teacher Education",
              kind: "investigación",
              note: "Veinte estudios experimentales comparan clases con DUA y clases habituales.",
              lang: "en",
            },
            {
              title: "La efectividad del DUA: revisión sistemática",
              url: ALMEQDAD,
              source: "Cogent Education",
              kind: "investigación",
              note: "Efectos favorables, con advertencias sobre la calidad de los estudios. Acceso abierto.",
              lang: "en",
            },
          ],
        },
        {
          kind: "practica",
          title: "Las barreras de tu unidad y su meta firme",
          intro: "Primera parte del producto final: la meta de tu unidad y las barreras principales, analizadas con los tres principios.",
          steps: [
            "Escribí la meta principal de tu unidad como meta firme: qué tiene que poder hacer el estudiante, sin atarla a un medio que no sea parte del aprendizaje.",
            "Describí paso por paso una clase de la unidad.",
            "Usá el pedido de abajo para que la IA te ayude a identificar barreras con los tres principios.",
            "Elegí las tres barreras más importantes de tu grupo y ubicá la pauta del DUA que corresponde a cada una.",
            "Anotá qué fortalezas del grupo podés aprovechar.",
          ],
          prompt: `Soy docente de [materia] en [nivel]. La meta de esta unidad es: [meta].
Te describo una clase:
[cómo presento el tema, qué hacen los estudiantes, cómo muestran lo que aprendieron, cuánto dura]
Analizala con los tres principios del Diseño Universal para el Aprendizaje (implicación, representación, acción y expresión).
Para cada principio, señalá posibles barreras para estudiantes con distintas formas de aprender (por ejemplo, dificultades de lectura, de atención, de lengua, de visión o audición, poco interés en el tema).
Decime también si mi meta está atada a un medio que no es parte del aprendizaje.
No inventes datos sobre mis estudiantes. Respondé con una tabla breve.`,
          checklist: [
            "La meta dice qué tiene que poder hacer el estudiante y no está atada a un medio innecesario.",
            "Las tres barreras elegidas son reales en tu grupo.",
            "Cada barrera tiene ubicada su pauta del DUA.",
            "Anotaste al menos una fortaleza del grupo.",
          ],
          entrega: {
            title: "Las barreras de tu unidad y su meta firme",
            ask: "Presentá la meta firme de tu unidad (si la cambiaste, también cómo era antes), la clase que analizaste, las tres barreras principales con el principio y la pauta del DUA que corresponde a cada una y las fortalezas del grupo que vas a aprovechar.",
            maxWords: 450,
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Qué significa que la variabilidad es la norma?", back: "Que no existe el estudiante promedio: cada persona aprende distinto según el tema, el momento y el contexto." },
            { front: "¿Cuáles son los tres principios del DUA?", back: "Implicación (el porqué), representación (el qué) y acción y expresión (el cómo)." },
            { front: "¿Qué agrega la versión 3.0 de las pautas?", back: "Más atención a la identidad, los sesgos y el aprendizaje colectivo, con la agencia como meta." },
            { front: "¿Qué quiere decir «metas firmes, medios flexibles»?", back: "La meta de aprendizaje es la misma para todos y se flexibiliza el camino y la forma de mostrarla." },
            { front: "¿El DUA reemplaza los ajustes individuales?", back: "No. Los reduce y los simplifica, porque parte del camino ya está diseñado." },
          ],
        },
      ],
      bibliografia: [
        `Almeqdad, Q. I., Alodat, A. M., Alquraan, M. F., Mohaidat, M. A., & Al-Makhzoomy, A. K. (2023). The effectiveness of universal design for learning: A systematic review of the literature and meta-analysis. *Cogent Education, 10*(1), 2218191. [${ALMEQDAD}](${ALMEQDAD})`,
        `CAST. (2024). *Universal Design for Learning Guidelines version 3.0*. [${UDL}](${UDL})`,
        `King-Sears, M. E., Stefanidis, A., Evmenova, A. S., Rao, K., Mergen, R. L., Owen, L. S., & Strimel, M. M. (2023). Achievement of learners receiving UDL instruction: A meta-analysis. *Teaching and Teacher Education, 122*, 103956. [${KING_SEARS}](${KING_SEARS})`,
      ],
      quiz: [
        {
          prompt: "¿Cuál es la idea central del DUA?",
          options: [
            "Adaptar el material cuando un estudiante tiene una dificultad",
            "Planificar desde el inicio con opciones para la diversidad real del grupo",
            "Hacer una clase distinta para cada estudiante",
            "Bajar los contenidos para que todos lleguen",
          ],
          correct: 1,
          explanation: "El DUA anticipa: diseña opciones desde el principio en lugar de adaptar después.",
        },
        {
          prompt: "¿Qué principio del DUA se ocupa de cómo se presenta la información?",
          options: ["Implicación", "Representación", "Acción y expresión", "Evaluación"],
          correct: 1,
          explanation: "La representación responde al «qué»: cómo se presenta y se comprende la información.",
        },
        {
          prompt: "¿Cuál de estas metas es más coherente con el DUA en una clase de Ciencias?",
          options: [
            "«Escribir un informe de cinco páginas sobre la fotosíntesis»",
            "«Explicar el proceso de la fotosíntesis y su importancia para los seres vivos»",
            "«Copiar el resumen del pizarrón»",
            "«Leer el capítulo 3»",
          ],
          correct: 1,
          explanation: "Dice qué tiene que poder hacer el estudiante sin atarlo a la escritura, que no es el objetivo en Ciencias.",
        },
        {
          prompt: "¿Qué incorporó con más fuerza la versión 3.0 de las pautas del DUA?",
          options: [
            "La eliminación de los tres principios",
            "La identidad, los sesgos y el aprendizaje colectivo",
            "La obligación de usar tecnología",
            "Un examen estandarizado",
          ],
          correct: 1,
          explanation: "La versión 3.0 mantiene los principios y suma la mirada sobre identidad, sesgos y aprendizaje colectivo.",
        },
        {
          prompt: "¿Qué significa que el DUA no es hacer todo para todos?",
          options: [
            "Que solo se aplica a algunos estudiantes",
            "Que conviene identificar las barreras principales y ofrecer pocas opciones bien pensadas donde más hacen falta",
            "Que no hay que ofrecer opciones",
            "Que solo sirve en el nivel primario",
          ],
          correct: 1,
          explanation: "El DUA prioriza: dos o tres opciones bien elegidas valen más que diez versiones de todo.",
        },
      ],
    },

    // ───────────────────────── MÓDULO 2 ─────────────────────────
    {
      title: "Muchas formas de presentar",
      goal: "Presentar un tema de tu unidad en varios formatos con ayuda de la IA: texto en lenguaje claro, audio, esquema, glosario y ejemplos que conectan con lo que el grupo ya sabe.",
      steps: [
        {
          kind: "lectura",
          title: "Un mismo tema, varias puertas de entrada",
          body: `Si la información llega solo por un canal (un texto largo, una explicación oral de cuarenta minutos), deja afuera a quien no puede acceder bien a ese canal: quien tiene dificultades de lectura, de audición, de visión, de atención, o quien está aprendiendo el idioma. El principio de **representación** propone ofrecer la información de varias maneras. Tiene tres pautas en la versión 3.0.

## 1. Percepción: que se pueda ver, oír y leer

- Ofrecer el texto también en **audio** y el audio también en **texto** (transcripción o subtítulos).
- Permitir **ajustar** cómo se ve: tamaño de letra, contraste, espaciado.
- Acompañar lo visual con descripciones y lo oral con apoyos visuales.

Herramientas gratuitas como el **Lector inmersivo** (en Microsoft Edge y Word) leen en voz alta cualquier texto, resaltan las líneas y permiten cambiar el espaciado. Y **Gemini Notebook** genera resúmenes en audio a partir de tus propios materiales.

## 2. Lenguaje y símbolos: que se entienda

- **Glosario** con los términos de la materia, con definiciones simples y un ejemplo.
- Una versión en **lenguaje claro** del texto principal (oraciones cortas, una idea por oración).
- Explicar los símbolos, fórmulas y abreviaturas y mostrarlos con un ejemplo resuelto.
- Para estudiantes que hablan otra lengua, apoyos en esa lengua cuando sea posible.

## 3. Construcción del conocimiento: que se conecte

- **Activar lo que ya saben:** una pregunta o una imagen al inicio que conecte con su experiencia.
- **Mostrar la estructura:** esquemas, mapas conceptuales, líneas de tiempo.
- **Destacar lo central:** qué es lo más importante de la clase, dicho al principio y al final.
- **Ejemplos y contraejemplos** cercanos a la realidad del grupo.

:::ejemplo Un tema de Historia en cinco formatos
Tema: la Revolución de Mayo.
1. Texto principal del manual.
2. Versión en lenguaje claro de una página.
3. Resumen en audio de cinco minutos generado con Gemini Notebook a partir del texto.
4. Línea de tiempo con las fechas y los hechos centrales.
5. Glosario con «cabildo», «virrey» y «junta», cada uno con una definición simple y un ejemplo.
:::

## Dónde entra la IA

Generar cinco versiones de un tema llevaba horas. Con IA lleva minutos, pero hay que revisar:

- **Exactitud:** la versión simplificada no puede perder ni deformar el contenido central.
- **Nivel:** el lenguaje claro no es lenguaje infantil.
- **Fuentes:** trabajá siempre a partir de tu material (por ejemplo, subiéndolo a Gemini Notebook), no de lo que la IA «sabe», para reducir errores.
- **Diversidad:** que los ejemplos representen a estudiantes distintos y no refuercen estereotipos.

:::idea Opciones para todos, no versiones para algunos
Las distintas formas de presentar quedan disponibles para todo el grupo. Cada estudiante elige la que le sirve. Así nadie queda señalado por usar «la versión fácil».
:::

:::pasos Generar un resumen en audio con Gemini Notebook
1. Entrá a **Gemini Notebook** con tu cuenta de Google y creá un cuaderno nuevo.
2. Subí como fuente el texto principal del tema (un PDF, un documento o un enlace).
3. En el panel de herramientas, elegí la opción de **resumen en audio** y, si podés, personalizalo: pedí que esté en español, que dure unos cinco minutos y que use lenguaje claro para estudiantes de tu nivel.
4. Escuchalo completo antes de compartirlo: comprobá que no tenga errores ni omita lo central.
5. Descargalo o compartilo con tus estudiantes junto con el texto, como una opción más.

Si no lo encontrás:
- [Guía oficial de Gemini Notebook: resúmenes en audio](${NOTEBOOK_AUDIO})
- [Guía oficial del Lector inmersivo en Microsoft Edge](${LECTOR_INMERSIVO})
:::`,
        },
        {
          kind: "presentacion",
          title: "Un tema, cinco puertas de entrada",
          intro: "Un recorrido visual por lo que leíste: cómo presentar un tema de varias maneras con ayuda de la IA.",
          slides: [
            { tipo: "portada", titulo: "Muchas formas de presentar", bajada: "Módulo 2 · DUA con IA" },
            {
              tipo: "tarjetas",
              titulo: "Las tres pautas de la representación",
              tarjetas: [
                { icono: "👁️", titulo: "Percepción", texto: "Texto, audio e imagen y ajustes de lectura" },
                { icono: "🔤", titulo: "Lenguaje", texto: "Glosario, lenguaje claro y símbolos explicados" },
                { icono: "🧩", titulo: "Conocimiento", texto: "Lo que ya saben, la estructura y lo central" },
              ],
              nota: "Todas quedan disponibles para todo el grupo.",
            },
            {
              tipo: "tabla",
              titulo: "La Revolución de Mayo en cinco formatos",
              columnas: ["Formato", "Herramienta"],
              filas: [
                ["Texto principal", "Manual"],
                ["Lenguaje claro", "Claude o Gemini"],
                ["Resumen en audio", "Gemini Notebook"],
                ["Línea de tiempo", "Gemini Canvas"],
                ["Glosario con ejemplos", "Claude o Gemini"],
              ],
              nota: "Siempre a partir de tu material.",
            },
            {
              tipo: "pedido",
              titulo: "Un pedido para la versión en lenguaje claro",
              fragmentos: [
                { texto: "A partir de este texto,", etiqueta: "Fuente" },
                { texto: "escribí una versión en lenguaje claro para estudiantes de 1.º año,", etiqueta: "Destinatarios" },
                { texto: "con oraciones cortas y una idea por oración,", etiqueta: "Formato" },
                { texto: "sin quitar ni cambiar el contenido central.", etiqueta: "Límite" },
              ],
            },
            {
              tipo: "comparacion",
              titulo: "Revisar lo que genera la IA",
              izq: { titulo: "Señales de alerta", items: ["Datos que no están en tu texto", "Simplificación que deforma", "Tono infantil"] },
              der: { titulo: "Lo que buscás", items: ["Fiel a tu material", "Claro y completo", "Respetuoso de la edad"] },
            },
            {
              tipo: "pantalla",
              titulo: "¿Quién elige el formato?",
              encabezado: "Aula virtual · Revolución de Mayo",
              pregunta: "¿Cómo conviene ofrecer los cinco formatos?",
              opciones: ["Solo a los estudiantes con dificultades", "A todo el grupo, para que cada uno elija", "Solo el texto principal"],
              elegida: 1,
              devolucion: "Las opciones para todos evitan señalar a nadie y ayudan a más estudiantes de los que imaginás.",
            },
            { tipo: "cierre", frase: "Una sola puerta deja gente afuera. Cinco puertas abren la clase.", bajada: "Seguí con el esquema del módulo." },
          ],
        },
        {
          kind: "esquema",
          title: "Las tres pautas de la representación",
          intro: "Qué ofrecer en cada una, con ejemplos de herramientas.",
          diagram: {
            type: "capas",
            layers: [
              { title: "Percepción", text: "Texto en audio y audio en texto. Ajustes de letra y contraste. Lector inmersivo." },
              { title: "Lenguaje y símbolos", text: "Glosario, lenguaje claro, símbolos con ejemplos resueltos." },
              { title: "Construcción del conocimiento", text: "Activar lo que saben, esquemas, lo central al inicio y al final." },
              { title: "Revisión docente", text: "Exactitud, nivel, fuentes propias y ejemplos diversos." },
            ],
          },
        },
        {
          kind: "audiovisual",
          format: "podcast",
          title: "Podcast: presentar un tema de varias maneras",
          minutes: 5,
          script: [
            "Por qué un solo canal deja afuera a parte del grupo: lectura, audición, visión, atención y lengua.",
            "Percepción: texto en audio, audio en texto y ajustes de lectura, con el Lector inmersivo y Gemini Notebook.",
            "Lenguaje y símbolos: glosario, lenguaje claro y símbolos explicados con ejemplos.",
            "Construcción del conocimiento: activar lo que saben, mostrar la estructura y destacar lo central.",
            "El ejemplo de la Revolución de Mayo en cinco formatos.",
            "Qué revisar de lo que genera la IA y por qué las opciones son para todo el grupo.",
          ],
        },
        {
          kind: "infografia",
          title: "Mapa del módulo",
          intro: "Lo central de la representación, para recorrer de un vistazo.",
          map: {
            center: "Muchas formas de presentar",
            branches: [
              { title: "Percepción", items: ["Texto en audio", "Audio en texto", "Ajustes de lectura"] },
              { title: "Lenguaje", items: ["Glosario con ejemplos", "Lenguaje claro", "Símbolos explicados"] },
              { title: "Conocimiento", items: ["Lo que ya saben", "Esquemas y líneas de tiempo", "Lo central al inicio y al final"] },
              { title: "Con IA", items: ["A partir de tu material", "Revisar exactitud", "Ejemplos diversos"] },
            ],
          },
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Herramientas para ofrecer varios formatos y la norma de lenguaje claro.",
          items: [
            {
              title: "Resúmenes en audio de Gemini Notebook",
              url: NOTEBOOK_AUDIO,
              source: "Google",
              kind: "documentación",
              note: "Cómo generar y personalizar un resumen en audio a partir de tus fuentes.",
            },
            {
              title: "Lector inmersivo en Microsoft Edge",
              url: LECTOR_INMERSIVO,
              source: "Microsoft",
              kind: "documentación",
              note: "Lectura en voz alta, espaciado, resaltado de líneas y diccionario de imágenes.",
            },
            {
              title: "Norma ISO de lenguaje claro",
              url: ISO_CLARO,
              source: "ISO",
              kind: "documentación",
              note: "Los principios para que un texto se pueda encontrar, entender y usar.",
              lang: "en",
            },
            {
              title: "Pautas del DUA: representación",
              url: UDL,
              source: "CAST",
              kind: "guía",
              note: "Las pautas de percepción, lenguaje y construcción del conocimiento, con sus consideraciones.",
              lang: "en",
            },
          ],
        },
        {
          kind: "practica",
          title: "Un tema de tu unidad en cuatro formatos",
          intro: "Segunda parte del producto final: el tema central de tu unidad presentado de cuatro maneras, generadas con IA y revisadas por vos.",
          steps: [
            "Elegí el texto o la explicación central de tu unidad.",
            "Generá con el pedido de abajo una versión en lenguaje claro y un glosario con ejemplos.",
            "Generá un resumen en audio con Gemini Notebook a partir de tu material.",
            "Armá un esquema, un mapa conceptual o una línea de tiempo (con la IA o a mano).",
            "Revisá los cuatro formatos: exactitud, nivel, fuentes y diversidad de los ejemplos. Pensá cómo los vas a ofrecer a todo el grupo.",
          ],
          prompt: `Te paso el texto central de una unidad de [materia] para estudiantes de [nivel]:
"[pegá el texto]"
A partir de este texto y sin agregar información que no esté en él:
1. Escribí una versión en lenguaje claro, con oraciones cortas, una idea por oración y subtítulos, sin quitar ni cambiar el contenido central.
2. Armá un glosario con los términos de la materia que aparecen, cada uno con una definición simple y un ejemplo cercano a estudiantes de Argentina.
3. Proponé una pregunta para activar lo que ya saben antes de leer.
Usá un tono respetuoso para la edad. Si algo del texto es ambiguo, marcalo en lugar de inventar.`,
          checklist: [
            "Los cuatro formatos son fieles a tu material y no agregan errores.",
            "La versión en lenguaje claro mantiene el contenido central y no es infantil.",
            "El glosario tiene ejemplos cercanos y diversos.",
            "Escuchaste el audio completo antes de compartirlo.",
            "Los formatos quedan disponibles para todo el grupo.",
          ],
          entrega: {
            title: "Un tema de tu unidad en cuatro formatos",
            ask: "Describí los cuatro formatos en que presentaste el tema central de tu unidad (texto original, lenguaje claro, audio y esquema o glosario), qué herramienta usaste para cada uno, qué corregiste de lo que generó la IA y cómo los vas a ofrecer a todo el grupo. Pegá un fragmento de la versión en lenguaje claro.",
            maxWords: 450,
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Cuáles son las tres pautas de la representación?", back: "Percepción, lenguaje y símbolos, construcción del conocimiento." },
            { front: "¿Para qué sirve el Lector inmersivo?", back: "Lee en voz alta, resalta líneas y permite ajustar el espaciado de cualquier texto." },
            { front: "¿Por qué conviene generar los formatos a partir de tu material?", back: "Para que la IA no agregue errores ni información que no corresponde." },
            { front: "¿Qué hay que revisar de una versión en lenguaje claro?", back: "Que mantenga el contenido central, no lo deforme y no sea infantil." },
            { front: "¿Para quién son las distintas formas de presentar?", back: "Para todo el grupo: cada estudiante elige la que le sirve, sin quedar señalado." },
          ],
        },
      ],
      bibliografia: [
        `CAST. (2024). *Universal Design for Learning Guidelines version 3.0*. [${UDL}](${UDL})`,
        `International Organization for Standardization. (2023). *Plain language. Part 1: Governing principles and guidelines* (ISO 24495-1:2023). [${ISO_CLARO}](${ISO_CLARO})`,
        `Rao, K. (2021). Inclusive instructional design: Applying UDL to online learning. *The Journal of Applied Instructional Design, 10*(1). [${RAO}](${RAO})`,
      ],
      quiz: [
        {
          prompt: "Un estudiante tiene dificultades para leer textos largos. ¿Qué opción de representación ayuda sin cambiar la meta?",
          options: [
            "Darle menos contenido que al resto",
            "Ofrecer el texto también en audio y en una versión en lenguaje claro",
            "Que no lea y copie de un compañero",
            "Bajarle la nota para compensar",
          ],
          correct: 1,
          explanation: "El contenido es el mismo: cambia la puerta de entrada.",
        },
        {
          prompt: "¿Por qué conviene subir tu propio material a Gemini Notebook antes de generar un resumen en audio?",
          options: [
            "Porque así el audio dura más",
            "Porque el resumen se basa en tu fuente y es menos probable que agregue errores",
            "Porque es obligatorio",
            "Porque así no hace falta escucharlo",
          ],
          correct: 1,
          explanation: "Trabajar con fuentes propias reduce errores, aunque igual hay que escuchar el resultado.",
        },
        {
          prompt: "¿Cuál de estos recursos corresponde a la pauta de construcción del conocimiento?",
          options: [
            "Cambiar el tamaño de la letra",
            "Una pregunta inicial que conecte el tema con la experiencia de los estudiantes",
            "Subtítulos en un video",
            "Un audio del texto",
          ],
          correct: 1,
          explanation: "Activar lo que ya saben ayuda a construir el conocimiento nuevo sobre esa base.",
        },
        {
          prompt: "¿Qué señal indica que la versión en lenguaje claro generada por la IA necesita corrección?",
          options: [
            "Que tiene oraciones cortas",
            "Que incluye datos que no estaban en tu texto original",
            "Que tiene subtítulos",
            "Que usa palabras conocidas",
          ],
          correct: 1,
          explanation: "Si aparece información que no estaba en tu fuente, puede ser un error y hay que revisarla.",
        },
        {
          prompt: "¿Por qué ofrecer los formatos a todo el grupo y no solo a algunos estudiantes?",
          options: [
            "Porque es más rápido de corregir",
            "Porque cada uno elige lo que le sirve y nadie queda señalado por usar una versión distinta",
            "Porque los estudiantes no notan la diferencia",
            "No conviene: hay que darlos solo a quien tiene diagnóstico",
          ],
          correct: 1,
          explanation: "Las opciones para todos evitan estigmatizar y ayudan a más estudiantes de los esperados.",
        },
      ],
    },

    // ───────────────────────── MÓDULO 3 ─────────────────────────
    {
      title: "Muchas formas de participar y expresar",
      goal: "Diseñar actividades con opciones reales de participación y de expresión, con apoyos para planificar, sostener el esfuerzo y trabajar con otros.",
      steps: [
        {
          kind: "lectura",
          title: "Elegir cómo aprender y cómo mostrarlo",
          body: `Este módulo reúne dos principios que en la práctica van juntos: la **implicación** (por qué y cómo se involucra cada estudiante) y la **acción y expresión** (cómo participa y muestra lo que aprendió).

## Implicación: que valga la pena el esfuerzo

La versión 3.0 de las pautas organiza la implicación en tres partes:

1. **Dar la bienvenida a intereses e identidades:** que los estudiantes se vean reflejados en los ejemplos, los temas y los materiales. Ofrecer elección (de tema, de orden, de compañeros) y relevancia (para qué sirve esto en mi vida).
2. **Sostener el esfuerzo y la persistencia:** metas claras y visibles, desafíos graduados (que haya algo para quien recién empieza y algo para quien ya sabe), colaboración y devoluciones frecuentes que digan cómo mejorar.
3. **Capacidad emocional:** ayudar a reconocer cómo se sienten frente a la tarea, a manejar la frustración y a confiar en que pueden mejorar.

:::idea Elegir sobre lo que importa
La elección motiva cuando es real y sobre algo con sentido: el tema del ejemplo, el formato del producto, el orden de las tareas. No hace falta que todo sea elegible: alcanza con una o dos decisiones por actividad.
:::

## Acción y expresión: más de una forma de mostrar lo aprendido

También en tres partes:

1. **Interacción:** que todos puedan usar los materiales y las herramientas, con alternativas al teclado y al mouse, al lápiz y al papel, según haga falta.
2. **Expresión y comunicación:** ofrecer distintos medios para mostrar lo aprendido (texto, audio, video, esquema, maqueta, presentación oral) y herramientas de apoyo (dictado por voz, corrector, calculadora, plantillas), con apoyos que se van retirando a medida que el estudiante gana autonomía.
3. **Desarrollo de estrategias:** ayudar a fijarse metas, planificar, organizar la información y revisar el propio avance. Muchas dificultades no son de contenido, sino de organización.

## El menú de opciones

Una forma práctica de combinar los dos principios es el **menú de opciones** (también llamado tablero de elección): una tabla con varias formas de hacer la misma tarea, todas alineadas con la misma meta.

:::ejemplo Un menú de opciones en Biología
Meta: explicar cómo funciona el sistema circulatorio.
Elegí una opción:
- Escribir una explicación de una página con un diagrama rotulado.
- Grabar un audio de tres minutos explicando el recorrido de la sangre.
- Armar una presentación de cinco diapositivas con imágenes y textos breves.
- Hacer una maqueta o un dibujo grande y explicarlo oralmente en dos minutos.
Todas se evalúan con la misma rúbrica.
:::

## Apoyos para planificar

Para que la elección no se convierta en una carga, hacen falta apoyos:

- Una **hoja de planificación** con los pasos y fechas intermedias.
- **Ejemplos** de productos terminados de cada opción.
- **Listas de control** para revisar antes de entregar.
- **Puntos de control** donde el docente da una devolución breve.

La IA puede generar en minutos el menú, las hojas de planificación y los ejemplos para cada opción. Lo que el docente decide es qué opciones tienen sentido para la meta, el grupo y los recursos disponibles.

:::atencion Las opciones tienen que ser equivalentes
Si una opción es mucho más fácil o más difícil que las otras, el menú deja de ser justo. Todas tienen que permitir mostrar la misma meta con un nivel de exigencia parecido.
:::

## Trabajar con otros

La colaboración es parte de la implicación en las pautas 3.0. Grupos con roles claros (quien coordina, quien registra, quien presenta), normas de trabajo acordadas y la posibilidad de aportar de distintas maneras permiten que cada estudiante participe desde sus fortalezas.

:::pasos Armar un menú de opciones con IA
1. Abrí **Gemini** y activá **Canvas**, o abrí **Claude** (que arma documentos y páginas como artefactos).
2. Pegá el pedido de la práctica con la meta de tu actividad, el nivel y los recursos con los que cuenta tu grupo.
3. Pedí que lo organice como una tabla con cuatro opciones, cada una con su descripción, sus pasos y una lista de control.
4. Revisá que las opciones sean equivalentes en exigencia y que todas permitan mostrar la misma meta. Sacá las que tu grupo no pueda hacer con los recursos que tiene.
5. Compartilo con tus estudiantes en el aula virtual o impreso.

Si no lo encontrás:
- [Guía oficial de Gemini: Canvas](${GEMINI_CANVAS})
- [Guía oficial de Claude: artefactos](${CLAUDE_ARTEFACTOS}) (en inglés)
- También podés pedir el menú en una conversación común y copiarlo en un documento.
:::`,
        },
        {
          kind: "esquema",
          title: "Implicación y acción y expresión",
          intro: "Las seis pautas de los dos principios que se trabajan en este módulo.",
          diagram: {
            type: "comparacion",
            left: {
              title: "Implicación",
              items: ["Bienvenida a intereses e identidades", "Sostener el esfuerzo y la persistencia", "Capacidad emocional"],
            },
            right: {
              title: "Acción y expresión",
              items: ["Interacción con materiales y herramientas", "Expresión y comunicación", "Desarrollo de estrategias"],
            },
          },
        },
        {
          kind: "audiovisual",
          format: "video",
          title: "Video: opciones para participar y para mostrar lo aprendido",
          minutes: 5,
          script: [
            "Bienvenida al módulo 3: dos principios que en la práctica van juntos.",
            "Implicación: intereses e identidades, esfuerzo y persistencia, capacidad emocional.",
            "Acción y expresión: interacción, expresión y comunicación, desarrollo de estrategias.",
            "El menú de opciones: el ejemplo del sistema circulatorio con cuatro formas de mostrar la misma meta.",
            "Los apoyos para planificar: hoja de planificación, ejemplos, listas de control y puntos de control.",
            "Opciones equivalentes y trabajo con otros: cómo cuidar la justicia y la participación de todos.",
          ],
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Las pautas de implicación y de acción y expresión, más herramientas para armar el menú.",
          items: [
            {
              title: "Pautas del DUA: implicación y acción y expresión",
              url: UDL,
              source: "CAST",
              kind: "guía",
              note: "Cada pauta con sus consideraciones y ejemplos.",
              lang: "en",
            },
            {
              title: "Diseño inclusivo con DUA en entornos en línea",
              url: RAO,
              source: "The Journal of Applied Instructional Design",
              kind: "artículo",
              note: "Ejemplos concretos de opciones de participación y expresión en cursos virtuales.",
              lang: "en",
            },
            {
              title: "Canvas en Gemini",
              url: GEMINI_CANVAS,
              source: "Google",
              kind: "documentación",
              note: "Para armar el menú de opciones y las hojas de planificación.",
            },
          ],
        },
        {
          kind: "practica",
          title: "Una actividad con menú de opciones",
          intro: "Tercera parte del producto final: una actividad de tu unidad con opciones de participación y de expresión, con sus apoyos.",
          steps: [
            "Elegí una actividad de tu unidad cuyo producto hoy sea igual para todos.",
            "Revisá la meta firme del módulo 1 y decidí qué se puede elegir sin cambiarla.",
            "Generá con el pedido de abajo un menú de tres o cuatro opciones con sus apoyos.",
            "Revisá que las opciones sean equivalentes y posibles con los recursos de tu grupo.",
            "Sumá una forma de elección sobre la implicación (tema del ejemplo, orden, compañeros) y una pregunta para que cada estudiante registre cómo se sintió con la tarea.",
          ],
          prompt: `Soy docente de [materia] en [nivel]. La meta de la actividad es: [meta firme].
Recursos del grupo: [por ejemplo, celulares, una computadora por grupo, materiales de librería, sin conexión en casa].
Armá un menú de cuatro opciones para mostrar la misma meta, con distintos formatos (escrito, oral o audio, visual, manual).
Para cada opción incluí: descripción breve, pasos con fechas intermedias y una lista de control para antes de entregar.
Las opciones tienen que ser equivalentes en exigencia y posibles con esos recursos.
Agregá una rúbrica común de cuatro criterios que sirva para evaluar cualquiera de las opciones.`,
          checklist: [
            "Todas las opciones permiten mostrar la misma meta con una exigencia parecida.",
            "Las opciones son posibles con los recursos reales del grupo.",
            "Cada opción tiene pasos, fechas intermedias y lista de control.",
            "Hay al menos una elección sobre la implicación, además del formato.",
            "Hay una rúbrica común para todas las opciones.",
          ],
          entrega: {
            title: "Una actividad con menú de opciones",
            ask: "Presentá la actividad rediseñada: la meta, el menú con sus opciones y los apoyos de cada una (pasos, fechas y lista de control), la elección que sumaste sobre la implicación y la rúbrica común. Explicá cómo comprobaste que las opciones son equivalentes y qué cambiaste de lo que propuso la IA.",
            maxWords: 500,
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Cuáles son las tres partes de la implicación en las pautas 3.0?", back: "Bienvenida a intereses e identidades, sostener el esfuerzo y la persistencia, capacidad emocional." },
            { front: "¿Qué es un menú de opciones?", back: "Una tabla con varias formas de hacer la misma tarea, todas alineadas con la misma meta." },
            { front: "¿Qué condición tienen que cumplir las opciones de un menú?", back: "Ser equivalentes en exigencia y permitir mostrar la misma meta." },
            { front: "¿Qué apoyos hacen que la elección no sea una carga?", back: "Hoja de planificación, ejemplos, listas de control y puntos de control con devolución." },
            { front: "¿Por qué el desarrollo de estrategias es parte del DUA?", back: "Porque muchas dificultades son de organización y planificación, no de contenido." },
          ],
        },
      ],
      bibliografia: [
        `CAST. (2024). *Universal Design for Learning Guidelines version 3.0*. [${UDL}](${UDL})`,
        `Rao, K. (2021). Inclusive instructional design: Applying UDL to online learning. *The Journal of Applied Instructional Design, 10*(1). [${RAO}](${RAO})`,
      ],
      quiz: [
        {
          prompt: "¿Cuál de estas es una elección con sentido según el principio de implicación?",
          options: [
            "Elegir el color de la birome",
            "Elegir el tema del ejemplo o el formato del producto, sin cambiar la meta",
            "Elegir si hacer o no la tarea",
            "Elegir la nota",
          ],
          correct: 1,
          explanation: "La elección motiva cuando es real y sobre algo con sentido para el aprendizaje.",
        },
        {
          prompt: "En un menú de opciones, una opción es mucho más fácil que las otras. ¿Qué problema genera?",
          options: [
            "Ninguno: cuantas más opciones, mejor",
            "El menú deja de ser justo porque las opciones no son equivalentes",
            "Los estudiantes aprenden más",
            "La rúbrica se vuelve innecesaria",
          ],
          correct: 1,
          explanation: "Todas las opciones tienen que permitir mostrar la misma meta con una exigencia parecida.",
        },
        {
          prompt: "¿Qué pauta del DUA se trabaja con una hoja de planificación con fechas intermedias?",
          options: ["Percepción", "Desarrollo de estrategias", "Lenguaje y símbolos", "Interacción"],
          correct: 1,
          explanation: "Ayudar a fijarse metas, planificar y revisar el avance es desarrollo de estrategias.",
        },
        {
          prompt: "¿Cómo se evalúan las distintas opciones de un menú?",
          options: [
            "Con una rúbrica distinta para cada opción y criterios diferentes",
            "Con una rúbrica común centrada en la meta",
            "Solo la opción escrita se evalúa",
            "No se evalúan",
          ],
          correct: 1,
          explanation: "La rúbrica común asegura que se evalúa lo mismo, cualquiera sea el formato.",
        },
        {
          prompt: "¿Qué decide el docente cuando la IA genera un menú de opciones?",
          options: [
            "Nada: la IA ya lo resolvió",
            "Qué opciones tienen sentido para la meta, el grupo y los recursos disponibles",
            "Solo el título",
            "El color del documento",
          ],
          correct: 1,
          explanation: "La IA propone. El docente conoce la meta, el grupo y los recursos y decide.",
        },
      ],
    },

    // ───────────────────────── MÓDULO 4 ─────────────────────────
    {
      title: "Evaluar con DUA",
      goal: "Diseñar una evaluación alineada a la meta firme, sin barreras innecesarias, con opciones de formato, una rúbrica común, devoluciones frecuentes y autoevaluación e integrarla a la unidad.",
      steps: [
        {
          kind: "lectura",
          title: "Evaluar lo que importa, sin barreras que no importan",
          body: `Una clase puede estar muy bien diseñada con DUA y, al final, una evaluación rígida puede deshacer todo: si la única forma de mostrar lo aprendido es una prueba escrita de una hora, con tiempo cerrado y letra chica, quedan afuera muchos estudiantes que sí aprendieron. Evaluar con DUA es **medir la meta, no la capacidad de superar las barreras del formato**.

## 1. Separar lo que se evalúa de cómo se evalúa

Toda evaluación pide cosas que **son** parte de la meta y cosas que **no lo son**. Por ejemplo, en una evaluación de Historia sobre las causas de un conflicto:

- **Es parte de la meta:** identificar causas, relacionarlas, argumentar con evidencia.
- **No es parte de la meta:** leer rápido una consigna larga, escribir a mano con buena letra, hacerlo todo en 40 minutos.

Lo que no es parte de la meta es una **barrera innecesaria**. El DUA propone sacarla o dar opciones. Si la escritura **es** la meta (en Lengua, por ejemplo), entonces se mantiene y se flexibiliza lo demás.

## 2. Opciones de formato con una rúbrica común

Igual que en el menú del módulo 3, la evaluación puede ofrecer distintas formas de mostrar la misma meta: un texto, una exposición oral, un esquema comentado, un video breve. Lo central es una **rúbrica común** que evalúa los mismos criterios en cualquier formato.

:::ejemplo Una rúbrica común
Meta: explicar las causas de la Revolución de Mayo y relacionarlas entre sí.
Criterio 1: identifica al menos tres causas (políticas, económicas, sociales).
Criterio 2: explica cómo se relacionan.
Criterio 3: usa ejemplos o fuentes para sostener lo que dice.
Criterio 4: comunica con claridad, en el formato elegido.
Los cuatro criterios valen igual para un texto, una exposición oral o un esquema comentado.
:::

## 3. Evaluación frecuente y devoluciones que ayudan

El DUA da mucha importancia a la **evaluación formativa**: pequeñas instancias durante el proceso, con devoluciones que dicen qué está bien y qué hacer para mejorar. Una devolución útil es:

- **Oportuna:** llega cuando todavía se puede usar.
- **Concreta:** señala algo específico del trabajo.
- **Orientada a mejorar:** dice qué hacer a continuación.

Un autoevaluativo breve en Formularios de Google, con devolución automática en cada respuesta, permite que cada estudiante sepa cómo va antes de la evaluación final.

## 4. Autoevaluación y agencia

Que el estudiante use la rúbrica para revisar su propio trabajo antes de entregarlo es parte central del DUA 3.0, que pone la **agencia** como meta: aprender a evaluar el propio avance y decidir qué mejorar.

## 5. DUA y ajustes razonables

El DUA reduce las barreras para todos, pero algunos estudiantes igual van a necesitar **ajustes individuales**: un formato en braille, un intérprete de lengua de señas, más tiempo, un lugar aparte. Esos ajustes se acuerdan con el equipo y la familia y conviven con el diseño universal. Cuanto mejor es el diseño, menos ajustes individuales hacen falta y más simples son.

## Qué dice la investigación

Una revisión sobre cómo viven los estudiantes la evaluación inclusiva encontró que valoran la claridad de los criterios, la flexibilidad y la posibilidad de elegir, pero también advirtió que hay pocos estudios sobre los efectos en el aprendizaje (Tai et al., 2024). Por eso conviene probar, preguntar a los estudiantes y ajustar.

:::atencion La IA ayuda a evaluar, pero no califica sola
La IA puede proponer rúbricas, preguntas en varios formatos y borradores de devoluciones. La calificación y la devolución final son responsabilidad del docente, que conoce al estudiante y su proceso. Y si usás IA para las devoluciones, decilo.
:::

## Integrar todo en la unidad

Al final del curso, la unidad rediseñada reúne:

1. La **meta firme** y las barreras principales (módulo 1).
2. Las **formas de presentar** el tema (módulo 2).
3. La **actividad con opciones** y sus apoyos (módulo 3).
4. La **evaluación** con opciones, rúbrica común, instancias formativas y autoevaluación (módulo 4).

:::pasos Crear un autoevaluativo con devolución en Formularios de Google
1. Entrá a **Formularios de Google** y creá un formulario nuevo.
2. Abrí la configuración y activá la opción para convertirlo en **cuestionario**.
3. Agregá cinco preguntas sobre la meta de la unidad, en distintos formatos (opción múltiple, con imagen, de respuesta corta).
4. En cada pregunta, marcá la respuesta correcta y escribí una **devolución** para la respuesta correcta y otra para la incorrecta que explique qué revisar.
5. Compartilo con tus estudiantes como práctica antes de la evaluación, sin nota: lo importante es que sepan cómo van.

Si no lo encontrás:
- [Guía oficial de Formularios de Google](${FORMS_AYUDA})
- Preguntale a la IA: «¿Cómo convierto un formulario de Google en cuestionario con devoluciones?» y comparalo con la guía oficial.
:::`,
        },
        {
          kind: "esquema",
          title: "Una evaluación con DUA en cinco pasos",
          intro: "Del objetivo a la devolución, sin barreras innecesarias.",
          diagram: {
            type: "proceso",
            steps: [
              { title: "Meta", text: "¿Qué tiene que poder hacer el estudiante?" },
              { title: "Barreras innecesarias", text: "¿Qué pide la evaluación que no es parte de la meta?" },
              { title: "Opciones y rúbrica común", text: "Distintos formatos, los mismos criterios." },
              { title: "Instancias formativas", text: "Prácticas con devolución antes de la evaluación final." },
              { title: "Autoevaluación", text: "El estudiante revisa su trabajo con la rúbrica antes de entregar." },
            ],
          },
        },
        {
          kind: "audiovisual",
          format: "podcast",
          title: "Podcast: evaluar la meta y no la barrera",
          minutes: 5,
          script: [
            "Por qué una evaluación rígida puede deshacer una clase bien diseñada con DUA.",
            "Separar lo que es parte de la meta de las barreras innecesarias, con el ejemplo de Historia.",
            "Opciones de formato con una rúbrica común: el ejemplo de la Revolución de Mayo.",
            "Evaluación formativa y devoluciones oportunas, concretas y orientadas a mejorar.",
            "Autoevaluación y agencia. DUA y ajustes razonables: cómo conviven.",
            "La IA ayuda a evaluar pero no califica sola. Cómo se integra todo en la unidad rediseñada.",
          ],
        },
        {
          kind: "infografia",
          title: "Mapa del módulo",
          intro: "Lo central de evaluar con DUA, para recorrer de un vistazo.",
          map: {
            center: "Evaluar con DUA",
            branches: [
              { title: "Meta y barreras", items: ["Lo que es parte de la meta", "Lo que es barrera innecesaria", "Si la escritura es la meta, se mantiene"] },
              { title: "Opciones", items: ["Distintos formatos", "Rúbrica común", "Exigencia equivalente"] },
              { title: "Proceso", items: ["Instancias formativas", "Devoluciones oportunas", "Autoevaluación con la rúbrica"] },
              { title: "Además", items: ["Ajustes razonables para quien los necesita", "La IA propone, el docente califica"] },
            ],
          },
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Investigación sobre evaluación inclusiva y herramientas para evaluar con opciones.",
          items: [
            {
              title: "Cómo viven los estudiantes la evaluación inclusiva",
              url: TAI,
              source: "International Journal of Inclusive Education",
              kind: "investigación",
              note: "Revisión crítica: claridad de criterios, flexibilidad y elección según los estudiantes.",
              lang: "en",
            },
            {
              title: "IA y equidad en educación",
              url: OCDE_EQUIDAD,
              source: "OCDE",
              kind: "investigación",
              note: "Oportunidades y riesgos de la IA para la inclusión, incluida la evaluación.",
              lang: "en",
            },
            {
              title: "Formularios de Google",
              url: FORMS_AYUDA,
              source: "Google",
              kind: "documentación",
              note: "Cuestionarios con devolución automática para la evaluación formativa.",
            },
            {
              title: "Pautas del DUA",
              url: UDL,
              source: "CAST",
              kind: "guía",
              note: "Las consideraciones sobre devolución, autoevaluación y agencia.",
              lang: "en",
            },
          ],
        },
        {
          kind: "practica",
          title: "La evaluación de tu unidad con DUA",
          intro: "Cuarta parte del producto final: la evaluación de tu unidad rediseñada, con opciones, rúbrica común, una instancia formativa y autoevaluación.",
          steps: [
            "Tomá la evaluación que usás hoy en la unidad y listá lo que pide.",
            "Separá lo que es parte de la meta de las barreras innecesarias.",
            "Con el pedido de abajo, generá una versión con opciones de formato y una rúbrica común.",
            "Armá una instancia formativa previa (por ejemplo, un autoevaluativo en Formularios de Google) y una guía de autoevaluación con la rúbrica.",
            "Revisá todo: que se evalúe la meta, que las opciones sean equivalentes y que haya lugar para ajustes individuales.",
          ],
          prompt: `Soy docente de [materia] en [nivel]. La meta de la unidad es: [meta firme].
Esta es la evaluación que uso hoy:
"[pegá la evaluación]"
1. Separá lo que es parte de la meta de lo que es una barrera innecesaria (por ejemplo, formato, tiempo, lectura de consignas largas).
2. Proponé una versión de la evaluación con tres opciones de formato para mostrar la misma meta.
3. Armá una rúbrica común de cuatro criterios con cuatro niveles de logro, que sirva para cualquier formato.
4. Escribí una guía breve para que el estudiante se autoevalúe con la rúbrica antes de entregar.
No bajes el nivel de exigencia de la meta. Si la escritura es parte de la meta, mantenela y flexibilizá otras cosas.`,
          checklist: [
            "Las barreras innecesarias de la evaluación original están identificadas.",
            "Las opciones de formato permiten mostrar la misma meta con exigencia equivalente.",
            "La rúbrica común evalúa la meta y no el formato.",
            "Hay al menos una instancia formativa previa con devolución.",
            "Hay una guía de autoevaluación con la rúbrica.",
          ],
          entrega: {
            title: "La evaluación de tu unidad con DUA",
            ask: "Presentá la evaluación rediseñada: las barreras innecesarias que encontraste en la original, las opciones de formato, la rúbrica común con sus criterios y niveles, la instancia formativa previa y la guía de autoevaluación. Explicá cómo vas a resolver los ajustes individuales que algunos estudiantes puedan necesitar.",
            maxWords: 600,
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Qué es una barrera innecesaria en una evaluación?", back: "Algo que la evaluación pide pero que no es parte de la meta, como leer rápido o escribir a mano cuando eso no se evalúa." },
            { front: "¿Para qué sirve una rúbrica común?", back: "Para evaluar los mismos criterios de la meta en cualquier formato que elija el estudiante." },
            { front: "¿Cómo es una devolución útil?", back: "Oportuna, concreta y orientada a mejorar." },
            { front: "¿Cómo conviven el DUA y los ajustes razonables?", back: "El DUA reduce barreras para todos y los ajustes individuales cubren lo que todavía haga falta." },
            { front: "¿Quién califica cuando se usa IA para evaluar?", back: "El docente. La IA puede proponer rúbricas y borradores, pero no califica sola." },
          ],
        },
      ],
      bibliografia: [
        `CAST. (2024). *Universal Design for Learning Guidelines version 3.0*. [${UDL}](${UDL})`,
        `Tai, J., Ajjawi, R., & Umarova, A. (2024). How do students experience inclusive assessment? A critical review of contemporary literature. *International Journal of Inclusive Education, 28*(9), 1936-1953. [${TAI}](${TAI})`,
        `Varsik, S., & Vosberg, L. (2024). *The potential impact of artificial intelligence on equity and inclusion in education* (OECD Artificial Intelligence Papers, N.º 23). OECD Publishing. [${OCDE_EQUIDAD}](${OCDE_EQUIDAD})`,
      ],
      quiz: [
        {
          prompt: "En una evaluación de Ciencias sobre el ciclo del agua, ¿qué es una barrera innecesaria?",
          options: [
            "Explicar las etapas del ciclo",
            "Tener que escribirlo todo a mano en 30 minutos, cuando la escritura no es la meta",
            "Relacionar las etapas entre sí",
            "Dar un ejemplo de evaporación",
          ],
          correct: 1,
          explanation: "La meta es comprender el ciclo. La escritura a mano con tiempo cerrado no es parte de ella.",
        },
        {
          prompt: "¿Qué garantiza que distintas opciones de formato se evalúen de forma justa?",
          options: [
            "Que cada formato tenga su propia rúbrica con criterios distintos",
            "Una rúbrica común centrada en la meta",
            "Que el docente elija el formato de cada estudiante",
            "Que todos usen el mismo formato",
          ],
          correct: 1,
          explanation: "La rúbrica común evalúa la meta, cualquiera sea el formato.",
        },
        {
          prompt: "¿Cuál de estas devoluciones es más útil para el estudiante?",
          options: [
            "«Muy bien»",
            "«Identificaste bien tres causas. Para mejorar, explicá cómo la causa económica influyó en la política»",
            "«Regular, esforzate más»",
            "«7»",
          ],
          correct: 1,
          explanation: "Es concreta, dice qué está bien y qué hacer a continuación.",
        },
        {
          prompt: "Un estudiante ciego necesita la evaluación en braille. ¿Cómo se relaciona con el DUA?",
          options: [
            "No hace falta: el DUA ya resuelve todo",
            "Es un ajuste razonable individual que convive con el diseño universal",
            "Contradice el DUA",
            "Hay que eximirlo de la evaluación",
          ],
          correct: 1,
          explanation: "El DUA reduce barreras para todos y los ajustes individuales cubren lo que todavía haga falta.",
        },
        {
          prompt: "¿Qué rol tiene la IA en la evaluación con DUA?",
          options: [
            "Califica sola para ser más objetiva",
            "Propone rúbricas, preguntas y borradores de devoluciones. El docente decide y califica",
            "Reemplaza la autoevaluación",
            "No tiene ningún rol",
          ],
          correct: 1,
          explanation: "La IA ayuda a preparar. La calificación y la devolución final son responsabilidad del docente.",
        },
      ],
    },
  ],
  deliverable: {
    title: "Una unidad de tu materia rediseñada con DUA, con su evaluación",
    description:
      "Una unidad o clase de tu materia rediseñada con Diseño Universal para el Aprendizaje: meta firme y barreras, el tema central presentado en varios formatos, una actividad con menú de opciones y una evaluación con opciones, rúbrica común, instancia formativa y autoevaluación.",
    steps: [
      "La meta firme y las barreras principales de la unidad (módulo 1).",
      "El tema central presentado en cuatro formatos (módulo 2).",
      "Una actividad con menú de opciones y sus apoyos (módulo 3).",
      "La evaluación con opciones, rúbrica común, instancia formativa y autoevaluación (módulo 4).",
      "Un texto de integración con lo que aprendiste y cómo vas a seguir aplicando el DUA.",
    ],
    criteria: [
      "La meta es firme y no está atada a un medio que no sea parte del aprendizaje.",
      "Las barreras identificadas son reales y se corresponden con las pautas del DUA.",
      "Los formatos generados con IA son fieles al material y fueron revisados.",
      "Las opciones de la actividad y de la evaluación son equivalentes y se evalúan con una rúbrica común.",
      "La evaluación incluye instancias formativas, devoluciones y autoevaluación.",
    ],
    integracion: {
      ask: "Contá qué cambió en tu forma de planificar después de rediseñar la unidad con DUA. Explicá qué principio te resultó más difícil de aplicar, cómo te ayudó la IA y en qué tuviste que corregirla y qué vas a observar cuando des la unidad para saber si funcionó.",
      maxWords: 300,
    },
  },
  final: [
    {
      prompt: "¿Qué significa que la variabilidad es la norma en el DUA?",
      options: [
        "Que hay que agrupar a los estudiantes por nivel",
        "Que no existe el estudiante promedio y la diversidad es lo esperable",
        "Que solo algunos estudiantes necesitan apoyos",
        "Que conviene planificar para el estudiante típico",
      ],
      correct: 1,
      explanation: "El DUA parte de que cada estudiante aprende distinto: la diversidad es lo habitual.",
    },
    {
      prompt: "¿Qué principio del DUA responde a «cómo muestran lo que aprendieron»?",
      options: ["Implicación", "Representación", "Acción y expresión", "Percepción"],
      correct: 2,
      explanation: "La acción y expresión se ocupa de cómo participan y muestran lo aprendido.",
    },
    {
      prompt: "¿Qué quiere decir «metas firmes, medios flexibles»?",
      options: [
        "Que la meta cambia según el estudiante",
        "Que la meta es la misma para todos y se flexibilizan el camino y la forma de mostrarla",
        "Que no hay metas",
        "Que los medios son siempre los mismos",
      ],
      correct: 1,
      explanation: "Es la idea central del DUA: misma meta, caminos distintos.",
    },
    {
      prompt: "¿Qué agregó la versión 3.0 de las pautas del DUA?",
      options: [
        "Un cuarto principio sobre tecnología",
        "Más atención a la identidad, los sesgos y el aprendizaje colectivo",
        "La eliminación de la implicación",
        "Un examen de certificación",
      ],
      correct: 1,
      explanation: "La versión 3.0 mantiene los tres principios y suma identidad, sesgos y aprendizaje colectivo.",
    },
    {
      prompt: "¿Cuál de estos recursos corresponde a la pauta de percepción?",
      options: [
        "Un glosario con ejemplos",
        "Ofrecer el texto también en audio",
        "Una hoja de planificación",
        "Un menú de opciones",
      ],
      correct: 1,
      explanation: "Ofrecer la información por otro canal sensorial es parte de la percepción.",
    },
    {
      prompt: "¿Qué hay que revisar de una versión en lenguaje claro generada con IA?",
      options: [
        "Que sea lo más corta posible aunque pierda contenido",
        "Que mantenga el contenido central, sea fiel al material y no resulte infantil",
        "Que use palabras técnicas",
        "Nada: la IA no se equivoca al simplificar",
      ],
      correct: 1,
      explanation: "La simplificación no puede deformar ni quitar lo central, ni infantilizar.",
    },
    {
      prompt: "¿Qué condición tienen que cumplir las opciones de un menú?",
      options: [
        "Ser todas en formato escrito",
        "Ser equivalentes en exigencia y permitir mostrar la misma meta",
        "Tener distinta dificultad para cada estudiante",
        "Ser al menos diez",
      ],
      correct: 1,
      explanation: "Si no son equivalentes, el menú deja de ser justo.",
    },
    {
      prompt: "¿Qué es una barrera innecesaria en una evaluación?",
      options: [
        "Cualquier pregunta difícil",
        "Algo que la evaluación pide y que no es parte de la meta",
        "La rúbrica",
        "La devolución",
      ],
      correct: 1,
      explanation: "Lo que no es parte de la meta y dificulta mostrarla es una barrera innecesaria.",
    },
    {
      prompt: "¿Cómo conviven el DUA y los ajustes razonables?",
      options: [
        "El DUA los vuelve innecesarios siempre",
        "El DUA reduce barreras para todos y los ajustes individuales cubren lo que todavía haga falta",
        "Son incompatibles",
        "Los ajustes reemplazan al DUA",
      ],
      correct: 1,
      explanation: "Cuanto mejor es el diseño, menos ajustes individuales hacen falta y más simples son.",
    },
    {
      prompt: "¿Qué recomienda la evidencia sobre el DUA, con prudencia?",
      options: [
        "Que no tiene ningún efecto",
        "Que tiene efectos positivos en los logros, aunque importa cómo se aplica y hay estudios con diseños débiles",
        "Que solo sirve para estudiantes con discapacidad",
        "Que garantiza que todos aprueben",
      ],
      correct: 1,
      explanation: "Los metaanálisis muestran efectos favorables, con advertencias sobre la calidad de algunos estudios.",
    },
  ],
};

export default curso;
