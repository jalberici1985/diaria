import type { CourseContent } from "./types";

const ITU_2024 = "https://www.itu.int/itu-d/reports/statistics/facts-figures-2024";
const LYTHREATIS = "https://doi.org/10.1016/j.techfore.2021.121359";
const UNESCO_GEM = "https://unesdoc.unesco.org/ark:/48223/pf0000385723";
const OCDE_EQUIDAD = "https://doi.org/10.1787/15df715b-en";
const WCAG = "https://www.w3.org/TR/WCAG22/";
const UNESCO_ESTUDIANTES = "https://doi.org/10.54675/JKJB9835";
const UNESCO_IAG = "https://unesdoc.unesco.org/ark:/48223/pf0000386693";
const KOLIBRI = "https://learningequality.org/kolibri/";
const SLIDES_SUBTITULOS = "https://support.google.com/docs/answer/9109474?hl=es-419";
const MS_ALT = "https://support.microsoft.com/es-es/Accessibility/office-accessibility/everything-you-need-to-know-to-write-effective-alt-text";
const FORMS_AYUDA = "https://support.google.com/docs/answer/6281888?hl=es-419";
const NOTEBOOK_AUDIO = "https://support.google.com/notebooklm/answer/16212820?hl=es-419";
const GEMINI_AYUDA = "https://support.google.com/gemini?hl=es-419";
const GEMINI_CANVAS = "https://support.google.com/gemini/answer/16047321?hl=es-419";
const CLAUDE_ARTEFACTOS = "https://support.claude.com/en/articles/9487310-what-are-artifacts-and-how-do-i-use-them";

