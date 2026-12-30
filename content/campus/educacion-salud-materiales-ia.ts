import type { CourseContent } from "./types";

const CLAUDE_AYUDA = "https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects";
const GEMINI_AYUDA = "https://support.google.com/gemini/answer/14903178?hl=es-419";
const FORMS_AYUDA = "https://support.google.com/docs/answer/6281888?hl=es-419";
const OMS_2022 = "https://www.who.int/publications/i/item/9789240055339";
const OSBORNE = "https://doi.org/10.1136/bmjgh-2022-010362";
const NASSAR = "https://doi.org/10.29057/icsa.v12i24.12291";
const WILL = "https://doi.org/10.2196/69955";
const KING = "https://doi.org/10.2196/68817";
const LECTURA_FACIL = "https://cendocps.carm.es/documentacion/2024_guia-primeros-auxilios-web.pdf";
const PEMAT = "https://www.ahrq.gov/health-literacy/patient-education/pemat.html";
const PEMAT_ES = "https://www.ahrq.gov/es/health-literacy/patient-education/pemat-p.html";
const PEMAT_ART = "https://doi.org/10.1016/j.pec.2014.05.027";
const CDC_INDICE = "https://www.cdc.gov/ccindex/index.html";
const CHOI = "https://doi.org/10.1007/s00520-021-06445-w";
const MAHMOODI = "https://doi.org/10.34172/hpp.025.44214";

