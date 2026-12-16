import type { CourseContent } from "./types";

const CLAUDE_AYUDA = "https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects";
const GEMINI_AYUDA = "https://support.google.com/gemini/answer/14903178?hl=es-419";

const curso: CourseContent = {
  slug: "diseno-cursos-virtuales-ia",
  welcome:
    "Un curso virtual no es una carpeta de archivos: es una experiencia que alguien recorre sin tenerte al lado. En este curso vas a diseñar una unidad virtual completa con apoyo de IA en cada etapa (análisis, objetivos, secuencia, actividades, evaluación y accesibilidad) y vas a dejarla montada en tu aula, lista para usar. En el camino, vas a mirar con ojos de diseñador este mismo curso que estás haciendo.",
  outcomes: [
    "Planificar el curso virtual como un proyecto, elegir la plataforma, analizar a los destinatarios y escribir objetivos observables.",
    "Elegir estrategias y recursos y organizar una secuencia semanal con actividades que generen interacción.",
    "Planificar la evaluación de la unidad, con cuestionarios que devuelven información útil.",
    "Montar la unidad en Moodle o Google Classroom con criterios de accesibilidad.",
    "Revisar la calidad del diseño con una lista de control antes de abrir el aula.",
  ],
  herramientas: [
    { name: "Claude", url: "https://claude.ai", note: "Asistente de IA para analizar, planificar y revisar el diseño de la unidad." },
    { name: "Gemini", url: "https://gemini.google.com", note: "Asistente de IA de Google, otra opción para las mismas tareas." },
    { name: "Google Classroom", url: "https://classroom.google.com", note: "Aula virtual gratuita con cuenta de Google, si tu institución no tiene otra." },
    { name: "Documentación de Moodle", url: "https://docs.moodle.org/en/Activities", note: "Guía oficial de Moodle (en inglés), si tu institución usa ese campus." },
  ],
  primerosPasos: `:::pasos Dejar listas el aula y la IA
1. Elegí dónde vas a montar la unidad. Si tu institución tiene un campus Moodle, pedí un espacio de prueba o usá una materia tuya sin estudiantes. Si no, entrá en **Google Classroom** con tu cuenta de Google y creá una clase de prueba con el botón **+**.
2. Elegí un asistente de IA para el curso: **Claude** (claude.ai) o **Gemini** (gemini.google.com). Los planes gratuitos alcanzan.
3. Tené a mano el programa de la materia y el material de la unidad que vas a virtualizar: lecturas, presentaciones, consignas.
4. Pensá en un grupo real de estudiantes: el curso va a pedirte decisiones para ellos, no para un grupo ideal.

Si no lo encontrás:
- [Guía oficial: crear una clase en Classroom](https://support.google.com/edu/classroom/answer/6020273?hl=es)
- [Documentación oficial de Moodle](https://docs.moodle.org/en/Activities) (en inglés: el navegador te ofrece traducirla)
- Pedile a la IA: «¿Dónde está la opción X en la versión actual de Classroom (o de Moodle)?». Si la respuesta no coincide con lo que ves, la guía oficial manda.
:::`,
  modules: [
    // ───────────────────────── MÓDULO 1 ─────────────────────────
    {
      title: "Proyecto, plataforma y objetivos del curso virtual",
      goal: "Planificar el curso virtual como un proyecto educativo, elegir la plataforma, analizar a los destinatarios y escribir objetivos observables.",
      steps: [
        {
          kind: "lectura",
          title: "Antes de diseñar, mirar",
          body: `El **diseño instruccional** es el trabajo de planificar una experiencia de aprendizaje de punta a punta: qué tiene que lograr quien aprende, qué va a hacer para lograrlo y cómo se va a saber que lo logró. En la virtualidad ese trabajo se nota más, porque el estudiante recorre el aula solo y cualquier hueco del diseño se convierte en una duda sin respuesta.

## Un ciclo, no una receta

El modelo más difundido se conoce por sus iniciales en inglés, **ADDIE**: análisis, diseño, desarrollo, implementación y evaluación. Conviene leerlo como un **ciclo**: lo que aprendés al implementar y evaluar vuelve al análisis de la próxima edición.

| Etapa | Pregunta | Producto |
|---|---|---|
| Análisis | ¿Quiénes aprenden y en qué condiciones? | Perfil de destinatarios y contexto |
| Diseño | ¿Qué tienen que lograr y cómo? | Objetivos, secuencia y evaluación |
| Desarrollo | ¿Con qué materiales y actividades? | Recursos y consignas listos |
| Implementación | ¿Cómo se pone en marcha? | El aula abierta y acompañada |
| Evaluación | ¿Funcionó? ¿Qué cambiamos? | Mejoras para la próxima edición |

## El curso virtual como proyecto educativo

Virtualizar una materia o crear un curso en línea es un **proyecto**: tiene un propósito, un equipo, plazos, recursos y riesgos. Pensarlo así desde el comienzo evita los problemas más comunes, como materiales que no llegan a tiempo o un aula que se abre sin probar.

| Pieza del proyecto | Qué definir |
|---|---|
| Alcance | Qué incluye (unidades, horas, modalidad) y qué no |
| Equipo y roles | Experto en contenidos, diseñador instruccional, productor de materiales, administrador de la plataforma y tutor (a veces, la misma persona) |
| Cronograma | Hitos de análisis, diseño, desarrollo, prueba piloto y apertura |
| Recursos | Horas de trabajo, equipamiento, licencias y derechos de los materiales |
| Riesgos | Retrasos, problemas técnicos, sobrecarga docente, baja participación, y qué hacer si ocurren |
| Comunicación | A quién se informa (autoridades, equipo, estudiantes) y en qué momentos |

:::idea Un proyecto chico también es un proyecto
Aunque lo hagas sola o solo para una sola unidad, escribir el alcance, un cronograma con fechas y dos o tres riesgos te ahorra improvisaciones. En instituciones, ese documento es además el que se presenta para pedir aprobación y recursos.
:::

## Elegir la plataforma

La plataforma (o entorno virtual de aprendizaje) es el lugar donde vive el curso. Casi siempre la define la institución, pero conviene conocer las opciones y sus diferencias:

| Plataforma | Rasgos principales |
|---|---|
| Moodle | De código abierto, muy usada en universidades. Gran variedad de actividades, cuestionarios avanzados e informes |
| Google Classroom | Simple y gratuita con cuenta de Google. Integrada con Documentos, Formularios y Drive |
| Canvas | Interfaz moderna, buena experiencia en el celular, usada por universidades de varios países |
| Microsoft Teams para Educación | Integrada con Microsoft 365: tareas, reuniones y archivos en un mismo lugar |

Para decidir (o para aprovechar la que ya tenés), mirá cinco criterios: qué ofrece y sostiene la institución, cómo se ve desde el **celular**, qué herramientas de **evaluación e informes** trae, su **accesibilidad** y quién da **soporte** cuando algo falla.

## Empezar por el final

El **diseño inverso** propone tres pasos en este orden: definir qué tienen que poder hacer los estudiantes al terminar, decidir qué evidencia lo va a mostrar y recién después planificar las actividades. Evita el error más común de la virtualidad: subir materiales primero y buscarles un sentido después.

## Analizar a los destinatarios

Un buen análisis responde preguntas concretas:

- **Conocimientos previos**: ¿qué saben ya y qué suelen confundir?
- **Tiempo disponible**: ¿cuántas horas por semana pueden dedicar de verdad?
- **Dispositivos y conectividad**: ¿cursan desde el celular, con datos móviles, en horarios fragmentados?
- **Experiencia en la virtualidad**: ¿es su primer curso en línea?
- **Contexto institucional**: ¿qué plataforma hay, qué reglas de evaluación, qué apoyo técnico?

:::idea Diseñar para el celular
Si una parte importante del grupo cursa desde el teléfono, eso cambia todo: textos más breves, videos cortos, documentos que se lean sin hacer zoom y entregas posibles sin computadora.
:::

## Objetivos observables

Un objetivo útil describe algo que se **ve**: «Comparar dos modelos de evaluación y justificar cuál conviene para un caso» se puede observar. «Comprender la evaluación» no. Cada objetivo tiene un verbo de acción, un contenido y, si hace falta, una condición. Con tres o cuatro objetivos por unidad alcanza.

:::atencion Alineación
Cada objetivo tiene que tener al menos una actividad que lo practique y una evaluación que lo muestre. Si un objetivo no se evalúa, sobra o falta una actividad.
:::

## Dónde ayuda la IA

- **Armar el plan del proyecto**: alcance, cronograma con hitos y lista de riesgos, que después ajustás.
- **Ordenar el análisis**: le describís el grupo y te devuelve las preguntas que te faltan responder.
- **Revisar objetivos**: detecta verbos vagos («conocer», «comprender») y propone versiones observables.
- **Anticipar dificultades**: sugiere errores frecuentes de un tema para tenerlos en cuenta al diseñar.

La investigación reciente sobre IA en el diseño instruccional coincide en que funciona como apoyo y no como reemplazo: la experiencia de quien diseña sigue siendo necesaria para interpretar, ajustar y situar lo que propone la máquina.

:::pasos Un espacio de diseño en tu asistente de IA
1. En Claude, creá un **proyecto** para la unidad (en la barra lateral, **Proyectos**). En Gemini, abrí una conversación nueva y usala solo para este curso.
2. Escribí en las **instrucciones del proyecto** (o al comienzo de la conversación) tu rol, la materia, el nivel y que vas a diseñar una unidad virtual.
3. Subí con el botón **+** el programa de la materia y el material de la unidad.
4. Pedí el análisis: describí el grupo y pedile que te haga preguntas sobre lo que falta saber de los destinatarios.
5. Pegá tus objetivos y pedí que marque los verbos vagos y proponga versiones observables. Elegí vos la versión final.

Si no lo encontrás:
- [Guía oficial: proyectos en Claude](${CLAUDE_AYUDA}) (en inglés)
- [Guía oficial de Gemini: subir y analizar archivos](${GEMINI_AYUDA})
- Pedile a la misma IA: «¿Dónde está la opción X en la versión actual de esta aplicación?». Si la respuesta no coincide con lo que ves, la guía oficial manda.
:::`,
        },
        {
          kind: "esquema",
          title: "El ciclo del diseño instruccional",
          intro: "Cinco etapas que vuelven a empezar en cada edición del curso.",
          diagram: {
            type: "ciclo",
            center: "Unidad virtual",
            steps: [
              { title: "Análisis", text: "Destinatarios, contexto, plataforma y plan del proyecto." },
              { title: "Diseño", text: "Objetivos, secuencia y evaluación alineados." },
              { title: "Desarrollo", text: "Materiales y consignas listos para usar." },
              { title: "Implementación", text: "El aula abierta y acompañada." },
              { title: "Evaluación", text: "Qué funcionó y qué cambiar la próxima vez." },
            ],
          },
          caption: "Modelo ADDIE leído como ciclo de mejora.",
        },
        {
          kind: "audiovisual",
          format: "video",
          title: "Video: de la planificación presencial a la unidad virtual",
          minutes: 5,
          script: [
            "Bienvenida al curso: qué vas a construir (una unidad virtual completa) y cómo está organizado el campus.",
            "Qué es el diseño instruccional y por qué un curso virtual se gestiona como un proyecto: alcance, equipo, cronograma y riesgos.",
            "Las plataformas más usadas y cinco criterios para elegir o aprovechar la que ya tenés.",
            "El ciclo ADDIE: análisis, diseño, desarrollo, implementación y evaluación.",
            "El diseño inverso: primero lo que tienen que lograr, después la evidencia y al final las actividades.",
            "Cómo analizar a los destinatarios: tiempo real, dispositivos, conectividad y experiencia previa.",
            "Objetivos observables y alineación, y cómo puede ayudar la IA sin decidir por vos.",
          ],
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Investigación y orientaciones recientes sobre IA y diseño instruccional.",
          items: [
            {
              title: "La intersección entre la IA y la práctica del diseño instruccional: revisión sistemática (2026)",
              url: "https://doi.org/10.1007/s11423-026-10624-z",
              source: "Educational Technology Research and Development",
              kind: "investigación",
              note: "Revisa los estudios sobre el uso de IA en cada etapa del diseño instruccional, con sus beneficios y límites. De acceso abierto.",
              lang: "en",
            },
            {
              title: "Guía para el uso de IA generativa en educación e investigación",
              url: "https://unesdoc.unesco.org/ark:/48223/pf0000389227",
              source: "UNESCO",
              kind: "guía",
              note: "Orientaciones internacionales para un uso de la IA centrado en las personas, con criterios éticos y de protección de datos.",
            },
          ],
        },
        {
          kind: "practica",
          title: "El proyecto, el análisis y los objetivos de tu unidad",
          intro: "Primera pieza del entregable: el plan del proyecto, la plataforma, el perfil de tus destinatarios y los objetivos de la unidad virtual.",
          steps: [
            "Elegí la unidad que vas a virtualizar y el grupo real para el que la diseñás.",
            "Escribí el plan breve del proyecto: alcance, roles, cronograma con hitos y dos o tres riesgos, y la plataforma que vas a usar.",
            "Respondé las cinco preguntas del análisis: conocimientos previos, tiempo, dispositivos, experiencia y contexto.",
            "Escribí tres o cuatro objetivos observables para la unidad.",
            "Usá la consigna de abajo para revisar el análisis y los objetivos.",
            "Para cada objetivo, anotá qué evidencia te va a mostrar que se logró.",
          ],
          prompt: `Voy a diseñar una unidad virtual de [materia] para [nivel y tipo de estudiantes].
Esto es lo que sé del grupo: [conocimientos previos, tiempo disponible, dispositivos, experiencia en la virtualidad].
Estos son mis objetivos: [objetivos].
1. Hacéme las preguntas que me faltan responder sobre los destinatarios.
2. Marcá los objetivos con verbos vagos y proponé una versión observable de cada uno.
3. Para cada objetivo, sugerí qué evidencia mostraría que se logró.
No decidas por mí: dame opciones y explicá cada una.`,
          checklist: [
            "El análisis describe a un grupo real, no a un grupo ideal.",
            "Sabés cuántas horas por semana pueden dedicar y desde qué dispositivos cursan.",
            "Cada objetivo tiene un verbo observable.",
            "Cada objetivo tiene una evidencia prevista.",
          ],
          entrega: {
            title: "El proyecto, el análisis y los objetivos de tu unidad",
            ask: "Presentá el plan breve del proyecto (alcance, roles, cronograma, riesgos y plataforma elegida), el perfil de tus destinatarios (conocimientos previos, tiempo, dispositivos, experiencia y contexto) y los objetivos de la unidad. Para cada objetivo, indicá qué evidencia va a mostrar que se logró y qué cambiaste a partir de la revisión con IA.",
            maxWords: 650,
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Qué piezas tiene el plan de un proyecto de curso virtual?", back: "Alcance, equipo y roles, cronograma, recursos, riesgos y comunicación." },
            { front: "¿Qué cinco criterios ayudan a elegir una plataforma?", back: "Lo que sostiene la institución, la experiencia en el celular, la evaluación e informes, la accesibilidad y el soporte." },
            { front: "¿Qué significan las letras de ADDIE?", back: "Análisis, diseño, desarrollo, implementación y evaluación." },
            { front: "¿Por qué conviene leer ADDIE como un ciclo?", back: "Porque lo que se aprende al implementar y evaluar vuelve al análisis de la próxima edición." },
            { front: "¿Cuál es el orden del diseño inverso?", back: "Primero lo que tienen que lograr, después la evidencia y al final las actividades." },
            { front: "¿Qué hace observable a un objetivo?", back: "Un verbo de acción que describe algo que se ve, como comparar, justificar o resolver." },
            { front: "¿Qué rol le da la investigación a la IA en el diseño instruccional?", back: "De apoyo: la experiencia de quien diseña sigue siendo necesaria para interpretar y ajustar lo que propone." },
          ],
        },
      ],
      bibliografia: [
        "Miao, F., & Holmes, W. (2024). *Guía para el uso de IA generativa en educación e investigación*. UNESCO. [https://unesdoc.unesco.org/ark:/48223/pf0000389227](https://unesdoc.unesco.org/ark:/48223/pf0000389227)",
        "Nuhoğlu Kibar, P., & Ilgaz, H. (2026). The intersection of artificial intelligence and instructional design practice: A systematic review. *Educational Technology Research and Development*. [https://doi.org/10.1007/s11423-026-10624-z](https://doi.org/10.1007/s11423-026-10624-z)",
      ],
      quiz: [
        {
          prompt: "¿Qué propone el diseño inverso?",
          options: [
            "Subir primero los materiales y después definir los objetivos",
            "Definir lo que tienen que lograr, la evidencia y después las actividades",
            "Diseñar la evaluación al final, cuando ya terminó la cursada",
            "Empezar por la plataforma y adaptar los contenidos a sus funciones",
          ],
          correct: 1,
          explanation: "Se empieza por el final: lo que se tiene que lograr guía la evidencia y las actividades.",
        },
        {
          prompt: "¿Cuál de estos objetivos es observable?",
          options: [
            "Comprender la importancia de la evaluación en la enseñanza",
            "Conocer los principales modelos de diseño instruccional",
            "Comparar dos modelos y justificar cuál conviene para un caso",
            "Valorar el aporte de la tecnología a la educación actual",
          ],
          correct: 2,
          explanation: "Comparar y justificar son acciones que se pueden ver en un trabajo.",
        },
        {
          prompt: "Casi todo tu grupo cursa desde el celular con datos móviles. ¿Qué decisión de diseño corresponde?",
          options: [
            "Videos largos en alta definición para que se vean mejor",
            "Textos breves, videos cortos y entregas posibles sin computadora",
            "Documentos extensos para descargar y leer más tarde",
            "Clases sincrónicas diarias para acompañarlos de cerca",
          ],
          correct: 1,
          explanation: "El análisis de dispositivos y conectividad cambia el formato de todo el diseño.",
        },
        {
          prompt: "Al planificar el proyecto del curso, ¿qué conviene definir antes de producir materiales?",
          options: [
            "Solo la fecha de apertura del aula",
            "Alcance, roles, cronograma con hitos y riesgos",
            "La cantidad de videos que se van a grabar",
            "El color y la imagen de la portada del aula",
          ],
          correct: 1,
          explanation: "El plan del proyecto ordena el trabajo y anticipa problemas.",
        },
        {
          prompt: "¿Qué uso de la IA es el más adecuado en la etapa de análisis?",
          options: [
            "Que defina por su cuenta los objetivos de la unidad",
            "Que te haga preguntas sobre lo que falta saber del grupo",
            "Que reemplace el análisis con un perfil de estudiante promedio",
            "Que elija la plataforma más conveniente para la institución",
          ],
          correct: 1,
          explanation: "La IA ayuda a ordenar el análisis, pero las decisiones las toma quien conoce al grupo.",
        },
      ],
    },

    // ───────────────────────── MÓDULO 2 ─────────────────────────
    {
      title: "Secuencia y actividades en línea",
      goal: "Organizar la unidad semana a semana con actividades que alternen leer, interactuar, producir y practicar, y analizar con ese criterio un curso real.",
      steps: [
        {
          kind: "lectura",
          title: "Una secuencia que se recorre sola",
          body: `En la presencialidad, la secuencia la sostenés vos con la voz: decís qué sigue, aclarás dudas en el momento, cambiás de actividad cuando ves caras de cansancio. En la virtualidad, la secuencia tiene que estar **escrita en el aula**: qué hacer, en qué orden, cuánto tiempo lleva y para qué sirve cada cosa.

## Tres presencias

Un marco muy usado para pensar la enseñanza en línea es la **comunidad de indagación**, que distingue tres presencias que el diseño tiene que cuidar:

- **Presencia docente**: el diseño, la organización y el acompañamiento. Se nota en consignas claras, en un cronograma y en devoluciones a tiempo.
- **Presencia social**: la sensación de estar con otros. Se construye con presentaciones, trabajo en grupo y foros con sentido.
- **Presencia cognitiva**: el pensamiento que avanza desde una pregunta disparadora hasta una resolución. Es la que más depende del diseño de las actividades.

:::dato Qué dice la investigación
Una revisión sistemática de estudios sobre presencia cognitiva en cursos en línea muestra que las actividades que llegan a las fases de integración y resolución son las que piden aplicar, debatir con un propósito y producir algo, no solo responder preguntas. Y una revisión de casi cien estudios sobre la satisfacción de estudiantes en línea encontró que el diseño del curso, la interacción y la presencia del docente están entre los factores que más pesan.
:::

## Cuatro tipos de actividad

| Tipo | Ejemplos | Para qué |
|---|---|---|
| Recibir | Lectura breve, video corto, podcast | Presentar ideas nuevas |
| Interactuar | Foro con consigna, comentario entre pares | Contrastar ideas con otros |
| Producir | Tarea, informe, mapa, video propio | Aplicar y mostrar lo aprendido |
| Practicar | Cuestionario con devolución, fichas | Recuperar y fijar lo aprendido |

Una semana bien diseñada **alterna** tipos. Una unidad que solo tiene «recibir» es un repositorio, no un curso.

## Estrategias para enseñar en línea

Los tipos de actividad se combinan dentro de una **estrategia**: la lógica que organiza la unidad. Algunas de las más usadas en la virtualidad:

| Estrategia | Cómo funciona en línea |
|---|---|
| Aprendizaje basado en problemas | Un problema abierto guía la unidad: los estudiantes investigan, discuten en grupo y proponen soluciones |
| Aprendizaje basado en proyectos | Un producto real se construye por etapas, con entregas parciales y devoluciones |
| Estudio de casos | Situaciones reales o verosímiles para analizar, decidir y fundamentar |
| Aula invertida | Los materiales se ven antes y el encuentro (sincrónico o en foro) se usa para aplicar y resolver dudas |
| Aprendizaje colaborativo | Tareas que solo se resuelven con aportes de todos: documentos compartidos, debates con roles |
| Gamificación | Desafíos, niveles e insignias para sostener la motivación, siempre al servicio de los objetivos |

No hay una estrategia mejor que otra: se elige según los objetivos, el tiempo del grupo y el tipo de contenido.

## Recursos: qué usar y de dónde sacarlos

Cada recurso tiene una función. Algunos criterios para elegir:

- **Texto breve** para presentar ideas y dar consignas, con títulos y párrafos cortos.
- **Video corto** (menos de diez minutos) para mostrar, demostrar o explicar algo visual.
- **Podcast o audio** para quien cursa en traslados o prefiere escuchar.
- **Infografía o esquema** para relaciones entre conceptos.
- **Simulación o actividad interactiva** para practicar con respuesta inmediata.

Antes de producir, buscá **recursos educativos abiertos**: materiales con licencias Creative Commons que permiten usarlos y adaptarlos citando la fuente. Y verificá siempre los derechos de lo que subís al aula.

## La semana como unidad de diseño

Para cada semana, escribí: el propósito, las actividades en orden, el tiempo estimado de cada una y la fecha de entrega si la hay. Sumá los tiempos: si superan las horas que tu grupo tiene de verdad, recortá. La carga de trabajo realista es una decisión de diseño, no un detalle.

:::ejemplo Un foro con sentido
**Débil**: «Opinen sobre el texto».
**Con consigna**: «Elegí una de las tres situaciones del texto, contá qué decisión tomarías y por qué. Después respondé a un compañero que haya elegido otra situación, señalando un punto en común y una diferencia».
:::

## Este curso como caso

Estás haciendo un curso virtual diseñado con estos mismos criterios, así que podés analizarlo. Cada módulo de DIARIA empieza con un video o un podcast breve, sigue con una lectura, un esquema, un mapa y fichas para recuperar lo leído, y termina con una práctica cuya entrega suma a un producto final y una evaluación con devolución inmediata. Mirá esa secuencia con las preguntas de esta lectura: qué tipo de actividad predomina, qué presencia está más cuidada y cuál menos, cuánto tiempo te lleva cada módulo de verdad. Un curso autogestionado, por ejemplo, gana en flexibilidad y pierde en presencia social: ¿cómo lo compensarías vos en tu unidad?

## Dónde ayuda la IA

- **Proponer secuencias alternativas** para la misma unidad, con distintas estrategias (casos, problemas, aula invertida) y equilibrios entre tipos de actividad.
- **Estimar tiempos** de lectura y de tarea, que después ajustás con tu experiencia.
- **Reescribir consignas** para que digan qué hacer, cómo, para cuándo y con qué criterios.
- **Diseñar consignas de foro** que pidan tomar posición y responder a otros con un propósito.

:::pasos Armar la estructura de la unidad en el aula
1. **En Classroom**: entrá en la clase y abrí **Trabajo de clase**. Con **+ Crear** › **Tema**, creá un tema por semana («Semana 1 · Título»).
2. Dentro de cada tema, cargá con **+ Crear** los **Materiales** (lecturas, videos) y las **Tareas** (actividades con entrega), en el orden en que se hacen.
3. **En Moodle**: entrá en el curso, activá el **modo de edición** y poné a cada sección el nombre de una semana.
4. En cada sección, usá el botón **+** para agregar un recurso o una actividad (archivo, página, foro, tarea) y ordenalos arrastrándolos.
5. Al comienzo de cada semana, escribí un breve texto con el propósito, el tiempo estimado y la fecha de entrega.

Si no lo encontrás:
- [Guía oficial: crear una clase en Classroom](https://support.google.com/edu/classroom/answer/6020273?hl=es)
- [Documentación oficial de Moodle: actividades](https://docs.moodle.org/en/Activities) (en inglés)
- Pedile a la IA: «¿Dónde está la opción X en la versión actual de Classroom (o de Moodle)?». Si la respuesta no coincide con lo que ves, la guía oficial manda.
:::`,
        },
        {
          kind: "presentacion",
          title: "De la unidad presencial a la secuencia virtual, paso a paso",
          intro: "Un recorrido visual por lo que leíste: cómo convertir una unidad en semanas con actividades que alternan.",
          slides: [
            { tipo: "portada", titulo: "De la unidad presencial a la secuencia virtual", bajada: "Módulo 2 · Secuencia y actividades en línea" },
            {
              tipo: "tarjetas",
              titulo: "Cuatro tipos de actividad",
              tarjetas: [
                { icono: "📖", titulo: "Recibir", texto: "Lectura breve, video corto o podcast" },
                { icono: "💬", titulo: "Interactuar", texto: "Foro con consigna o comentario entre pares" },
                { icono: "🛠️", titulo: "Producir", texto: "Tarea, informe, mapa o video propio" },
                { icono: "🔁", titulo: "Practicar", texto: "Cuestionario con devolución o fichas" },
              ],
              nota: "Una semana bien diseñada alterna tipos.",
            },
            {
              tipo: "tabla",
              titulo: "Una semana, por escrito",
              columnas: ["Actividad", "Tipo", "Tiempo"],
              filas: [
                ["Video de presentación", "Recibir", "8 min"],
                ["Lectura de la unidad", "Recibir", "40 min"],
                ["Foro: elegí una situación", "Interactuar", "30 min"],
                ["Cuestionario con devolución", "Practicar", "15 min"],
              ],
              nota: "Sumá los tiempos: si superan las horas reales del grupo, recortá.",
            },
            {
              tipo: "comparacion",
              titulo: "Consigna de foro",
              izq: { titulo: "Débil", items: ["«Opinen sobre el texto»", "Sin propósito", "Sin respuesta a otros", "Sin criterio de cierre"] },
              der: { titulo: "Con consigna", items: ["Elegir una situación y decidir", "Fundamentar la decisión", "Responder a quien eligió otra", "Señalar un acuerdo y una diferencia"] },
            },
            {
              tipo: "tarjetas",
              titulo: "Tres presencias para cuidar",
              tarjetas: [
                { icono: "🧭", titulo: "Docente", texto: "Consignas claras, cronograma y devoluciones a tiempo" },
                { icono: "🤝", titulo: "Social", texto: "Presentaciones, grupos y foros con sentido" },
                { icono: "💡", titulo: "Cognitiva", texto: "De la pregunta disparadora a la resolución" },
              ],
            },
            {
              tipo: "lista",
              titulo: "Este curso como caso",
              items: [
                "¿Qué tipo de actividad predomina en cada módulo?",
                "¿Qué presencia está más cuidada y cuál menos?",
                "¿Cuánto tiempo te lleva de verdad cada módulo?",
                "¿Qué tomarías para tu unidad y qué cambiarías?",
              ],
              nota: "Analizar un curso que estás haciendo entrena la mirada de diseño.",
            },
            { tipo: "cierre", frase: "La secuencia, escrita en el aula.", bajada: "Seguí con el esquema: los cuatro tipos de actividad." },
          ],
        },
        {
          kind: "esquema",
          title: "Cuatro tipos de actividad en línea",
          intro: "Una unidad equilibrada combina los cuatro.",
          diagram: {
            type: "matriz",
            xLabel: "Individual → con otros",
            yLabel: "Recibir → hacer",
            cells: [
              { title: "Producir", text: "Tarea, informe o video propio para aplicar lo aprendido." },
              { title: "Interactuar", text: "Foro con consigna y comentario entre pares." },
              { title: "Recibir", text: "Lectura breve, video corto o podcast." },
              { title: "Practicar", text: "Cuestionario con devolución y fichas." },
            ],
          },
        },
        {
          kind: "audiovisual",
          format: "podcast",
          title: "Podcast: una semana de clase en el aula virtual",
          minutes: 5,
          script: [
            "Apertura: por qué en la virtualidad la secuencia tiene que estar escrita en el aula.",
            "Las tres presencias de la comunidad de indagación: docente, social y cognitiva.",
            "Los cuatro tipos de actividad y por qué una semana tiene que alternarlos.",
            "Estrategias para enseñar en línea (problemas, proyectos, casos, aula invertida) y cómo elegir los recursos.",
            "La carga de trabajo como decisión de diseño: sumar los tiempos y recortar.",
            "Un foro débil y un foro con consigna, comparados.",
            "Analizar este mismo curso como caso: qué tomar y qué cambiar.",
          ],
        },
        {
          kind: "infografia",
          title: "Mapa del módulo",
          intro: "Las piezas de una secuencia virtual bien armada.",
          map: {
            center: "Secuencia virtual",
            branches: [
              { title: "Tres presencias", items: ["Docente: organización y acompañamiento", "Social: estar con otros", "Cognitiva: de la pregunta a la resolución"] },
              { title: "Tipos de actividad", items: ["Recibir", "Interactuar", "Producir", "Practicar"] },
              { title: "Estrategias y recursos", items: ["Problemas, proyectos y casos", "Aula invertida y colaboración", "Recursos abiertos con licencia"] },
              { title: "La semana", items: ["Propósito y orden", "Tiempo estimado", "Fecha de entrega"] },
              { title: "Mirada de diseño", items: ["Analizar un curso real", "Qué tomar", "Qué cambiar"] },
            ],
          },
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Investigación reciente sobre la enseñanza en línea.",
          items: [
            {
              title: "Cómo promover la presencia cognitiva en cursos en línea: revisión sistemática (2022)",
              url: "https://doi.org/10.24059/olj.v26i1.3071",
              source: "Online Learning",
              kind: "investigación",
              note: "Analiza qué actividades llevan a los estudiantes de la pregunta disparadora a la resolución. De acceso abierto.",
              lang: "en",
            },
            {
              title: "Un marco para la satisfacción de estudiantes en línea: revisión sistemática (2022)",
              url: "https://doi.org/10.1186/s41239-022-00355-5",
              source: "International Journal of Educational Technology in Higher Education",
              kind: "investigación",
              note: "Reúne casi cien estudios sobre qué factores del diseño y de la enseñanza pesan en la experiencia en línea. De acceso abierto.",
              lang: "en",
            },
          ],
        },
        {
          kind: "practica",
          title: "La secuencia de tu unidad",
          intro: "Segunda pieza del entregable: la unidad organizada semana a semana, con una mirada de diseño sobre este curso.",
          steps: [
            "Elegí la estrategia que organiza la unidad (casos, problemas, proyectos, aula invertida u otra) y justificala.",
            "Dividí la unidad en semanas y escribí el propósito de cada una.",
            "Ubicá las actividades en orden, con su tipo y su tiempo estimado.",
            "Sumá los tiempos de cada semana y ajustá si superan lo que el grupo puede dedicar.",
            "Reescribí al menos una consigna de foro para que pida tomar posición y responder a otros.",
            "Analizá brevemente este curso de DIARIA: qué decisión de diseño tomarías para tu unidad y cuál cambiarías.",
          ],
          prompt: `Estoy diseñando una unidad virtual de [materia] para [destinatarios], que pueden dedicar [horas] por semana.
Estos son los objetivos: [objetivos].
Esta es mi secuencia: [semanas con sus actividades y tiempos].
1. Indicá qué tipo de actividad es cada una (recibir, interactuar, producir o practicar) y si alguna semana queda desequilibrada.
2. Revisá si los tiempos son realistas para estos destinatarios.
3. Proponé una consigna de foro que pida tomar posición y responder a un compañero.
No cambies los objetivos: decime qué ajustarías y por qué.`,
          checklist: [
            "Cada semana tiene propósito, actividades en orden, tiempos y fecha de entrega.",
            "Las semanas alternan tipos de actividad.",
            "La carga total es realista para tu grupo.",
            "Hay al menos un foro con consigna clara.",
            "Incluiste tu análisis breve de este curso.",
          ],
          entrega: {
            title: "La secuencia de tu unidad",
            ask: "Presentá la estrategia elegida con su justificación, la secuencia semana a semana (propósito, actividades con su tipo y tiempo, fechas) y la consigna de foro reescrita. Cerrá con un análisis breve de este curso de DIARIA: una decisión de diseño que tomarías para tu unidad y una que cambiarías, con su porqué.",
            maxWords: 600,
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Cuáles son las tres presencias de la comunidad de indagación?", back: "Docente, social y cognitiva." },
            { front: "¿Cuáles son los cuatro tipos de actividad en línea?", back: "Recibir, interactuar, producir y practicar." },
            { front: "¿Cómo funciona el aula invertida en línea?", back: "Los materiales se ven antes y el encuentro se usa para aplicar y resolver dudas." },
            { front: "¿Qué son los recursos educativos abiertos?", back: "Materiales con licencias abiertas, como Creative Commons, que permiten usarlos y adaptarlos citando la fuente." },
            { front: "¿Qué tiene que estar escrito para cada semana?", back: "El propósito, las actividades en orden, el tiempo estimado y la fecha de entrega." },
            { front: "¿Qué hace que un foro tenga sentido?", back: "Una consigna que pide tomar posición, fundamentar y responder a otros con un propósito." },
            { front: "¿Qué suele perder un curso autogestionado?", back: "Presencia social: hay que compensarla con el diseño." },
          ],
        },
      ],
      bibliografia: [
        "Martin, F., & Bolliger, D. U. (2022). Developing an online learner satisfaction framework in higher education through a systematic review of research. *International Journal of Educational Technology in Higher Education, 19*, 50. [https://doi.org/10.1186/s41239-022-00355-5](https://doi.org/10.1186/s41239-022-00355-5)",
        "Moore, R. L., & Miller, C. N. (2022). Fostering cognitive presence in online courses: A systematic review (2008-2020). *Online Learning, 26*(1), 130–149. [https://doi.org/10.24059/olj.v26i1.3071](https://doi.org/10.24059/olj.v26i1.3071)",
      ],
      quiz: [
        {
          prompt: "¿Qué presencia se construye con consignas claras, cronograma y devoluciones a tiempo?",
          options: ["La presencia social", "La presencia docente", "La presencia cognitiva", "La presencia institucional"],
          correct: 1,
          explanation: "La presencia docente es el diseño, la organización y el acompañamiento.",
        },
        {
          prompt: "Una unidad tiene solo lecturas y videos. ¿Qué le falta?",
          options: [
            "Más lecturas para profundizar",
            "Actividades para interactuar, producir y practicar",
            "Videos más largos y detallados",
            "Una bibliografía más actualizada",
          ],
          correct: 1,
          explanation: "Una unidad que solo tiene «recibir» es un repositorio, no un curso.",
        },
        {
          prompt: "Los tiempos de una semana suman ocho horas y tu grupo puede dedicar cuatro. ¿Qué hacés?",
          options: [
            "Lo dejás igual: los estudiantes se organizan solos",
            "Recortás o redistribuís: la carga es una decisión de diseño",
            "Agregás una semana más al final del cuatrimestre",
            "Marcás la mitad de las actividades como optativas sin avisar",
          ],
          correct: 1,
          explanation: "La carga de trabajo realista es parte del diseño.",
        },
        {
          prompt: "¿Cuál es la consigna de foro más robusta?",
          options: [
            "«Opinen libremente sobre el texto de la semana»",
            "«Resuman el texto en un párrafo de diez renglones»",
            "«Elegí una situación, decidí qué harías y respondé a quien eligió otra»",
            "«Compartan un enlace interesante sobre el tema de la unidad»",
          ],
          correct: 2,
          explanation: "Pide tomar posición, fundamentar e interactuar con un propósito.",
        },
        {
          prompt: "Según la investigación, ¿qué actividades llevan a la integración y la resolución?",
          options: [
            "Las que piden aplicar, debatir con un propósito y producir",
            "Las que piden leer y responder preguntas de memoria",
            "Las que se resuelven en menos de cinco minutos",
            "Las que no tienen fecha de entrega ni devolución",
          ],
          correct: 0,
          explanation: "La presencia cognitiva avanza cuando la actividad exige aplicar y producir.",
        },
      ],
    },

    // ───────────────────────── MÓDULO 3 ─────────────────────────
    {
      title: "Evaluación y devolución en el aula virtual",
      goal: "Planificar la evaluación de la unidad virtual y configurar un cuestionario que devuelva información útil a cada estudiante.",
      steps: [
        {
          kind: "lectura",
          title: "Evaluar a distancia sin perder de vista el aprendizaje",
          body: `En el aula virtual, la evaluación cumple dos funciones a la vez: **mostrar** lo que cada estudiante logró y **orientarlo** mientras avanza. Un buen plan de evaluación de la unidad combina instancias breves de práctica con devolución y una o dos producciones que muestran los objetivos.

## Un plan por objetivo

Volvé a los objetivos del módulo 1. Para cada uno, decidí:

| Objetivo | Instancia | Tipo | Devolución |
|---|---|---|---|
| Identificar conceptos | Cuestionario breve | Práctica | Automática, por opción |
| Aplicar a un caso | Tarea con rúbrica | Producción | Docente, con criterios |
| Fundamentar una decisión | Foro evaluado | Interacción | Docente, al cierre |

## Instrumentos de evaluación en línea

Las plataformas ofrecen más instrumentos que el cuestionario. Cada uno sirve para mostrar algo distinto:

| Instrumento | Qué muestra mejor |
|---|---|
| Cuestionario autocorregible | Conceptos, procedimientos y comprensión de casos breves |
| Tarea con rúbrica | Aplicación, análisis y producción propia |
| Foro evaluado | Argumentación e intercambio con otros |
| Portafolio digital | El proceso a lo largo del tiempo, con reflexión sobre lo aprendido |
| Autoevaluación y evaluación entre pares | Capacidad de valorar con criterios el trabajo propio y ajeno (en Moodle, la actividad Taller) |
| Presentación oral por videollamada | Comprensión, fundamentación y autoría del trabajo |
| Proyecto con entregas parciales | Integración de contenidos en un producto real |

## Cuestionarios que enseñan

Un cuestionario en línea puede ser mucho más que una nota. Su valor está en la **devolución**: cuando cada opción incorrecta tiene una explicación que dice por qué no es correcta y qué revisar, el cuestionario se convierte en práctica de recuperación, una de las técnicas de estudio con más respaldo.

:::dato Qué dice la investigación
Una revisión sistemática de investigaciones en aulas reales encontró que la práctica de recuperación (responder preguntas en lugar de releer) mejora el aprendizaje de manera consistente, en distintos niveles y materias.
:::

Algunas decisiones de configuración cambian mucho la experiencia:

- **Intentos**: varios intentos convierten el cuestionario en práctica; uno solo, en medición.
- **Momento de la devolución**: inmediata, para practicar; al cierre, para evaluar.
- **Banco de preguntas**: preguntas que se eligen al azar reducen la copia y permiten repetir la práctica.

## Producciones con rúbrica

Para los objetivos más complejos, una tarea con **rúbrica publicada desde el inicio** le dice al estudiante qué se espera antes de empezar. En el aula virtual, la rúbrica también ordena tu corrección y hace más rápida la devolución.

## Evaluar con IA en el horizonte

Si una consigna se resuelve copiándola en un asistente de IA, no muestra aprendizaje. Las salidas son las mismas que en la presencialidad, con más razón: **casos situados**, **evidencias de proceso** (borradores, decisiones explicadas), **instancias orales breves** y una regla clara sobre qué uso de IA está permitido y cómo se declara.

:::atencion Datos de estudiantes
No cargues en herramientas de IA producciones con nombre u otros datos personales. Para pedir ayuda con una corrección, anonimizá siempre. La Ley 25.326 protege los datos personales en Argentina.
:::

## Dónde ayuda la IA

- **Escribir preguntas** con opciones incorrectas que correspondan a errores frecuentes.
- **Redactar la devolución de cada opción**, que después revisás.
- **Armar un borrador de rúbrica** a partir de los objetivos y la consigna.

:::idea Para seguir aprendiendo
Si querés profundizar en evaluación formativa, casos, rúbricas y seguimiento del avance, ese es el centro del curso **Evaluación y Seguimiento del Estudiante con IA**. Acá nos concentramos en cómo se diseña y configura la evaluación dentro del aula virtual.
:::

:::pasos Configurar un cuestionario con devolución
1. **En Classroom**: abrí **Trabajo de clase** › **+ Crear** › **Tarea con cuestionario**. Classroom crea y adjunta un cuestionario de Formularios de Google.
2. Abrí el cuestionario adjunto, escribí las preguntas y, en cada una, marcá la respuesta correcta y agregá los **comentarios** para las respuestas correctas e incorrectas.
3. **En Moodle**: en la sección de la semana, usá **+** para agregar una actividad **Cuestionario**. En su configuración, elegí cómo se comportan las preguntas (por ejemplo, devolución inmediata) y qué ve el estudiante al revisar.
4. Cargá las preguntas desde **Preguntas** y escribí la devolución de cada opción.
5. Respondé el cuestionario vos mismo con la vista de estudiante: equivocate a propósito y leé cada devolución.

Si no lo encontrás:
- [Guía oficial: crear una tarea con cuestionario en Classroom](https://support.google.com/edu/classroom/answer/9095575?hl=es)
- [Documentación oficial de Moodle: configuración del cuestionario](https://docs.moodle.org/503/en/Quiz_settings) (en inglés)
- Pedile a la IA: «¿Dónde está la opción X en la versión actual de Classroom (o de Moodle)?». Si la respuesta no coincide con lo que ves, la guía oficial manda.
:::`,
        },
        {
          kind: "esquema",
          title: "Medir o enseñar: la configuración decide",
          intro: "El mismo cuestionario cumple funciones distintas según cómo se configura.",
          diagram: {
            type: "comparacion",
            left: {
              title: "Cuestionario para medir",
              items: ["Un solo intento", "Devolución al cierre", "Preguntas fijas", "Cuenta para la nota", "Sin explicación por opción"],
            },
            right: {
              title: "Cuestionario para practicar",
              items: ["Varios intentos", "Devolución inmediata", "Preguntas al azar de un banco", "No cuenta o cuenta poco", "Explicación en cada opción"],
            },
          },
        },
        {
          kind: "audiovisual",
          format: "video",
          title: "Video: un cuestionario que enseña",
          minutes: 5,
          script: [
            "Apertura: las dos funciones de la evaluación en el aula virtual, mostrar y orientar.",
            "Un plan de evaluación por objetivo y los instrumentos en línea: cuestionarios, tareas, foros, portafolios, pares y orales.",
            "Por qué la devolución de cada opción convierte un cuestionario en práctica de recuperación.",
            "Tres decisiones de configuración: intentos, momento de la devolución y banco de preguntas.",
            "Consignas que no se resuelven solas con IA: casos situados, proceso e instancias orales.",
            "Cierre: cómo ayuda la IA a escribir preguntas y devoluciones, con datos siempre anonimizados.",
          ],
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Evidencia sobre la práctica de recuperación y guías de las plataformas.",
          items: [
            {
              title: "La práctica de recuperación beneficia el aprendizaje: revisión sistemática (2021)",
              url: "https://doi.org/10.1007/s10648-021-09595-9",
              source: "Educational Psychology Review",
              kind: "investigación",
              note: "Reúne investigaciones en aulas reales sobre el efecto de responder preguntas en lugar de releer.",
              lang: "en",
            },
            {
              title: "Crear una tarea con cuestionario",
              url: "https://support.google.com/edu/classroom/answer/9095575?hl=es",
              source: "Google",
              kind: "documentación",
              note: "Guía oficial de Classroom para crear cuestionarios con Formularios de Google.",
            },
            {
              title: "Configuración del cuestionario en Moodle",
              url: "https://docs.moodle.org/503/en/Quiz_settings",
              source: "Moodle",
              kind: "documentación",
              note: "Intentos, comportamiento de las preguntas y opciones de revisión.",
              lang: "en",
            },
          ],
        },
        {
          kind: "practica",
          title: "El plan de evaluación de tu unidad",
          intro: "Tercera pieza del entregable: cómo se evalúa cada objetivo y un cuestionario con devolución listo en tu aula.",
          steps: [
            "Armá la tabla del plan: para cada objetivo, la instancia, el tipo y la devolución.",
            "Usá la consigna de abajo para escribir cinco preguntas con devolución por opción.",
            "Revisá cada pregunta y cada devolución: corregí lo que no sea exacto.",
            "Configurá el cuestionario en tu aula con la devolución que corresponde a su función.",
            "Escribí la regla de uso de IA para la producción principal de la unidad.",
          ],
          prompt: `Soy docente de [materia] en [nivel]. El objetivo es: [objetivo].
Escribí 5 preguntas de opción múltiple para practicar ese objetivo, con 4 opciones cada una.
Las opciones incorrectas tienen que corresponder a errores frecuentes: [errores que ves en tus estudiantes].
Para cada opción, escribí una devolución de una o dos oraciones: por qué es o no es correcta y qué revisar.
Indicá en qué parte del material de la unidad se trabaja cada pregunta.`,
          checklist: [
            "Cada objetivo tiene al menos una instancia de evaluación.",
            "Cada opción del cuestionario tiene su devolución.",
            "La configuración (intentos y momento de la devolución) coincide con la función del cuestionario.",
            "La producción principal tiene rúbrica publicada y regla de uso de IA.",
          ],
          entrega: {
            title: "El plan de evaluación de tu unidad",
            ask: "Presentá la tabla del plan de evaluación (objetivo, instancia, tipo y devolución), dos de las preguntas del cuestionario con la devolución de cada opción, la configuración que elegiste y por qué, y la regla de uso de IA para la producción principal.",
            maxWords: 550,
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Cuáles son las dos funciones de la evaluación en el aula virtual?", back: "Mostrar lo logrado y orientar mientras se avanza." },
            { front: "¿Qué instrumento muestra mejor el proceso a lo largo del tiempo?", back: "El portafolio digital, con reflexión sobre lo aprendido." },
            { front: "¿Qué convierte un cuestionario en práctica de recuperación?", back: "La devolución de cada opción, que dice por qué y qué revisar." },
            { front: "¿Qué configuración conviene para practicar?", back: "Varios intentos, devolución inmediata y preguntas al azar de un banco." },
            { front: "¿Por qué publicar la rúbrica desde el inicio?", back: "Porque le dice al estudiante qué se espera antes de empezar y ordena tu corrección." },
            { front: "¿Qué hace robusta una consigna frente a la IA?", back: "Casos situados, evidencias de proceso, instancias orales breves y una regla clara de uso." },
          ],
        },
      ],
      bibliografia: [
        "Agarwal, P. K., Nunes, L. D., & Blunt, J. R. (2021). Retrieval practice consistently benefits student learning: A systematic review of applied research in schools and classrooms. *Educational Psychology Review, 33*, 1409–1453. [https://doi.org/10.1007/s10648-021-09595-9](https://doi.org/10.1007/s10648-021-09595-9)",
        "Miao, F., & Holmes, W. (2024). *Guía para el uso de IA generativa en educación e investigación*. UNESCO. [https://unesdoc.unesco.org/ark:/48223/pf0000389227](https://unesdoc.unesco.org/ark:/48223/pf0000389227)",
      ],
      quiz: [
        {
          prompt: "¿Qué convierte a un cuestionario en línea en una instancia de aprendizaje?",
          options: [
            "Que tenga muchas preguntas y poco tiempo",
            "Que cada opción tenga una devolución que explique y oriente",
            "Que se haga una sola vez y sin aviso previo",
            "Que la nota se publique para todo el grupo",
          ],
          correct: 1,
          explanation: "La devolución por opción transforma la medición en práctica.",
        },
        {
          prompt: "Querés que un cuestionario sirva para practicar. ¿Qué configuración elegís?",
          options: [
            "Un intento y devolución recién al cierre de la unidad",
            "Varios intentos y devolución inmediata",
            "Un intento, sin devolución y con tiempo muy limitado",
            "Varios intentos, pero sin mostrar nunca las respuestas",
          ],
          correct: 1,
          explanation: "Para practicar, hay que poder volver a intentar con información.",
        },
        {
          prompt: "¿Qué dice la investigación sobre la práctica de recuperación?",
          options: [
            "Que solo funciona en el nivel universitario",
            "Que mejora el aprendizaje de manera consistente en aulas reales",
            "Que es menos efectiva que releer el material varias veces",
            "Que funciona solo si cuenta para la nota final",
          ],
          correct: 1,
          explanation: "Responder preguntas en lugar de releer ayuda a aprender, en distintos niveles y materias.",
        },
        {
          prompt: "Tu consigna principal se resuelve copiándola en un asistente de IA. ¿Qué cambiás?",
          options: [
            "Le agregás más extensión mínima al trabajo",
            "La situás en un caso y pedís evidencias del proceso",
            "Prohibís la IA sin más explicación",
            "La pasás por un detector de textos generados",
          ],
          correct: 1,
          explanation: "Situación y proceso muestran el aprendizaje propio.",
        },
        {
          prompt: "¿Qué hacés antes de pedirle a una IA ayuda con la corrección de un trabajo?",
          options: [
            "Lo anonimizás: sin nombre ni datos personales",
            "Le pedís permiso al estudiante por correo",
            "Lo subís completo para que tenga más contexto",
            "Nada: las plataformas ya protegen los datos",
          ],
          correct: 0,
          explanation: "Los datos personales de estudiantes no se cargan en herramientas de IA.",
        },
      ],
    },

    // ───────────────────────── MÓDULO 4 ─────────────────────────
    {
      title: "Accesibilidad, montaje y revisión de calidad",
      goal: "Montar la unidad en el aula con criterios de accesibilidad y diseño universal y revisarla con una lista de calidad antes de abrirla.",
      steps: [
        {
          kind: "lectura",
          title: "Un aula que todos puedan recorrer",
          body: `La última etapa del diseño es la que más se nota: el **montaje** de la unidad en el aula y su **revisión** antes de abrirla. Un aula clara, accesible y probada evita la mitad de las consultas y de los abandonos de la primera semana.

## Diseño universal para el aprendizaje

El **diseño universal para el aprendizaje** (DUA) propone pensar desde el inicio en la variabilidad de quienes aprenden, en lugar de adaptar después para casos particulares. En su versión 3.0 (2024) se organiza en tres principios:

- **Múltiples formas de implicación**: opciones para despertar el interés y sostener el esfuerzo (por ejemplo, elegir el caso sobre el que trabajar).
- **Múltiples formas de representación**: el mismo contenido en más de un formato (texto, video con subtítulos, esquema).
- **Múltiples formas de acción y expresión**: más de una manera de mostrar lo aprendido (texto, audio, mapa, video).

## Accesibilidad básica

Las pautas internacionales de accesibilidad web (WCAG 2.2) son extensas, pero hay prácticas mínimas que cualquier docente puede aplicar:

| Elemento | Qué hacer |
|---|---|
| Imágenes | Texto alternativo que diga qué muestra y para qué está |
| Videos | Subtítulos revisados y, si se puede, transcripción |
| Documentos | Estilos de título reales, no solo letra más grande |
| Enlaces | Texto que diga a dónde lleva, no «clic acá» |
| Colores | Buen contraste y nunca el color como única señal |
| Tablas | Encabezados de columna y sin celdas combinadas |

:::idea Accesible es mejor para todos
Los subtítulos ayudan a quien no oye, pero también a quien mira el video en el colectivo. Un documento con títulos reales se navega mejor en el celular. La accesibilidad mejora la experiencia de todo el grupo.
:::

## Montar la unidad

Un aula bien montada tiene, como mínimo:

1. **Bienvenida a la unidad**: propósito, objetivos y cómo está organizada.
2. **Cronograma**: semanas, actividades y fechas en una sola vista.
3. **Semanas en orden**, cada una con su texto de presentación y el tiempo estimado.
4. **Consignas completas**: qué hacer, cómo, para cuándo y con qué criterios.
5. **Canal de consultas**: dónde preguntar y en cuánto tiempo responde el docente.

## Revisar la calidad antes de abrir

Existen marcos de revisión de la calidad del diseño de cursos en línea usados por muchas universidades, como la rúbrica de **Quality Matters**, con ocho estándares generales: presentación del curso, objetivos, evaluación, materiales, actividades e interacción, tecnología, apoyo al estudiante y accesibilidad. No hace falta aplicarla completa para aprovechar su lógica: revisar la unidad con una lista de control y, sobre todo, pedirle a **un colega** que la recorra como estudiante.

:::atencion La prueba piloto
Lo que para vos es obvio, para quien entra por primera vez no lo es. Pedile a alguien que no conozca la unidad que haga la primera semana y anotá cada duda: cada una es un ajuste de diseño.
:::

## Dónde ayuda la IA

- **Escribir textos alternativos** de imágenes y esquemas, que después revisás.
- **Revisar la claridad** de consignas y textos de bienvenida.
- **Proponer alternativas de formato** para un mismo contenido, según el DUA.
- **Armar una lista de control** a partir de los principios de esta lectura.

:::pasos Revisar la accesibilidad y abrir el aula
1. **En Moodle**: al editar una página o una etiqueta, usá el **verificador de accesibilidad** del editor de texto (un ícono en su barra). Señala imágenes sin texto alternativo, contraste bajo y textos largos sin títulos.
2. **En Classroom**: los materiales suelen ser documentos de Google. En cada documento, usá los **estilos de título** del menú de formato y agregá texto alternativo a las imágenes desde el menú que aparece al hacer clic derecho sobre la imagen.
3. Revisá los subtítulos de cada video. Si están en YouTube, los automáticos se pueden editar y corregir.
4. Mirá toda la unidad desde el **celular** con la vista de estudiante.
5. Hacé la prueba piloto con un colega y corregí antes de publicar.

Si no lo encontrás:
- [Documentación oficial de Moodle: editor de texto y verificador de accesibilidad](https://docs.moodle.org/503/en/TinyMCE_editor) (en inglés)
- [Pautas DUA 3.0 de CAST](https://udlguidelines.cast.org/) (en inglés)
- Pedile a la IA: «¿Dónde está la opción X en la versión actual de Classroom (o de Moodle)?». Si la respuesta no coincide con lo que ves, la guía oficial manda.
:::`,
        },
        {
          kind: "esquema",
          title: "Tres principios del diseño universal",
          intro: "Pensar desde el inicio en la variabilidad de quienes aprenden.",
          diagram: {
            type: "capas",
            layers: [
              { title: "Implicación", text: "Opciones para despertar el interés y sostener el esfuerzo." },
              { title: "Representación", text: "El mismo contenido en más de un formato." },
              { title: "Acción y expresión", text: "Más de una manera de mostrar lo aprendido." },
            ],
          },
          caption: "Pautas del diseño universal para el aprendizaje, versión 3.0.",
        },
        {
          kind: "audiovisual",
          format: "podcast",
          title: "Podcast: abrir el aula sin sorpresas",
          minutes: 5,
          script: [
            "Apertura: por qué el montaje y la revisión deciden la primera semana de cursada.",
            "El diseño universal para el aprendizaje y sus tres principios.",
            "Prácticas mínimas de accesibilidad: texto alternativo, subtítulos, títulos reales y enlaces descriptivos.",
            "Qué tiene que tener un aula bien montada: bienvenida, cronograma, semanas y consultas.",
            "Revisar la calidad con una lista de control y la prueba piloto con un colega.",
            "Cierre: la unidad lista y el ciclo que vuelve a empezar con la próxima edición.",
          ],
        },
        {
          kind: "infografia",
          title: "Mapa del módulo",
          intro: "De la unidad diseñada a la unidad abierta.",
          map: {
            center: "Unidad lista para abrir",
            branches: [
              { title: "Diseño universal", items: ["Implicación", "Representación", "Acción y expresión"] },
              { title: "Accesibilidad", items: ["Texto alternativo", "Subtítulos revisados", "Títulos y enlaces claros"] },
              { title: "Montaje", items: ["Bienvenida y cronograma", "Semanas en orden", "Canal de consultas"] },
              { title: "Revisión", items: ["Lista de control", "Vista desde el celular", "Prueba piloto con un colega"] },
            ],
          },
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Marcos internacionales de accesibilidad y calidad del diseño.",
          items: [
            {
              title: "Pautas del diseño universal para el aprendizaje, versión 3.0",
              url: "https://udlguidelines.cast.org/",
              source: "CAST",
              kind: "guía",
              note: "Los tres principios con sus pautas y consideraciones, actualizados en 2024.",
              lang: "en",
            },
            {
              title: "Pautas de accesibilidad para el contenido web (WCAG) 2.2",
              url: "https://www.w3.org/TR/WCAG22/",
              source: "W3C",
              kind: "documentación",
              note: "El estándar internacional de accesibilidad web. Útil como referencia para materiales digitales.",
              lang: "en",
            },
            {
              title: "Rúbrica de Quality Matters para educación superior",
              url: "https://qualitymatters.org/qa-resources/rubric-standards/higher-ed-rubric",
              source: "Quality Matters",
              kind: "guía",
              note: "Presentación de los ocho estándares generales para revisar el diseño de cursos en línea.",
              lang: "en",
            },
          ],
        },
        {
          kind: "practica",
          title: "Tu unidad montada y revisada",
          intro: "Cuarta pieza del entregable: la unidad cargada en el aula, accesible y revisada antes de abrirla.",
          steps: [
            "Cargá en el aula la bienvenida, el cronograma y las semanas con sus actividades.",
            "Aplicá las prácticas mínimas de accesibilidad a cada material.",
            "Sumá al menos una opción de formato o de expresión siguiendo el DUA.",
            "Revisá la unidad con la lista de control de abajo y mirala desde el celular.",
            "Pedile a un colega que haga la primera semana y anotá sus dudas.",
          ],
          prompt: `Te paso los textos de mi unidad virtual de [materia]: la bienvenida, el cronograma y las consignas.
[pegá los textos, sin datos de estudiantes]
1. Revisá si cada consigna dice qué hacer, cómo, para cuándo y con qué criterios.
2. Señalá frases confusas y proponé una versión más clara.
3. Proponé un texto alternativo para esta imagen: [describí la imagen y para qué está en la unidad].
4. Sugerí una alternativa de formato para un contenido, según el diseño universal para el aprendizaje.`,
          checklist: [
            "La unidad tiene bienvenida, cronograma y canal de consultas.",
            "Todas las imágenes tienen texto alternativo y los videos, subtítulos revisados.",
            "Los documentos usan estilos de título y los enlaces dicen a dónde llevan.",
            "La unidad se recorre bien desde el celular.",
            "Un colega hizo la prueba piloto y ajustaste según sus dudas.",
          ],
          entrega: {
            title: "Tu unidad montada y revisada",
            ask: "Describí cómo quedó montada la unidad (bienvenida, cronograma, semanas y canal de consultas), qué prácticas de accesibilidad aplicaste, qué opción del diseño universal sumaste y qué ajustes hiciste después de la revisión y de la prueba piloto. Si podés, agregá el enlace al aula o capturas.",
            maxWords: 500,
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Cuáles son los tres principios del DUA?", back: "Múltiples formas de implicación, de representación y de acción y expresión." },
            { front: "¿Qué tiene que decir un texto alternativo?", back: "Qué muestra la imagen y para qué está en el material." },
            { front: "¿Por qué la accesibilidad mejora la experiencia de todos?", back: "Porque subtítulos, títulos claros y buen contraste ayudan también a quien cursa desde el celular o en lugares con ruido." },
            { front: "¿Qué tiene que tener un aula bien montada?", back: "Bienvenida, cronograma, semanas en orden, consignas completas y canal de consultas." },
            { front: "¿Para qué sirve la prueba piloto?", back: "Para descubrir lo que no es obvio para quien entra por primera vez: cada duda es un ajuste." },
          ],
        },
      ],
      bibliografia: [
        "CAST. (2024). *Universal Design for Learning Guidelines version 3.0*. [https://udlguidelines.cast.org/](https://udlguidelines.cast.org/)",
        "Quality Matters. (2023). *QM Higher Education Rubric* (7.ª ed.). [https://qualitymatters.org/qa-resources/rubric-standards/higher-ed-rubric](https://qualitymatters.org/qa-resources/rubric-standards/higher-ed-rubric)",
        "World Wide Web Consortium. (2023). *Web Content Accessibility Guidelines (WCAG) 2.2*. [https://www.w3.org/TR/WCAG22/](https://www.w3.org/TR/WCAG22/)",
      ],
      quiz: [
        {
          prompt: "¿Qué propone el diseño universal para el aprendizaje?",
          options: [
            "Adaptar el curso cuando aparece un estudiante con dificultades",
            "Pensar desde el inicio en la variabilidad de quienes aprenden",
            "Usar un único formato para que todos reciban lo mismo",
            "Reservar los materiales accesibles para quien los pida",
          ],
          correct: 1,
          explanation: "El DUA anticipa la diversidad en lugar de adaptar después.",
        },
        {
          prompt: "¿Cuál es un buen texto de enlace?",
          options: ["«Clic acá»", "«Ver más»", "«Guía para crear un cuestionario en Classroom»", "«Enlace»"],
          correct: 2,
          explanation: "El texto del enlace tiene que decir a dónde lleva.",
        },
        {
          prompt: "En un documento, ¿cómo conviene marcar los títulos?",
          options: [
            "Con letra más grande y en negrita",
            "Con los estilos de título del procesador de texto",
            "Con mayúsculas y subrayado",
            "Con un color distinto al del texto",
          ],
          correct: 1,
          explanation: "Los estilos reales permiten navegar el documento y lo leen los lectores de pantalla.",
        },
        {
          prompt: "¿Qué aporta la prueba piloto con un colega?",
          options: [
            "Una nota de calidad para certificar el curso",
            "Descubrir las dudas de quien entra por primera vez",
            "Reemplazar la revisión de accesibilidad",
            "Cargar más rápido los materiales en el aula",
          ],
          correct: 1,
          explanation: "Lo obvio para quien diseña no lo es para quien recorre el aula por primera vez.",
        },
        {
          prompt: "Ofrecer entregar un análisis en texto, audio o mapa conceptual responde al principio de...",
          options: ["Implicación", "Representación", "Acción y expresión", "Evaluación"],
          correct: 2,
          explanation: "Es más de una manera de mostrar lo aprendido.",
        },
      ],
    },
  ],
  deliverable: {
    title: "Unidad virtual completa, lista para cargar en el aula",
    description: "Una unidad de tu materia diseñada de punta a punta y montada en tu aula virtual, con criterios de accesibilidad y revisada antes de abrirla.",
    steps: [
      "El perfil de destinatarios y los objetivos observables, con su evidencia (módulo 1).",
      "La secuencia semana a semana, con actividades, tiempos y un análisis breve de este curso (módulo 2).",
      "El plan de evaluación y un cuestionario con devolución configurado (módulo 3).",
      "La unidad montada, accesible y revisada con prueba piloto (módulo 4).",
      "Un texto de integración que explique la coherencia del diseño.",
    ],
    criteria: [
      "Los objetivos son observables y están alineados con actividades y evaluación.",
      "La secuencia alterna tipos de actividad y tiene una carga realista.",
      "La evaluación combina práctica con devolución y producciones con criterios.",
      "El aula aplica prácticas de accesibilidad y al menos una opción del diseño universal.",
      "No se usaron datos personales de estudiantes con herramientas de IA.",
    ],
    integracion: {
      ask: "Explicá la coherencia de tu unidad: cómo se conectan los objetivos con la secuencia, la evaluación y el montaje, qué decisiones tomaste a partir del análisis de tus destinatarios y qué vas a revisar después de la primera edición.",
      maxWords: 300,
    },
  },
  final: [
    {
      prompt: "¿Cuál es el orden de las etapas del modelo ADDIE?",
      options: [
        "Diseño, análisis, desarrollo, evaluación e implementación",
        "Análisis, diseño, desarrollo, implementación y evaluación",
        "Desarrollo, diseño, análisis, implementación y evaluación",
        "Análisis, desarrollo, diseño, evaluación e implementación",
      ],
      correct: 1,
      explanation: "Análisis, diseño, desarrollo, implementación y evaluación, como ciclo.",
    },
    {
      prompt: "¿Qué se define primero en el diseño inverso?",
      options: ["Las actividades", "Los materiales", "Lo que los estudiantes tienen que lograr", "La plataforma"],
      correct: 2,
      explanation: "Se empieza por el final: lo que se tiene que lograr.",
    },
    {
      prompt: "«Comprender la evaluación formativa» es un objetivo...",
      options: [
        "Observable, porque nombra un contenido",
        "Vago, porque no describe algo que se vea",
        "Correcto, porque es breve y general",
        "Adecuado solo para el nivel superior",
      ],
      correct: 1,
      explanation: "«Comprender» no describe una acción observable.",
    },
    {
      prompt: "¿Qué presencia depende sobre todo del diseño de las actividades?",
      options: ["La social", "La cognitiva", "La institucional", "La administrativa"],
      correct: 1,
      explanation: "La presencia cognitiva avanza con actividades que piden aplicar y producir.",
    },
    {
      prompt: "¿Qué indica que una semana de la unidad está desequilibrada?",
      options: [
        "Que tiene una fecha de entrega",
        "Que solo tiene actividades de recibir información",
        "Que combina lectura, foro y cuestionario",
        "Que tiene un texto de presentación",
      ],
      correct: 1,
      explanation: "Una semana bien diseñada alterna tipos de actividad.",
    },
    {
      prompt: "Un cuestionario con varios intentos y devolución inmediata sirve sobre todo para...",
      options: ["Medir al final", "Practicar y aprender", "Ordenar al grupo", "Reemplazar la rúbrica"],
      correct: 1,
      explanation: "Con información y nuevos intentos, el cuestionario se vuelve práctica.",
    },
    {
      prompt: "¿Qué mejora una consigna frente al uso de IA?",
      options: [
        "Pedir más palabras",
        "Situarla y pedir evidencias del proceso",
        "Ocultar los criterios de corrección",
        "Prohibir cualquier herramienta digital",
      ],
      correct: 1,
      explanation: "La situación y el proceso muestran el aprendizaje propio.",
    },
    {
      prompt: "Un video con subtítulos revisados y su transcripción aplica el principio de...",
      options: ["Implicación", "Representación", "Acción y expresión", "Evaluación"],
      correct: 1,
      explanation: "Es el mismo contenido en más de un formato.",
    },
    {
      prompt: "¿Qué tiene que tener como mínimo un aula bien montada?",
      options: [
        "Bienvenida, cronograma, semanas en orden, consignas completas y canal de consultas",
        "Todos los materiales del cuatrimestre en una sola carpeta",
        "Un video largo de presentación del docente",
        "Un foro abierto sin consigna para cada semana",
      ],
      correct: 0,
      explanation: "Esas piezas responden las dudas más frecuentes antes de que aparezcan.",
    },
    {
      prompt: "Según la investigación sobre IA y diseño instruccional, la IA funciona como...",
      options: [
        "Reemplazo de quien diseña",
        "Apoyo que necesita la experiencia de quien diseña",
        "Herramienta útil solo para la etapa de evaluación",
        "Sistema que decide los objetivos de la unidad",
      ],
      correct: 1,
      explanation: "La experiencia humana sigue siendo necesaria para interpretar y situar lo que propone.",
    },
  ],
};

export default curso;