const curso: CourseContent = {
  slug: "brecha-digital-ia",
  welcome:
    "La IA puede ser una gran aliada para enseñar, pero también puede dejar a muchos estudiantes afuera: los que no tienen computadora, los que comparten un celular con toda la familia, los que se quedan sin datos a mitad de mes, los que tienen una discapacidad y encuentran materiales inaccesibles o los que nunca aprendieron a usar estas herramientas con criterio. Eso es la brecha digital y no es solo de conexión. En este curso vas a diagnosticar la situación real de tu grupo, diseñar materiales y actividades que funcionen con un celular y poca conexión, hacer accesibles tus materiales digitales y enseñar a usar la IA con criterio a todos tus estudiantes. Al final vas a tener un plan de inclusión digital para tu curso, pensado para que la tecnología sume y no reste.",
  outcomes: [
    "Reconocer los tres niveles de la brecha digital (acceso, habilidades y resultados) y sus nuevas formas con la IA.",
    "Diagnosticar con una encuesta breve el acceso, los dispositivos y las habilidades digitales de tu grupo.",
    "Diseñar materiales y actividades que funcionen con celular, poca conexión o sin conexión.",
    "Hacer accesibles tus materiales digitales: texto alternativo, subtítulos, contraste y estructura.",
    "Planificar la alfabetización en IA de todo el grupo y armar un plan de inclusión digital para tu curso.",
  ],
  herramientas: [
    { name: "Formularios de Google", url: "https://forms.google.com", note: "Para la encuesta de diagnóstico del grupo. Gratis con cuenta de Google." },
    { name: "Claude", url: "https://claude.ai", note: "Para analizar el diagnóstico, adaptar materiales y escribir textos alternativos. Plan gratuito con límite diario." },
    { name: "Gemini", url: "https://gemini.google.com", note: "Alternativa gratuita con cuenta de Google. Canvas para armar materiales livianos." },
    { name: "Gemini Notebook", url: "https://notebooklm.google.com", note: "Ex NotebookLM: resúmenes en audio descargables para escuchar sin conexión. Gratis." },
    { name: "Kolibri", url: KOLIBRI, note: "Plataforma gratuita y de código abierto para usar contenidos educativos sin conexión a internet." },
  ],
  primerosPasos: `:::pasos Preparar el diagnóstico de tu grupo
1. Elegí **un curso o grupo** con el que trabajes este año. Todo el curso gira alrededor de ese grupo.
2. Anotá en un documento lo que ya sabés: cuántos estudiantes son, si la escuela tiene conectividad y dispositivos y qué usan hoy para estudiar.
3. Entrá a **Formularios de Google** con tu cuenta y comprobá que podés crear un formulario nuevo.
4. Entrá a **Claude** o **Gemini** y comprobá que podés iniciar una conversación.
5. Creá un documento llamado «Plan de inclusión digital» y pegá ahí tus notas. No anotes nombres de estudiantes.

Si no lo encontrás:
- [Guía oficial de Formularios de Google](${FORMS_AYUDA})
- [Guía oficial de Gemini](${GEMINI_AYUDA})
:::`,
  modules: [
    // ───────────────────────── MÓDULO 1 ─────────────────────────
    {
      title: "Qué es la brecha digital y cómo es en tu aula",
      goal: "Comprender los tres niveles de la brecha digital y sus nuevas formas con la IA y diagnosticar con una encuesta la situación real de tu grupo.",
      steps: [
        {
          kind: "lectura",
          title: "No es solo tener o no tener internet",
          body: `Cuando se habla de brecha digital, lo primero que aparece es la conexión: quién tiene internet y quién no. Es real y es enorme. Según la Unión Internacional de Telecomunicaciones, en 2024 unos **2600 millones de personas** seguían sin usar internet, la mayoría en zonas rurales (UIT, 2024). En Argentina, el INDEC informaba en 2022 que más del 90 % de los hogares urbanos tenía acceso a internet, pero solo alrededor del 60 % tenía computadora. Muchas familias se conectan solo con el celular.

Pero la investigación muestra que la brecha tiene **más de un nivel** (Lythreatis et al., 2022).

## Los tres niveles

1. **Acceso:** tener o no tener conexión y dispositivos. No es lo mismo una computadora propia que un celular compartido por toda la familia, ni wifi en casa que datos que se terminan a mitad de mes.
2. **Habilidades y uso:** saber usar las herramientas para estudiar, buscar información confiable, crear y comunicarse. Dos estudiantes con el mismo celular pueden usarlo de formas muy distintas.
3. **Resultados:** lo que cada uno logra con la tecnología. Quien tiene más acceso y más habilidades aprovecha más y la diferencia se agranda.

:::idea La brecha se mueve
Cada vez que aparece una tecnología nueva, la brecha se reproduce: quienes ya tenían más ventajas la aprovechan primero y mejor. Con la IA pasa lo mismo. Por eso la pregunta no es solo «¿tienen acceso?» sino «¿quién se beneficia y quién queda afuera con lo que propongo?».
:::

## Las nuevas brechas con la IA

La investigación reciente suma nuevas formas de desigualdad:

- **Conciencia algorítmica:** entender que la IA puede equivocarse, inventar datos o tener sesgos. Quien no lo sabe le cree todo.
- **Desigualdad de datos:** las herramientas funcionan mejor en inglés y con realidades del norte global. Funcionan peor con variantes del español, culturas originarias o el interior del país.
- **Versiones pagas y gratuitas:** las versiones pagas tienen más funciones y menos límites. Si una tarea exige la versión paga, deja afuera a quien no puede pagarla.
- **Discapacidad:** materiales digitales sin subtítulos, sin texto alternativo o con poco contraste excluyen a estudiantes con discapacidad visual o auditiva.

El informe mundial de UNESCO sobre tecnología en educación advierte que la tecnología puede ampliar las desigualdades si se incorpora sin pensar en quién queda afuera (UNESCO, 2023). La OCDE señala lo mismo para la IA: puede ayudar a la inclusión o profundizar las diferencias, según cómo se use (Varsik y Vosberg, 2024).

## El docente como primera línea

El docente no puede resolver la conectividad del país, pero sí puede:

- **Conocer** la situación real de su grupo, sin suponer.
- **Diseñar** para el dispositivo y la conexión que realmente tienen.
- **Hacer accesibles** sus materiales.
- **Enseñar** a usar la IA con criterio a todos, no solo a quienes ya saben.
- **No exigir** lo que no todos pueden hacer, o dar alternativas.

## El diagnóstico

Antes de planificar con tecnología, conviene preguntar. Una encuesta breve y anónima al grupo puede relevar:

- Qué dispositivos usan para estudiar y si son propios o compartidos.
- Qué conexión tienen en casa (wifi, datos, ninguna) y si alcanza todo el mes.
- Qué aplicaciones usan con comodidad.
- Si usaron alguna vez una IA y para qué.
- Si tienen alguna dificultad para ver, oír o leer en pantalla que quieran contar (siempre opcional).

:::atencion Cuidar a quien responde
La encuesta tiene que ser anónima y voluntaria, sin preguntas que avergüencen. Las preguntas sobre discapacidad o situación económica son opcionales y se formulan con cuidado. Y quien no tiene conexión no puede responder un formulario en línea: ofrecé también una versión en papel.
:::

:::pasos Crear la encuesta de diagnóstico con Formularios de Google
1. Pedile a **Claude** o **Gemini** un borrador de encuesta con el pedido de la práctica de este módulo.
2. Entrá a **Formularios de Google** y creá un formulario en blanco con el título «¿Con qué estudiamos?».
3. Cargá las preguntas, preferentemente de opción múltiple o casillas, para que sea rápida de responder desde el celular.
4. Abrí la **configuración** y desactivá la recolección de correos para que sea anónima.
5. Compartilo con el enlace y ofrecé también una copia impresa para quien no pueda responder en línea. Después mirá el resumen de respuestas en la pestaña **Respuestas**.

Si no lo encontrás:
- [Guía oficial de Formularios de Google](${FORMS_AYUDA})
- Preguntale a la IA: «¿Cómo hago anónimo un formulario de Google?» y comparalo con la guía oficial.
:::`,
        },
        {
          kind: "esquema",
          title: "Los tres niveles de la brecha digital",
          intro: "De tener acceso a poder aprovecharlo.",
          diagram: {
            type: "capas",
            layers: [
              { title: "Acceso", text: "Conexión y dispositivos. Propio o compartido, wifi o datos que se terminan." },
              { title: "Habilidades y uso", text: "Saber usar las herramientas para estudiar, buscar, crear y comunicarse." },
              { title: "Resultados", text: "Lo que cada uno logra. Quien tiene más ventajas aprovecha más." },
              { title: "Nuevas brechas con la IA", text: "Conciencia algorítmica, datos, versiones pagas y accesibilidad." },
            ],
          },
        },
        {
          kind: "audiovisual",
          format: "video",
          title: "Video: la brecha digital, más allá de la conexión",
          minutes: 5,
          script: [
            "Bienvenida al curso: vas a armar un plan de inclusión digital para tu grupo. En la portada están las herramientas, cómo se aprueba y los módulos.",
            "Los datos: millones de personas sin internet en el mundo y, en Argentina, muchos hogares conectados solo con el celular.",
            "Los tres niveles de la brecha: acceso, habilidades y uso, resultados.",
            "Las nuevas brechas con la IA: conciencia algorítmica, desigualdad de datos, versiones pagas y accesibilidad.",
            "Qué puede hacer el docente: conocer, diseñar, hacer accesible, enseñar y no exigir lo que no todos pueden hacer.",
            "El diagnóstico: una encuesta breve, anónima y también en papel.",
          ],
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Los datos y la investigación sobre la brecha digital.",
          items: [
            {
              title: "Datos y cifras sobre conectividad 2024",
              url: ITU_2024,
              source: "Unión Internacional de Telecomunicaciones",
              kind: "investigación",
              note: "Cuántas personas usan internet en el mundo y dónde están las mayores brechas.",
              lang: "en",
            },
            {
              title: "La brecha digital: revisión y agenda de investigación",
              url: LYTHREATIS,
              source: "Technological Forecasting and Social Change",
              kind: "investigación",
              note: "Los niveles de la brecha y sus nuevas formas, como la conciencia algorítmica.",
              lang: "en",
            },
            {
              title: "Tecnología en la educación: ¿una herramienta en los términos de quién?",
              url: UNESCO_GEM,
              source: "UNESCO",
              kind: "investigación",
              note: "El informe mundial de seguimiento de la educación sobre tecnología y desigualdad.",
            },
            {
              title: "IA, equidad e inclusión en educación",
              url: OCDE_EQUIDAD,
              source: "OCDE",
              kind: "investigación",
              note: "Cómo la IA puede ayudar o ampliar las desigualdades educativas.",
              lang: "en",
            },
          ],
        },
        {
          kind: "practica",
          title: "El diagnóstico digital de tu grupo",
          intro: "Primera parte del producto final: una encuesta breve para tu grupo y el análisis de sus resultados (o de lo que ya sabés, si todavía no la tomaste).",
          steps: [
            "Usá el pedido de abajo para generar un borrador de encuesta de diagnóstico.",
            "Revisalo: que sea breve, anónima, respetuosa y que las preguntas sensibles sean opcionales.",
            "Cargala en Formularios de Google y prepará también la versión en papel.",
            "Tomala en tu grupo o, si todavía no podés, completá una estimación con lo que sabés.",
            "Analizá los resultados por nivel de brecha: acceso, habilidades y uso de IA. Anotá las tres conclusiones más importantes.",
          ],
          prompt: `Soy docente de [materia] en [nivel], en [tipo de escuela y zona, por ejemplo urbana, rural, periurbana].
Armá una encuesta breve y anónima, de no más de diez preguntas, para conocer la situación digital de mis estudiantes.
Que releve: dispositivos que usan para estudiar (propios o compartidos), conexión en casa y si alcanza todo el mes, aplicaciones que usan con comodidad, si usaron una IA y para qué, más una pregunta opcional sobre dificultades para ver, oír o leer en pantalla.
Usá preguntas de opción múltiple o casillas, fáciles de responder desde un celular.
El lenguaje tiene que ser claro, respetuoso y sin preguntas que avergüencen.
Al final, sugerí cómo analizar las respuestas según los tres niveles de la brecha digital.`,
          checklist: [
            "La encuesta es anónima, breve y tiene versión en papel.",
            "Las preguntas sensibles son opcionales y están formuladas con cuidado.",
            "El análisis distingue acceso, habilidades y uso de IA.",
            "Hay tres conclusiones concretas sobre tu grupo.",
          ],
          entrega: {
            title: "El diagnóstico digital de tu grupo",
            ask: "Presentá la encuesta que armaste (las preguntas finales y qué cambiaste del borrador de la IA) y el análisis de los resultados o de tu estimación, organizado por nivel: acceso, habilidades y uso de IA. Cerrá con las tres conclusiones más importantes para planificar con tecnología en tu grupo.",
            maxWords: 450,
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Cuáles son los tres niveles de la brecha digital?", back: "Acceso, habilidades y uso, resultados." },
            { front: "¿Qué es la conciencia algorítmica?", back: "Entender que la IA puede equivocarse, inventar datos o tener sesgos." },
            { front: "¿Por qué la IA puede ampliar la brecha?", back: "Porque quienes ya tienen más acceso y habilidades la aprovechan primero y mejor." },
            { front: "¿Qué tiene que cuidar una encuesta de diagnóstico?", back: "Que sea anónima, breve, voluntaria, respetuosa y con una versión en papel." },
            { front: "¿Qué puede hacer el docente frente a la brecha?", back: "Conocer al grupo, diseñar para lo que tienen, hacer accesible, enseñar a todos y no exigir lo que no todos pueden hacer." },
          ],
        },
      ],
      bibliografia: [
        `Lythreatis, S., Singh, S. K., & El-Kassar, A.-N. (2022). The digital divide: A review and future research agenda. *Technological Forecasting and Social Change, 175*, 121359. [${LYTHREATIS}](${LYTHREATIS})`,
        `UNESCO. (2023). *Global education monitoring report 2023: Technology in education. A tool on whose terms?* [${UNESCO_GEM}](${UNESCO_GEM})`,
        `Unión Internacional de Telecomunicaciones. (2024). *Facts and figures 2024*. [${ITU_2024}](${ITU_2024})`,
        `Varsik, S., & Vosberg, L. (2024). *The potential impact of artificial intelligence on equity and inclusion in education* (OECD Artificial Intelligence Papers, N.º 23). OECD Publishing. [${OCDE_EQUIDAD}](${OCDE_EQUIDAD})`,
      ],
      quiz: [
        {
          prompt: "Dos estudiantes tienen el mismo celular, pero uno lo usa para estudiar y el otro solo para redes sociales. ¿Qué nivel de la brecha se ve acá?",
          options: ["Acceso", "Habilidades y uso", "Ninguno: tienen el mismo dispositivo", "Infraestructura"],
          correct: 1,
          explanation: "Con el mismo acceso, la diferencia está en las habilidades y en cómo se usa la tecnología.",
        },
        {
          prompt: "¿Qué significa que la brecha digital «se mueve»?",
          options: [
            "Que desaparece con el tiempo",
            "Que con cada tecnología nueva quienes ya tenían ventajas la aprovechan primero y mejor",
            "Que solo afecta a zonas rurales",
            "Que se resuelve con más celulares",
          ],
          correct: 1,
          explanation: "La brecha se reproduce con cada tecnología nueva, también con la IA.",
        },
        {
          prompt: "Una tarea exige usar funciones de la versión paga de una IA. ¿Qué problema genera?",
          options: [
            "Ninguno: todos pueden pagarla",
            "Deja afuera a quien no puede pagarla y amplía la brecha",
            "Mejora la equidad",
            "Hace la tarea más fácil para todos",
          ],
          correct: 1,
          explanation: "Las tareas tienen que poder hacerse con herramientas gratuitas o con alternativas.",
        },
        {
          prompt: "¿Qué es lo más adecuado al hacer una encuesta digital sobre el acceso de tus estudiantes?",
          options: [
            "Pedir nombre y apellido para hacer seguimiento",
            "Hacerla anónima y voluntaria y ofrecer una versión en papel para quien no tiene conexión",
            "Preguntar el ingreso de cada familia",
            "Hacerla solo en línea",
          ],
          correct: 1,
          explanation: "Una encuesta solo en línea deja afuera justamente a quienes no tienen conexión.",
        },
        {
          prompt: "¿Cuál de estas es una de las nuevas brechas que trae la IA?",
          options: [
            "La desigualdad de datos: funciona mejor en inglés y con realidades del norte global",
            "La falta de electricidad",
            "El precio de los cuadernos",
            "La cantidad de horas de clase",
          ],
          correct: 0,
          explanation: "Las herramientas reflejan los datos con los que se entrenaron y funcionan peor con otras realidades.",
        },
      ],
    },

    // ───────────────────────── MÓDULO 2 ─────────────────────────
    {
      title: "Diseñar para el celular y la poca conexión",
      goal: "Diseñar materiales y actividades livianas que funcionen con celular, con poca conexión o sin conexión y que nunca exijan lo que no todos tienen.",
      steps: [
        {
          kind: "lectura",
          title: "Si funciona en el peor caso, funciona para todos",
          body: `Un buen principio para planificar con tecnología es pensar en **el peor caso de tu grupo**: el estudiante que tiene un celular viejo compartido con sus hermanos, con datos que se terminan a mitad de mes y sin computadora. Si la propuesta funciona para él, funciona para todos.

## Diseñar para el celular

- **Formatos livianos:** texto antes que video, PDF de pocas páginas antes que presentaciones pesadas, imágenes comprimidas.
- **Pantalla chica:** textos cortos, títulos claros, una columna, letra grande. Evitar tablas anchas y planillas.
- **Aplicaciones que ya tienen:** si el grupo usa WhatsApp, puede ser el canal principal para enviar consignas y recibir respuestas, en lugar de una plataforma nueva que hay que descargar.
- **Respuestas posibles desde el celular:** una foto de la carpeta, un audio, un texto breve. No pedir documentos con formato complejo si no tienen computadora.

## Diseñar para la poca conexión

- **Descargar una vez, usar muchas:** materiales que se bajan en la escuela (con su wifi) y se usan después sin conexión.
- **Audio en lugar de video:** un audio de cinco minutos pesa mucho menos que un video. Los resúmenes en audio de Gemini Notebook se pueden descargar y escuchar sin conexión.
- **Asincronía:** evitar actividades que exijan estar conectados todos a la misma hora.
- **Plazos flexibles:** quien se conecta en la casa de un familiar o en un lugar público necesita más tiempo.

## Sin conexión

Hay plataformas pensadas para la escuela sin internet. **Kolibri**, de la organización Learning Equality, es gratuita y de código abierto: se instala en una computadora de la escuela y los estudiantes acceden a los contenidos desde sus dispositivos por la red local, sin internet. Y siempre está la opción más simple: el **material impreso**, que la IA puede ayudar a preparar.

:::ejemplo La misma actividad, en dos versiones
Versión pesada: «Mirá el video de 20 minutos, investigá en internet y armá una presentación en grupo por videollamada.»
Versión liviana: «Escuchá el audio de 5 minutos (también está impreso en la fotocopiadora). Respondé las tres preguntas en tu carpeta y mandá una foto por WhatsApp hasta el viernes. Si no podés mandarla, traela el lunes.»
:::

## La IA cuando no todos la tienen

- Si una actividad propone usar IA, que haya **una alternativa** para quien no puede: hacerlo en la escuela, en pareja con quien tiene acceso o con un material impreso que el docente preparó con IA.
- Preferir herramientas **gratuitas** que funcionan desde el navegador del celular.
- **El docente puede usar la IA por el grupo:** generar materiales, ejemplos y ejercicios que después se entregan en papel o por WhatsApp. Así todos se benefician, aunque no todos la usen directamente.

:::idea La IA del lado del docente
La forma más inclusiva de usar la IA en un contexto de brecha suele ser esta: el docente la usa para preparar materiales mejores y más variados, que llegan a todos por el canal que tienen.
:::

:::atencion Cuidado con los datos y los grupos de mensajería
Si usás WhatsApp para enviar consignas, armá un canal o grupo solo para eso, con reglas claras y no compartas datos personales de estudiantes. Preguntá en tu escuela si hay pautas institucionales para comunicarse con estudiantes y familias.
:::

:::pasos Generar un audio descargable con Gemini Notebook
1. Entrá a **Gemini Notebook** con tu cuenta de Google y creá un cuaderno nuevo.
2. Subí como fuente el material de la clase (un PDF, un documento o un texto pegado).
3. Elegí la opción de **resumen en audio** y personalizalo: en español, breve y en lenguaje claro para estudiantes de tu nivel.
4. Escuchalo completo para comprobar que no tenga errores.
5. **Descargalo** y compartilo por el canal que use tu grupo, para que lo puedan escuchar sin conexión.

Si no lo encontrás:
- [Guía oficial de Gemini Notebook: resúmenes en audio](${NOTEBOOK_AUDIO})
- [Sitio oficial de Kolibri](${KOLIBRI}) (en inglés)
:::`,
        },
        {
          kind: "presentacion",
          title: "Diseñar para el peor caso",
          intro: "Un recorrido visual por lo que leíste: cómo planificar para el celular y la poca conexión.",
          slides: [
            { tipo: "portada", titulo: "Diseñar para el celular y la poca conexión", bajada: "Módulo 2 · Brecha digital" },
            {
              tipo: "comparacion",
              titulo: "La misma actividad, dos versiones",
              izq: { titulo: "Pesada", items: ["Video de 20 minutos", "Investigar en internet", "Videollamada en grupo"] },
              der: { titulo: "Liviana", items: ["Audio de 5 minutos o impreso", "Tres preguntas en la carpeta", "Foto por WhatsApp o el lunes"] },
            },
            {
              tipo: "tarjetas",
              titulo: "Cuatro decisiones de diseño",
              tarjetas: [
                { icono: "📱", titulo: "Celular", texto: "Textos cortos, una columna, letra grande" },
                { icono: "🪶", titulo: "Liviano", texto: "Audio antes que video, PDF breve" },
                { icono: "⬇️", titulo: "Descargable", texto: "Se baja en la escuela y se usa sin conexión" },
                { icono: "🕒", titulo: "Flexible", texto: "Asincrónico y con plazos amplios" },
              ],
              nota: "Si funciona en el peor caso, funciona para todos.",
            },
            {
              tipo: "pedido",
              titulo: "Un pedido para aligerar una actividad",
              fragmentos: [
                { texto: "Reescribí esta actividad para que se pueda hacer con un celular compartido y pocos datos,", etiqueta: "Contexto" },
                { texto: "sin video ni videollamadas,", etiqueta: "Límite" },
                { texto: "con respuestas por foto, audio o texto breve", etiqueta: "Formato" },
                { texto: "y una alternativa en papel.", etiqueta: "Alternativa" },
              ],
            },
            {
              tipo: "lista",
              titulo: "Antes de enviar una actividad, preguntate",
              items: ["¿Se puede hacer desde un celular?", "¿Cuántos datos consume?", "¿Hay que estar conectados a la misma hora?", "¿Hay una alternativa sin conexión?"],
              nota: "Cuatro preguntas que evitan dejar a alguien afuera.",
            },
            {
              tipo: "pantalla",
              titulo: "¿Quién usa la IA?",
              encabezado: "Planificación · Ciencias",
              pregunta: "La mitad del grupo no tiene acceso estable a una IA. ¿Qué conviene?",
              opciones: ["Exigir que todos la usen en casa", "Que el docente prepare con IA materiales que llegan a todos y haya actividades con IA en la escuela", "No usar nunca la IA"],
              elegida: 1,
              devolucion: "La IA del lado del docente beneficia a todo el grupo y el uso directo se hace donde todos tienen acceso.",
            },
            { tipo: "cierre", frase: "La tecnología tiene que adaptarse al grupo, no el grupo a la tecnología.", bajada: "Seguí con el esquema del módulo." },
          ],
        },
        {
          kind: "esquema",
          title: "Cuatro preguntas antes de enviar una actividad",
          intro: "Un control rápido para no dejar a nadie afuera.",
          diagram: {
            type: "proceso",
            steps: [
              { title: "¿Celular?", text: "¿Se puede hacer y responder desde un celular?" },
              { title: "¿Datos?", text: "¿Cuánto consume? ¿Hay una versión más liviana?" },
              { title: "¿Horario?", text: "¿Exige estar conectados a la misma hora?" },
              { title: "¿Sin conexión?", text: "¿Hay una alternativa impresa o descargable?" },
            ],
          },
        },
        {
          kind: "audiovisual",
          format: "podcast",
          title: "Podcast: planificar para el peor caso",
          minutes: 5,
          script: [
            "El principio del peor caso: si funciona con un celular compartido y pocos datos, funciona para todos.",
            "Diseñar para el celular: formatos livianos, pantalla chica, aplicaciones que ya tienen y respuestas posibles.",
            "Diseñar para la poca conexión: descargar una vez, audio en lugar de video, asincronía y plazos flexibles.",
            "Sin conexión: Kolibri y el material impreso preparado con IA.",
            "El ejemplo de la misma actividad en versión pesada y liviana.",
            "La IA del lado del docente y el cuidado de los datos en los grupos de mensajería.",
          ],
        },
        {
          kind: "infografia",
          title: "Mapa del módulo",
          intro: "Lo central de diseñar para el celular y la poca conexión, para recorrer de un vistazo.",
          map: {
            center: "Diseñar para el peor caso",
            branches: [
              { title: "Celular", items: ["Textos cortos", "Una columna y letra grande", "Respuestas por foto o audio"] },
              { title: "Poca conexión", items: ["Audio antes que video", "Descargar en la escuela", "Asincronía y plazos amplios"] },
              { title: "Sin conexión", items: ["Material impreso", "Kolibri en red local", "Audio descargado"] },
              { title: "IA inclusiva", items: ["El docente prepara para todos", "Alternativa para quien no tiene", "Herramientas gratuitas"] },
            ],
          },
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Herramientas para trabajar con poca conexión o sin conexión.",
          items: [
            {
              title: "Kolibri",
              url: KOLIBRI,
              source: "Learning Equality",
              kind: "documentación",
              note: "Plataforma gratuita para usar contenidos educativos sin internet, en red local.",
              lang: "en",
            },
            {
              title: "Resúmenes en audio de Gemini Notebook",
              url: NOTEBOOK_AUDIO,
              source: "Google",
              kind: "documentación",
              note: "Cómo generar y descargar un resumen en audio de tus materiales.",
            },
            {
              title: "Tecnología en la educación: ¿una herramienta en los términos de quién?",
              url: UNESCO_GEM,
              source: "UNESCO",
              kind: "investigación",
              note: "Por qué conviene priorizar soluciones adecuadas al contexto y de bajo costo.",
            },
          ],
        },
        {
          kind: "practica",
          title: "Una secuencia liviana",
          intro: "Segunda parte del producto final: una actividad o secuencia de tu materia rediseñada para el celular y la poca conexión, con una alternativa sin conexión.",
          steps: [
            "Elegí una actividad que hoy requiera computadora, video o buena conexión.",
            "Usá el pedido de abajo para rediseñarla en una versión liviana.",
            "Pasala por las cuatro preguntas: celular, datos, horario y alternativa sin conexión.",
            "Prepará un material descargable (por ejemplo, un audio de Gemini Notebook o un PDF breve) y su versión impresa.",
            "Definí por qué canal la vas a enviar y cómo van a responder.",
          ],
          prompt: `Soy docente de [materia] en [nivel]. Según el diagnóstico de mi grupo: [resumí el acceso, por ejemplo celulares compartidos, pocos datos, sin computadora en casa].
Esta es una actividad que uso hoy:
"[pegá la actividad]"
Rediseñala para que:
- Se pueda hacer y responder desde un celular, con foto, audio o texto breve.
- Consuma pocos datos: sin video largo ni videollamadas.
- Sea asincrónica y con un plazo flexible.
- Tenga una alternativa completa en papel para quien no tiene conexión.
Mantené el objetivo de aprendizaje y el nivel de exigencia. Si la actividad incluye IA, proponé una alternativa para quien no tiene acceso.`,
          checklist: [
            "La actividad pasa las cuatro preguntas: celular, datos, horario y sin conexión.",
            "Mantiene el objetivo y la exigencia de la original.",
            "Hay un material descargable y su versión impresa.",
            "Está claro el canal de envío y cómo responden.",
          ],
          entrega: {
            title: "Una secuencia liviana",
            ask: "Presentá la actividad original y la versión liviana: qué cambiaste, cómo responde cada una de las cuatro preguntas (celular, datos, horario y sin conexión), qué material descargable preparaste y cuál es la alternativa impresa. Explicá cómo comprobaste que el objetivo y la exigencia se mantienen.",
            maxWords: 450,
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Qué es diseñar para el peor caso?", back: "Planificar pensando en el estudiante con menos acceso: si funciona para él, funciona para todos." },
            { front: "¿Por qué preferir audio a video?", back: "Porque pesa mucho menos, consume menos datos y se puede escuchar sin conexión." },
            { front: "¿Qué es Kolibri?", back: "Una plataforma gratuita para usar contenidos educativos sin internet, a través de una red local." },
            { front: "¿Qué es la IA del lado del docente?", back: "Usar la IA para preparar materiales que después llegan a todos por el canal que tienen." },
            { front: "¿Qué hacer si una actividad propone usar IA y no todos tienen acceso?", back: "Ofrecer una alternativa: hacerlo en la escuela, en pareja o con material preparado por el docente." },
          ],
        },
      ],
      bibliografia: [
        `UNESCO. (2023). *Global education monitoring report 2023: Technology in education. A tool on whose terms?* [${UNESCO_GEM}](${UNESCO_GEM})`,
        `Varsik, S., & Vosberg, L. (2024). *The potential impact of artificial intelligence on equity and inclusion in education* (OECD Artificial Intelligence Papers, N.º 23). OECD Publishing. [${OCDE_EQUIDAD}](${OCDE_EQUIDAD})`,
      ],
      quiz: [
        {
          prompt: "En tu grupo la mayoría tiene celular pero pocos datos. ¿Qué formato conviene para explicar un tema?",
          options: ["Un video de 30 minutos en alta calidad", "Un audio breve descargable y un texto corto", "Una videollamada de una hora", "Una presentación pesada para descargar"],
          correct: 1,
          explanation: "El audio y el texto pesan poco y se pueden usar sin conexión.",
        },
        {
          prompt: "¿Por qué conviene que una actividad sea asincrónica en un contexto de brecha?",
          options: [
            "Porque es más fácil de corregir",
            "Porque no todos pueden conectarse a la misma hora",
            "Porque así no hace falta explicar",
            "Porque es obligatorio",
          ],
          correct: 1,
          explanation: "Muchos estudiantes se conectan cuando pueden, con un dispositivo compartido o en otro lugar.",
        },
        {
          prompt: "La mitad del grupo no tiene acceso estable a una IA. ¿Cuál es la opción más inclusiva?",
          options: [
            "Exigir que la usen en casa igual",
            "Que el docente prepare con IA materiales para todos y que el uso directo se haga en la escuela",
            "Calificar mejor a quien la usa",
            "No dar más tarea",
          ],
          correct: 1,
          explanation: "La IA del lado del docente beneficia a todos y el uso directo se hace donde todos tienen acceso.",
        },
        {
          prompt: "¿Qué permite Kolibri?",
          options: [
            "Usar contenidos educativos sin internet a través de una red local",
            "Navegar gratis por internet",
            "Hacer videollamadas sin datos",
            "Usar la versión paga de una IA",
          ],
          correct: 0,
          explanation: "Kolibri se instala en una computadora de la escuela y comparte contenidos por la red local.",
        },
        {
          prompt: "¿Cuál de estas formas de respuesta es más adecuada si muchos estudiantes no tienen computadora?",
          options: [
            "Un documento con formato complejo y tablas",
            "Una foto de la carpeta, un audio o un texto breve desde el celular",
            "Una planilla de cálculo",
            "Un video editado",
          ],
          correct: 1,
          explanation: "Son respuestas posibles desde cualquier celular, sin programas especiales.",
        },
      ],
    },

    // ───────────────────────── MÓDULO 3 ─────────────────────────
    {
      title: "Materiales digitales accesibles",
      goal: "Hacer accesibles tus materiales digitales con los principios de accesibilidad web y la ayuda de la IA: texto alternativo, subtítulos, contraste, estructura y lenguaje claro.",
      steps: [
        {
          kind: "lectura",
          title: "Que todos puedan ver, oír y entender",
          body: `Un material digital puede ser perfecto para la mayoría y una barrera completa para un estudiante ciego, sordo, con baja visión o con dificultades de lectura. La **accesibilidad digital** es la otra cara de la brecha: tener el dispositivo y la conexión no sirve de nada si el material no se puede usar.

## Las pautas de accesibilidad

Las Pautas de Accesibilidad para el Contenido Web (**WCAG**), del consorcio W3C, son la referencia internacional. Su versión 2.2, de 2023, organiza la accesibilidad en cuatro principios. El contenido tiene que ser:

1. **Perceptible:** que se pueda ver, oír o leer por algún medio. Texto alternativo para imágenes, subtítulos para videos, buen contraste.
2. **Operable:** que se pueda usar con distintos medios, por ejemplo solo con el teclado y sin límites de tiempo innecesarios.
3. **Comprensible:** lenguaje claro, instrucciones explícitas y un funcionamiento predecible.
4. **Robusto:** que funcione con distintos dispositivos y con tecnologías de apoyo, como los lectores de pantalla.

## Cinco prácticas para todo docente

**1. Texto alternativo en las imágenes.** Una descripción breve que un lector de pantalla lee en voz alta. Tiene que decir lo que la imagen aporta al contenido, no todo lo que se ve. Una imagen decorativa se marca como tal.

:::ejemplo Texto alternativo
Mal: «imagen1.jpg» o «Foto».
Mejor: «Gráfico de barras: la población urbana de Argentina pasó del 62 % en 1960 al 92 % en 2022».
:::

**2. Subtítulos en videos y presentaciones.** Para estudiantes sordos o con baja audición y también para quien mira sin sonido o está aprendiendo el idioma. Presentaciones de Google genera subtítulos automáticos mientras presentás y la mayoría de las plataformas de video los ofrecen. Los automáticos se revisan.

**3. Contraste.** Texto oscuro sobre fondo claro, o al revés, con suficiente diferencia. Nunca transmitir información solo con el color («las respuestas en verde son correctas»): sumar un símbolo o una palabra.

**4. Estructura.** Usar los estilos de título del procesador de texto (Título 1, Título 2) en lugar de solo agrandar la letra, listas reales y enlaces con texto descriptivo («Guía de Formularios» en lugar de «hacé clic acá»). Así un lector de pantalla puede navegar el documento.

**5. Lenguaje claro.** Oraciones cortas, palabras conocidas e instrucciones explícitas. Ayuda a estudiantes con dificultades de lectura, a quienes aprenden el idioma y a todos.

:::idea La accesibilidad ayuda a todos
Los subtítulos sirven en un colectivo ruidoso, el buen contraste sirve al sol, la estructura clara sirve a cualquiera que busca algo rápido. Lo que se diseña para algunos termina mejorando el material para todos.
:::

## Dónde ayuda la IA

- **Textos alternativos:** la IA puede describir una imagen y proponer un texto alternativo. Revisalo: puede describir de más, equivocarse o no captar lo que importa para tu clase.
- **Lenguaje claro:** reescribir consignas y textos en versiones más claras, sin perder el contenido.
- **Transcripciones:** convertir un audio en texto y un texto en audio.
- **Revisión:** pedirle que revise un documento con una lista de control de accesibilidad.

:::atencion La IA no certifica la accesibilidad
La IA ayuda a preparar, pero no reemplaza la prueba real. Si tenés un estudiante que usa lector de pantalla o subtítulos, preguntale cómo le funciona el material: es la mejor evaluación posible.
:::

:::pasos Escribir el texto alternativo de una imagen con IA
1. Abrí **Claude** o **Gemini** y subí la imagen que usás en tu material.
2. Pedí un texto alternativo con el pedido de la práctica de este módulo: que diga lo que la imagen aporta a la clase en una o dos oraciones.
3. Revisá la propuesta: que sea exacta, breve y que describa lo importante para tu tema.
4. En tu documento o presentación, hacé clic derecho sobre la imagen y buscá la opción de **texto alternativo**. Pegá ahí la descripción.
5. Para subtítulos en una presentación de **Presentaciones de Google**, al presentar activá el botón de **subtítulos** de la barra de herramientas.

Si no lo encontrás:
- [Guía oficial de Microsoft para escribir texto alternativo](${MS_ALT})
- [Guía oficial de Presentaciones de Google: subtítulos al presentar](${SLIDES_SUBTITULOS})
- [Pautas de accesibilidad WCAG 2.2](${WCAG}) (en inglés)
:::`,
        },
        {
          kind: "esquema",
          title: "Los cuatro principios de la accesibilidad",
          intro: "Lo que tiene que cumplir un material digital según las pautas WCAG.",
          diagram: {
            type: "proceso",
            steps: [
              { title: "Perceptible", text: "Se puede ver, oír o leer: texto alternativo, subtítulos, contraste." },
              { title: "Operable", text: "Se puede usar con distintos medios y sin límites de tiempo innecesarios." },
              { title: "Comprensible", text: "Lenguaje claro, instrucciones explícitas, funcionamiento predecible." },
              { title: "Robusto", text: "Funciona con distintos dispositivos y con lectores de pantalla." },
            ],
          },
        },
        {
          kind: "audiovisual",
          format: "video",
          title: "Video: materiales digitales que todos pueden usar",
          minutes: 5,
          script: [
            "Bienvenida al módulo 3: la accesibilidad como la otra cara de la brecha digital.",
            "Las pautas WCAG 2.2 y sus cuatro principios: perceptible, operable, comprensible y robusto.",
            "Texto alternativo: qué es, cómo se escribe y el ejemplo del gráfico de población.",
            "Subtítulos, contraste y estructura: tres prácticas que cualquier docente puede aplicar hoy.",
            "Lenguaje claro y por qué la accesibilidad termina ayudando a todos.",
            "Dónde ayuda la IA y por qué no certifica la accesibilidad: la mejor prueba es preguntarle a quien usa el material.",
          ],
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Las pautas de accesibilidad y guías oficiales para aplicarlas.",
          items: [
            {
              title: "Pautas de Accesibilidad para el Contenido Web 2.2",
              url: WCAG,
              source: "W3C",
              kind: "guía",
              note: "La referencia internacional de accesibilidad digital, con sus cuatro principios y criterios.",
              lang: "en",
            },
            {
              title: "Todo lo que necesitás saber para escribir texto alternativo",
              url: MS_ALT,
              source: "Microsoft",
              kind: "documentación",
              note: "Cómo escribir descripciones útiles para imágenes, gráficos y elementos decorativos.",
            },
            {
              title: "Subtítulos al presentar en Presentaciones de Google",
              url: SLIDES_SUBTITULOS,
              source: "Google",
              kind: "documentación",
              note: "Cómo activar los subtítulos automáticos mientras presentás.",
            },
          ],
        },
        {
          kind: "practica",
          title: "Un material accesible",
          intro: "Tercera parte del producto final: un material digital de tu materia revisado y mejorado con los principios de accesibilidad.",
          steps: [
            "Elegí un material digital que uses: un documento, una presentación o una ficha con imágenes.",
            "Revisalo con la lista de control de abajo y anotá qué falta.",
            "Escribí con ayuda de la IA el texto alternativo de cada imagen importante y revisalo.",
            "Aplicá estructura (estilos de título, listas, enlaces descriptivos), contraste y una versión en lenguaje claro de las consignas.",
            "Si tiene video o se presenta en clase, resolvé los subtítulos.",
          ],
          prompt: `Te paso una imagen que uso en una clase de [materia] para estudiantes de [nivel]. El tema de la clase es [tema].
Escribí un texto alternativo de una o dos oraciones que diga lo que la imagen aporta a este tema, para alguien que no puede verla.
No empieces con «Imagen de» ni describas detalles que no importan para la clase.
Si la imagen es solo decorativa, decímelo.
Después, revisá este texto de consigna y proponé una versión en lenguaje claro sin cambiar lo que se pide:
"[pegá la consigna]"`,
          checklist: [
            "Cada imagen importante tiene texto alternativo revisado y las decorativas están marcadas.",
            "El documento usa estilos de título, listas reales y enlaces con texto descriptivo.",
            "El contraste es suficiente y ninguna información depende solo del color.",
            "Las consignas están en lenguaje claro.",
            "Los videos o presentaciones tienen subtítulos.",
          ],
          entrega: {
            title: "Un material accesible",
            ask: "Presentá el material que elegiste y los cambios que hiciste en cada principio: perceptible (textos alternativos, subtítulos, contraste), operable y robusto (estructura, enlaces) y comprensible (lenguaje claro). Pegá al menos dos textos alternativos finales y contá qué corregiste de lo que propuso la IA.",
            maxWords: 450,
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Cuáles son los cuatro principios de las pautas WCAG?", back: "Perceptible, operable, comprensible y robusto." },
            { front: "¿Qué tiene que decir un texto alternativo?", back: "Lo que la imagen aporta al contenido, en una o dos oraciones, no todo lo que se ve." },
            { front: "¿Por qué no transmitir información solo con el color?", back: "Porque quien no distingue colores o usa lector de pantalla pierde esa información." },
            { front: "¿Para qué sirven los estilos de título?", back: "Para que un lector de pantalla pueda navegar el documento por secciones." },
            { front: "¿Cuál es la mejor prueba de accesibilidad?", back: "Preguntarle a quien usa el material con su tecnología de apoyo cómo le funciona." },
          ],
        },
      ],
      bibliografia: [
        `World Wide Web Consortium. (2023). *Web Content Accessibility Guidelines (WCAG) 2.2*. [${WCAG}](${WCAG})`,
        `UNESCO. (2023). *Global education monitoring report 2023: Technology in education. A tool on whose terms?* [${UNESCO_GEM}](${UNESCO_GEM})`,
      ],
      quiz: [
        {
          prompt: "¿Cuál de estos textos alternativos es mejor para un mapa en una clase de Geografía sobre ríos?",
          options: [
            "«Mapa»",
            "«Mapa de la cuenca del Plata: los ríos Paraná, Uruguay y Paraguay desembocan en el Río de la Plata»",
            "«Imagen de un mapa muy lindo con muchos colores»",
            "«mapa_final_v2.png»",
          ],
          correct: 1,
          explanation: "Dice lo que la imagen aporta al tema de la clase, en una oración.",
        },
        {
          prompt: "En una ficha, las respuestas correctas están marcadas solo en verde. ¿Qué problema tiene?",
          options: [
            "Ninguno",
            "Quien no distingue colores o usa lector de pantalla pierde esa información",
            "El verde no se imprime",
            "Ocupa mucho espacio",
          ],
          correct: 1,
          explanation: "Hay que sumar un símbolo o una palabra además del color.",
        },
        {
          prompt: "¿A qué principio de las pautas WCAG corresponden los subtítulos de un video?",
          options: ["Operable", "Perceptible", "Robusto", "Predecible"],
          correct: 1,
          explanation: "Los subtítulos permiten percibir el contenido sonoro por otro medio.",
        },
        {
          prompt: "¿Por qué conviene usar los estilos de título en lugar de solo agrandar la letra?",
          options: [
            "Porque se ve más lindo",
            "Porque los lectores de pantalla pueden navegar el documento por secciones",
            "Porque ocupa menos espacio",
            "Porque es obligatorio en Google",
          ],
          correct: 1,
          explanation: "La estructura real permite navegar y entender la organización del documento.",
        },
        {
          prompt: "¿Qué rol tiene la IA en la accesibilidad de tus materiales?",
          options: [
            "Certifica que el material es accesible",
            "Ayuda a preparar textos alternativos, lenguaje claro y transcripciones, que el docente revisa",
            "Reemplaza a los subtítulos",
            "Ninguno",
          ],
          correct: 1,
          explanation: "La IA ayuda a preparar, pero la revisión y la prueba con quien usa el material son del docente.",
        },
      ],
    },

    // ───────────────────────── MÓDULO 4 ─────────────────────────
    {
      title: "Alfabetización en IA para todos y plan de inclusión digital",
      goal: "Planificar la enseñanza del uso crítico de la IA para todo el grupo, sin que dependa del acceso en casa e integrar todo en un plan de inclusión digital para tu curso.",
      steps: [
        {
          kind: "lectura",
          title: "Que nadie quede afuera de aprender a usar la IA",
          body: `Si la escuela no enseña a usar la IA con criterio, la aprenden solos quienes ya tienen acceso y apoyo en casa. Así la brecha se agranda. Por eso la **alfabetización en IA** es una cuestión de inclusión: es la escuela la que puede garantizar que todos aprendan, no solo algunos.

## Qué enseñar

En 2024 UNESCO publicó un marco de competencias en IA para estudiantes, con **doce competencias en cuatro dimensiones** (UNESCO, 2024):

1. **Una mentalidad centrada en el ser humano:** la IA es una herramienta y las decisiones son de las personas.
2. **Ética de la IA:** uso responsable, cuidado de los datos, respeto por los demás.
3. **Técnicas y aplicaciones de IA:** qué es, cómo funciona en términos simples, para qué sirve y para qué no.
4. **Diseño de sistemas de IA:** en los niveles más avanzados, entender cómo se crean y se evalúan estas herramientas.

Para la mayoría de las aulas, lo central se puede resumir en cuatro capacidades:

- **Entender** que la IA predice palabras a partir de muchos textos y por eso puede equivocarse o inventar.
- **Verificar** lo que dice, comparando con otras fuentes.
- **Reconocer** sesgos: qué realidades o grupos quedan afuera o mal representados.
- **Decidir** cuándo conviene usarla y cuándo no y declarar el uso.

## Enseñar sin que todos tengan acceso

No hace falta que cada estudiante tenga una IA en casa para aprender sobre ella:

- **Demostraciones en clase:** el docente proyecta o muestra en su celular una conversación con la IA y el grupo analiza la respuesta.
- **Respuestas impresas:** el docente lleva respuestas reales de la IA en papel para que el grupo las evalúe, busque errores y compare con el libro.
- **Trabajo en parejas o grupos** con los dispositivos disponibles en la escuela.
- **Actividades desenchufadas:** juegos para entender cómo una máquina «predice» o clasifica, sin pantallas.

:::ejemplo Una actividad sin pantallas
El docente lleva impresa la respuesta de una IA a la pregunta «¿Cuáles son los ríos más importantes de la provincia?». En grupos, los estudiantes la comparan con el mapa del manual, marcan lo que es correcto, lo que es dudoso y lo que falta. Al final discuten: ¿por qué la IA se equivocó con los ríos de nuestra provincia?
:::

## Cuidar la equidad al proponer IA

- Usar herramientas **gratuitas** y con requisitos claros (edad mínima, cuenta). Las de uso general suelen pedir al menos 13 años y permiso de la familia para menores de 18. Revisalo en cada herramienta.
- No calificar mejor a quien tiene acceso o usa la versión paga.
- Recordar las orientaciones de UNESCO sobre IA generativa en educación, que piden proteger los datos de los estudiantes y respetar la edad mínima (UNESCO, 2023).

## El plan de inclusión digital

Todo lo trabajado en el curso se ordena en un plan para tu grupo:

1. **Diagnóstico:** acceso, habilidades y uso de IA del grupo (módulo 1).
2. **Criterios de diseño:** las cuatro preguntas y los formatos que vas a usar (módulo 2).
3. **Accesibilidad:** cómo vas a preparar los materiales para que todos puedan usarlos (módulo 3).
4. **Alfabetización en IA:** qué y cómo vas a enseñar sobre IA a todo el grupo (módulo 4).
5. **Recursos y aliados:** dispositivos y conexión de la escuela, bibliotecas, programas oficiales, otros docentes.
6. **Seguimiento:** cómo vas a saber si alguien queda afuera y qué vas a hacer.

:::idea Un plan vivo
La situación del grupo cambia: alguien consigue un celular, otro pierde la conexión. Conviene revisar el plan cada trimestre y preguntar de nuevo, con una encuesta breve o una conversación.
:::

:::atencion Lo que no depende del docente
Hay cosas que exceden al aula: la conectividad del barrio, los dispositivos de la escuela, las políticas educativas. Registrarlas en el plan sirve para pedirlas a la institución con datos concretos.
:::

:::pasos Armar el plan de inclusión digital en una página con IA
1. Abrí **Gemini** y activá **Canvas**, o abrí **Claude** (que arma documentos como artefactos).
2. Pegá el pedido de la práctica con el resumen de tus productos de los módulos anteriores.
3. Pedí que lo organice en las seis partes del plan, en una página y con lenguaje claro.
4. Revisá cada parte: que refleje la situación real de tu grupo y que no agregue recursos que no tenés.
5. Descargalo o compartilo con tu equipo directivo como base para pedir apoyos.

Si no lo encontrás:
- [Guía oficial de Gemini: Canvas](${GEMINI_CANVAS})
- [Guía oficial de Claude: artefactos](${CLAUDE_ARTEFACTOS}) (en inglés)
- También podés pedir el plan en una conversación común y copiarlo en un documento.
:::`,
        },
        {
          kind: "esquema",
          title: "El plan de inclusión digital",
          intro: "Seis partes que integran todo el curso y se revisan cada trimestre.",
          diagram: {
            type: "ciclo",
            center: "Plan de inclusión digital",
            steps: [
              { title: "Diagnóstico", text: "Acceso, habilidades y uso de IA del grupo." },
              { title: "Diseño", text: "Las cuatro preguntas y los formatos livianos." },
              { title: "Accesibilidad", text: "Materiales que todos pueden usar." },
              { title: "Alfabetización en IA", text: "Qué y cómo enseñar a todo el grupo." },
              { title: "Recursos y seguimiento", text: "Aliados, apoyos y revisión trimestral." },
            ],
          },
        },
        {
          kind: "audiovisual",
          format: "podcast",
          title: "Podcast: alfabetización en IA para todo el grupo",
          minutes: 5,
          script: [
            "Por qué la alfabetización en IA es una cuestión de inclusión: si la escuela no la enseña, la aprenden solos los que ya tienen ventajas.",
            "El marco de UNESCO para estudiantes: doce competencias en cuatro dimensiones y las cuatro capacidades centrales para el aula.",
            "Cómo enseñar sin que todos tengan acceso: demostraciones, respuestas impresas, trabajo en grupos y actividades desenchufadas.",
            "El ejemplo de los ríos de la provincia: una actividad sin pantallas para aprender a verificar.",
            "Cuidar la equidad: herramientas gratuitas, edad mínima, datos y calificación justa.",
            "El plan de inclusión digital en seis partes y por qué conviene revisarlo cada trimestre.",
          ],
        },
        {
          kind: "infografia",
          title: "Mapa del módulo",
          intro: "Lo central de la alfabetización en IA y el plan de inclusión digital, para recorrer de un vistazo.",
          map: {
            center: "IA para todos",
            branches: [
              { title: "Qué enseñar", items: ["Entender cómo funciona", "Verificar", "Reconocer sesgos", "Decidir y declarar el uso"] },
              { title: "Sin acceso en casa", items: ["Demostraciones en clase", "Respuestas impresas", "Trabajo en grupos", "Actividades sin pantallas"] },
              { title: "Equidad", items: ["Herramientas gratuitas", "Edad mínima y datos", "Calificación justa"] },
              { title: "Plan", items: ["Diagnóstico y diseño", "Accesibilidad", "Recursos y aliados", "Revisión trimestral"] },
            ],
          },
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Marcos internacionales para enseñar IA con equidad.",
          items: [
            {
              title: "Marco de competencias en IA para estudiantes",
              url: UNESCO_ESTUDIANTES,
              source: "UNESCO",
              kind: "guía",
              note: "Doce competencias en cuatro dimensiones para enseñar IA en la escuela.",
              lang: "en",
            },
            {
              title: "Guía para la IA generativa en la educación y la investigación",
              url: UNESCO_IAG,
              source: "UNESCO",
              kind: "guía",
              note: "Orientaciones sobre edad mínima, protección de datos y uso equitativo.",
            },
            {
              title: "IA, equidad e inclusión en educación",
              url: OCDE_EQUIDAD,
              source: "OCDE",
              kind: "investigación",
              note: "Riesgos y oportunidades de la IA para la equidad educativa.",
              lang: "en",
            },
          ],
        },
        {
          kind: "practica",
          title: "El plan de inclusión digital de tu curso",
          intro: "Cuarta parte del producto final: una actividad de alfabetización en IA que no dependa del acceso en casa y el plan de inclusión digital de tu grupo.",
          steps: [
            "Diseñá una actividad de alfabetización en IA para tu grupo que se pueda hacer sin que cada estudiante tenga acceso (por ejemplo, con respuestas impresas).",
            "Definí qué capacidad trabaja: entender, verificar, reconocer sesgos o decidir.",
            "Usá el pedido de abajo para ordenar el plan de inclusión digital en una página.",
            "Revisá el plan: que refleje tu diagnóstico, que sea realista con tus recursos y que tenga seguimiento.",
            "Anotá qué necesitás pedirle a la institución y con qué datos lo vas a sostener.",
          ],
          prompt: `Ayudame a ordenar un plan de inclusión digital para mi curso de [materia] en [nivel], en una página.
Diagnóstico: [resumen del módulo 1].
Criterios de diseño: [resumen del módulo 2].
Accesibilidad: [resumen del módulo 3].
Alfabetización en IA: [la actividad que diseñé y la capacidad que trabaja].
Recursos con los que cuento: [dispositivos y conexión de la escuela, otros docentes, programas].
Organizalo en seis partes: diagnóstico, criterios de diseño, accesibilidad, alfabetización en IA, recursos y aliados, seguimiento con fecha de revisión.
Usá lenguaje claro. No agregues recursos que no mencioné sin marcarlos como sugerencia. Al final, listá qué conviene pedirle a la institución.`,
          checklist: [
            "La actividad de alfabetización en IA se puede hacer sin acceso en casa.",
            "El plan tiene las seis partes y entra en una página.",
            "El plan es realista con los recursos que tenés.",
            "Hay un seguimiento con fecha de revisión.",
            "Está claro qué pedirle a la institución.",
          ],
          entrega: {
            title: "El plan de inclusión digital de tu curso",
            ask: "Presentá la actividad de alfabetización en IA (qué capacidad trabaja y cómo se hace sin acceso en casa) y el plan de inclusión digital con sus seis partes: diagnóstico, criterios de diseño, accesibilidad, alfabetización en IA, recursos y aliados, seguimiento. Cerrá con lo que vas a pedirle a la institución y con qué datos.",
            maxWords: 600,
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Por qué la alfabetización en IA es una cuestión de inclusión?", back: "Porque si la escuela no la enseña, solo la aprenden quienes ya tienen acceso y apoyo en casa." },
            { front: "¿Cuántas competencias y dimensiones tiene el marco de UNESCO para estudiantes?", back: "Doce competencias en cuatro dimensiones." },
            { front: "¿Cuáles son las cuatro capacidades centrales para el aula?", back: "Entender cómo funciona, verificar, reconocer sesgos y decidir cuándo usarla." },
            { front: "¿Cómo enseñar sobre IA si no todos tienen acceso?", back: "Con demostraciones en clase, respuestas impresas, trabajo en grupos y actividades sin pantallas." },
            { front: "¿Cada cuánto conviene revisar el plan de inclusión digital?", back: "Cada trimestre, porque la situación del grupo cambia." },
          ],
        },
      ],
      bibliografia: [
        `UNESCO. (2023). *Guidance for generative AI in education and research*. [${UNESCO_IAG}](${UNESCO_IAG})`,
        `UNESCO. (2024). *AI competency framework for students*. [${UNESCO_ESTUDIANTES}](${UNESCO_ESTUDIANTES})`,
        `Varsik, S., & Vosberg, L. (2024). *The potential impact of artificial intelligence on equity and inclusion in education* (OECD Artificial Intelligence Papers, N.º 23). OECD Publishing. [${OCDE_EQUIDAD}](${OCDE_EQUIDAD})`,
      ],
      quiz: [
        {
          prompt: "¿Qué pasa si la escuela no enseña a usar la IA con criterio?",
          options: [
            "Nada: los estudiantes no la usan",
            "La aprenden solos quienes ya tienen acceso y apoyo, así la brecha se agranda",
            "Todos la aprenden igual por su cuenta",
            "La IA deja de funcionar",
          ],
          correct: 1,
          explanation: "La escuela es la que puede garantizar que todos aprendan, no solo algunos.",
        },
        {
          prompt: "¿Cuál de estas actividades enseña a verificar lo que dice una IA sin que cada estudiante tenga acceso?",
          options: [
            "Pedir que cada uno use la IA en casa",
            "Analizar en grupos una respuesta impresa de la IA y compararla con el manual",
            "Prohibir hablar de IA",
            "Copiar la respuesta de la IA en la carpeta",
          ],
          correct: 1,
          explanation: "Las respuestas impresas permiten aprender a verificar con todo el grupo.",
        },
        {
          prompt: "¿Qué dimensión del marco de UNESCO destaca que las decisiones son de las personas?",
          options: ["Diseño de sistemas de IA", "Mentalidad centrada en el ser humano", "Técnicas y aplicaciones", "Programación"],
          correct: 1,
          explanation: "La mentalidad centrada en el ser humano pone a la IA como herramienta al servicio de las decisiones humanas.",
        },
        {
          prompt: "¿Qué hay que revisar antes de proponer una herramienta de IA a estudiantes menores?",
          options: [
            "Solo que sea divertida",
            "La edad mínima, si pide cuenta, el cuidado de los datos y que sea gratuita",
            "Que sea la más nueva",
            "Que tenga muchos colores",
          ],
          correct: 1,
          explanation: "Las orientaciones de UNESCO piden respetar la edad mínima y proteger los datos.",
        },
        {
          prompt: "¿Para qué sirve registrar en el plan lo que no depende del docente?",
          options: [
            "Para justificar no hacer nada",
            "Para pedirlo a la institución con datos concretos",
            "Para mostrarlo a los estudiantes",
            "No sirve para nada",
          ],
          correct: 1,
          explanation: "Los datos del diagnóstico dan fuerza a los pedidos de dispositivos, conexión o apoyos.",
        },
      ],
    },
  ],
  deliverable: {
    title: "Plan de inclusión digital para tu curso",
    description:
      "Un plan de inclusión digital para tu grupo, basado en un diagnóstico real, con una actividad rediseñada para el celular y la poca conexión, un material accesible y una propuesta de alfabetización en IA que no dependa del acceso en casa.",
    steps: [
      "El diagnóstico digital del grupo con su encuesta (módulo 1).",
      "Una secuencia liviana con alternativa sin conexión (módulo 2).",
      "Un material digital accesible (módulo 3).",
      "Una actividad de alfabetización en IA y el plan de inclusión digital en seis partes (módulo 4).",
      "Un texto de integración con lo que aprendiste y cómo vas a sostener el plan.",
    ],
    criteria: [
      "El diagnóstico es anónimo, respetuoso y distingue los niveles de la brecha.",
      "Las actividades funcionan con celular, poca conexión y tienen alternativa sin conexión.",
      "El material cumple los principios de accesibilidad y los textos generados con IA fueron revisados.",
      "La alfabetización en IA llega a todo el grupo, sin depender del acceso en casa.",
      "El plan es realista, tiene seguimiento y distingue lo que depende del docente de lo que hay que pedir a la institución.",
    ],
    integracion: {
      ask: "Contá qué descubriste sobre la situación digital de tu grupo y qué cambió en tu forma de planificar con tecnología. Explicá qué decisión del plan te parece más importante para que nadie quede afuera, en qué te ayudó la IA y qué cosas no puede resolver.",
      maxWords: 300,
    },
  },
  final: [
    {
      prompt: "¿Cuáles son los tres niveles de la brecha digital?",
      options: ["Hardware, software y redes", "Acceso, habilidades y uso, resultados", "Urbano, rural y periurbano", "Primaria, secundaria y superior"],
      correct: 1,
      explanation: "La brecha va del acceso a las habilidades y a lo que cada uno logra con la tecnología.",
    },
    {
      prompt: "¿Qué es la conciencia algorítmica?",
      options: [
        "Saber programar",
        "Entender que la IA puede equivocarse, inventar datos o tener sesgos",
        "Tener un celular nuevo",
        "Usar muchas aplicaciones",
      ],
      correct: 1,
      explanation: "Quien no tiene conciencia algorítmica tiende a creerle todo a la IA.",
    },
    {
      prompt: "¿Por qué una encuesta de diagnóstico solo en línea es un problema?",
      options: [
        "Porque es más lenta",
        "Porque deja afuera justamente a quienes no tienen conexión",
        "Porque no se puede analizar",
        "No es un problema",
      ],
      correct: 1,
      explanation: "Hace falta una versión en papel para que respondan todos.",
    },
    {
      prompt: "¿Qué significa diseñar para el peor caso?",
      options: [
        "Planificar para el estudiante con más recursos",
        "Planificar para el estudiante con menos acceso, para que funcione para todos",
        "Bajar la exigencia",
        "No usar tecnología",
      ],
      correct: 1,
      explanation: "Si funciona con un celular compartido y pocos datos, funciona para todos.",
    },
    {
      prompt: "¿Qué formato consume menos datos para explicar un tema?",
      options: ["Un video en alta calidad", "Un audio breve o un texto corto", "Una videollamada", "Una presentación con animaciones"],
      correct: 1,
      explanation: "El audio y el texto pesan mucho menos y se pueden usar sin conexión.",
    },
    {
      prompt: "¿Qué es la IA del lado del docente?",
      options: [
        "Que el docente use la IA para preparar materiales que llegan a todos por el canal que tienen",
        "Que solo el docente pueda hablar de IA",
        "Que la IA corrija las evaluaciones",
        "Que el docente prohíba la IA",
      ],
      correct: 0,
      explanation: "Es la forma más inclusiva de usar la IA en un contexto de brecha.",
    },
    {
      prompt: "¿Cuáles son los cuatro principios de las pautas WCAG?",
      options: [
        "Rápido, barato, lindo y simple",
        "Perceptible, operable, comprensible y robusto",
        "Visual, auditivo, táctil y oral",
        "Acceso, uso, resultado e impacto",
      ],
      correct: 1,
      explanation: "Son los cuatro principios de la accesibilidad del contenido web.",
    },
    {
      prompt: "¿Qué tiene que decir un buen texto alternativo?",
      options: [
        "El nombre del archivo",
        "Lo que la imagen aporta al contenido, en una o dos oraciones",
        "Todos los detalles de la imagen",
        "«Imagen»",
      ],
      correct: 1,
      explanation: "Describe lo importante para el tema, de forma breve.",
    },
    {
      prompt: "¿Cómo se puede enseñar a verificar lo que dice una IA si no todos tienen acceso?",
      options: [
        "No se puede",
        "Con respuestas impresas de la IA que el grupo compara con otras fuentes",
        "Pidiendo que lo hagan en casa",
        "Mostrando solo las respuestas correctas",
      ],
      correct: 1,
      explanation: "Las respuestas impresas permiten que todo el grupo aprenda a verificar.",
    },
    {
      prompt: "¿Qué debería tener un plan de inclusión digital?",
      options: [
        "Solo la lista de dispositivos de la escuela",
        "Diagnóstico, criterios de diseño, accesibilidad, alfabetización en IA, recursos y aliados, seguimiento",
        "Las notas de los estudiantes",
        "Las contraseñas de las plataformas",
      ],
      correct: 1,
      explanation: "Esas seis partes integran todo el curso y permiten revisar el plan cada trimestre.",
    },
  ],
};

export default curso;
