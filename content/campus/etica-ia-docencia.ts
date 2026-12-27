import type { CourseContent } from "./types";

const UNESCO_IAG = "https://unesdoc.unesco.org/ark:/48223/pf0000386693";
const UNESCO_DOCENTES = "https://doi.org/10.54675/ZJTE2084";
const UE_ETICA = "https://op.europa.eu/en/publication-detail/-/publication/d81a0d54-5348-11ed-92ed-01aa75ed71a1";
const ARG_IA_FIABLE = "https://www.boletinoficial.gob.ar/detalleAviso/primera/287679/20230602";
const JI = "https://doi.org/10.1145/3571730";
const OCDE_EQUIDAD = "https://doi.org/10.1787/15df715b-en";
const UNICEF_IA = "https://www.unicef.org/innocenti/reports/policy-guidance-ai-children";
const LEY_DATOS = "https://www.argentina.gob.ar/normativa/nacional/ley-25326-2000-64790/actualizacion";
const WEBER_WULFF = "https://doi.org/10.1007/s40979-023-00146-z";
const LIANG = "https://pmc.ncbi.nlm.nih.gov/articles/PMC10382961/";
const AIAS = "https://doi.org/10.53761/q3azde36";
const APA_CHATGPT = "https://apastyle.apa.org/blog/how-to-cite-chatgpt";
const CLAUDE_PRIVACIDAD = "https://privacy.claude.com/en/articles/12109829";
const CHATGPT_DATOS = "https://help.openai.com/en/articles/7730893-data-controls-faq";
const GEMINI_ACTIVIDAD = "https://support.google.com/gemini/answer/13278892?hl=es-419";
const SCHOLAR_AYUDA = "https://scholar.google.com/intl/es/scholar/help.html";
const DOCS_VERSIONES = "https://support.google.com/docs/answer/190843?hl=es-419";
const GEMINI_CANVAS = "https://support.google.com/gemini/answer/16047321?hl=es-419";
const CLAUDE_ARTEFACTOS = "https://support.claude.com/en/articles/9487310-what-are-artifacts-and-how-do-i-use-them";