const curso: CourseContent = {
  slug: "educacion-salud-materiales-ia",
  welcome:
    "Buena parte de lo que pasa después de una consulta depende de que el paciente haya entendido: cómo tomar la medicación, qué signos tienen que hacerlo volver, qué cambiar en su vida diaria. La educación para la salud es la tarea de enseñar eso y hacerlo bien exige conocer a quien recibe el mensaje, escribir con claridad y comprobar que se entendió. En este curso vas a recorrer ese camino con la IA como apoyo para producir y adaptar materiales, hasta dejar listo un kit validado sobre un tema de tu especialidad.",
  outcomes: [
    "Explicar qué es la alfabetización en salud y diagnosticar las necesidades de la población destinataria.",
    "Escribir y adaptar textos en lenguaje claro y en lectura fácil, con la IA como apoyo.",
    "Producir folletos, infografías y videos breves y evaluarlos con herramientas reconocidas.",
    "Aplicar la técnica de enseñar y verificar y validar los materiales con usuarios.",
    "Revisar la exactitud clínica de todo lo que produce la IA antes de usarlo con pacientes.",
  ],
  herramientas: [
    { name: "Claude", url: "https://claude.ai", note: "Asistente de IA para adaptar textos, proponer formatos y revisar la claridad." },
    { name: "Gemini", url: "https://gemini.google.com", note: "Asistente de IA de Google, otra opción para las mismas tareas." },
    { name: "PEMAT en castellano", url: PEMAT_ES, note: "Herramienta de la AHRQ para evaluar si un material impreso se entiende y se puede poner en práctica." },
    { name: "Canva", url: "https://www.canva.com", note: "Para diseñar folletos e infografías con plantillas." },
  ],
  primerosPasos: `:::pasos Dejar listo el espacio de trabajo
1. Elegí un asistente de IA para el curso: **Claude** (claude.ai) o **Gemini** (gemini.google.com). Los planes gratuitos alcanzan.
2. Elegí el tema de tu kit: algo que tus pacientes o tu comunidad necesitan entender y que hoy se explica mal o con materiales viejos.
3. Juntá los materiales que ya usás sobre ese tema (folletos, indicaciones impresas, carteles) y la guía clínica vigente en la que se apoyan.
4. Descargá el **PEMAT en castellano** (enlace en «Lo que vas a usar»). Lo vas a usar en los módulos 3 y 4.

Si no lo encontrás:
- [Guía oficial: proyectos en Claude](${CLAUDE_AYUDA}) (en inglés)
- [Página oficial del PEMAT](${PEMAT}) (en inglés, con la guía de uso)
- Si no tenés materiales propios, podés partir de uno público sobre el tema y mejorarlo.
:::`,
  modules: [
    // ───────────────────────── MÓDULO 1 ─────────────────────────
    {
      title: "Alfabetización en salud y educación para la salud",
      goal: "Explicar qué son la alfabetización en salud y la educación para la salud y diagnosticar las necesidades de la población a la que va dirigido el material.",
      steps: [
        {
          kind: "lectura",
          title: "Enseñar salud empieza por conocer a quien aprende",
          body: `La **educación para la salud** es el conjunto de acciones de enseñanza que ayudan a las personas y a las comunidades a comprender su salud, tomar decisiones y cuidarse. No se limita a dar información: busca que la persona pueda **usarla** en su vida.

## Educación para la salud y promoción de la salud

Las dos se relacionan pero no son lo mismo. La **promoción de la salud** abarca también las políticas, los entornos y las condiciones de vida. La **educación para la salud** es su parte formativa: lo que se enseña y cómo se enseña. Una revisión de 2024 la describe como un campo interdisciplinario que, cuando se apoya en el diálogo y no solo en la transmisión de indicaciones, fortalece la autonomía de las personas y de las comunidades.

## La alfabetización en salud

La **alfabetización en salud** es la capacidad de acceder a información de salud, entenderla, evaluarla y usarla para decidir. La Organización Mundial de la Salud (OMS) publicó en 2022 un informe en cuatro volúmenes sobre su desarrollo para la prevención y el control de las enfermedades no transmisibles. Su planteo central cambia el foco:

- La alfabetización en salud **no es solo una habilidad individual**. Depende también de cómo los servicios y los profesionales comunican.
- Hay que **desarrollarla**, no solo medirla: adaptar los servicios y los materiales a las personas reales.
- Se trabaja **con** las comunidades, a partir de sus fortalezas y de sus necesidades.

:::idea El problema no es solo del paciente
Cuando un paciente no entiende una indicación, la pregunta no es solo «¿qué le falta a él?» sino también «¿qué le falta a la indicación?». La OMS insiste en que la responsabilidad es compartida.
:::

## Diagnosticar a la población destinataria

Antes de escribir un material conviene responder:

| Pregunta | Ejemplos |
|---|---|
| ¿Quién lo va a usar? | Edad, nivel de escolaridad, idioma, si lo lee la persona o un familiar |
| ¿Qué sabe ya y qué cree? | Experiencias previas, creencias, temores |
| ¿Qué necesita poder hacer? | Tomar una medicación, reconocer un signo de alarma, preparar un estudio |
| ¿Dónde y cómo lo va a recibir? | En la consulta, en la sala de espera, por WhatsApp, en una charla comunitaria |
| ¿Qué barreras puede tener? | Visión, audición, discapacidad intelectual, acceso a internet |

Las respuestas salen de conversar con pacientes, con el equipo de salud y con agentes comunitarios, no de suposiciones.

## Dónde ayuda la IA

- **Ordenar** lo que sabés de tu población en un perfil del destinatario.
- **Proponer** preguntas para una entrevista breve con pacientes.
- **Resumir** las respuestas de esas entrevistas, sin datos que identifiquen a nadie.

:::atencion Nada de datos de pacientes en la IA
Para trabajar con la IA usá descripciones generales («adultos mayores con diabetes tipo 2 que se atienden en un centro de salud»). Nunca cargues nombres, historias clínicas ni datos que permitan identificar a una persona.
:::

:::pasos Un perfil del destinatario con IA
1. En Claude, creá un **proyecto** para el curso (en la barra lateral, **Proyectos**). En Gemini, abrí una conversación nueva y usala solo para este curso.
2. En las **instrucciones del proyecto** escribí tu profesión, tu ámbito de trabajo y el tema de tu kit.
3. Describí a la población destinataria con datos generales y pedí un perfil ordenado según las preguntas de la tabla.
4. Pedí cinco preguntas breves para conversar con pacientes y completar lo que falta.
5. Hacé esas preguntas a dos o tres pacientes o colegas y corregí el perfil con lo que aprendiste.

Si no lo encontrás:
- [Guía oficial: proyectos en Claude](${CLAUDE_AYUDA}) (en inglés)
- [Guía oficial de Gemini: subir y analizar archivos](${GEMINI_AYUDA})
- Pedile a la misma IA: «¿Dónde está la opción X en la versión actual de esta aplicación?». Si la respuesta no coincide con lo que ves, la guía oficial manda.
:::`,
        },
        {
          kind: "esquema",
          title: "Las cuatro capacidades de la alfabetización en salud",
          intro: "Lo que una persona necesita poder hacer con la información de salud.",
          diagram: {
            type: "proceso",
            steps: [
              { title: "Acceder", text: "Encontrar la información que necesita." },
              { title: "Entender", text: "Comprender lo que dice." },
              { title: "Evaluar", text: "Saber si es confiable y si se aplica a su caso." },
              { title: "Usar", text: "Tomar decisiones y actuar." },
            ],
          },
        },
        {
          kind: "audiovisual",
          format: "video",
          title: "Video: qué es la alfabetización en salud",
          minutes: 5,
          script: [
            "Bienvenida al curso: qué vas a construir (un kit de materiales validado) y cómo está organizado el campus.",
            "Qué es la educación para la salud y cómo se relaciona con la promoción de la salud.",
            "La alfabetización en salud: acceder, entender, evaluar y usar.",
            "El planteo de la OMS de 2022: una responsabilidad compartida entre personas y servicios.",
            "Cómo diagnosticar a la población destinataria antes de escribir.",
            "La IA para ordenar el diagnóstico, sin datos de pacientes.",
          ],
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Las referencias internacionales sobre alfabetización en salud.",
          items: [
            {
              title: "Health literacy development for the prevention and control of noncommunicable diseases",
              url: OMS_2022,
              source: "OMS (2022)",
              kind: "guía",
              note: "Informe en cuatro volúmenes: visión general, perspectiva global, acciones recomendadas y casos.",
              lang: "en",
            },
            {
              title: "Health literacy development is central to the prevention and control of non-communicable diseases",
              url: OSBORNE,
              source: "BMJ Global Health (2022)",
              kind: "artículo",
              note: "Síntesis del enfoque de la OMS escrita por su equipo de trabajo.",
              lang: "en",
            },
            {
              title: "Educación para la salud: concepto y sus relaciones con la promoción, la alfabetización y la atención primaria",
              url: NASSAR,
              source: "Educación y Salud Boletín Científico (2024)",
              kind: "artículo",
              note: "Revisión en castellano sobre el concepto de educación para la salud.",
            },
          ],
        },
        {
          kind: "practica",
          title: "El diagnóstico de tu población",
          intro: "Primera pieza del entregable: a quién va dirigido tu kit y qué necesita poder hacer.",
          steps: [
            "Elegí el tema de tu kit y explicá por qué hace falta.",
            "Describí a la población destinataria con las preguntas de la tabla.",
            "Conversá con dos o tres pacientes, colegas o agentes comunitarios y anotá lo que aprendiste.",
            "Definí qué tiene que poder hacer la persona después de usar el material.",
            "Usá la consigna de abajo para ordenar el diagnóstico.",
          ],
          prompt: `Soy [profesión] y trabajo en [ámbito].
Quiero preparar materiales de educación para la salud sobre [tema] para [descripción general de la población, sin datos personales].
1. Ordená un perfil del destinatario: quién lo usa, qué sabe y cree, qué necesita poder hacer, dónde lo recibe y qué barreras puede tener.
2. Proponé cinco preguntas breves para conversar con pacientes y completar el perfil.
3. Sugerí qué formatos convendrían (folleto, infografía, video, audio) según el perfil.`,
          checklist: [
            "El tema responde a una necesidad real de los pacientes o de la comunidad.",
            "El perfil se completó conversando con personas reales.",
            "Está claro qué tiene que poder hacer la persona con el material.",
            "No se cargaron datos que identifiquen a nadie en la IA.",
          ],
          entrega: {
            title: "El diagnóstico de tu población",
            ask: "Presentá el tema de tu kit y por qué hace falta, el perfil de la población destinataria con lo que aprendiste al conversar con personas reales y lo que la persona tiene que poder hacer después de usar el material.",
            maxWords: 500,
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Qué busca la educación para la salud además de informar?", back: "Que la persona pueda usar la información en su vida." },
            { front: "¿Cuáles son las cuatro capacidades de la alfabetización en salud?", back: "Acceder, entender, evaluar y usar la información." },
            { front: "¿Qué cambia el enfoque de la OMS de 2022?", back: "La alfabetización en salud también depende de cómo comunican los servicios." },
            { front: "¿De dónde sale el diagnóstico de la población?", back: "De conversar con pacientes, equipo de salud y comunidad." },
            { front: "¿Qué datos no se cargan en la IA?", back: "Nombres, historias clínicas y todo lo que identifique a una persona." },
          ],
        },
      ],
      bibliografia: [
        `Nassar Tobón, A. C. (2024). Educación para la salud: concepto y sus relaciones con la pedagogía crítica, la promoción, la alfabetización y la atención primaria en salud. *Educación y Salud Boletín Científico, 12*(24), 66–72. [${NASSAR}](${NASSAR})`,
        `Osborne, R. H., Elmer, S., Hawkins, M., Cheng, C. C., Batterham, R. W., Dias, S., Good, S., Monteiro, M. G., Mikkelsen, B., Nadarajah, R. G., & Fones, G. (2022). Health literacy development is central to the prevention and control of non-communicable diseases. *BMJ Global Health, 7*(12), e010362. [${OSBORNE}](${OSBORNE})`,
        `World Health Organization. (2022). *Health literacy development for the prevention and control of noncommunicable diseases* (Vols. 1–4). [${OMS_2022}](${OMS_2022})`,
      ],
      quiz: [
        {
          prompt: "¿Qué diferencia a la educación para la salud de la promoción de la salud?",
          options: [
            "Son lo mismo",
            "La educación es la parte formativa y la promoción abarca también políticas y entornos",
            "La promoción solo se ocupa de folletos",
            "La educación solo se hace en escuelas",
          ],
          correct: 1,
          explanation: "La educación para la salud es una parte de la promoción de la salud.",
        },
        {
          prompt: "¿Cuál de estas no es una de las capacidades de la alfabetización en salud?",
          options: ["Acceder a la información", "Entenderla", "Memorizarla textual", "Usarla para decidir"],
          correct: 2,
          explanation: "Las capacidades son acceder, entender, evaluar y usar.",
        },
        {
          prompt: "Según el enfoque de la OMS de 2022, ¿de qué depende la alfabetización en salud?",
          options: [
            "Solo de la escolaridad de la persona",
            "También de cómo comunican los servicios y los profesionales",
            "Solo del acceso a internet",
            "De la edad de la persona",
          ],
          correct: 1,
          explanation: "La responsabilidad es compartida entre personas y servicios.",
        },
        {
          prompt: "¿Cómo conviene armar el perfil de la población destinataria?",
          options: [
            "Con suposiciones del equipo",
            "Conversando con pacientes, equipo de salud y comunidad",
            "Copiando el perfil de otro material",
            "Pidiéndole a la IA que lo invente",
          ],
          correct: 1,
          explanation: "El diagnóstico sale de personas reales.",
        },
        {
          prompt: "¿Qué descripción podés usar con la IA?",
          options: [
            "El nombre y la historia clínica de un paciente",
            "«Adultos mayores con diabetes tipo 2 de un centro de salud»",
            "La foto de una indicación con el nombre del paciente",
            "El documento de identidad del paciente",
          ],
          correct: 1,
          explanation: "Solo descripciones generales que no identifiquen a nadie.",
        },
      ],
    },

    // ───────────────────────── MÓDULO 2 ─────────────────────────
    {
      title: "Comunicación clara y lectura fácil con IA",
      goal: "Escribir y adaptar textos de salud en lenguaje claro y en lectura fácil, con la IA como apoyo y verificando su exactitud.",
      steps: [
        {
          kind: "lectura",
          title: "Escribir para que se entienda",
          body: `Un material de salud puede ser correcto y aun así no servir: si usa palabras técnicas, frases largas o pone lo importante al final, la persona no lo va a entender o no lo va a leer. Escribir claro es una habilidad que se aprende.

## Lenguaje claro

El **lenguaje claro** es una forma de escribir para que la persona encuentre lo que necesita, lo entienda a la primera lectura y pueda usarlo. Sus pautas principales son:

- **Lo más importante primero**: qué tiene que hacer la persona.
- **Frases cortas**, de una idea cada una.
- **Palabras comunes**: «presión alta» en lugar de «hipertensión arterial», o las dos juntas la primera vez.
- **Voz activa y trato directo**: «Tomá una pastilla por la mañana».
- **Pocos mensajes**: tres o cuatro por material.
- **Números simples**: «1 de cada 10 personas» en lugar de porcentajes complicados.

## Lectura fácil

La **lectura fácil** va un paso más allá: es un método de redacción, diseño y **validación** pensado para personas con dificultades de comprensión lectora, como personas con discapacidad intelectual, adultos mayores o personas que están aprendiendo el idioma. En el mundo hispanohablante la referencia es la **norma UNE 153101 de 2018**, que sigue siendo la referencia vigente. Lo que la distingue es que el texto lo **validan personas del público destinatario** antes de publicarlo.

:::ejemplo Una guía en lectura fácil
Plena inclusión Región de Murcia publicó en 2024 una guía de primeros auxilios en lectura fácil, redactada según la norma y validada por personas con discapacidad intelectual. Es un buen modelo para ver cómo se ordena la información, cómo se usan las imágenes y cómo se explican las palabras difíciles.
:::

## Qué muestran los estudios sobre la IA

Varios estudios de 2025 probaron modelos de lenguaje para simplificar materiales para pacientes:

- Un estudio con 60 materiales de organizaciones de salud de los Estados Unidos encontró que tres asistentes de IA bajaron el nivel de lectura de un nivel de secundaria a uno de primaria, pero con **inexactitudes** que exigían revisión humana.
- Otro, con 143 materiales sobre insuficiencia cardíaca, encontró que la IA los hizo más fáciles de leer sin perder exactitud según la revisión de un cardiólogo, aunque menos de un cuarto llegó al nivel recomendado.

La conclusión es la misma en todos: la IA es un buen **primer borrador**, no un producto terminado.

:::atencion Revisión clínica obligatoria
Al simplificar, la IA puede omitir una advertencia, cambiar una dosis o agregar algo que no estaba. Compará siempre la versión simplificada con el original y con la guía clínica vigente antes de usarla.
:::

:::pasos Simplificar un texto con IA
1. Abrí el **proyecto** del curso en Claude (o la conversación del curso en Gemini), donde ya está el perfil de tu población.
2. Pegá el texto original de un material que ya usás.
3. Pedí una versión en lenguaje claro con las pautas de este módulo y pedí que marque cada cambio de contenido, no solo de forma.
4. Compará las dos versiones frase por frase y verificá que no se perdió ni se agregó información clínica.
5. Leé la versión nueva en voz alta: si te trabás, la persona también se va a trabar.

Si no lo encontrás:
- [Guía oficial: proyectos en Claude](${CLAUDE_AYUDA}) (en inglés)
- [Guía oficial de Gemini: subir y analizar archivos](${GEMINI_AYUDA})
- [Ejemplo de guía de salud en lectura fácil](${LECTURA_FACIL}) (Plena inclusión Región de Murcia)
:::`,
        },
        {
          kind: "presentacion",
          title: "Del texto técnico al texto claro",
          intro: "Un recorrido visual por lo que leíste: cómo se transforma una indicación.",
          slides: [
            { tipo: "portada", titulo: "Escribir para que se entienda", bajada: "Módulo 2 · Lenguaje claro y lectura fácil" },
            {
              tipo: "comparacion",
              titulo: "La misma indicación",
              izq: { titulo: "Técnica", items: ["Administrar 850 mg c/12 h", "Control glucémico periódico", "Evitar hipoglucemias"] },
              der: { titulo: "Clara", items: ["Tomá 1 pastilla en el desayuno y 1 en la cena", "Medí tu azúcar como te indicaron", "Si te sentís débil o con sudor frío, comé algo dulce"] },
            },
            {
              tipo: "tarjetas",
              titulo: "Pautas del lenguaje claro",
              tarjetas: [
                { icono: "1️⃣", titulo: "Primero lo importante", texto: "Qué tiene que hacer la persona" },
                { icono: "✂️", titulo: "Frases cortas", texto: "Una idea por frase" },
                { icono: "💬", titulo: "Palabras comunes", texto: "O la técnica explicada la primera vez" },
                { icono: "🎯", titulo: "Pocos mensajes", texto: "Tres o cuatro por material" },
              ],
            },
            {
              tipo: "lista",
              titulo: "Lo que agrega la lectura fácil",
              items: [
                "Un método de redacción y de diseño",
                "Pensado para personas con dificultades de comprensión",
                "Validación con personas del público destinatario",
                "Norma UNE 153101 como referencia",
              ],
            },
            {
              tipo: "pedido",
              titulo: "Un pedido a la IA para simplificar",
              fragmentos: [
                { texto: "Con este texto y este perfil del destinatario,", etiqueta: "Material propio" },
                { texto: "escribí una versión en lenguaje claro", etiqueta: "Tarea" },
                { texto: "con frases cortas y lo importante primero.", etiqueta: "Formato" },
                { texto: "Marcá cada cambio de contenido.", etiqueta: "Revisión" },
              ],
            },
            {
              tipo: "tabla",
              titulo: "Lo que muestran los estudios de 2025",
              columnas: ["Estudio", "Materiales", "Resultado"],
              filas: [
                ["Tres asistentes de IA", "60", "Más fáciles, con inexactitudes"],
                ["Insuficiencia cardíaca", "143", "Más fáciles, exactitud revisada"],
              ],
              nota: "En los dos, la revisión humana es necesaria.",
            },
            { tipo: "cierre", frase: "La IA escribe el borrador. Vos verificás.", bajada: "Seguí con el esquema del módulo." },
          ],
        },
        {
          kind: "esquema",
          title: "Lenguaje claro y lectura fácil",
          intro: "Dos niveles de adaptación del texto.",
          diagram: {
            type: "comparacion",
            left: { title: "Lenguaje claro", items: ["Para todo el público", "Pautas de redacción", "Lo importante primero", "Se revisa con colegas"] },
            right: { title: "Lectura fácil", items: ["Para personas con dificultades de comprensión", "Método con norma propia", "Diseño e imágenes de apoyo", "Se valida con el público destinatario"] },
          },
        },
        {
          kind: "audiovisual",
          format: "podcast",
          title: "Podcast: escribir para que se entienda",
          minutes: 5,
          script: [
            "Apertura: un material correcto que nadie entiende no sirve.",
            "Las pautas del lenguaje claro con ejemplos de indicaciones.",
            "Qué agrega la lectura fácil y por qué se valida con el público.",
            "Qué encontraron los estudios de 2025 al simplificar materiales con IA.",
            "Cómo comparar la versión simplificada con el original.",
            "La lectura en voz alta como prueba final.",
          ],
        },
        {
          kind: "infografia",
          title: "Mapa del módulo",
          intro: "Lo que hace falta para que un texto de salud se entienda.",
          map: {
            center: "Texto claro",
            branches: [
              { title: "Contenido", items: ["Lo importante primero", "Tres o cuatro mensajes", "Números simples"] },
              { title: "Redacción", items: ["Frases cortas", "Palabras comunes", "Trato directo"] },
              { title: "Lectura fácil", items: ["Norma UNE 153101", "Validación con el público"] },
              { title: "Con IA", items: ["Borrador simplificado", "Comparación con el original", "Revisión clínica"] },
            ],
          },
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Ejemplos y estudios sobre textos de salud claros.",
          items: [
            {
              title: "Primeros auxilios para todas las personas (guía en lectura fácil)",
              url: LECTURA_FACIL,
              source: "Plena inclusión Región de Murcia (2024)",
              kind: "guía",
              note: "Modelo de material de salud en lectura fácil, validado por personas con discapacidad intelectual.",
            },
            {
              title: "Enhancing the readability of online patient education materials using large language models",
              url: WILL,
              source: "Journal of Medical Internet Research (2025)",
              kind: "investigación",
              note: "Compara tres asistentes de IA al simplificar 60 materiales para pacientes.",
              lang: "en",
            },
            {
              title: "Improving the readability of heart failure patient education materials using GPT-4",
              url: KING,
              source: "JMIR Cardio (2025)",
              kind: "investigación",
              note: "Simplificación de 143 materiales con revisión de exactitud por un cardiólogo.",
              lang: "en",
            },
          ],
        },
        {
          kind: "practica",
          title: "Tu texto claro",
          intro: "Segunda pieza del entregable: el texto central de tu kit, en lenguaje claro.",
          steps: [
            "Elegí el texto central de tu kit: el que dice lo que la persona tiene que hacer.",
            "Escribí o pedí a la IA una versión en lenguaje claro con las pautas del módulo.",
            "Compará la versión nueva con el original y con la guía clínica vigente.",
            "Leela en voz alta y ajustá lo que suene difícil.",
            "Usá la consigna de abajo para preparar el borrador.",
          ],
          prompt: `Este es el perfil de mi población destinataria: [perfil del módulo 1].
Este es el texto original de mi material: [texto].
1. Escribí una versión en lenguaje claro: lo importante primero, frases cortas, palabras comunes, trato directo y tres o cuatro mensajes como máximo.
2. Hacé una tabla con cada cambio de contenido (no de forma) entre el original y la versión nueva.
3. Señalá con [VERIFICAR] cualquier dato clínico que tenga que revisar con la guía vigente.`,
          checklist: [
            "Lo que la persona tiene que hacer aparece primero.",
            "Las frases son cortas y las palabras técnicas están explicadas.",
            "No se perdió ni se agregó información clínica respecto del original.",
            "El texto se leyó en voz alta y se ajustó.",
          ],
          entrega: {
            title: "Tu texto claro",
            ask: "Presentá el texto original y la versión en lenguaje claro de tu material central, la tabla de cambios de contenido entre las dos y cómo verificaste la exactitud clínica de la versión nueva.",
            maxWords: 700,
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Qué va primero en un texto en lenguaje claro?", back: "Lo que la persona tiene que hacer." },
            { front: "¿Cuántos mensajes conviene por material?", back: "Tres o cuatro." },
            { front: "¿Qué distingue a la lectura fácil del lenguaje claro?", back: "Es un método con norma propia que se valida con el público destinatario." },
            { front: "¿Qué encontraron los estudios de 2025 sobre la IA?", back: "Que simplifica bien, pero puede introducir inexactitudes." },
            { front: "¿Qué prueba simple sirve al final?", back: "Leer el texto en voz alta." },
          ],
        },
      ],
      bibliografia: [
        `King, R. C., Samaan, J. S., Haquang, J., Bharani, V., Margolis, S., Srinivasan, N., Peng, Y., Yeo, Y. H., & Ghashghaei, R. (2025). Improving the readability of institutional heart failure–related patient education materials using GPT-4: Observational study. *JMIR Cardio, 9*, e68817. [${KING}](${KING})`,
        `Molina Vázquez, F., & Sánchez Nadal, M. (2024). *Primeros auxilios para todas las personas* [Guía en lectura fácil]. Plena inclusión Región de Murcia. [${LECTURA_FACIL}](${LECTURA_FACIL})`,
        `Will, J., Gupta, M., Zaretsky, J., Dowlath, A., Testa, P., & Feldman, J. (2025). Enhancing the readability of online patient education materials using large language models: Cross-sectional study. *Journal of Medical Internet Research, 27*, e69955. [${WILL}](${WILL})`,
      ],
      quiz: [
        {
          prompt: "¿Cuál de estas frases está en lenguaje claro?",
          options: [
            "Se recomienda la administración de la medicación cada 12 horas",
            "Tomá 1 pastilla en el desayuno y 1 en la cena",
            "Proceder a la ingesta del comprimido según pauta",
            "La posología indicada es bid",
          ],
          correct: 1,
          explanation: "Trato directo, palabras comunes y la acción primero.",
        },
        {
          prompt: "¿Qué distingue a la lectura fácil?",
          options: [
            "Que usa letra más grande",
            "Que es un método con norma propia que se valida con el público destinatario",
            "Que no lleva imágenes",
            "Que solo sirve para niños",
          ],
          correct: 1,
          explanation: "La validación con personas del público es su rasgo distintivo.",
        },
        {
          prompt: "¿Qué encontraron los estudios de 2025 al simplificar materiales con IA?",
          options: [
            "Que la IA no logra simplificar",
            "Que simplifica, pero puede introducir inexactitudes",
            "Que el resultado no necesita revisión",
            "Que empeora la legibilidad",
          ],
          correct: 1,
          explanation: "La IA es un buen borrador que exige revisión humana.",
        },
        {
          prompt: "¿Qué tenés que comparar después de simplificar un texto con IA?",
          options: [
            "Solo la cantidad de palabras",
            "La versión nueva con el original y con la guía clínica vigente",
            "El color de la letra",
            "Nada, si se lee bien está listo",
          ],
          correct: 1,
          explanation: "Así se detecta si se perdió o se agregó información clínica.",
        },
        {
          prompt: "¿Cuántos mensajes conviene incluir en un material breve?",
          options: ["Todos los posibles", "Tres o cuatro", "Uno solo, siempre", "Diez"],
          correct: 1,
          explanation: "Pocos mensajes se recuerdan mejor.",
        },
      ],
    },

    // ───────────────────────── MÓDULO 3 ─────────────────────────
    {
      title: "Producir materiales: folletos, infografías y videos",
      goal: "Producir materiales en distintos formatos con apoyo de la IA y evaluarlos con herramientas reconocidas.",
      steps: [
        {
          kind: "lectura",
          title: "Elegir el formato y evaluarlo",
          body: `Con el texto claro listo, llega el momento de darle forma. El formato se elige según el **perfil del destinatario** y el **lugar donde va a recibir** el material, no según la herramienta que tengamos más a mano.

## Qué formato para qué

| Formato | Conviene cuando | Cuidados |
|---|---|---|
| Folleto impreso | La persona se lo lleva a la casa y lo consulta | Poco texto, letra grande, mucho espacio en blanco |
| Infografía | Hay pasos o datos que se entienden mejor con imágenes | Una idea por bloque, recorrido de lectura claro |
| Video breve | Hay que mostrar cómo se hace algo | 1 a 3 minutos, subtítulos, un solo tema |
| Audio | La persona tiene dificultades para leer o lo recibe por mensajería | Voz pausada, mensajes repetidos al final |
| Cartel | Sala de espera o espacio comunitario | Un solo mensaje, se lee de lejos |

## Imágenes que ayudan

- Que **muestren la acción** que tiene que hacer la persona, no adornos.
- Que **se parezcan** a la población destinataria y a su entorno.
- Sin imágenes que asusten o culpabilicen.
- Con un texto breve que diga qué muestra cada una.

## Herramientas para evaluar

Dos herramientas reconocidas internacionalmente, anteriores a 2021, siguen siendo la referencia vigente para evaluar materiales para pacientes:

- **PEMAT** (Herramienta de Evaluación de Materiales de Educación para Pacientes), de la Agencia de Investigación y Calidad en Salud de los Estados Unidos (AHRQ). Evalúa dos cosas: si el material **se entiende** y si se puede **poner en práctica**. Tiene una versión para impresos y otra para audiovisuales, y hay traducción al castellano. Cada ítem se marca «de acuerdo» o «en desacuerdo» y se calcula un porcentaje para cada dimensión.
- **Índice de Comunicación Clara** de los Centros para el Control y la Prevención de Enfermedades (CDC). Revisa si el material tiene un mensaje principal claro, una acción concreta, lenguaje simple y datos de riesgo bien explicados.

:::dato Un umbral de referencia
En el PEMAT, un material con puntajes bajos en comprensión o en puesta en práctica necesita revisión. Usá el puntaje para comparar versiones de tu material y ver si mejoró, más que como nota absoluta.
:::

## Dónde ayuda la IA

- **Proponer** la estructura de un folleto o de una infografía a partir del texto claro.
- **Escribir el guion** de un video o un audio breve.
- **Generar imágenes** ilustrativas, revisando que muestren la acción correcta.
- **Hacer una primera evaluación** con los ítems del PEMAT, que después revisás vos.

:::atencion Imágenes generadas con IA
Las imágenes generadas pueden mostrar procedimientos incorrectos, manos con dedos de más o equipos que no existen. Revisá cada imagen con el mismo cuidado que un dato clínico.
:::

:::pasos De texto claro a folleto
1. Pedile a la IA, con tu texto claro, una estructura de folleto: título, tres o cuatro bloques con un mensaje cada uno y qué imagen acompaña cada bloque.
2. Abrí **Canva** y buscá una plantilla de folleto o de infografía en el buscador de plantillas.
3. Reemplazá los textos de la plantilla por los tuyos y cambiá las imágenes por otras que muestren la acción.
4. Descargá el folleto en PDF.
5. Evaluá el folleto con el PEMAT para impresos y anotá los ítems en desacuerdo para corregirlos.

Si no lo encontrás:
- [PEMAT para impresos en castellano](${PEMAT_ES}) (AHRQ)
- [Índice de Comunicación Clara](${CDC_INDICE}) (CDC, en inglés)
- Pedile a la misma IA: «¿Dónde está la opción X en la versión actual de esta aplicación?». Si la respuesta no coincide con lo que ves, la guía oficial manda.
:::`,
        },
        {
          kind: "esquema",
          title: "Las dos dimensiones del PEMAT",
          intro: "Un material sirve si se entiende y si se puede poner en práctica.",
          diagram: {
            type: "comparacion",
            left: { title: "Se entiende", items: ["Propósito claro", "Palabras comunes", "Información ordenada", "Imágenes que ayudan"] },
            right: { title: "Se puede poner en práctica", items: ["Dice qué hacer", "Pasos concretos", "Una acción por vez", "Herramientas de apoyo"] },
          },
        },
        {
          kind: "audiovisual",
          format: "video",
          title: "Video: el formato al servicio del mensaje",
          minutes: 5,
          script: [
            "Apertura: el formato se elige según el destinatario y el lugar.",
            "Folleto, infografía, video, audio y cartel: cuándo conviene cada uno.",
            "Imágenes que muestran la acción y se parecen a la población.",
            "El PEMAT: comprensión y puesta en práctica.",
            "El Índice de Comunicación Clara del CDC.",
            "La IA para estructurar, escribir guiones e ilustrar, revisando cada imagen.",
          ],
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Las herramientas de referencia para evaluar materiales.",
          items: [
            {
              title: "PEMAT para materiales impresos (en castellano)",
              url: PEMAT_ES,
              source: "AHRQ",
              kind: "plantilla",
              note: "Herramienta de referencia vigente para evaluar comprensión y puesta en práctica.",
            },
            {
              title: "CDC Clear Communication Index",
              url: CDC_INDICE,
              source: "CDC",
              kind: "guía",
              note: "Índice de referencia vigente para revisar materiales de comunicación en salud.",
              lang: "en",
            },
          ],
        },
        {
          kind: "practica",
          title: "Tus materiales",
          intro: "Tercera pieza del entregable: los materiales del kit en sus formatos.",
          steps: [
            "Elegí al menos dos formatos según el perfil de tu población.",
            "Producí cada material a partir de tu texto claro.",
            "Revisá cada imagen y cada dato clínico.",
            "Evaluá cada material con el PEMAT y corregí los ítems en desacuerdo.",
            "Usá la consigna de abajo para preparar los borradores.",
          ],
          prompt: `Este es el texto claro de mi material: [texto del módulo 2].
Mi población destinataria es: [perfil].
1. Proponé la estructura de un folleto con título y tres o cuatro bloques, e indicá qué imagen acompaña cada bloque.
2. Escribí el guion de un video o un audio de 90 segundos con el mismo contenido.
3. Revisá el folleto con los ítems de comprensión y puesta en práctica del PEMAT y decime cuáles no se cumplen.`,
          checklist: [
            "Los formatos responden al perfil y al lugar donde se recibe el material.",
            "Las imágenes muestran la acción y fueron revisadas.",
            "Cada material fue evaluado con el PEMAT.",
            "Los ítems en desacuerdo se corrigieron.",
          ],
          entrega: {
            title: "Tus materiales",
            ask: "Presentá al menos dos materiales de tu kit en formatos distintos, por qué elegiste esos formatos, los puntajes del PEMAT de cada uno y qué corregiste a partir de la evaluación.",
            maxWords: 600,
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Según qué se elige el formato?", back: "Según el perfil del destinatario y el lugar donde recibe el material." },
            { front: "¿Qué evalúa el PEMAT?", back: "Si el material se entiende y si se puede poner en práctica." },
            { front: "¿Qué tienen que mostrar las imágenes?", back: "La acción que tiene que hacer la persona." },
            { front: "¿Para qué sirve mejor el puntaje del PEMAT?", back: "Para comparar versiones y ver si el material mejoró." },
            { front: "¿Qué se revisa en una imagen generada con IA?", back: "Que muestre el procedimiento correcto y no tenga errores." },
          ],
        },
      ],
      bibliografia: [
        `Centers for Disease Control and Prevention. (2014). *CDC Clear Communication Index*. [${CDC_INDICE}](${CDC_INDICE}) (clásico, referencia vigente del área)`,
        `Shoemaker, S. J., Wolf, M. S., & Brach, C. (2014). Development of the Patient Education Materials Assessment Tool (PEMAT): A new measure of understandability and actionability for print and audiovisual patient information. *Patient Education and Counseling, 96*(3), 395–403. [${PEMAT_ART}](${PEMAT_ART}) (clásico, referencia vigente del área)`,
        `King, R. C., Samaan, J. S., Haquang, J., Bharani, V., Margolis, S., Srinivasan, N., Peng, Y., Yeo, Y. H., & Ghashghaei, R. (2025). Improving the readability of institutional heart failure–related patient education materials using GPT-4: Observational study. *JMIR Cardio, 9*, e68817. [${KING}](${KING})`,
      ],
      quiz: [
        {
          prompt: "Hay que mostrar cómo se usa un inhalador. ¿Qué formato conviene?",
          options: ["Un cartel", "Un video breve", "Un texto largo", "Una tabla de datos"],
          correct: 1,
          explanation: "El video muestra cómo se hace algo.",
        },
        {
          prompt: "¿Qué dos dimensiones evalúa el PEMAT?",
          options: [
            "Color y tipografía",
            "Comprensión y puesta en práctica",
            "Costo y tiempo de producción",
            "Cantidad de páginas e imágenes",
          ],
          correct: 1,
          explanation: "Si se entiende y si se puede llevar a la acción.",
        },
        {
          prompt: "¿Qué imagen conviene en un folleto para pacientes?",
          options: [
            "Una que asuste para que la persona se cuide",
            "Una que muestre la acción que tiene que hacer",
            "Un adorno para llenar espacio",
            "Una foto de un órgano enfermo",
          ],
          correct: 1,
          explanation: "Las imágenes tienen que ayudar a entender y a hacer.",
        },
        {
          prompt: "¿Cómo conviene usar el puntaje del PEMAT?",
          options: [
            "Como nota absoluta para aprobar el material",
            "Para comparar versiones y ver si mejoró",
            "Para elegir la tipografía",
            "No sirve para nada",
          ],
          correct: 1,
          explanation: "Es útil para ver el efecto de las correcciones.",
        },
        {
          prompt: "¿Qué hacés con una imagen generada por IA para un material?",
          options: [
            "La usás si es linda",
            "La revisás con el mismo cuidado que un dato clínico",
            "La usás sin mirarla",
            "La agrandás para que se vea mejor",
          ],
          correct: 1,
          explanation: "Puede mostrar procedimientos incorrectos.",
        },
      ],
    },

    // ───────────────────────── MÓDULO 4 ─────────────────────────
    {
      title: "Enseñar, verificar y validar",
      goal: "Aplicar la técnica de enseñar y verificar en la consulta y validar los materiales con usuarios antes de difundirlos.",
      steps: [
        {
          kind: "lectura",
          title: "Comprobar que se entendió",
          body: `Un material bien escrito y bien diseñado todavía puede fallar. La única forma de saber si funciona es **comprobarlo con las personas** que lo van a usar: en la consulta, con la técnica de enseñar y verificar, y antes de difundirlo, con una validación con usuarios.

## Enseñar y verificar

La técnica de **enseñar y verificar** (en inglés, *teach-back*) consiste en pedirle a la persona que explique **con sus palabras** lo que entendió. No es un examen: es una forma de comprobar si **nosotros** explicamos bien.

1. **Explicá** con lenguaje claro y con el material a mano.
2. **Pedí** que lo cuente con sus palabras: «Para estar seguro de que me expliqué bien, ¿me contás cómo vas a tomar la medicación?».
3. **Escuchá** sin interrumpir.
4. **Volvé a explicar** lo que no quedó claro, de otra manera.
5. **Verificá de nuevo** hasta que la explicación sea correcta.

:::ejemplo La diferencia en la pregunta
«¿Entendió?» casi siempre recibe un «sí». «¿Me contás qué vas a hacer si te sube la fiebre?» muestra lo que de verdad quedó.
:::

## Qué dice la evidencia

Una revisión sistemática de 2021 sobre el uso de enseñar y verificar en pacientes con cáncer encontró mejoras en la alfabetización en salud, la autoeficacia, los síntomas y el malestar emocional. Publicaciones de 2025 la siguen recomendando como una de las herramientas más simples y eficaces para mejorar la comprensión.

## Validar los materiales con usuarios

Antes de difundir un material conviene probarlo con **cinco a diez personas** del público destinatario:

- **Leer y explicar**: la persona lee el material y cuenta qué entendió.
- **Encontrar**: «¿Dónde dice qué hacer si te olvidás una dosis?».
- **Opinar**: qué le gustó, qué le costó, qué le falta.
- **Registrar** las respuestas en una planilla y corregir lo que falló en más de una persona.

En la lectura fácil, esta validación es obligatoria y la hacen personas formadas para hacerlo.

## Cuidado y consentimiento

Si la validación forma parte de un proyecto de investigación, necesita la aprobación de un comité de ética y el consentimiento informado de los participantes. El propio consentimiento también tiene que estar en lenguaje claro.

## Dónde ayuda la IA

- **Preparar** frases para enseñar y verificar sobre el tema del kit.
- **Armar** la guía de preguntas para la validación con usuarios.
- **Ordenar** las respuestas de la validación, sin datos que identifiquen a nadie.

:::atencion La IA no reemplaza la prueba con personas
La IA puede anticipar dificultades, pero no sabe cómo va a leer el material una persona real. La validación con usuarios no se saltea.
:::

:::pasos Una guía de validación en un formulario
1. Pedile a la IA, con tu material y el perfil de tu población, cinco preguntas para validar el material con usuarios.
2. Revisá las preguntas: tienen que pedir que la persona explique o encuentre algo, no que diga si le gustó.
3. Creá un **formulario** nuevo en Formularios de Google con esas preguntas y una pregunta final abierta.
4. Usá el formulario para registrar las respuestas de cada persona durante la validación, sin pedir nombres.
5. Revisá las respuestas en la hoja de cálculo vinculada y marcá lo que falló en más de una persona.

Si no lo encontrás:
- [Guía oficial de Formularios de Google](${FORMS_AYUDA})
- [PEMAT para impresos en castellano](${PEMAT_ES}) (para volver a evaluar el material corregido)
- Si la validación es presencial y sin conexión, usá una planilla impresa y cargá los datos después.
:::`,
        },
        {
          kind: "esquema",
          title: "El ciclo de enseñar y verificar",
          intro: "Se repite hasta que la persona lo explica bien.",
          diagram: {
            type: "ciclo",
            center: "Comprensión",
            steps: [
              { title: "Explicar", text: "Con lenguaje claro y el material a mano." },
              { title: "Pedir", text: "Que lo cuente con sus palabras." },
              { title: "Escuchar", text: "Sin interrumpir." },
              { title: "Volver a explicar", text: "Lo que no quedó claro, de otra manera." },
            ],
          },
        },
        {
          kind: "audiovisual",
          format: "podcast",
          title: "Podcast: ¿me contás qué vas a hacer?",
          minutes: 5,
          script: [
            "Apertura: un material solo funciona si se comprueba con personas.",
            "La técnica de enseñar y verificar en cinco pasos.",
            "Por qué «¿entendió?» no sirve y qué preguntar en su lugar.",
            "La evidencia de la revisión de 2021 y las publicaciones de 2025.",
            "Cómo validar un material con cinco a diez personas del público.",
            "Consentimiento, ética y el lugar de la IA en la validación.",
          ],
        },
        {
          kind: "infografia",
          title: "Mapa del módulo",
          intro: "Cómo se comprueba que un material funciona.",
          map: {
            center: "Material validado",
            branches: [
              { title: "En la consulta", items: ["Explicar con el material", "Pedir que lo cuente", "Volver a explicar"] },
              { title: "Con usuarios", items: ["Cinco a diez personas", "Leer, explicar y encontrar", "Registrar y corregir"] },
              { title: "Cuidados", items: ["Comité de ética si es investigación", "Consentimiento en lenguaje claro"] },
              { title: "Con IA", items: ["Frases para verificar", "Guía de preguntas", "Orden de respuestas sin datos personales"] },
            ],
          },
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "La técnica de enseñar y verificar.",
          items: [
            {
              title: "Effects of the teach-back method among cancer patients: a systematic review",
              url: CHOI,
              source: "Supportive Care in Cancer (2021)",
              kind: "investigación",
              note: "Revisión sistemática sobre los efectos de enseñar y verificar.",
              lang: "en",
            },
            {
              title: "The teach-back method as a tool for health literacy",
              url: MAHMOODI,
              source: "Health Promotion Perspectives (2025)",
              kind: "artículo",
              note: "Carta breve sobre por qué recomendar la técnica para mejorar la comprensión.",
              lang: "en",
            },
          ],
        },
        {
          kind: "practica",
          title: "La validación de tu kit",
          intro: "Cuarta pieza del entregable: cómo comprobaste que tus materiales funcionan.",
          steps: [
            "Escribí tres frases para enseñar y verificar sobre el tema de tu kit.",
            "Armá la guía de preguntas para validar los materiales con usuarios.",
            "Validá al menos un material con cinco personas del público destinatario o, si no es posible todavía, planificá cómo lo vas a hacer.",
            "Registrá lo que falló y corregí el material.",
            "Usá la consigna de abajo para preparar la guía.",
          ],
          prompt: `Este es mi material: [material].
Mi población destinataria es: [perfil].
1. Escribí tres frases para enseñar y verificar sobre este tema, que pidan a la persona explicar con sus palabras.
2. Proponé cinco preguntas para validar el material con usuarios: que pidan explicar o encontrar algo, no opinar si les gustó.
3. Armá una planilla para registrar las respuestas sin datos personales.`,
          checklist: [
            "Las frases piden explicar con las propias palabras.",
            "La guía de validación pide explicar o encontrar, no solo opinar.",
            "Se validó o se planificó la validación con personas del público destinatario.",
            "Se corrigió lo que falló en más de una persona.",
          ],
          entrega: {
            title: "La validación de tu kit",
            ask: "Presentá tus frases para enseñar y verificar, la guía de validación con usuarios, los resultados de la validación (o el plan para hacerla) y las correcciones que hiciste a partir de lo que encontraste.",
            maxWords: 600,
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Qué comprueba la técnica de enseñar y verificar?", back: "Si nosotros explicamos bien." },
            { front: "¿Por qué no sirve preguntar «¿entendió?»?", back: "Porque casi siempre recibe un «sí»." },
            { front: "¿Con cuántas personas conviene validar un material?", back: "Con cinco a diez del público destinatario." },
            { front: "¿Qué piden las preguntas de validación?", back: "Que la persona explique o encuentre algo en el material." },
            { front: "¿Qué hace falta si la validación es parte de una investigación?", back: "Aprobación de un comité de ética y consentimiento informado." },
          ],
        },
      ],
      bibliografia: [
        `Choi, S., & Choi, J. (2021). Effects of the teach-back method among cancer patients: A systematic review of the literature. *Supportive Care in Cancer, 29*(12), 7259–7268. [${CHOI}](${CHOI})`,
        `Mahmoodi, H. (2025). Empowering patients through effective communication: The teach-back method as a tool for health literacy. *Health Promotion Perspectives, 15*(3), 211–212. [${MAHMOODI}](${MAHMOODI})`,
      ],
      quiz: [
        {
          prompt: "¿Qué pregunta corresponde a la técnica de enseñar y verificar?",
          options: [
            "¿Entendió?",
            "¿Me contás cómo vas a tomar la medicación?",
            "¿Tiene alguna duda?",
            "¿Le quedó claro todo?",
          ],
          correct: 1,
          explanation: "Pide que la persona explique con sus palabras.",
        },
        {
          prompt: "Si la persona explica mal una indicación, ¿qué hacés?",
          options: [
            "Le decís que estudie el folleto",
            "Volvés a explicar de otra manera y verificás de nuevo",
            "Pasás al siguiente tema",
            "Le das una nota",
          ],
          correct: 1,
          explanation: "El ciclo se repite hasta que la explicación sea correcta.",
        },
        {
          prompt: "¿Qué encontró la revisión de 2021 en pacientes con cáncer?",
          options: [
            "Que la técnica no tiene efectos",
            "Mejoras en alfabetización en salud, autoeficacia y síntomas",
            "Que solo sirve para niños",
            "Que reemplaza el tratamiento",
          ],
          correct: 1,
          explanation: "Es una técnica simple con efectos documentados.",
        },
        {
          prompt: "¿Cuál es una buena pregunta para validar un folleto?",
          options: [
            "¿Te gustaron los colores?",
            "¿Dónde dice qué hacer si te olvidás una dosis?",
            "¿Lo leerías?",
            "¿Es lindo?",
          ],
          correct: 1,
          explanation: "Las preguntas de validación piden encontrar o explicar algo.",
        },
        {
          prompt: "¿Puede la IA reemplazar la validación con usuarios?",
          options: [
            "Sí, siempre",
            "No, porque no sabe cómo va a leer el material una persona real",
            "Sí, si el texto es corto",
            "Sí, si se usa un modelo pago",
          ],
          correct: 1,
          explanation: "La IA anticipa dificultades, pero la prueba con personas no se saltea.",
        },
      ],
    },
  ],
  deliverable: {
    title: "Kit de materiales de educación para la salud sobre un tema de la especialidad, validado",
    description: "Un conjunto de materiales para pacientes o para la comunidad sobre un tema de tu especialidad, escrito en lenguaje claro, producido en al menos dos formatos, evaluado con herramientas reconocidas y validado con personas del público destinatario.",
    steps: [
      "El diagnóstico de la población destinataria (módulo 1).",
      "El texto central en lenguaje claro, con su verificación clínica (módulo 2).",
      "Los materiales en al menos dos formatos, evaluados con el PEMAT (módulo 3).",
      "Las frases para enseñar y verificar y la validación con usuarios (módulo 4).",
      "Un texto de integración que explique la coherencia del kit.",
    ],
    criteria: [
      "El kit responde a una necesidad real y a un perfil construido con personas reales.",
      "Los textos siguen las pautas del lenguaje claro y su contenido clínico fue verificado.",
      "Los formatos responden al perfil y fueron evaluados con el PEMAT.",
      "Los materiales se validaron, o se planificó su validación, con el público destinatario.",
      "No se usaron datos de pacientes con herramientas de IA.",
    ],
    integracion: {
      ask: "Explicá la coherencia de tu kit: cómo el diagnóstico de la población orientó el texto, los formatos y la validación, qué cambió en los materiales a partir de la evaluación y de la prueba con personas y cómo vas a usar el kit en tu trabajo.",
      maxWords: 300,
    },
  },
  final: [
    {
      prompt: "¿Qué busca la educación para la salud además de dar información?",
      options: ["Que la persona memorice", "Que la persona pueda usar la información en su vida", "Que el material sea largo", "Que el paciente no pregunte"],
      correct: 1,
      explanation: "El objetivo es que la información se use para decidir y cuidarse.",
    },
    {
      prompt: "Según el enfoque de la OMS de 2022, ¿de quién depende la alfabetización en salud?",
      options: ["Solo del paciente", "De las personas y también de cómo comunican los servicios", "Solo de la escuela", "Solo de internet"],
      correct: 1,
      explanation: "Es una responsabilidad compartida.",
    },
    {
      prompt: "¿Qué va primero en un texto en lenguaje claro?",
      options: ["Los antecedentes científicos", "Lo que la persona tiene que hacer", "Las advertencias legales", "El logo de la institución"],
      correct: 1,
      explanation: "La acción principal va al comienzo.",
    },
    {
      prompt: "¿Qué distingue a la lectura fácil del lenguaje claro?",
      options: ["Usa más palabras", "Se valida con el público destinatario según una norma", "No tiene imágenes", "Solo se usa en carteles"],
      correct: 1,
      explanation: "La validación con personas del público es su rasgo central.",
    },
    {
      prompt: "¿Qué hacés después de simplificar un texto con IA?",
      options: [
        "Lo publicás",
        "Lo comparás con el original y con la guía clínica vigente",
        "Le pedís a la IA que lo vuelva a simplificar",
        "Le agregás más palabras técnicas",
      ],
      correct: 1,
      explanation: "La IA puede introducir inexactitudes al simplificar.",
    },
    {
      prompt: "¿Según qué se elige el formato de un material?",
      options: ["Según la herramienta que más nos gusta", "Según el perfil del destinatario y el lugar donde lo recibe", "Según el presupuesto solamente", "Siempre folleto"],
      correct: 1,
      explanation: "El formato está al servicio del mensaje y de la persona.",
    },
    {
      prompt: "¿Qué evalúa el PEMAT?",
      options: ["El diseño gráfico", "La comprensión y la puesta en práctica", "La cantidad de páginas", "El costo de impresión"],
      correct: 1,
      explanation: "Si el material se entiende y si se puede llevar a la acción.",
    },
    {
      prompt: "¿Qué comprueba la técnica de enseñar y verificar?",
      options: ["Si el paciente estudió", "Si nosotros explicamos bien", "Si el paciente tiene buena memoria", "Si el material es lindo"],
      correct: 1,
      explanation: "No es un examen al paciente sino a nuestra explicación.",
    },
    {
      prompt: "¿Con cuántas personas conviene validar un material?",
      options: ["Con una sola", "Con cinco a diez del público destinatario", "Con cien", "Con nadie, alcanza con la IA"],
      correct: 1,
      explanation: "Un grupo chico ya muestra la mayoría de los problemas.",
    },
    {
      prompt: "¿Qué datos se pueden usar con la IA para preparar los materiales?",
      options: [
        "Historias clínicas completas",
        "Descripciones generales de la población, sin datos personales",
        "Nombres y teléfonos de los pacientes",
        "Fotos de pacientes reales",
      ],
      correct: 1,
      explanation: "Nunca se cargan datos que identifiquen a una persona.",
    },
  ],
};

export default curso;