const curso: CourseContent = {
  slug: "etica-ia-docencia",
  welcome:
    "La IA ya está en las aulas, la usen o no los docentes. La pregunta no es si dejarla entrar, sino cómo usarla sin perder de vista a los estudiantes: cuidar sus datos, no reproducir sesgos, evaluar con justicia y decir con claridad qué está permitido y qué no. En este curso vas a conocer los riesgos reales de la IA generativa, armar un protocolo para proteger los datos de tus estudiantes, rediseñar una evaluación para que siga siendo honesta en la era de la IA y escribir el acuerdo de uso de IA de tu materia. Todo se apoya en los marcos de UNESCO, la Unión Europea y la normativa argentina, traducidos a decisiones concretas de tu clase.",
  outcomes: [
    "Reconocer los riesgos de la IA generativa en educación: errores, sesgos, dependencia y falta de transparencia.",
    "Proteger los datos de tus estudiantes con un protocolo claro de qué nunca subir, qué anonimizar y qué configurar.",
    "Rediseñar una evaluación para que mida aprendizaje real sin depender de detectores de IA.",
    "Pedir y dar una declaración honesta de uso de IA, con su cita cuando corresponde.",
    "Escribir y comunicar el acuerdo de uso de IA de tu materia, con niveles por actividad.",
  ],
  herramientas: [
    { name: "Claude", url: "https://claude.ai", note: "Para analizar casos, redactar el acuerdo y armar materiales. Configuración de privacidad propia. Plan gratuito con límite diario." },
    { name: "Gemini", url: "https://gemini.google.com", note: "Alternativa gratuita con cuenta de Google. Canvas para redactar documentos de una página." },
    { name: "ChatGPT", url: "https://chatgpt.com", note: "Muy usado por estudiantes: conviene conocer su configuración de datos. Plan gratuito con límites." },
    { name: "Google Académico", url: "https://scholar.google.com", note: "Para verificar si una fuente que menciona la IA existe de verdad." },
    { name: "Documentos de Google", url: "https://docs.google.com", note: "Historial de versiones para ver cómo se fue escribiendo un trabajo." },
  ],
  primerosPasos: `:::pasos Preparar tu espacio de trabajo
1. Elegí la herramienta de IA que más usás o la que ofrece tu institución (**Claude**, **Gemini** o **ChatGPT**) y entrá con tu cuenta.
2. Buscá en la configuración de la herramienta la sección de **privacidad** o **controles de datos** y fijate si tus conversaciones se usan para entrenar el modelo. Todavía no cambies nada: en el módulo 2 vas a decidirlo con criterio.
3. Elegí **una materia o un curso** en el que des clases este año. Todo el curso gira alrededor de esa materia.
4. Juntá en una carpeta las consignas de evaluación de esa materia y, si tu institución tiene una, su política o recomendación sobre IA.
5. Creá un documento nuevo llamado «IA responsable en mi materia». Ahí vas a guardar lo que produzcas en cada módulo.

Si no lo encontrás:
- [Guía oficial de Claude: configuración de privacidad](${CLAUDE_PRIVACIDAD}) (en inglés)
- [Guía oficial de ChatGPT: controles de datos](${CHATGPT_DATOS}) (en inglés)
- [Guía oficial de Gemini: actividad en las apps de Gemini](${GEMINI_ACTIVIDAD})
:::`,
  modules: [
    // ───────────────────────── MÓDULO 1 ─────────────────────────
    {
      title: "Riesgos y principios de la IA en educación",
      goal: "Entender cómo funciona la IA generativa, reconocer sus riesgos en el aula y usar los principios de los marcos internacionales para decidir si un uso es aceptable.",
      steps: [
        {
          kind: "lectura",
          title: "Lo que la IA hace bien, lo que hace mal y por qué importa",
          body: `Para usar la IA con responsabilidad primero hay que entender qué es. Un modelo de lenguaje como Claude, Gemini o ChatGPT no busca la respuesta en una base de datos ni «sabe» cosas como una persona. Aprendió patrones a partir de enormes cantidades de texto y genera la continuación más probable de lo que le escribimos. Por eso escribe con fluidez y casi siempre suena seguro, aunque esté equivocado.

De esa forma de funcionar salen sus cuatro riesgos principales en educación.

## 1. Errores que suenan convincentes

La IA puede inventar datos, citas, autores o leyes que no existen. La investigación los llama **alucinaciones** y los describe como un problema propio de estos sistemas, que se reduce pero no desaparece (Ji et al., 2023). El riesgo es mayor justamente en lo que pedimos los docentes: referencias bibliográficas, fechas, normativa y datos precisos.

:::ejemplo Una cita que no existe
Un docente le pide a una IA «tres artículos recientes sobre evaluación formativa en secundaria». Recibe tres referencias con autores, revista y año. Dos existen. La tercera combina un autor real con un título inventado. Solo se nota al buscarla.
:::

## 2. Sesgos

La IA aprende de textos escritos por personas, con sus prejuicios. Puede asociar profesiones a un género, describir peor a ciertos grupos, ignorar realidades de América Latina o del interior del país, o corregir con más dureza una forma de escribir que no es la «estándar». La OCDE advierte que, sin cuidado, estas herramientas pueden **ampliar las desigualdades** que la escuela intenta reducir (Varsik y Vosberg, 2024).

## 3. Dependencia y aprendizaje que no ocurre

Si la IA hace el trabajo de pensar, el estudiante entrega algo correcto pero no aprende. Lo mismo vale para el docente: delegar la corrección o la planificación sin revisar puede bajar la calidad sin que se note.

## 4. Falta de transparencia

No sabemos con qué textos se entrenó cada modelo, cómo decide ni qué hace con lo que le escribimos. Por eso los datos de los estudiantes merecen un cuidado especial (lo vemos en el módulo 2).

:::idea La IA no es neutral ni es mala: es una herramienta con límites
Ni prohibirla ni usarla para todo. La pregunta útil es: ¿este uso ayuda a aprender, es justo con todos y deja al docente a cargo de las decisiones?
:::

## Los principios que orientan las decisiones

Distintos organismos publicaron marcos para el uso de la IA en educación. Coinciden en lo central:

- **UNESCO (2023)** pide un enfoque centrado en las personas: la IA debe ampliar las capacidades humanas, nunca reemplazar el juicio del docente y propone una edad mínima de 13 años para usarla en el aula.
- **El marco de competencias en IA para docentes de UNESCO (2024)** organiza lo que un docente necesita en cinco dimensiones: mentalidad centrada en el ser humano, ética de la IA, fundamentos y aplicaciones, enseñanza con IA e IA para el desarrollo profesional.
- **La Comisión Europea (2022)** resume la ética en cuatro preguntas: ¿se respeta la **agencia humana** (las personas deciden)?, ¿es **equitativo**?, ¿respeta la **dignidad** de cada estudiante?, ¿hay una **razón justificada** para usarla?
- **En Argentina**, las Recomendaciones para una Inteligencia Artificial Fiable (Disposición 2/2023) piden, entre otras cosas, supervisión humana, transparencia, protección de datos y no discriminación.

:::dato La regla de UNESCO sobre la edad
La guía de UNESCO sugiere no usar IA generativa con menores de 13 años en la escuela. Además, cada herramienta fija su propia edad mínima en sus condiciones de uso. Antes de pedir a estudiantes que usen una IA, revisá esas condiciones.
:::

## Cuatro preguntas antes de usar la IA en una actividad

1. **¿Para qué?** ¿Qué aprendizaje mejora? Si no hay una razón, no hace falta.
2. **¿Quién decide?** ¿El docente y el estudiante siguen pensando y decidiendo?
3. **¿Es justo para todos?** ¿Todos pueden acceder? ¿Puede perjudicar a alguien?
4. **¿Qué datos entran?** ¿Se escribe algo personal de un estudiante?

:::pasos Verificar una respuesta de la IA en cinco minutos
1. Abrí **Claude**, **Gemini** o **ChatGPT** y pedile tres referencias bibliográficas recientes sobre un tema de tu materia, con autor, año y título.
2. Copiá el título de la primera referencia y pegalo entre comillas en **Google Académico**.
3. Si aparece, abrila y comprobá que el autor y el año coincidan. Si no aparece, probá buscando solo el apellido del autor y una palabra del título.
4. Repetí con las otras dos referencias y anotá cuántas eran correctas, cuántas tenían errores y cuántas no existían.
5. Escribí en tu documento «IA responsable en mi materia» qué te sorprendió: vas a usarlo en la práctica de este módulo.

Si no lo encontrás:
- [Ayuda oficial de Google Académico](${SCHOLAR_AYUDA})
- Si la referencia tiene DOI, pegalo en el buscador con «https://doi.org/» adelante: si no abre nada, el DOI no existe.
:::`,
        },
        {
          kind: "esquema",
          title: "Los cuatro riesgos de la IA en el aula",
          intro: "Cada riesgo con lo que conviene hacer frente a él.",
          diagram: {
            type: "matriz",
            xLabel: "Del contenido a las personas",
            yLabel: "Lo que se ve a lo que no se ve",
            cells: [
              { title: "Errores convincentes", text: "Verificar datos, citas y normativa en la fuente original." },
              { title: "Sesgos", text: "Revisar a quién representa y a quién deja afuera lo que produce." },
              { title: "Falta de transparencia", text: "No escribir datos personales y leer la configuración de privacidad." },
              { title: "Dependencia", text: "Que la IA acompañe el pensamiento, no que lo reemplace." },
            ],
          },
        },
        {
          kind: "audiovisual",
          format: "video",
          title: "Video: la IA en el aula, entre la promesa y los riesgos",
          minutes: 5,
          script: [
            "Bienvenida al curso: vas a armar el acuerdo de uso de IA de tu materia. En la portada están las herramientas, cómo se aprueba y los módulos.",
            "Cómo funciona un modelo de lenguaje: predice la continuación más probable. Por qué escribe con seguridad aunque se equivoque.",
            "Los cuatro riesgos: errores convincentes, sesgos, dependencia y falta de transparencia, con un ejemplo de cada uno.",
            "Lo que dicen UNESCO, la Comisión Europea y las recomendaciones argentinas: personas a cargo, equidad, dignidad, razón justificada.",
            "La edad mínima: lo que sugiere UNESCO y lo que dicen las condiciones de cada herramienta.",
            "Las cuatro preguntas antes de usar la IA en una actividad: para qué, quién decide, es justo, qué datos entran.",
          ],
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Los marcos internacionales y nacionales que orientan el uso de la IA en educación.",
          items: [
            {
              title: "Guía para el uso de IA generativa en educación e investigación",
              url: UNESCO_IAG,
              source: "UNESCO",
              kind: "guía",
              note: "La referencia mundial: riesgos, regulación, edad mínima y usos recomendados.",
            },
            {
              title: "Marco de competencias en IA para docentes",
              url: UNESCO_DOCENTES,
              source: "UNESCO",
              kind: "guía",
              note: "Las quince competencias que necesita un docente, en cinco dimensiones y tres niveles.",
              lang: "en",
            },
            {
              title: "Pautas éticas sobre el uso de la IA y los datos en la enseñanza",
              url: UE_ETICA,
              source: "Comisión Europea",
              kind: "guía",
              note: "Las cuatro consideraciones éticas y preguntas concretas para docentes. Disponible en español.",
            },
            {
              title: "Recomendaciones para una Inteligencia Artificial Fiable (Disposición 2/2023)",
              url: ARG_IA_FIABLE,
              source: "Boletín Oficial de la República Argentina",
              kind: "documentación",
              note: "Los principios que fija el Estado argentino para proyectos con IA.",
            },
          ],
        },
        {
          kind: "practica",
          title: "El mapa de riesgos de tu materia",
          intro: "Primera parte del producto final: los usos de IA que hoy aparecen en tu materia, analizados con las cuatro preguntas.",
          steps: [
            "Hacé la prueba de verificación de referencias del paso a paso y anotá el resultado.",
            "Listá tres usos de IA que ya aparecen en tu materia: uno tuyo como docente y dos de tus estudiantes (permitidos o no).",
            "Analizá cada uso con las cuatro preguntas: para qué, quién decide, si es justo para todos y qué datos entran.",
            "Pedile a la IA, con el pedido de abajo, que te señale riesgos que no viste. Quedate solo con los que tengan sentido en tu contexto.",
            "Decidí para cada uso si lo mantenés, lo cambiás o lo dejás de lado y por qué.",
          ],
          prompt: `Soy docente de [materia] en [nivel o institución]. Te describo tres usos de IA que aparecen en mi materia:
1. [uso del docente]
2. [uso de estudiantes]
3. [uso de estudiantes]
Para cada uno, señalá posibles riesgos de errores, sesgos, dependencia y privacidad que yo podría no estar viendo.
No inventes normativa ni estadísticas. Si algo depende del contexto, decilo.
Terminá con una pregunta que me ayude a decidir si conviene mantener cada uso.`,
          checklist: [
            "Los tres usos son reales y de tu materia, no ejemplos genéricos.",
            "Cada uso está analizado con las cuatro preguntas.",
            "Revisaste lo que propuso la IA y descartaste lo que no aplica.",
            "Hay una decisión clara para cada uso, con su motivo.",
          ],
          entrega: {
            title: "El mapa de riesgos de tu materia",
            ask: "Presentá tu mapa de riesgos: los tres usos de IA de tu materia, el análisis de cada uno con las cuatro preguntas (para qué, quién decide, si es justo y qué datos entran) y la decisión que tomaste con su motivo. Contá también qué encontraste al verificar las referencias que te dio la IA.",
            maxWords: 450,
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Por qué la IA puede equivocarse con total seguridad?", back: "Porque genera el texto más probable a partir de patrones, no busca la respuesta en una fuente verificada." },
            { front: "¿Qué es una alucinación?", back: "Un dato, una cita o una fuente que la IA presenta como real pero que es falsa o inventada." },
            { front: "¿Cuáles son las cuatro consideraciones de la Comisión Europea?", back: "Agencia humana, equidad, dignidad de las personas y una razón justificada para usar la IA." },
            { front: "¿Qué edad mínima sugiere UNESCO para usar IA generativa en la escuela?", back: "13 años. Además, cada herramienta tiene su propia edad mínima en sus condiciones de uso." },
            { front: "¿Cuáles son las cuatro preguntas antes de usar IA en una actividad?", back: "Para qué, quién decide, si es justo para todos y qué datos entran." },
          ],
        },
      ],
      bibliografia: [
        `Comisión Europea. (2022). *Ethical guidelines on the use of artificial intelligence (AI) and data in teaching and learning for educators*. Oficina de Publicaciones de la Unión Europea. [${UE_ETICA}](${UE_ETICA})`,
        `Ji, Z., Lee, N., Frieske, R., Yu, T., Su, D., Xu, Y., Ishii, E., Bang, Y. J., Madotto, A., & Fung, P. (2023). Survey of hallucination in natural language generation. *ACM Computing Surveys, 55*(12), 1-38. [${JI}](${JI})`,
        `Miao, F., & Cukurova, M. (2024). *AI competency framework for teachers*. UNESCO. [${UNESCO_DOCENTES}](${UNESCO_DOCENTES})`,
        `Miao, F., & Holmes, W. (2023). *Guidance for generative AI in education and research*. UNESCO. [${UNESCO_IAG}](${UNESCO_IAG})`,
        `Subsecretaría de Tecnologías de la Información. (2023). *Disposición 2/2023: Recomendaciones para una Inteligencia Artificial Fiable*. Boletín Oficial de la República Argentina. [${ARG_IA_FIABLE}](${ARG_IA_FIABLE})`,
        `Varsik, S., & Vosberg, L. (2024). *The potential impact of artificial intelligence on equity and inclusion in education* (OECD Artificial Intelligence Papers, N.º 23). OECD Publishing. [${OCDE_EQUIDAD}](${OCDE_EQUIDAD})`,
      ],
      quiz: [
        {
          prompt: "Una IA te da una referencia bibliográfica con autor, revista y año. ¿Qué conviene hacer antes de usarla?",
          options: [
            "Usarla tal cual, porque tiene todos los datos",
            "Buscarla en Google Académico o por su DOI para comprobar que existe y que dice lo que la IA afirma",
            "Pedirle a la misma IA que confirme que es real",
            "Cambiar el año para que sea más reciente",
          ],
          correct: 1,
          explanation: "La IA puede inventar referencias completas y verosímiles. Preguntarle a la misma IA no alcanza: hay que ir a la fuente.",
        },
        {
          prompt: "¿Por qué una IA puede reproducir sesgos?",
          options: [
            "Porque fue programada para discriminar",
            "Porque aprende de textos escritos por personas, con sus prejuicios y ausencias",
            "Porque solo funciona en inglés",
            "No puede: es neutral",
          ],
          correct: 1,
          explanation: "Los modelos aprenden patrones de textos humanos. Si esos textos tienen prejuicios o ignoran realidades, el modelo también.",
        },
        {
          prompt: "Según la Comisión Europea, ¿qué significa respetar la agencia humana?",
          options: [
            "Que la IA tome las decisiones para evitar errores humanos",
            "Que las personas sigan decidiendo y la IA no las reemplace en lo importante",
            "Que solo los directivos usen IA",
            "Que la IA tenga una agencia propia",
          ],
          correct: 1,
          explanation: "La agencia humana es que docentes y estudiantes conserven el control y el juicio sobre lo que se hace.",
        },
        {
          prompt: "¿Cuál de estos usos responde peor a la pregunta «¿para qué?»",
          options: [
            "Generar ejercicios extra para que practiquen quienes lo necesitan",
            "Pedirle a la IA un resumen de un texto que los estudiantes tienen que aprender a resumir",
            "Pedirle ideas de ejemplos cercanos a la realidad del grupo",
            "Revisar la claridad de una consigna antes de darla",
          ],
          correct: 1,
          explanation: "Si el objetivo es aprender a resumir, que la IA resuma saltea justamente el aprendizaje buscado.",
        },
        {
          prompt: "¿Qué recomienda la guía de UNESCO sobre la edad de los estudiantes?",
          options: [
            "Que cualquier edad puede usar IA si el docente está presente",
            "Que no se use IA generativa en la escuela con menores de 13 años",
            "Que solo la usen mayores de 21",
            "No dice nada sobre la edad",
          ],
          correct: 1,
          explanation: "UNESCO sugiere 13 años como mínimo. Además hay que respetar la edad que fija cada herramienta.",
        },
      ],
    },

    // ───────────────────────── MÓDULO 2 ─────────────────────────
    {
      title: "Los datos de tus estudiantes",
      goal: "Saber qué datos de los estudiantes nunca deben entrar en una IA, cómo anonimizar un caso, cómo configurar la privacidad de las herramientas y armar el protocolo de datos de tu materia.",
      steps: [
        {
          kind: "lectura",
          title: "Lo que escribís en una IA no se queda entre vos y la pantalla",
          body: `Cuando le escribís a una IA, el texto viaja a los servidores de la empresa. Según la herramienta, el plan y tu configuración, puede guardarse durante un tiempo, ser leído por personas que revisan la calidad o usarse para entrenar modelos futuros. Por eso la regla de oro es simple: **no escribas en una IA nada sobre un estudiante que no escribirías en un cartel en la sala de profesores**.

## Qué dice la ley argentina

La Ley 25.326 de Protección de los Datos Personales define como **dato personal** cualquier información que identifique o permita identificar a una persona. Y define como **dato sensible** el que revela origen racial o étnico, opiniones políticas, convicciones religiosas, filosóficas o morales, afiliación sindical e información sobre la **salud** o la vida sexual. Nadie puede ser obligado a dar datos sensibles y su tratamiento tiene protección reforzada.

En la escuela esto incluye mucho más que el nombre:

- Nombre, documento, domicilio, foto, voz, correo y teléfono.
- Notas, informes, legajos y trabajos con nombre.
- **Diagnósticos, certificados médicos o información de salud**, como un TDAH, un TEA o un tratamiento: son datos sensibles.
- Situaciones familiares, económicas o de vulneración de derechos.

:::atencion Un informe con diagnóstico es un dato sensible
Pegar en una IA el informe de un estudiante para «que me sugiera adaptaciones» expone un dato de salud de un menor. Describí la situación sin datos que identifiquen y sin el diagnóstico textual, o usá una herramienta institucional que tu escuela haya aprobado para eso.
:::

## Anonimizar no es solo sacar el nombre

Un caso puede identificar a alguien aunque no tenga nombre: «la alumna de 3.º B que vino de Bolivia este año y vive con la abuela» se reconoce en cualquier escuela. Para anonimizar de verdad:

1. **Sacá los identificadores directos:** nombre, documento, curso exacto, escuela, localidad.
2. **Generalizá los detalles:** «una estudiante de secundaria» en lugar de «la de 3.º B».
3. **Quitá lo que no hace falta:** si para pensar la actividad no importa la situación familiar, no la pongas.
4. **No combines datos raros:** la combinación de dos o tres detalles poco comunes identifica.
5. **Releé como si fueras alguien de la escuela:** ¿podrías saber de quién se trata?

:::ejemplo Antes y después
Antes: «Martina Gómez, 3.º B, tiene TDAH diagnosticado en 2024 y no termina las evaluaciones.»
Después: «Una estudiante de secundaria tiene dificultades para sostener la atención en evaluaciones largas y suele no terminarlas.»
:::

## Cuentas personales y cuentas institucionales

Muchas instituciones contratan versiones educativas o empresariales (como Gemini con Google Workspace for Education o Copilot con Microsoft 365) que, por contrato, no usan los datos para entrenar modelos y tienen otras protecciones. Si tu institución tiene una, es la opción preferida para tareas con información de la escuela. Con una cuenta personal gratuita, revisá siempre la configuración.

## La edad mínima de cada herramienta

Cada empresa fija en sus condiciones de uso una edad mínima y, a veces, exige permiso de madres, padres o tutores. Esas condiciones cambian, así que la regla es: **antes de pedir a estudiantes que se registren en una IA, leé las condiciones vigentes** y, si son menores, informá a las familias. Si no cumplen la edad, la IA la usa el docente frente al grupo o se elige otra actividad.

:::idea El semáforo de datos
Verde: se puede escribir (temas, consignas, textos propios, material de libre uso). Amarillo: solo anonimizado (situaciones de aula, trabajos sin nombre y con permiso). Rojo: nunca (nombres con notas, diagnósticos, legajos, fotos o voces de estudiantes, situaciones de riesgo).
:::

:::pasos Revisar la configuración de privacidad
1. En **Claude**, entrá a la configuración de tu cuenta, abrí la sección de **privacidad** y fijate si está activada la opción que permite usar tus chats para mejorar los modelos. Decidí si la querés activada.
2. En **ChatGPT**, abrí la configuración, entrá a **controles de datos** y revisá la opción de mejorar el modelo para todos. Si la desactivás, tus conversaciones nuevas no se usan para entrenar.
3. En **Gemini**, abrí el menú de **actividad** de las apps de Gemini y decidí si se guarda tu actividad y por cuánto tiempo.
4. Probá el **chat temporal o incógnito** de tu herramienta, si lo tiene: esas conversaciones no quedan en tu historial.
5. Anotá en tu documento qué cambiaste en cada herramienta y la fecha.

Si no lo encontrás:
- [Guía oficial de Claude: configuración de privacidad](${CLAUDE_PRIVACIDAD}) (en inglés)
- [Guía oficial de ChatGPT: controles de datos](${CHATGPT_DATOS}) (en inglés)
- [Guía oficial de Gemini: actividad en las apps de Gemini](${GEMINI_ACTIVIDAD})
:::`,
        },
        {
          kind: "esquema",
          title: "El semáforo de datos",
          intro: "Qué se puede escribir en una IA, qué solo anonimizado y qué nunca.",
          diagram: {
            type: "capas",
            layers: [
              { title: "Verde: se puede", text: "Temas, consignas, tus propios textos, material de libre uso." },
              { title: "Amarillo: solo anonimizado", text: "Situaciones de aula y trabajos sin nombre, con permiso del autor." },
              { title: "Rojo: nunca", text: "Nombres con notas, diagnósticos, legajos, fotos, voces, situaciones de riesgo." },
              { title: "Antes de pedir que se registren", text: "Leer la edad mínima de la herramienta e informar a las familias." },
            ],
          },
        },
        {
          kind: "audiovisual",
          format: "podcast",
          title: "Podcast: los datos de los estudiantes y la IA",
          minutes: 5,
          script: [
            "Qué pasa con lo que escribimos en una IA: servidores, revisión humana y entrenamiento de modelos.",
            "Qué dice la Ley 25.326: datos personales y datos sensibles, con la salud como ejemplo central en la escuela.",
            "Por qué un informe con diagnóstico no se pega en una IA y qué hacer en su lugar.",
            "Cómo anonimizar de verdad: identificadores directos, detalles generalizados y combinaciones raras.",
            "Cuentas personales e institucionales y la edad mínima de cada herramienta.",
            "El semáforo de datos como regla práctica para toda la materia.",
          ],
        },
        {
          kind: "infografia",
          title: "Mapa del módulo",
          intro: "Lo central sobre los datos de tus estudiantes, para recorrer de un vistazo.",
          map: {
            center: "Datos de los estudiantes",
            branches: [
              { title: "Datos sensibles", items: ["Salud y diagnósticos", "Situación familiar", "Origen y creencias"] },
              { title: "Anonimizar", items: ["Sacar identificadores", "Generalizar detalles", "Evitar combinaciones raras", "Releer como alguien de la escuela"] },
              { title: "Configurar", items: ["Uso para entrenar", "Actividad guardada", "Chat temporal"] },
              { title: "Antes de usar con estudiantes", items: ["Edad mínima de la herramienta", "Aviso a las familias", "Cuenta institucional si existe"] },
            ],
          },
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "La ley argentina, la guía de UNICEF y las configuraciones de cada herramienta.",
          items: [
            {
              title: "Ley 25.326 de Protección de los Datos Personales",
              url: LEY_DATOS,
              source: "Argentina.gob.ar",
              kind: "documentación",
              note: "El texto actualizado de la ley, con las definiciones de dato personal y dato sensible.",
            },
            {
              title: "Guía sobre IA y niñez",
              url: UNICEF_IA,
              source: "UNICEF Innocenti",
              kind: "guía",
              note: "Requisitos para que la IA respete los derechos de niñas, niños y adolescentes, incluida su privacidad.",
              lang: "en",
            },
            {
              title: "Configuración de privacidad de Claude",
              url: CLAUDE_PRIVACIDAD,
              source: "Anthropic",
              kind: "documentación",
              note: "Cómo decidir si tus conversaciones se usan para mejorar los modelos.",
              lang: "en",
            },
            {
              title: "Controles de datos de ChatGPT",
              url: CHATGPT_DATOS,
              source: "OpenAI",
              kind: "documentación",
              note: "Preguntas frecuentes sobre el uso de las conversaciones y cómo desactivarlo.",
              lang: "en",
            },
          ],
        },
        {
          kind: "practica",
          title: "El protocolo de datos de tu materia",
          intro: "Segunda parte del producto final: una página con las reglas sobre datos que vas a seguir vos y que vas a pedir a tus estudiantes.",
          steps: [
            "Revisá la configuración de privacidad de las herramientas que usás, con el paso a paso del módulo.",
            "Escribí un caso real de tu aula y anonimizalo con los cinco pasos. Pedile a la IA, con el pedido de abajo, que busque datos que todavía identifiquen.",
            "Completá el semáforo de datos con ejemplos concretos de tu materia en cada color.",
            "Averiguá la edad mínima de las herramientas que podrían usar tus estudiantes y si tu institución tiene cuentas educativas.",
            "Redactá el protocolo en una página: semáforo, cómo anonimizar, configuración y qué hacer si alguien sube un dato por error.",
          ],
          prompt: `Te paso la descripción de una situación de aula que anonimicé:
"[pegá aquí el caso ya anonimizado]"
Revisala como si fueras una persona de esa escuela que conoce a todos los estudiantes.
Señalá cualquier dato o combinación de datos que todavía podría permitir identificar a alguien y proponé cómo generalizarlo.
No agregues información nueva ni supongas datos que no están.`,
          checklist: [
            "El semáforo tiene ejemplos de tu materia en los tres colores.",
            "El caso anonimizado no permite reconocer al estudiante, ni siquiera para alguien de la escuela.",
            "Revisaste la configuración de privacidad de cada herramienta que usás.",
            "El protocolo dice qué hacer si alguien sube un dato por error.",
          ],
          entrega: {
            title: "El protocolo de datos de tu materia",
            ask: "Presentá el protocolo de datos de tu materia: el semáforo con ejemplos concretos en cada color, los pasos para anonimizar con el caso que trabajaste (sin el original), la configuración de privacidad que elegiste en cada herramienta, lo que averiguaste sobre la edad mínima y las cuentas institucionales. Sumá qué hacer si alguien sube un dato por error.",
            maxWords: 450,
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Qué es un dato sensible según la Ley 25.326?", back: "El que revela origen étnico, opiniones políticas, creencias, afiliación sindical o información sobre la salud o la vida sexual." },
            { front: "¿Un diagnóstico de TDAH es un dato sensible?", back: "Sí: es información de salud. No se pega en una IA de uso general." },
            { front: "¿Alcanza con sacar el nombre para anonimizar?", back: "No. Hay que generalizar detalles y evitar combinaciones de datos que permitan reconocer a la persona." },
            { front: "¿Qué ventaja tiene una cuenta institucional?", back: "Por contrato suele excluir el uso de los datos para entrenar modelos y suma otras protecciones." },
            { front: "¿Qué hay que hacer antes de pedir que los estudiantes se registren en una IA?", back: "Leer la edad mínima en las condiciones vigentes e informar a las familias si son menores." },
          ],
        },
      ],
      bibliografia: [
        `Ley 25.326 de Protección de los Datos Personales. (2000). Boletín Oficial de la República Argentina. Texto actualizado en [${LEY_DATOS}](${LEY_DATOS})`,
        `UNICEF. (2021). *Policy guidance on AI for children* (versión 2.0). UNICEF Office of Global Insight and Policy. [${UNICEF_IA}](${UNICEF_IA})`,
        `Miao, F., & Holmes, W. (2023). *Guidance for generative AI in education and research*. UNESCO. [${UNESCO_IAG}](${UNESCO_IAG})`,
      ],
      quiz: [
        {
          prompt: "Una colega quiere pegar en ChatGPT el informe del equipo de orientación sobre un estudiante para pedir sugerencias. ¿Qué le recomendarías?",
          options: [
            "Que lo pegue, porque es para ayudar al estudiante",
            "Que describa la situación sin datos identificatorios ni el diagnóstico textual, o que use una herramienta institucional aprobada",
            "Que lo pegue pero borre solo el apellido",
            "Que le saque una foto al informe en lugar de copiarlo",
          ],
          correct: 1,
          explanation: "Un informe con diagnóstico es un dato sensible de un menor. Hay que anonimizar de verdad o usar un canal aprobado por la institución.",
        },
        {
          prompt: "¿Cuál de estas descripciones está bien anonimizada?",
          options: [
            "«Juan, de 5.º A, que repitió el año pasado»",
            "«Un estudiante de secundaria que tiene dificultades para organizar las entregas»",
            "«El hijo de la preceptora, que es el único zurdo del curso»",
            "«J. P., 5.º A, turno tarde»",
          ],
          correct: 1,
          explanation: "Las otras opciones conservan datos o combinaciones que permiten reconocer al estudiante dentro de la escuela.",
        },
        {
          prompt: "Según el semáforo de datos, ¿en qué color va una consigna de evaluación escrita por vos?",
          options: ["Rojo", "Amarillo", "Verde", "Depende del día"],
          correct: 2,
          explanation: "Es material propio sin datos de estudiantes: se puede trabajar con la IA sin problema.",
        },
        {
          prompt: "¿Qué conviene revisar en la configuración de una IA con cuenta personal?",
          options: [
            "Solo el color de la interfaz",
            "Si las conversaciones se usan para entrenar modelos y si se guarda la actividad",
            "La cantidad de idiomas disponibles",
            "Nada: todas las herramientas protegen igual los datos",
          ],
          correct: 1,
          explanation: "Cada herramienta tiene opciones de entrenamiento y de historial que conviene decidir de forma consciente.",
        },
        {
          prompt: "Querés que tus estudiantes de 12 años usen una IA para una actividad. ¿Qué es lo más adecuado?",
          options: [
            "Que se registren con la cuenta de un adulto",
            "Revisar la edad mínima de la herramienta y, si no la cumplen, usarla el docente frente al grupo o elegir otra actividad",
            "Que mientan la edad al registrarse",
            "Usarla igual porque es educativo",
          ],
          correct: 1,
          explanation: "Hay que respetar la edad mínima de cada herramienta y la sugerencia de UNESCO. El docente puede usarla frente al grupo.",
        },
      ],
    },

    // ───────────────────────── MÓDULO 3 ─────────────────────────
    {
      title: "Autoría, integridad y evaluación honesta",
      goal: "Entender por qué los detectores de IA no sirven para decidir, rediseñar una evaluación con niveles de uso de IA y pedir una declaración de uso honesta.",
      steps: [
        {
          kind: "lectura",
          title: "Evaluar en la era de la IA sin caer en la sospecha permanente",
          body: `La reacción más común frente a la IA fue buscar una herramienta que la detecte. Parece una solución simple: se pega el trabajo y el detector dice si lo escribió una persona o una máquina. El problema es que **no funcionan bien**.

## Por qué no conviene confiar en los detectores

- Un equipo de investigadores europeos probó catorce detectores, incluidos los más usados en universidades y concluyó que **ninguno era preciso ni confiable**: se equivocaban en ambos sentidos y bastaba con parafrasear un poco para engañarlos (Weber-Wulff et al., 2023).
- Un estudio de la Universidad de Stanford encontró que los detectores marcaban como «escrito por IA» **más de la mitad** de los ensayos de personas que escriben en inglés como segunda lengua, mientras acertaban casi siempre con hablantes nativos (Liang et al., 2023). Es decir: castigan a quien escribe de forma más simple.

:::atencion Un detector nunca es prueba
Acusar a un estudiante solo por el resultado de un detector es injusto y puede discriminar. Si algo te hace dudar, la respuesta es una conversación sobre el trabajo, no una sanción automática.
:::

## Mejor que detectar: diseñar

Si la IA puede hacer una tarea en segundos, la pregunta útil es qué aprendizaje queremos ver y cómo hacerlo visible. Algunas estrategias:

1. **Evaluar el proceso, no solo el producto:** borradores, versiones, notas de trabajo, el historial de un documento.
2. **Consignas situadas:** que pidan relacionar con la clase, con el barrio, con una experiencia propia o con datos que solo tiene el grupo.
3. **Una instancia oral breve:** cinco minutos para que el estudiante explique una decisión de su trabajo.
4. **Trabajo en clase:** las partes centrales se hacen en el aula, con o sin dispositivos según el objetivo.
5. **Reflexión metacognitiva:** qué hiciste, qué te costó, qué cambiarías.

## La escala de uso de IA en evaluaciones

Un grupo de investigadores propuso una escala que ayuda a decir con claridad cuánta IA se permite en cada evaluación (Perkins et al., 2024). Tiene cinco niveles:

1. **Sin IA:** la tarea se hace sin ninguna ayuda de IA (por ejemplo, en clase).
2. **IA para planificar:** se puede usar para generar ideas o planificar, pero el trabajo final es propio.
3. **IA para colaborar:** se puede usar para mejorar borradores, con revisión crítica del estudiante.
4. **IA completa:** se puede usar en toda la tarea, con el estudiante dirigiendo y evaluando lo que produce.
5. **IA para explorar:** la tarea consiste en usar la IA de forma creativa para resolver un problema nuevo.

El nivel se elige según **lo que se quiere evaluar**. Si el objetivo es que el estudiante redacte un argumento, el nivel 1 o 2. Si el objetivo es que aprenda a investigar con IA, el 4 o el 5.

:::idea El nivel va en la consigna
Escribí en cada consigna qué nivel de IA está permitido y qué tiene que declarar el estudiante. Lo que no se dice no se puede exigir.
:::

## La declaración de uso de IA

Cuando se permite la IA, conviene pedir una declaración breve al final del trabajo:

- **Qué herramienta** se usó.
- **Para qué** (ideas, organización, revisión del texto, búsqueda).
- **Un ejemplo** de pedido que se hizo.
- **Qué se cambió o se descartó** de lo que propuso la IA.

Y si se cita textualmente algo generado por la IA, se cita como cualquier fuente. El estilo APA propone mencionar a la empresa como autora y la versión de la herramienta (McAdoo, 2023).

:::prompt Modelo de declaración para estudiantes
Usé [herramienta] para [para qué]. Un pedido que hice fue: «[pedido]». De lo que propuso, usé [qué] y descarté [qué], porque [motivo]. El resto del trabajo es de mi autoría.
:::

## El docente también declara

La misma regla vale para el docente: si usaste IA para generar preguntas, escribir devoluciones o corregir, decilo. La confianza se construye en los dos sentidos.

:::pasos Ver cómo se escribió un trabajo con el historial de versiones
1. Pedí a tus estudiantes que escriban el trabajo en un **documento de Google** compartido con vos como editor.
2. Abrí el documento y entrá al menú **Archivo**.
3. Elegí **Historial de versiones** y después **Ver historial de versiones**.
4. Recorré las versiones de la columna de la derecha: vas a ver cómo creció el texto, en qué días y con qué cambios.
5. Usá lo que ves para conversar con el estudiante sobre su proceso, no como prueba de culpa: pegar un texto armado de una vez puede tener muchas explicaciones.

Si no lo encontrás:
- [Guía oficial de Documentos de Google: historial de versiones](${DOCS_VERSIONES})
- Para ver versiones anteriores necesitás permiso de edición en el documento.
:::`,
        },
        {
          kind: "presentacion",
          title: "Evaluar con IA en el aula, paso a paso",
          intro: "Un recorrido visual por lo que leíste: de la sospecha al diseño.",
          slides: [
            { tipo: "portada", titulo: "Autoría y evaluación honesta", bajada: "Módulo 3 · IA responsable en la docencia" },
            {
              tipo: "comparacion",
              titulo: "Detectar o diseñar",
              izq: { titulo: "Detector de IA", items: ["Se equivoca en ambos sentidos", "Castiga a quien escribe simple", "Genera sospecha"] },
              der: { titulo: "Evaluación bien diseñada", items: ["Hace visible el proceso", "Pide lo propio y lo situado", "Genera confianza"] },
            },
            {
              tipo: "lista",
              titulo: "Los cinco niveles de uso de IA",
              items: ["1. Sin IA", "2. IA para planificar", "3. IA para colaborar", "4. IA completa", "5. IA para explorar"],
              nota: "El nivel se elige según lo que se quiere evaluar.",
            },
            {
              tipo: "tarjetas",
              titulo: "Cinco formas de hacer visible el aprendizaje",
              tarjetas: [
                { icono: "📝", titulo: "Proceso", texto: "Borradores, versiones y notas" },
                { icono: "📍", titulo: "Situado", texto: "Relacionar con la clase y el entorno" },
                { icono: "🗣️", titulo: "Oral breve", texto: "Explicar una decisión en cinco minutos" },
                { icono: "🔁", titulo: "Reflexión", texto: "Qué hice, qué me costó, qué cambiaría" },
              ],
              nota: "Y las partes centrales, en clase.",
            },
            {
              tipo: "pedido",
              titulo: "Una declaración de uso completa",
              fragmentos: [
                { texto: "Usé Gemini", etiqueta: "Herramienta" },
                { texto: "para ordenar las ideas del informe.", etiqueta: "Para qué" },
                { texto: "Le pedí: «¿En qué orden presentarías estos cuatro hallazgos?».", etiqueta: "Pedido" },
                { texto: "Usé su orden pero descarté la conclusión, porque no coincidía con mis datos.", etiqueta: "Qué cambié" },
              ],
            },
            {
              tipo: "pantalla",
              titulo: "Ante una duda, una conversación",
              encabezado: "Devolución docente",
              pregunta: "Un trabajo tiene un estilo muy distinto al habitual del estudiante. ¿Qué hacés?",
              opciones: ["Lo paso por un detector y pongo un 1", "Lo invito a contarme cómo lo hizo y a explicar una parte", "Lo ignoro"],
              elegida: 1,
              devolucion: "La conversación sobre el proceso es justa y además enseña. El detector no prueba nada.",
            },
            { tipo: "cierre", frase: "Lo que no se dice en la consigna no se puede exigir.", bajada: "Seguí con el esquema del módulo." },
          ],
        },
        {
          kind: "esquema",
          title: "Rediseñar una evaluación en cuatro pasos",
          intro: "De la consigna actual a una evaluación que sigue midiendo aprendizaje con IA en el mundo.",
          diagram: {
            type: "proceso",
            steps: [
              { title: "Objetivo", text: "¿Qué aprendizaje quiero ver en esta evaluación?" },
              { title: "Prueba de la consigna", text: "¿La IA la resuelve sola? ¿Qué partes sí y cuáles no?" },
              { title: "Nivel de IA", text: "Del 1 al 5, según el objetivo. Escrito en la consigna." },
              { title: "Evidencia del proceso", text: "Versiones, oral breve, reflexión o declaración de uso." },
            ],
          },
        },
        {
          kind: "audiovisual",
          format: "video",
          title: "Video: evaluar sin detectores y con reglas claras",
          minutes: 5,
          script: [
            "Bienvenida al módulo 3: la evaluación es donde más se siente la llegada de la IA.",
            "Qué mostraron las investigaciones sobre detectores: errores en ambos sentidos y sesgo contra quienes escriben en una segunda lengua.",
            "Por qué un detector nunca es prueba y qué hacer frente a una duda: conversar sobre el proceso.",
            "Cinco estrategias para hacer visible el aprendizaje: proceso, consignas situadas, oral breve, trabajo en clase y reflexión.",
            "La escala de cinco niveles de uso de IA y cómo elegir el nivel según el objetivo.",
            "La declaración de uso de IA para estudiantes y para docentes y cómo se cita la IA en APA.",
          ],
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Las investigaciones sobre detectores y la escala de niveles de uso de IA.",
          items: [
            {
              title: "Prueba de detectores de texto generado por IA",
              url: WEBER_WULFF,
              source: "International Journal for Educational Integrity",
              kind: "investigación",
              note: "Catorce detectores puestos a prueba: ninguno resultó preciso ni confiable.",
              lang: "en",
            },
            {
              title: "Los detectores de IA discriminan a quienes escriben en una segunda lengua",
              url: LIANG,
              source: "Patterns",
              kind: "investigación",
              note: "Más de la mitad de los ensayos de hablantes no nativos fueron marcados como escritos por IA.",
              lang: "en",
            },
            {
              title: "La escala de uso de IA en evaluaciones",
              url: AIAS,
              source: "Journal of University Teaching and Learning Practice",
              kind: "artículo",
              note: "Los cinco niveles, con ejemplos de consignas para cada uno.",
              lang: "en",
            },
            {
              title: "Cómo citar ChatGPT y otras IA en APA",
              url: APA_CHATGPT,
              source: "APA Style",
              kind: "guía",
              note: "El formato de referencia para textos generados por IA.",
              lang: "en",
            },
          ],
        },
        {
          kind: "practica",
          title: "Una evaluación rediseñada",
          intro: "Tercera parte del producto final: una evaluación real de tu materia, rediseñada con nivel de IA y evidencia del proceso.",
          steps: [
            "Elegí una consigna de evaluación que uses habitualmente.",
            "Probala en una IA tal como está: ¿la resuelve sola? Anotá qué partes resuelve bien y cuáles no.",
            "Definí el objetivo de la evaluación y elegí el nivel de IA que corresponde.",
            "Reescribí la consigna con el pedido de abajo como punto de partida: nivel de IA, evidencia del proceso y declaración de uso si corresponde.",
            "Revisá que lo central del aprendizaje quede a la vista y que la consigna sea justa para quien no tiene acceso a la IA fuera del aula.",
          ],
          prompt: `Soy docente de [materia] en [nivel]. Esta es una consigna de evaluación que uso:
"[pegá la consigna]"
El objetivo de aprendizaje es: [objetivo].
Quiero que el uso de IA permitido sea de nivel [1 a 5] en esta escala: 1 sin IA, 2 IA para planificar, 3 IA para colaborar, 4 IA completa, 5 IA para explorar.
Proponé una versión rediseñada que haga visible el proceso del estudiante (por ejemplo, borradores, una instancia oral breve o una reflexión) y que diga con claridad qué está permitido.
No agregues tareas que alarguen mucho la evaluación. Explicá en dos líneas cada cambio.`,
          checklist: [
            "Probaste la consigna original en una IA y anotaste el resultado.",
            "El nivel de IA está escrito en la consigna y coincide con el objetivo.",
            "Hay al menos una evidencia del proceso, no solo el producto final.",
            "La consigna es justa para quien no tiene IA fuera del aula.",
          ],
          entrega: {
            title: "Una evaluación rediseñada",
            ask: "Presentá la evaluación rediseñada: la consigna original, qué pasó al probarla en una IA, el objetivo de aprendizaje, el nivel de IA elegido y por qué, la consigna nueva completa (con la evidencia del proceso y la declaración de uso si corresponde) y cómo vas a actuar si tenés dudas sobre la autoría de un trabajo.",
            maxWords: 500,
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Por qué no conviene usar detectores de IA para sancionar?", back: "Porque se equivocan en ambos sentidos, se engañan con facilidad y marcan más a quienes escriben en una segunda lengua." },
            { front: "¿Cuáles son los cinco niveles de uso de IA?", back: "Sin IA, IA para planificar, IA para colaborar, IA completa e IA para explorar." },
            { front: "¿Cómo se elige el nivel de IA de una evaluación?", back: "Según lo que se quiere evaluar: si el objetivo es redactar, menos IA. Si es investigar con IA, más." },
            { front: "¿Qué tiene una declaración de uso de IA?", back: "Herramienta, para qué se usó, un ejemplo de pedido y qué se cambió o descartó." },
            { front: "¿Qué hacer ante la duda sobre la autoría de un trabajo?", back: "Conversar con el estudiante sobre su proceso y pedirle que explique una parte." },
          ],
        },
      ],
      bibliografia: [
        `Liang, W., Yuksekgonul, M., Mao, Y., Wu, E., & Zou, J. (2023). GPT detectors are biased against non-native English writers. *Patterns, 4*(7), 100779. [${LIANG}](${LIANG})`,
        `McAdoo, T. (2023, 7 de abril). *How to cite ChatGPT*. APA Style Blog. [${APA_CHATGPT}](${APA_CHATGPT})`,
        `Perkins, M., Furze, L., Roe, J., & MacVaugh, J. (2024). The Artificial Intelligence Assessment Scale (AIAS): A framework for ethical integration of generative AI in educational assessment. *Journal of University Teaching and Learning Practice, 21*(6). [${AIAS}](${AIAS})`,
        `Weber-Wulff, D., Anohina-Naumeca, A., Bjelobaba, S., Foltýnek, T., Guerrero-Dib, J., Popoola, O., Šigut, P., & Waddington, L. (2023). Testing of detection tools for AI-generated text. *International Journal for Educational Integrity, 19*, 26. [${WEBER_WULFF}](${WEBER_WULFF})`,
      ],
      quiz: [
        {
          prompt: "Un detector marca un trabajo como «90 % escrito por IA». ¿Qué es lo más adecuado?",
          options: [
            "Poner la nota mínima, porque el detector lo confirma",
            "Tomarlo como una señal débil y conversar con el estudiante sobre cómo hizo el trabajo",
            "Pasarlo por otro detector hasta que coincidan",
            "Denunciarlo a la dirección sin hablar con el estudiante",
          ],
          correct: 1,
          explanation: "Los detectores no son confiables y pueden discriminar. Lo justo es una conversación sobre el proceso.",
        },
        {
          prompt: "¿Qué encontró el estudio de Liang y su equipo?",
          options: [
            "Que los detectores aciertan siempre",
            "Que los detectores marcan como IA más de la mitad de los textos de quienes escriben en una segunda lengua",
            "Que la IA escribe peor que los estudiantes",
            "Que los detectores solo funcionan en español",
          ],
          correct: 1,
          explanation: "Los detectores penalizan la escritura más simple, típica de quien escribe en una lengua que no es la suya.",
        },
        {
          prompt: "El objetivo de una evaluación es que el estudiante redacte un argumento propio. ¿Qué nivel de IA es más coherente?",
          options: ["Nivel 5: IA para explorar", "Nivel 4: IA completa", "Nivel 1 o 2: sin IA o solo para planificar", "No importa el nivel"],
          correct: 2,
          explanation: "Si lo que se evalúa es la redacción del argumento, la IA no debería escribirlo.",
        },
        {
          prompt: "¿Cuál de estas estrategias hace visible el proceso del estudiante?",
          options: [
            "Pedir solo el trabajo final impreso",
            "Pedir borradores y una explicación oral breve de una decisión",
            "Aumentar la cantidad de páginas",
            "Prohibir los dispositivos en todas las clases",
          ],
          correct: 1,
          explanation: "Los borradores y la instancia oral muestran cómo pensó y decidió el estudiante.",
        },
        {
          prompt: "¿Qué debería incluir una declaración de uso de IA?",
          options: [
            "Solo el nombre de la herramienta",
            "La herramienta, para qué se usó, un ejemplo de pedido y qué se cambió o descartó",
            "Una captura de pantalla de cada conversación",
            "Una promesa de no volver a usar IA",
          ],
          correct: 1,
          explanation: "Esos cuatro elementos muestran cómo se usó la IA y qué aportó el estudiante.",
        },
      ],
    },

    // ───────────────────────── MÓDULO 4 ─────────────────────────
    {
      title: "El acuerdo de uso de IA de tu materia",
      goal: "Escribir, comunicar y revisar el acuerdo de uso de IA de tu materia, con niveles por actividad, reglas de datos y un camino claro frente a los problemas.",
      steps: [
        {
          kind: "lectura",
          title: "Del «está prohibido» al acuerdo claro",
          body: `Muchos estudiantes usan IA sin saber si está permitido, porque nadie se lo dijo. Otros la evitan por miedo a ser acusados aunque podría ayudarlos. Un **acuerdo de uso de IA** resuelve las dos cosas: dice qué se puede, qué no y por qué, para cada tipo de actividad de la materia.

## Qué tiene un buen acuerdo

1. **Para qué sirve:** una o dos frases sobre por qué la materia tiene reglas de IA (aprender, ser justos, cuidar los datos).
2. **Niveles por actividad:** una tabla con las actividades habituales y el nivel de IA permitido en cada una (los cinco niveles del módulo 3).
3. **Declaración de uso:** cuándo hay que declarar y cómo (con el modelo del módulo 3).
4. **Datos:** el semáforo del módulo 2, en versión para estudiantes.
5. **Herramientas y acceso:** qué herramientas se pueden usar, la edad mínima y qué pasa si alguien no tiene acceso fuera del aula.
6. **Qué pasa si no se cumple:** primero una conversación, la posibilidad de rehacer la tarea y recién después otras medidas, de acuerdo con las normas de convivencia o el reglamento académico de la institución.
7. **Qué hace el docente:** para qué usa IA el docente y cómo lo declara.
8. **Revisión:** cuándo se revisa el acuerdo (por ejemplo, a mitad de año).

:::ejemplo Una tabla de niveles por actividad
Ejercicios de práctica en casa: nivel 3 (IA para colaborar, con declaración).
Trabajo práctico de investigación: nivel 4 (IA completa, con declaración y defensa oral breve).
Evaluación escrita en clase: nivel 1 (sin IA).
Proyecto final creativo: nivel 5 (IA para explorar).
:::

## Construirlo con los estudiantes

Un acuerdo impuesto se cumple menos que uno conversado. Una forma simple:

1. Presentá el borrador y explicá el motivo de cada regla.
2. Preguntá: ¿qué usos de IA les sirven para aprender? ¿Cuáles les hacen aprender menos?
3. Ajustá lo que tenga sentido y dejá firme lo que no se negocia (como los datos o las evaluaciones sin IA).
4. Dejalo publicado donde se vea: el aula virtual, la primera página de la carpeta, el grupo de la materia.

## Comunicarlo a las familias y a la institución

En el nivel inicial, primario y secundario, las familias tienen que saber qué herramientas se usan y para qué, sobre todo si los estudiantes se registran en alguna. Un mensaje breve alcanza: qué herramienta, para qué actividad, qué datos se cuidan y a quién consultar. Si tu institución tiene una política de IA, el acuerdo de la materia tiene que ser coherente con ella. Si no la tiene, tu acuerdo puede ser un buen punto de partida para proponerla.

:::idea Equidad: nadie pierde por no tener IA en casa
Si una tarea permite IA, tiene que poder hacerse bien sin ella o con el acceso que da la escuela. Lo contrario premia a quien tiene mejor conexión o un plan pago.
:::

## Cuando aparece un problema

- **Uso no declarado:** conversación privada, pregunta abierta («contame cómo lo hiciste»), oportunidad de rehacer o defender oralmente el trabajo.
- **Un dato subido por error:** borrar la conversación, revisar la configuración, avisar a quien corresponda según el protocolo de la institución y aprovecharlo para enseñar.
- **Contenido inapropiado o dañino generado por la IA:** no difundirlo, conversarlo con el grupo y, si afecta a alguien, seguir los protocolos de convivencia.

:::atencion Las imágenes y voces falsas de compañeros
Crear imágenes, audios o videos falsos de otra persona con IA puede dañarla gravemente. El acuerdo tiene que decir con claridad que está prohibido y que se aborda con los protocolos de convivencia de la institución.
:::

## Revisarlo con el uso

Las herramientas cambian rápido y el acuerdo también. A mitad de año, preguntá a tus estudiantes qué les sirvió, qué reglas no se entendieron y qué usos nuevos aparecieron. Con eso se ajusta.

:::pasos Armar el acuerdo como documento de una página con IA
1. Abrí **Gemini** y activá **Canvas**, o abrí **Claude** (que arma documentos como artefactos).
2. Pegá el pedido de la práctica de este módulo con tus datos: materia, nivel, actividades, niveles elegidos y protocolo de datos.
3. Pedí que lo organice en una página, con la tabla de niveles por actividad y un lenguaje claro para estudiantes de tu nivel.
4. Revisá cada regla: que diga lo que decidiste, que no invente normas de tu institución y que esté escrita con tus palabras.
5. Copiá el texto final en un documento de tu institución o exportalo y publicalo donde tus estudiantes lo vean.

Si no lo encontrás:
- [Guía oficial de Gemini: Canvas](${GEMINI_CANVAS})
- [Guía oficial de Claude: artefactos](${CLAUDE_ARTEFACTOS}) (en inglés)
- También podés escribirlo directamente en un documento: la IA es una ayuda, no un requisito.
:::`,
        },
        {
          kind: "esquema",
          title: "Las ocho partes del acuerdo",
          intro: "Una lista para revisar que el acuerdo de tu materia esté completo.",
          diagram: {
            type: "proceso",
            steps: [
              { title: "Para qué", text: "Por qué la materia tiene reglas de IA." },
              { title: "Niveles por actividad", text: "Tabla con el nivel de IA de cada actividad." },
              { title: "Declaración", text: "Cuándo y cómo declarar el uso." },
              { title: "Datos", text: "El semáforo en versión para estudiantes." },
              { title: "Acceso y equidad", text: "Herramientas, edad mínima y alternativas sin IA." },
              { title: "Problemas y revisión", text: "Primero conversar. Qué hace el docente. Cuándo se revisa." },
            ],
          },
        },
        {
          kind: "audiovisual",
          format: "podcast",
          title: "Podcast: cómo escribir un acuerdo de IA que funcione",
          minutes: 5,
          script: [
            "Por qué hace falta un acuerdo: estudiantes que usan IA sin saber si pueden y otros que la evitan por miedo.",
            "Las ocho partes de un buen acuerdo, con la tabla de niveles por actividad como centro.",
            "Cómo construirlo con los estudiantes y qué queda fuera de la negociación.",
            "Comunicarlo a las familias y alinearlo con la política de la institución.",
            "Qué hacer frente a los problemas: uso no declarado, datos subidos por error, imágenes o voces falsas de compañeros.",
            "Por qué la equidad importa: nadie pierde por no tener IA en casa. Y la revisión a mitad de año.",
          ],
        },
        {
          kind: "infografia",
          title: "Mapa del módulo",
          intro: "Lo central del acuerdo de uso de IA, para recorrer de un vistazo.",
          map: {
            center: "Acuerdo de uso de IA",
            branches: [
              { title: "Contenido", items: ["Niveles por actividad", "Declaración de uso", "Semáforo de datos", "Qué hace el docente"] },
              { title: "Construcción", items: ["Borrador con motivos", "Conversación con estudiantes", "Lo que no se negocia"] },
              { title: "Comunicación", items: ["Publicado a la vista", "Mensaje a las familias", "Coherente con la institución"] },
              { title: "Problemas", items: ["Primero conversar", "Datos subidos por error", "Imágenes y voces falsas"] },
            ],
          },
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Marcos para pensar políticas de IA y herramientas para escribir el acuerdo.",
          items: [
            {
              title: "Guía para el uso de IA generativa en educación e investigación",
              url: UNESCO_IAG,
              source: "UNESCO",
              kind: "guía",
              note: "Pasos para que las instituciones regulen y validen el uso de IA generativa.",
            },
            {
              title: "La escala de uso de IA en evaluaciones",
              url: AIAS,
              source: "Journal of University Teaching and Learning Practice",
              kind: "artículo",
              note: "La base de la tabla de niveles por actividad.",
              lang: "en",
            },
            {
              title: "IA y equidad en educación",
              url: OCDE_EQUIDAD,
              source: "OCDE",
              kind: "investigación",
              note: "Cómo evitar que la IA amplíe las desigualdades entre estudiantes.",
              lang: "en",
            },
            {
              title: "Canvas en Gemini",
              url: GEMINI_CANVAS,
              source: "Google",
              kind: "documentación",
              note: "Para redactar y editar el acuerdo como documento.",
            },
          ],
        },
        {
          kind: "practica",
          title: "El acuerdo de uso de IA de tu materia",
          intro: "Cuarta parte del producto final: el acuerdo completo, listo para compartir con tus estudiantes.",
          steps: [
            "Listá las actividades habituales de tu materia y asigná a cada una un nivel de IA.",
            "Retomá el protocolo de datos del módulo 2 y la evaluación rediseñada del módulo 3.",
            "Usá el pedido de abajo para armar un primer borrador de una página con las ocho partes.",
            "Revisá el borrador: que diga lo que vos decidiste, en tu voz y sin inventar normas de tu institución.",
            "Escribí el mensaje breve para las familias o para la coordinación, según tu nivel.",
          ],
          prompt: `Ayudame a redactar el acuerdo de uso de IA de mi materia.
Materia y nivel: [materia, nivel, edad de los estudiantes].
Actividades y nivel de IA (1 sin IA, 2 planificar, 3 colaborar, 4 completa, 5 explorar):
- [actividad]: nivel [n]
- [actividad]: nivel [n]
Reglas de datos: [resumen de tu semáforo].
Herramientas permitidas: [herramientas].
Escribilo en una página, en lenguaje claro para estudiantes de ese nivel, con estas partes: para qué, tabla de niveles por actividad, cómo declarar el uso, datos, acceso y equidad, qué pasa si no se cumple (primero una conversación), qué hace el docente y cuándo se revisa.
No inventes normas de mi institución ni sanciones que no mencioné.`,
          checklist: [
            "El acuerdo tiene las ocho partes y entra en una página.",
            "Cada actividad habitual de la materia tiene su nivel de IA.",
            "Dice qué pasa si alguien no tiene acceso a la IA fuera del aula.",
            "Frente a un problema, lo primero es una conversación.",
            "Hay un mensaje para las familias o la coordinación.",
          ],
          entrega: {
            title: "El acuerdo de uso de IA de tu materia",
            ask: "Presentá el acuerdo de uso de IA de tu materia con sus ocho partes: para qué, la tabla de niveles por actividad, la declaración de uso, las reglas de datos, el acceso y la equidad, qué pasa si no se cumple, qué hace el docente y cuándo se revisa. Sumá el mensaje breve para las familias o la coordinación y contá cómo pensás presentarlo a tus estudiantes.",
            maxWords: 600,
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Qué resuelve un acuerdo de uso de IA?", back: "Dice qué se puede y qué no en cada actividad, para que nadie use IA sin saber ni la evite por miedo." },
            { front: "¿Cuál es el centro del acuerdo?", back: "La tabla con el nivel de IA permitido en cada actividad de la materia." },
            { front: "¿Qué no se negocia con los estudiantes?", back: "Las reglas de datos y las evaluaciones que deben hacerse sin IA." },
            { front: "¿Qué hacer primero ante un uso no declarado?", back: "Una conversación privada sobre el proceso y la posibilidad de rehacer o defender el trabajo." },
            { front: "¿Por qué el acuerdo tiene que pensar en la equidad?", back: "Porque una tarea con IA no puede premiar a quien tiene mejor conexión o un plan pago." },
          ],
        },
      ],
      bibliografia: [
        `Miao, F., & Holmes, W. (2023). *Guidance for generative AI in education and research*. UNESCO. [${UNESCO_IAG}](${UNESCO_IAG})`,
        `Perkins, M., Furze, L., Roe, J., & MacVaugh, J. (2024). The Artificial Intelligence Assessment Scale (AIAS): A framework for ethical integration of generative AI in educational assessment. *Journal of University Teaching and Learning Practice, 21*(6). [${AIAS}](${AIAS})`,
        `Varsik, S., & Vosberg, L. (2024). *The potential impact of artificial intelligence on equity and inclusion in education* (OECD Artificial Intelligence Papers, N.º 23). OECD Publishing. [${OCDE_EQUIDAD}](${OCDE_EQUIDAD})`,
      ],
      quiz: [
        {
          prompt: "¿Cuál es la parte central de un acuerdo de uso de IA?",
          options: [
            "La lista de sanciones",
            "La tabla con el nivel de IA permitido en cada actividad",
            "El logo de la institución",
            "La historia de la IA",
          ],
          correct: 1,
          explanation: "La tabla de niveles por actividad es lo que permite que cada estudiante sepa qué hacer en cada caso.",
        },
        {
          prompt: "Un estudiante no tiene conexión en su casa y la tarea permite IA. ¿Qué debería prever el acuerdo?",
          options: [
            "Que se arregle como pueda",
            "Que la tarea pueda hacerse bien sin IA o con el acceso que da la escuela",
            "Que pierda puntos",
            "Que la haga un compañero por él",
          ],
          correct: 1,
          explanation: "Una tarea con IA no puede premiar el acceso: tiene que haber un camino equivalente.",
        },
        {
          prompt: "¿Qué conviene hacer al construir el acuerdo con los estudiantes?",
          options: [
            "Negociar todo, incluidas las reglas de datos",
            "Explicar los motivos, escuchar sus usos y ajustar lo razonable, dejando firme lo que no se negocia",
            "No mostrarles el borrador",
            "Copiar el acuerdo de otra institución sin cambios",
          ],
          correct: 1,
          explanation: "Un acuerdo conversado se cumple más, pero hay reglas (como los datos) que no dependen de una votación.",
        },
        {
          prompt: "Un estudiante crea con IA un audio falso de un compañero. ¿Cómo debería abordarlo el acuerdo?",
          options: [
            "Como una broma sin importancia",
            "Como una conducta prohibida que se aborda con los protocolos de convivencia de la institución",
            "Pidiendo que lo borre y nada más",
            "No le corresponde a la materia",
          ],
          correct: 1,
          explanation: "Las imágenes y voces falsas de otras personas pueden dañar gravemente: el acuerdo lo prohíbe y remite a los protocolos.",
        },
        {
          prompt: "¿Por qué conviene revisar el acuerdo a mitad de año?",
          options: [
            "Porque la ley lo exige",
            "Porque las herramientas y los usos cambian y conviene ajustar lo que no se entendió o no funcionó",
            "Para cambiar las notas",
            "No conviene: un acuerdo no se toca",
          ],
          correct: 1,
          explanation: "La revisión periódica mantiene el acuerdo útil frente a herramientas y usos que cambian rápido.",
        },
      ],
    },
  ],
  deliverable: {
    title: "Acuerdo de uso de IA de tu materia, con protocolo de datos y una evaluación rediseñada",
    description:
      "Un acuerdo de uso de IA listo para compartir con tus estudiantes, apoyado en un mapa de riesgos de tu materia, un protocolo para cuidar los datos de los estudiantes y una evaluación rediseñada con nivel de IA y evidencia del proceso.",
    steps: [
      "El mapa de riesgos de tu materia, con las cuatro preguntas (módulo 1).",
      "El protocolo de datos con el semáforo y un caso anonimizado (módulo 2).",
      "Una evaluación rediseñada con nivel de IA y evidencia del proceso (módulo 3).",
      "El acuerdo de uso de IA con sus ocho partes y el mensaje para las familias o la coordinación (módulo 4).",
      "Un texto de integración con lo que aprendiste y cómo vas a sostener el acuerdo.",
    ],
    criteria: [
      "Los usos de IA analizados son reales y de tu materia.",
      "El protocolo protege los datos sensibles y anonimiza de verdad.",
      "La evaluación tiene un nivel de IA coherente con su objetivo y no depende de detectores.",
      "El acuerdo es claro, completo y prevé la equidad en el acceso.",
      "Frente a los problemas, el camino empieza por una conversación.",
    ],
    integracion: {
      ask: "Contá cómo cambió tu forma de pensar la IA en tu materia después de este curso. Explicá qué parte te resultó más difícil de decidir (los riesgos, los datos, la evaluación o el acuerdo), qué reacción esperás de tus estudiantes y cómo vas a revisar el acuerdo con el uso.",
      maxWords: 300,
    },
  },
  final: [
    {
      prompt: "¿Por qué una IA generativa puede dar información falsa con total seguridad?",
      options: [
        "Porque está programada para mentir",
        "Porque genera el texto más probable a partir de patrones, sin verificar en una fuente",
        "Porque se conecta a páginas falsas",
        "No puede: siempre verifica lo que dice",
      ],
      correct: 1,
      explanation: "Los modelos de lenguaje predicen texto. La fluidez no garantiza que el contenido sea verdadero.",
    },
    {
      prompt: "¿Cuál de estos datos es sensible según la Ley 25.326?",
      options: ["El nombre de la materia", "El diagnóstico de salud de un estudiante", "La fecha de un examen", "El tema de una clase"],
      correct: 1,
      explanation: "La información sobre la salud está definida expresamente como dato sensible.",
    },
    {
      prompt: "¿Qué es anonimizar de verdad un caso de aula?",
      options: [
        "Cambiar el nombre por las iniciales",
        "Sacar identificadores, generalizar detalles y evitar combinaciones que permitan reconocer a la persona",
        "Escribirlo en otro idioma",
        "Borrar solo el apellido",
      ],
      correct: 1,
      explanation: "Las iniciales o el curso exacto permiten reconocer al estudiante. Hay que generalizar.",
    },
    {
      prompt: "¿Qué mostraron las investigaciones sobre los detectores de IA?",
      options: [
        "Que son precisos y confiables",
        "Que se equivocan en ambos sentidos y marcan más a quienes escriben en una segunda lengua",
        "Que solo fallan con textos cortos",
        "Que detectan cualquier IA sin error",
      ],
      correct: 1,
      explanation: "Los estudios de Weber-Wulff y de Liang coinciden: no sirven para decidir y pueden discriminar.",
    },
    {
      prompt: "En la escala de uso de IA, ¿qué significa el nivel 2?",
      options: ["Sin IA", "IA para planificar o generar ideas, con trabajo final propio", "IA completa", "IA para explorar"],
      correct: 1,
      explanation: "En el nivel 2 la IA ayuda a planificar, pero el producto final es del estudiante.",
    },
    {
      prompt: "Según la Comisión Europea, ¿cuáles son las cuatro consideraciones éticas?",
      options: [
        "Velocidad, costo, precisión y estética",
        "Agencia humana, equidad, dignidad y una razón justificada",
        "Privacidad, seguridad, rapidez y diversión",
        "Ninguna: no publicó pautas",
      ],
      correct: 1,
      explanation: "Son las cuatro preguntas que proponen las pautas europeas para docentes.",
    },
    {
      prompt: "¿Qué recomienda UNESCO sobre la edad mínima para usar IA generativa en la escuela?",
      options: ["8 años", "13 años", "18 años", "No hay recomendación"],
      correct: 1,
      explanation: "UNESCO sugiere 13 años. Además hay que respetar la edad que fija cada herramienta.",
    },
    {
      prompt: "¿Qué estrategia ayuda más a evaluar aprendizaje real con IA disponible?",
      options: [
        "Usar un detector en todos los trabajos",
        "Hacer visible el proceso con borradores, consignas situadas o una instancia oral breve",
        "Prohibir la IA sin explicar por qué",
        "Pedir trabajos más largos",
      ],
      correct: 1,
      explanation: "El diseño de la evaluación hace visible el aprendizaje sin depender de herramientas poco confiables.",
    },
    {
      prompt: "En un acuerdo de uso de IA, ¿qué pasa con quien no tiene acceso a la IA fuera del aula?",
      options: [
        "Queda en desventaja",
        "Tiene que poder hacer la tarea bien sin IA o con el acceso de la escuela",
        "No hace la tarea",
        "Recibe la nota mínima",
      ],
      correct: 1,
      explanation: "El acuerdo cuida la equidad: el acceso no puede definir la nota.",
    },
    {
      prompt: "¿Qué debería hacer el docente que usa IA para escribir devoluciones?",
      options: [
        "Ocultarlo",
        "Declararlo, como pide a sus estudiantes y revisar cada devolución",
        "Usarla sin revisar para ahorrar tiempo",
        "Dejar de dar devoluciones",
      ],
      correct: 1,
      explanation: "La transparencia vale en los dos sentidos y el docente sigue siendo responsable de lo que entrega.",
    },
  ],
};

export default curso;
