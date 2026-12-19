import type { CourseContent } from "./types";

const CLAUDE_ARTEFACTOS = "https://support.claude.com/en/articles/9487310-what-are-artifacts-and-how-do-i-use-them";
const CLAUDE_PROYECTOS = "https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects";
const CLAUDE_CODE = "https://code.claude.com/docs/es/overview";
const NETLIFY_DROP = "https://docs.netlify.com/start/get-started-with-drop/";
const AFRAME = "https://aframe.io/docs/1.7.0/introduction/";
const GEMINI_CANVAS = "https://support.google.com/gemini/answer/16047321?hl=es-419";
const VAN_GAALEN = "https://doi.org/10.1007/s10459-020-10000-3";
const ZENG = "https://doi.org/10.1111/bjet.13471";
const PLACKETT = "https://doi.org/10.1186/s12909-022-03410-x";
const HOLDERRIED = "https://doi.org/10.2196/53961";
const BARTEIT = "https://doi.org/10.2196/29080";
const DICCIONARIO = "https://www.ahrq.gov/patient-safety/resources/simulation/terms.html";

const curso: CourseContent = {
  slug: "pacientes-virtuales-gamificacion-salud",
  welcome:
    "Practicar con casos es central en la formación en salud, pero los simuladores comerciales son caros y difíciles de adaptar a cada materia. Hoy un docente puede construir sus propios recursos de práctica con IA, sin saber programar: un juego con historia y misiones, un paciente virtual que conversa, un simulador que responde a lo que hace el estudiante y una escena en 3D que se recorre con un visor. En cada módulo vas a entender qué es cada recurso, para qué sirve y cómo se hace, con un paso a paso que termina en algo que funciona.",
  outcomes: [
    "Diseñar un juego serio con narrativa, misiones y recompensas que sirvan a un objetivo de aprendizaje.",
    "Crear un paciente virtual que revele información según las preguntas y dé una devolución al final.",
    "Construir y publicar un simulador clínico simple con Claude Code, describiéndolo en castellano.",
    "Crear una escena inmersiva en 3D que se abra en el navegador, en el celular o en un visor de realidad virtual.",
    "Revisar la seguridad clínica, el realismo y la experiencia de uso de cada recurso antes de llevarlo a clase.",
  ],
  herramientas: [
    { name: "Claude", url: "https://claude.ai", note: "Artefactos y proyectos para juegos y pacientes virtuales. El plan gratuito alcanza para los módulos 1 y 2." },
    { name: "Claude Code", url: CLAUDE_CODE, note: "Crea aplicaciones completas a partir de una descripción. Requiere un plan pago de Claude (módulos 3 y 4)." },
    { name: "Gemini (Canvas)", url: "https://gemini.google.com", note: "Alternativa gratuita de Google para crear juegos y actividades interactivas." },
    { name: "Netlify Drop", url: "https://app.netlify.com/drop", note: "Publica gratis una carpeta con tu aplicación arrastrándola a la página." },
    { name: "A-Frame", url: AFRAME, note: "Biblioteca libre para escenas 3D y de realidad virtual en el navegador. Claude Code la usa por vos." },
  ],
  primerosPasos: `:::pasos Dejar listo el espacio de trabajo
1. Creá tu cuenta en **Claude** (claude.ai). Con el plan gratuito podés hacer los módulos 1 y 2.
2. Para los módulos 3 y 4 vas a necesitar **Claude Code**, que viene con los planes pagos de Claude. Si no lo tenés, podés hacer esos módulos con artefactos de Claude o con Canvas de Gemini, con resultados más simples.
3. Creá un **proyecto** en Claude para el curso y escribí en sus instrucciones tu profesión, tu materia y que vas a crear recursos de práctica clínica.
4. Elegí un tema de tu materia que los estudiantes necesiten practicar (por ejemplo, priorizar pacientes en una guardia o hacer una entrevista clínica): todos los recursos del curso van a girar alrededor de ese tema.
5. Buscá a un colega que pueda revisar el contenido clínico de tus recursos antes de usarlos con estudiantes.

Si no lo encontrás:
- [Guía oficial: proyectos en Claude](${CLAUDE_PROYECTOS}) (en inglés)
- [Documentación oficial de Claude Code](${CLAUDE_CODE})
- Pedile a la misma IA: «¿Dónde está la opción X en la versión actual de esta aplicación?». Si la respuesta no coincide con lo que ves, la guía oficial manda.
:::`,
  modules: [
    // ───────────────────────── MÓDULO 1 ─────────────────────────
    {
      title: "Gamificación y juegos serios en salud",
      goal: "Diseñar y crear con un artefacto de Claude un juego serio con historia, misiones, recompensas y devolución, al servicio de un objetivo de aprendizaje clínico.",
      steps: [
        {
          kind: "lectura",
          title: "Jugar para aprender: historia, desafíos y recompensas",
          body: `Los juegos atrapan porque proponen un desafío posible, muestran el progreso y dan una respuesta inmediata a cada acción. Esas mismas características se pueden poner al servicio del aprendizaje. Las revisiones de estudios en educación de profesionales de la salud muestran efectos positivos de la gamificación, sobre todo cuando los elementos de juego están ligados al objetivo de aprendizaje y no son un simple adorno.

## Tres conceptos que conviene distinguir

| Concepto | Qué es | Ejemplo |
|---|---|---|
| Gamificación | Sumar elementos de juego a una actividad que no es un juego | Puntos e insignias por completar los casos de una unidad |
| Juego serio | Un juego diseñado para aprender | Un juego de triage con pacientes que llegan a la guardia |
| Aprendizaje basado en juegos | Usar un juego existente con fines de aprendizaje | Un juego de mesa comercial adaptado a la clase |

En este curso vas a crear **juegos serios**, que son los que mejor se prestan a la práctica clínica.

## La historia: el viaje del héroe adaptado a la clase

Una buena historia convierte una serie de preguntas en una experiencia. El **viaje del héroe** es la estructura narrativa más usada en juegos y películas. Se adapta muy bien a la formación en salud:

1. **El mundo cotidiano:** el protagonista es el estudiante, por ejemplo un residente en su primer día.
2. **El llamado:** aparece el problema. «Es tu primera guardia y la sala de espera está llena».
3. **El mentor:** alguien que orienta y da pistas. Puede ser un personaje (la jefa de residentes) o el docente.
4. **Las pruebas:** desafíos cada vez más difíciles, en los que el protagonista aprende y se equivoca.
5. **La prueba final:** el caso crítico que exige todo lo aprendido.
6. **El regreso transformado:** el cierre muestra lo que el protagonista ahora sabe hacer.

## Desafíos y misiones

Cada **misión** es un desafío con un objetivo claro: «clasificá a los cinco pacientes de la sala de espera». Las misiones se ordenan por **dificultad creciente** y se desbloquean al superar la anterior. Un desafío bien diseñado no es ni tan fácil que aburre ni tan difícil que frustra.

## Premios y recompensas

| Recompensa | Para qué sirve | Cuidado |
|---|---|---|
| Puntos | Mostrar el avance en cada respuesta | Que no premien solo la velocidad |
| Insignias | Reconocer un logro (una misión superada, una racha sin errores) | Pocas y con sentido |
| Desbloqueos | Habilitar la misión siguiente o un caso especial | Que el camino quede claro |
| Niveles | Mostrar el progreso de novato a experto | Que coincidan con lo que se aprende |
| Tablas de posiciones | Comparar con otros | Pueden desmotivar a quien queda abajo: mejor por equipos o con récord propio |

:::atencion Motivación intrínseca y extrínseca
Las recompensas externas (puntos, premios) ayudan a empezar, pero si son lo único que importa, el estudiante juega para ganar y no para aprender. La recompensa más poderosa es sentir que uno puede resolver algo que antes no podía. Por eso la **devolución** en cada respuesta vale más que cualquier insignia.
:::

## Devolución, progreso y segundas oportunidades

- **Devolución inmediata:** después de cada decisión, explicar por qué fue correcta o no.
- **Progreso visible:** una barra de avance, el número de misión, las vidas que quedan.
- **Segundas oportunidades:** equivocarse en un juego no tiene consecuencias reales. Es el lugar ideal para aprender del error.

## Marcos para diseñar

El **modelo MDA** ayuda a pensar el juego en tres capas: las **mecánicas** (las reglas: puntos, tiempo, vidas), las **dinámicas** (lo que pasa cuando se juega: competir, colaborar, arriesgar) y la **estética**, es decir, lo que siente el jugador (desafío, descubrimiento, tensión). Conviene diseñar al revés: primero qué querés que sientan, después qué reglas lo provocan. También ayuda pensar en los **tipos de jugador**: a algunos los mueve ganar, a otros explorar, a otros colaborar o socializar.

:::idea La IA como compañera de diseño
Claude puede proponer la historia, los personajes y los casos a partir de tu objetivo de aprendizaje. Después puede construir el juego como un **artefacto**: una pequeña aplicación que se prueba al costado de la conversación y se publica con un enlace. Los casos clínicos que propone se revisan uno por uno.
:::

:::pasos Un juego con historia, misiones y recompensas
1. Escribí el objetivo de aprendizaje en una frase: por ejemplo, «priorizar pacientes según su gravedad en una guardia».
2. En el **proyecto** del curso en Claude, pedí una historia con el viaje del héroe para ese objetivo: protagonista, llamado, mentor, tres misiones y prueba final.
3. Pedí los casos de cada misión, de dificultad creciente. Revisalos uno por uno con la bibliografía.
4. Elegí las recompensas (puntos, una insignia por misión, desbloqueo de la siguiente) y qué pasa al equivocarse (devolución y otra oportunidad).
5. Pedile a Claude que construya el juego como artefacto con todo lo anterior. Jugalo, equivocate a propósito y pedí los cambios de a uno.
6. Usá la opción para **publicar** el artefacto, copiá el enlace y probalo con dos o tres colegas antes de llevarlo a clase.

Si no lo encontrás:
- [Guía oficial de Claude: qué son los artefactos y cómo usarlos](${CLAUDE_ARTEFACTOS}) (en inglés)
- [Guía oficial de Gemini: crear con Canvas](${GEMINI_CANVAS}) (alternativa gratuita)
- Pedile a la misma IA: «¿Cómo publico este artefacto para compartirlo con un enlace?».
:::`,
        },
        {
          kind: "esquema",
          title: "El viaje del héroe en un juego clínico",
          intro: "La estructura narrativa que convierte una serie de casos en una experiencia.",
          diagram: {
            type: "ciclo",
            center: "El estudiante protagonista",
            steps: [
              { title: "El llamado", text: "Aparece el problema: la guardia llena." },
              { title: "El mentor", text: "Un personaje que orienta y da pistas." },
              { title: "Las pruebas", text: "Misiones de dificultad creciente." },
              { title: "La prueba final", text: "El caso crítico que exige todo lo aprendido." },
              { title: "El regreso", text: "El cierre muestra lo que ahora sabe hacer." },
            ],
          },
        },
        {
          kind: "audiovisual",
          format: "video",
          title: "Video: diseñar un juego serio para la práctica clínica",
          minutes: 5,
          script: [
            "Bienvenida al curso: cuatro recursos de práctica creados con IA, del juego a la realidad virtual, con un paso a paso en cada módulo. En la portada están las herramientas, cómo se aprueba y los módulos.",
            "Gamificación, juego serio y aprendizaje basado en juegos: en qué se diferencian.",
            "El viaje del héroe adaptado a la clase: protagonista, llamado, mentor, pruebas, prueba final y regreso.",
            "Desafíos y misiones de dificultad creciente. Premios y recompensas y sus cuidados.",
            "Motivación intrínseca y extrínseca: por qué la devolución vale más que la insignia. El modelo MDA.",
            "Cómo se construye el juego con un artefacto de Claude y por qué se revisan los casos clínicos.",
          ],
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Investigación sobre gamificación y la guía para crear artefactos.",
          items: [
            {
              title: "Gamificación en la educación de profesionales de la salud: revisión sistemática",
              url: VAN_GAALEN,
              source: "Advances in Health Sciences Education",
              kind: "investigación",
              note: "Revisión de 44 estudios sobre qué elementos de juego se usan en salud y con qué resultados. De acceso abierto.",
              lang: "en",
            },
            {
              title: "El efecto de la gamificación en el rendimiento académico: metaanálisis 2008-2023",
              url: ZENG,
              source: "British Journal of Educational Technology",
              kind: "investigación",
              note: "Metaanálisis que encuentra un efecto positivo moderado de la gamificación en el rendimiento.",
              lang: "en",
            },
            {
              title: "Qué son los artefactos y cómo usarlos",
              url: CLAUDE_ARTEFACTOS,
              source: "Anthropic",
              kind: "guía",
              note: "Cómo crear, corregir, publicar y compartir artefactos en Claude.",
              lang: "en",
            },
          ],
        },
        {
          kind: "practica",
          title: "Tu juego serio",
          intro: "Primera pieza del producto final: un juego con historia, misiones y recompensas, publicado con un enlace.",
          steps: [
            "Escribí el objetivo de aprendizaje en una frase.",
            "Usá la consigna de abajo para que Claude proponga la historia y los casos.",
            "Revisá cada caso con la bibliografía y ajustá las recompensas.",
            "Pedí el juego como artefacto, jugalo y corregí lo que falle.",
            "Publicalo y probalo con dos o tres colegas.",
          ],
          prompt: `Soy docente de [materia] en [carrera] y quiero un juego serio para que mis estudiantes practiquen [objetivo de aprendizaje].
1. Proponé una historia con la estructura del viaje del héroe: protagonista (el estudiante), llamado, mentor, tres misiones de dificultad creciente y una prueba final.
2. Para cada misión, proponé [cantidad] casos breves con la decisión correcta y una devolución de dos frases para cada opción.
3. Recompensas: puntos por respuesta, una insignia por misión y desbloqueo de la misión siguiente. Al equivocarse, devolución y otra oportunidad.
Mostrame primero la historia y los casos para revisarlos. Después construí el juego como artefacto, en castellano, con letra grande y que funcione en el celular.`,
          checklist: [
            "El juego tiene un objetivo de aprendizaje claro.",
            "La historia sigue el viaje del héroe y las misiones aumentan en dificultad.",
            "Cada decisión tiene devolución y cada caso clínico fue revisado.",
            "Las recompensas acompañan el aprendizaje sin reemplazarlo.",
          ],
          entrega: {
            title: "Tu juego serio",
            ask: "Presentá el objetivo de aprendizaje del juego, su historia (protagonista, llamado, mentor, misiones y prueba final) y las recompensas elegidas, explicando por qué sirven al objetivo. Contá cómo revisaste los casos clínicos, qué cambiaste después de jugarlo y pegá el enlace al juego publicado.",
            maxWords: 500,
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Qué diferencia hay entre gamificación y juego serio?", back: "La gamificación suma elementos de juego a una actividad. El juego serio es un juego diseñado para aprender." },
            { front: "¿Cuáles son las etapas del viaje del héroe adaptado a la clase?", back: "Mundo cotidiano, llamado, mentor, pruebas, prueba final y regreso transformado." },
            { front: "¿Qué riesgo tienen las recompensas externas?", back: "Que el estudiante juegue para ganar y no para aprender." },
            { front: "¿Qué propone el modelo MDA?", back: "Pensar el juego en mecánicas, dinámicas y lo que siente el jugador, empezando por esto último." },
            { front: "¿Qué cuidado tienen las tablas de posiciones?", back: "Pueden desmotivar a quien queda abajo: mejor por equipos o con récord propio." },
          ],
        },
      ],
      bibliografia: [
        `van Gaalen, A. E. J., Brouwer, J., Schönrock-Adema, J., Bouwkamp-Timmer, T., Jaarsma, A. D. C., & Georgiadis, J. R. (2021). Gamification of health professions education: A systematic review. *Advances in Health Sciences Education, 26*(2), 683–711. [${VAN_GAALEN}](${VAN_GAALEN})`,
        `Zeng, J., Sun, D., Looi, C.-K., & Fan, A. C. W. (2024). Exploring the impact of gamification on students' academic performance: A comprehensive meta-analysis of studies from the year 2008 to 2023. *British Journal of Educational Technology, 55*(6), 2478–2502. [${ZENG}](${ZENG})`,
      ],
      quiz: [
        {
          prompt: "Sumás puntos e insignias a los casos de una unidad que ya existían. ¿Qué estás haciendo?",
          options: ["Un juego serio", "Gamificación", "Aprendizaje basado en juegos", "Realidad virtual"],
          correct: 1,
          explanation: "La gamificación suma elementos de juego a una actividad que no es un juego.",
        },
        {
          prompt: "En el viaje del héroe aplicado a un juego clínico, ¿qué es «la prueba final»?",
          options: ["La inscripción al curso", "El caso crítico que exige todo lo aprendido", "La primera pregunta", "El puntaje"],
          correct: 1,
          explanation: "La prueba final integra lo aprendido en las misiones anteriores.",
        },
        {
          prompt: "¿Cómo conviene ordenar las misiones?",
          options: ["Al azar", "De la más difícil a la más fácil", "Por dificultad creciente, con desbloqueo", "Todas iguales"],
          correct: 2,
          explanation: "La dificultad creciente mantiene el desafío posible y evita la frustración.",
        },
        {
          prompt: "¿Qué elemento del juego enseña más?",
          options: ["Las insignias", "La tabla de posiciones", "La devolución después de cada decisión", "Los colores"],
          correct: 2,
          explanation: "La devolución explica por qué una decisión es correcta o no.",
        },
        {
          prompt: "Claude propuso los casos clínicos del juego. ¿Qué corresponde?",
          options: [
            "Usarlos tal cual",
            "Revisarlos uno por uno con la bibliografía o con un colega",
            "Pedirle a los estudiantes que los corrijan durante el juego",
            "Borrar las devoluciones",
          ],
          correct: 1,
          explanation: "La IA puede equivocarse en datos clínicos: el docente valida cada caso.",
        },
      ],
    },

    // ───────────────────────── MÓDULO 2 ─────────────────────────
    {
      title: "Pacientes virtuales",
      goal: "Crear con Claude un paciente virtual que conversa, revela información según las preguntas y da una devolución final según una lista de control.",
      steps: [
        {
          kind: "lectura",
          title: "El paciente que conversa",
          body: `Un **paciente virtual** es una simulación en pantalla de un encuentro clínico: el estudiante entrevista, decide y ve las consecuencias de sus decisiones. Las revisiones de estudios muestran que los pacientes virtuales mejoran el razonamiento clínico, sobre todo la recolección de datos, la generación de hipótesis y el manejo del paciente. También son un buen complemento de la práctica presencial.

## Dos tipos de paciente virtual

| Tipo | Cómo funciona | Para qué sirve |
|---|---|---|
| Caso ramificado | El estudiante elige entre opciones y el caso avanza según lo que elige | Toma de decisiones, secuencias de manejo |
| Paciente conversacional | El estudiante escribe preguntas libres y el paciente responde | Entrevista clínica, comunicación, razonamiento |

Con IA, el **paciente conversacional** dejó de ser un desarrollo costoso: un estudio de 2024 mostró que un paciente simulado con un modelo de lenguaje ofrecía una experiencia de entrevista realista y bien valorada por los estudiantes, aunque a veces inventaba detalles que había que controlar. Esa es justamente la tarea del docente: escribir bien al personaje y probarlo.

## Las dos piezas de un paciente conversacional

**1. La ficha del caso.** Todo lo que el paciente sabe de sí mismo:

- Datos: nombre ficticio, edad, ocupación, con quién vive.
- Motivo de consulta, en sus palabras: «Me falta el aire cuando subo la escalera».
- Antecedentes, medicación y hábitos.
- **Lo que solo cuenta si le preguntan:** el síntoma que orienta el diagnóstico, el dato que suele pasarse por alto.
- Estado emocional: preocupado, minimiza los síntomas, está enojado por la espera.

**2. Las instrucciones del personaje.** Cómo tiene que comportarse:

- Hablar como un paciente, sin términos médicos.
- Responder solo lo que se le pregunta, con respuestas breves.
- **No dar el diagnóstico** ni sugerir estudios.
- Mantener el personaje aunque el estudiante intente salir del juego.
- Al escribir «terminar», dejar de ser el paciente y dar una devolución según una lista de control.

:::ejemplo Fragmento de instrucciones
«Sos Raúl, de 62 años, jubilado. Consultás porque te falta el aire al subir escaleras desde hace un mes. Respondé como un paciente, con palabras simples y respuestas breves. Solo si te preguntan por los tobillos, contá que se te hinchan a la tarde. Nunca digas un diagnóstico. Si el estudiante escribe "terminar", dejá el personaje y evaluá la entrevista con esta lista de control: […]»
:::

## Dónde se arma

- **Proyecto de Claude:** pegás las instrucciones en el proyecto y subís la ficha como archivo. Cada conversación nueva es una entrevista nueva. Es lo más simple y sirve para probar y para usarlo vos en clase.
- **Artefacto con IA:** Claude puede construir un artefacto con un chat que usa su propia IA por dentro. Al publicarlo, cada estudiante lo abre con un enlace y conversa con el paciente usando su propia cuenta de Claude.

## La devolución final

El paciente virtual enseña más cuando termina con una devolución. Escribí una **lista de control** de lo que una buena entrevista tiene que incluir (presentarse, preguntar el motivo, explorar el síntoma, preguntar por antecedentes y medicación, explicar los pasos siguientes) y pedí que, al terminar, el evaluador marque qué se hizo, qué faltó y dé una sugerencia.

:::atencion Seguridad del contenido y datos
- Nunca uses datos de pacientes reales para armar un caso: inventá todos los datos.
- Probá el paciente varias veces: la IA puede inventar síntomas o contradecirse.
- Aclarale a los estudiantes que es un recurso de práctica y que no reemplaza la entrevista con pacientes ni la supervisión.
:::

:::idea Para seguir aprendiendo
Si querés llevar el paciente virtual a una simulación presencial con prebriefing y debriefing estructurado, el curso **Simulación Clínica en la Formación en Salud** desarrolla cada etapa según los estándares internacionales.
:::

:::pasos Un paciente virtual para entrevistar
1. Escribí la **ficha del caso** en un documento: datos ficticios, motivo de consulta, antecedentes, lo que solo cuenta si le preguntan y estado emocional.
2. Escribí las **instrucciones del personaje** con la lista de control para la devolución final (podés pedirle a Claude un borrador y ajustarlo).
3. En Claude, creá un **proyecto** nuevo, pegá las instrucciones en las instrucciones del proyecto y subí la ficha como archivo.
4. Abrí una conversación en el proyecto y hacé una entrevista completa como si fueras estudiante. Anotá lo que el paciente revela de más, de menos o inventa.
5. Ajustá las instrucciones y repetí la prueba hasta que el paciente se comporte como esperás. Escribí «terminar» y revisá la devolución.
6. Para compartirlo, pedile a Claude que lo convierta en un **artefacto** con chat que use su IA, publicalo y copiá el enlace.

Si no lo encontrás:
- [Guía oficial: proyectos en Claude](${CLAUDE_PROYECTOS}) (en inglés)
- [Guía oficial de Claude: qué son los artefactos y cómo usarlos](${CLAUDE_ARTEFACTOS}) (en inglés)
- Pedile a la misma IA: «¿Cómo hago un artefacto con chat que use tu IA para compartirlo con mis estudiantes?».
:::`,
        },
        {
          kind: "presentacion",
          title: "Crear un paciente virtual, paso a paso",
          intro: "Un recorrido visual por lo que leíste: de la ficha del caso a la devolución final.",
          slides: [
            { tipo: "portada", titulo: "Crear un paciente virtual con IA", bajada: "Módulo 2 · Pacientes virtuales" },
            {
              tipo: "comparacion",
              titulo: "Dos tipos de paciente virtual",
              izq: { titulo: "Caso ramificado", items: ["Elige entre opciones", "El caso avanza según la elección", "Decisiones y manejo"] },
              der: { titulo: "Conversacional", items: ["Preguntas libres", "El paciente responde", "Entrevista y razonamiento"] },
            },
            {
              tipo: "tarjetas",
              titulo: "La ficha del caso",
              tarjetas: [
                { icono: "🪪", titulo: "Datos ficticios", texto: "Edad, ocupación, con quién vive" },
                { icono: "💬", titulo: "Motivo de consulta", texto: "En palabras del paciente" },
                { icono: "🔒", titulo: "Lo que solo cuenta si le preguntan", texto: "El dato que orienta" },
                { icono: "😟", titulo: "Estado emocional", texto: "Preocupado, minimiza, enojado" },
              ],
            },
            {
              tipo: "pedido",
              titulo: "Las instrucciones del personaje",
              fragmentos: [
                { texto: "Sos Raúl, de 62 años, jubilado.", etiqueta: "Personaje" },
                { texto: "Respondé con palabras simples y respuestas breves.", etiqueta: "Cómo habla" },
                { texto: "Solo si te preguntan por los tobillos, contá que se hinchan.", etiqueta: "Dato oculto" },
                { texto: "Nunca digas un diagnóstico.", etiqueta: "Límite" },
              ],
            },
            {
              tipo: "pantalla",
              titulo: "Así se ve la entrevista",
              encabezado: "Paciente virtual · Raúl, 62 años",
              pregunta: "Estudiante: ¿Desde cuándo le falta el aire?",
              opciones: ["Desde hace un mes, más que nada en la escalera", "Tengo insuficiencia cardíaca", "Pídame un ecocardiograma"],
              elegida: 0,
              devolucion: "El paciente responde con sus palabras y sin dar el diagnóstico.",
              nota: "Ejemplo ilustrativo.",
            },
            {
              tipo: "lista",
              titulo: "Antes de usarlo con estudiantes",
              items: ["Todos los datos son inventados", "Probado varias veces sin contradicciones", "Devolución final con lista de control", "Revisado por un colega"],
            },
            { tipo: "cierre", frase: "Un buen paciente virtual se escribe, se prueba y se ajusta.", bajada: "Seguí con el esquema del módulo." },
          ],
        },
        {
          kind: "esquema",
          title: "Las piezas de un paciente conversacional",
          intro: "Lo que el docente escribe y lo que vive el estudiante.",
          diagram: {
            type: "proceso",
            steps: [
              { title: "Ficha del caso", text: "Todo lo que el paciente sabe de sí mismo, con datos ocultos." },
              { title: "Instrucciones", text: "Cómo habla, qué revela y qué nunca dice." },
              { title: "Prueba", text: "Entrevistas de prueba para ajustar el comportamiento." },
              { title: "Entrevista", text: "El estudiante pregunta y razona." },
              { title: "Devolución", text: "Al terminar, evaluación según una lista de control." },
            ],
          },
        },
        {
          kind: "audiovisual",
          format: "podcast",
          title: "Podcast: escribir un paciente virtual",
          minutes: 5,
          script: [
            "Apertura: qué es un paciente virtual y qué dice la investigación sobre el razonamiento clínico.",
            "Casos ramificados y pacientes conversacionales: para qué sirve cada uno.",
            "La ficha del caso: datos, motivo de consulta, lo que solo se cuenta si preguntan y estado emocional.",
            "Las instrucciones del personaje: cómo habla, qué revela y qué nunca dice.",
            "Dónde se arma: proyecto de Claude o artefacto con IA para compartir con un enlace.",
            "La devolución final con lista de control y los cuidados: datos inventados, pruebas repetidas y supervisión.",
          ],
        },
        {
          kind: "infografia",
          title: "Mapa del módulo",
          intro: "Lo que hace falta para un paciente virtual que enseña.",
          map: {
            center: "Paciente virtual",
            branches: [
              { title: "Tipos", items: ["Caso ramificado", "Paciente conversacional"] },
              { title: "Ficha del caso", items: ["Datos ficticios", "Lo que solo cuenta si le preguntan", "Estado emocional"] },
              { title: "Instrucciones", items: ["Habla como paciente", "No da el diagnóstico", "Devolución al escribir «terminar»"] },
              { title: "Cuidados", items: ["Sin datos reales", "Probar varias veces", "Revisión de un colega"] },
            ],
          },
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Investigación sobre pacientes virtuales y la guía de proyectos de Claude.",
          items: [
            {
              title: "Pacientes virtuales y razonamiento clínico: revisión sistemática",
              url: PLACKETT,
              source: "BMC Medical Education",
              kind: "investigación",
              note: "Revisión de 19 estudios: los pacientes virtuales mejoran sobre todo la recolección de datos y el manejo. De acceso abierto.",
              lang: "en",
            },
            {
              title: "Un paciente simulado con un modelo de lenguaje para practicar la entrevista",
              url: HOLDERRIED,
              source: "JMIR Medical Education",
              kind: "investigación",
              note: "Estudio con estudiantes de medicina: experiencia realista, con detalles inventados que hubo que controlar. De acceso abierto.",
              lang: "en",
            },
            {
              title: "Cómo crear y administrar proyectos en Claude",
              url: CLAUDE_PROYECTOS,
              source: "Anthropic",
              kind: "guía",
              note: "Instrucciones del proyecto y archivos de conocimiento, la base del paciente virtual.",
              lang: "en",
            },
          ],
        },
        {
          kind: "practica",
          title: "Tu paciente virtual",
          intro: "Segunda pieza del producto final: un paciente virtual probado, con devolución final.",
          steps: [
            "Escribí la ficha del caso con datos inventados.",
            "Pedí un borrador de las instrucciones con la consigna de abajo y ajustalo.",
            "Armá el proyecto en Claude y hacé al menos tres entrevistas de prueba.",
            "Ajustá lo que el paciente revela de más o de menos y revisá la devolución final.",
            "Si querés compartirlo, convertilo en un artefacto y publicalo.",
          ],
          prompt: `Ayudame a escribir las instrucciones de un paciente virtual para que estudiantes de [carrera] practiquen la entrevista clínica.
Ficha del caso: [pegá la ficha].
El paciente tiene que: hablar con palabras simples y respuestas breves, responder solo lo que se le pregunta, revelar [dato] solo si le preguntan por [tema], nunca decir un diagnóstico ni sugerir estudios y mantener el personaje.
Cuando el estudiante escriba "terminar", dejá el personaje y evaluá la entrevista con esta lista de control: [lista]. Indicá qué se hizo, qué faltó y una sugerencia.`,
          checklist: [
            "Todos los datos del caso son inventados.",
            "El paciente revela el dato central solo cuando se le pregunta.",
            "No da diagnósticos ni se sale del personaje.",
            "La devolución final usa la lista de control y es útil.",
          ],
          entrega: {
            title: "Tu paciente virtual",
            ask: "Presentá el objetivo de tu paciente virtual, un resumen de la ficha del caso y las instrucciones finales del personaje. Contá qué falló en las entrevistas de prueba y cómo lo corregiste. Copiá la lista de control de la devolución final. Si lo publicaste, pegá el enlace.",
            maxWords: 600,
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Qué diferencia hay entre un caso ramificado y un paciente conversacional?", back: "En el ramificado se elige entre opciones. En el conversacional se hacen preguntas libres." },
            { front: "¿Cuáles son las dos piezas de un paciente conversacional?", back: "La ficha del caso y las instrucciones del personaje." },
            { front: "¿Qué es lo que el paciente «solo cuenta si le preguntan»?", back: "El dato que orienta el razonamiento y que suele pasarse por alto." },
            { front: "¿Cómo termina una entrevista con devolución?", back: "Al escribir «terminar», el paciente deja el personaje y evalúa según una lista de control." },
            { front: "¿Por qué hay que probar el paciente varias veces?", back: "Porque la IA puede inventar síntomas o contradecirse." },
          ],
        },
      ],
      bibliografia: [
        `Plackett, R., Kassianos, A. P., Mylan, S., Kambouri, M., Raine, R., & Sheringham, J. (2022). The effectiveness of using virtual patient educational tools to improve medical students' clinical reasoning skills: A systematic review. *BMC Medical Education, 22*, 365. [${PLACKETT}](${PLACKETT})`,
        `Holderried, F., Stegemann-Philipps, C., Herschbach, L., Moldt, J.-A., Nevins, A., Griewatz, J., Holderried, M., Herrmann-Werner, A., Festl-Wietek, T., & Mahling, M. (2024). A generative pretrained transformer (GPT)–powered chatbot as a simulated patient to practice history taking: Prospective, mixed methods study. *JMIR Medical Education, 10*, e53961. [${HOLDERRIED}](${HOLDERRIED})`,
      ],
      quiz: [
        {
          prompt: "Querés que los estudiantes practiquen la entrevista clínica con preguntas libres. ¿Qué tipo de paciente virtual conviene?",
          options: ["Caso ramificado", "Paciente conversacional", "Un cuestionario de opción múltiple", "Un video"],
          correct: 1,
          explanation: "El paciente conversacional responde preguntas libres, como en una entrevista.",
        },
        {
          prompt: "¿Qué instrucción NO corresponde al personaje del paciente?",
          options: [
            "Hablar con palabras simples",
            "Responder solo lo que se le pregunta",
            "Decir el diagnóstico al comienzo",
            "Mantener el personaje",
          ],
          correct: 2,
          explanation: "El paciente nunca da el diagnóstico: eso lo tiene que razonar el estudiante.",
        },
        {
          prompt: "¿Qué datos se usan para armar la ficha del caso?",
          options: ["Los de un paciente real del hospital", "Datos inventados", "Los del propio estudiante", "Los de un colega"],
          correct: 1,
          explanation: "Nunca se usan datos de pacientes reales con herramientas de IA.",
        },
        {
          prompt: "Según la investigación citada, ¿en qué mejoran más los pacientes virtuales?",
          options: [
            "En la velocidad de escritura",
            "En la recolección de datos, las hipótesis y el manejo",
            "En el uso del celular",
            "En la memoria de fechas",
          ],
          correct: 1,
          explanation: "La revisión encontró mejoras sobre todo en esos aspectos del razonamiento clínico.",
        },
        {
          prompt: "En la prueba, el paciente cuenta el dato central sin que se lo pregunten. ¿Qué hacés?",
          options: [
            "Lo dejás así",
            "Ajustás las instrucciones para que lo revele solo si le preguntan y volvés a probar",
            "Borrás el dato de la ficha",
            "Cambiás de herramienta",
          ],
          correct: 1,
          explanation: "Las instrucciones se ajustan y se prueban hasta que el comportamiento sea el esperado.",
        },
      ],
    },

    // ───────────────────────── MÓDULO 3 ─────────────────────────
    {
      title: "Simuladores y aplicaciones con Claude Code",
      goal: "Construir con Claude Code un simulador clínico simple a partir de una descripción en castellano, probarlo, mejorarlo y publicarlo con un enlace.",
      steps: [
        {
          kind: "lectura",
          title: "De la descripción en castellano a una aplicación",
          body: `Un artefacto alcanza para un juego o un cuestionario. Pero cuando el recurso crece (varias pantallas, valores que cambian con el tiempo, sonidos, un registro de lo que hizo el estudiante), conviene una **aplicación propia**. Para eso está **Claude Code**.

## Qué es Claude Code, sin tecnicismos

Claude Code es una versión de Claude que **trabaja directamente sobre una carpeta de archivos**: crea los archivos de la aplicación, los modifica, los prueba y te muestra el resultado. Vos describís lo que querés en castellano y revisás lo que hace. No hace falta saber programar, pero sí saber **qué querés que haga la aplicación** y **probarla con ojo clínico**.

Se puede usar desde la aplicación de escritorio de Claude, desde claude.ai en el navegador o desde la terminal de la computadora. Requiere un plan pago de Claude.

## Artefacto o Claude Code

| | Artefacto | Claude Code |
|---|---|---|
| Para qué | Juegos, cuestionarios, simuladores simples | Aplicaciones más completas, con varias pantallas |
| Dónde vive | En la conversación | En una carpeta de archivos tuya |
| Cómo se comparte | Publicando el artefacto | Publicando la carpeta en un servicio web |
| Plan | Gratuito | Pago |

## Describir bien la aplicación

La calidad del resultado depende de la descripción. Una buena descripción tiene:

1. **Para quién y para qué:** «Para estudiantes de enfermería de segundo año, para practicar la respuesta ante la desaturación».
2. **Qué se ve:** «Un monitor con frecuencia cardíaca, presión arterial, saturación y frecuencia respiratoria, con sus curvas».
3. **Qué puede hacer el estudiante:** «Administrar oxígeno, cambiar la posición del paciente, llamar al médico».
4. **Cómo cambian los valores:** «Si administra oxígeno, la saturación sube de a un punto cada cinco segundos hasta 95».
5. **Cómo termina:** «A los tres minutos, un resumen con las acciones y el tiempo de cada una».

:::ejemplo Una descripción completa
«Creá una página web simple, en un solo archivo, que simule un monitor de signos vitales para estudiantes de enfermería. Valores iniciales: FC 110, TA 100/60, SatO2 86 %, FR 26. El estudiante puede elegir: oxígeno con máscara, sentar al paciente, llamar al médico. Con oxígeno la saturación sube hasta 95 %. Si en un minuto no hizo nada, la saturación baja y suena una alarma. A los tres minutos, mostrá un resumen con cada acción y su tiempo. En castellano, letra grande, que funcione en el celular.»
:::

## Mejorar de a un cambio

Después de la primera versión, pedí **un cambio por vez** y probá después de cada uno: «que la alarma suene si la saturación baja de 90», «agregá un botón para reiniciar», «que el resumen diga qué acción faltó». Si algo se rompe, pedile que vuelva a la versión anterior.

## Publicar con un enlace

Una aplicación hecha en un solo archivo HTML se publica gratis en segundos: se arrastra la carpeta a **Netlify Drop** y se obtiene un enlace. Para que no se borre, hay que crear una cuenta gratuita y reclamar el sitio. También se le puede pedir a Claude Code que la publique por vos.

:::atencion El simulador no es una guía clínica
Los valores, las respuestas fisiológicas y las conductas que programa la IA pueden ser incorrectos o simplificados. Revisalos con la bibliografía y con un colega antes de usar el simulador. Aclarale a los estudiantes que es un recurso de práctica, no una referencia clínica.
:::

:::pasos Un simulador de signos vitales publicado
1. Abrí **Claude Code** (desde la aplicación de escritorio de Claude o desde claude.ai) y elegí o creá una carpeta nueva para el proyecto, por ejemplo «simulador».
2. Escribí la descripción con las cinco partes (para quién, qué se ve, qué puede hacer el estudiante, cómo cambian los valores y cómo termina) y pedí que la arme como una página web simple en un solo archivo.
3. Abrí el archivo que creó (index.html) en el navegador y probalo como estudiante.
4. Pedí mejoras de a una y probá después de cada cambio.
5. Revisá los valores clínicos con la bibliografía o con un colega.
6. Entrá a **Netlify Drop**, arrastrá la carpeta, creá tu cuenta gratuita para conservar el sitio y copiá el enlace.

Si no lo encontrás:
- [Documentación oficial de Claude Code](${CLAUDE_CODE})
- [Guía oficial de Netlify Drop](${NETLIFY_DROP}) (en inglés)
- Pedile a Claude Code: «Explicame paso a paso cómo abrir y probar en el navegador lo que acabás de crear».
:::`,
        },
        {
          kind: "esquema",
          title: "El ciclo de construcción con Claude Code",
          intro: "Se describe, se prueba y se mejora de a un cambio.",
          diagram: {
            type: "ciclo",
            center: "Tu simulador",
            steps: [
              { title: "Describir", text: "Para quién, qué se ve, qué hace el estudiante, cómo cambian los valores y cómo termina." },
              { title: "Probar", text: "Usarlo como estudiante, en la computadora y en el celular." },
              { title: "Mejorar", text: "Un cambio por vez, probando después de cada uno." },
              { title: "Revisar", text: "Valores clínicos con la bibliografía y un colega." },
            ],
          },
        },
        {
          kind: "audiovisual",
          format: "video",
          title: "Video: tu primer simulador con Claude Code",
          minutes: 5,
          script: [
            "Apertura: cuándo un artefacto queda chico y conviene una aplicación propia.",
            "Qué es Claude Code, sin tecnicismos: Claude trabajando sobre una carpeta de archivos.",
            "Artefacto o Claude Code: diferencias de uso, de publicación y de plan.",
            "Las cinco partes de una buena descripción, con el ejemplo del monitor de signos vitales.",
            "Mejorar de a un cambio y publicar gratis con Netlify Drop.",
            "La revisión clínica: el simulador es un recurso de práctica, no una guía.",
          ],
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Documentación oficial de las herramientas del módulo.",
          items: [
            {
              title: "Documentación de Claude Code",
              url: CLAUDE_CODE,
              source: "Anthropic",
              kind: "documentación",
              note: "Qué es Claude Code, dónde se usa y cómo empezar.",
            },
            {
              title: "Publicar con Netlify Drop",
              url: NETLIFY_DROP,
              source: "Netlify",
              kind: "documentación",
              note: "Cómo publicar una carpeta arrastrándola y cómo conservar el sitio.",
              lang: "en",
            },
            {
              title: "Diccionario de simulación sanitaria (3.ª edición)",
              url: DICCIONARIO,
              source: "AHRQ y SSH",
              kind: "documentación",
              note: "Definiciones consensuadas de simulación virtual, paciente virtual y simulación basada en pantalla.",
              lang: "en",
            },
          ],
        },
        {
          kind: "practica",
          title: "Tu simulador",
          intro: "Tercera pieza del producto final: un simulador clínico simple, revisado y publicado.",
          steps: [
            "Elegí qué va a simular: signos vitales, una calculadora con alertas o un caso con monitor.",
            "Escribí la descripción con la consigna de abajo.",
            "Construilo con Claude Code y probalo como estudiante.",
            "Pedí al menos tres mejoras de a una y revisá los valores clínicos.",
            "Publicalo con Netlify Drop y probalo desde el celular.",
          ],
          prompt: `Creá una página web simple, en un solo archivo, que simule [situación clínica] para estudiantes de [carrera y año].
Qué se ve: [monitor, paciente, valores].
Valores iniciales: [valores].
El estudiante puede: [acciones].
Cómo cambian los valores: [reglas para cada acción y si no hace nada].
Cómo termina: [tiempo o condición] y un resumen con cada acción y su tiempo.
En castellano, letra grande, que funcione en el celular.`,
          checklist: [
            "La descripción tiene las cinco partes.",
            "El simulador responde a las acciones del estudiante como se describió.",
            "Los valores clínicos fueron revisados con la bibliografía o con un colega.",
            "Está publicado y funciona en el celular.",
          ],
          entrega: {
            title: "Tu simulador",
            ask: "Presentá el objetivo de tu simulador y la descripción que le diste a Claude Code. Contá qué mejoras pediste, qué falló en las pruebas y cómo revisaste los valores clínicos. Pegá el enlace al simulador publicado.",
            maxWords: 500,
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Qué es Claude Code?", back: "Una versión de Claude que trabaja sobre una carpeta de archivos: crea, modifica y prueba aplicaciones." },
            { front: "¿Cuándo conviene Claude Code en lugar de un artefacto?", back: "Cuando el recurso necesita varias pantallas, valores que cambian, sonidos o registro de acciones." },
            { front: "¿Cuáles son las cinco partes de la descripción?", back: "Para quién y para qué, qué se ve, qué hace el estudiante, cómo cambian los valores y cómo termina." },
            { front: "¿Cómo se pide una mejora?", back: "De a un cambio por vez, probando después de cada uno." },
            { front: "¿Cómo se publica gratis una aplicación de un solo archivo?", back: "Arrastrando la carpeta a Netlify Drop y reclamando el sitio con una cuenta gratuita." },
          ],
        },
      ],
      bibliografia: [
        `Lioce, L., Lopreiato, J., & Anderson, M. (Eds.). (2024). *Healthcare simulation dictionary* (3.ª ed., AHRQ Publication No. 24-0077). Agency for Healthcare Research and Quality. [${DICCIONARIO}](${DICCIONARIO})`,
        `Anthropic. (s. f.). *Claude Code overview*. Recuperado el 18 de diciembre de 2026, de [${CLAUDE_CODE}](${CLAUDE_CODE})`,
      ],
      quiz: [
        {
          prompt: "¿Qué hace Claude Code?",
          options: [
            "Solo responde preguntas en el chat",
            "Trabaja sobre una carpeta de archivos y crea aplicaciones a partir de una descripción",
            "Genera música",
            "Edita videos",
          ],
          correct: 1,
          explanation: "Claude Code crea, modifica y prueba los archivos de una aplicación.",
        },
        {
          prompt: "¿Qué parte de la descripción indica que «con oxígeno la saturación sube hasta 95 %»?",
          options: ["Para quién", "Qué se ve", "Cómo cambian los valores", "Cómo termina"],
          correct: 2,
          explanation: "Las reglas de cambio de los valores definen cómo responde el simulador.",
        },
        {
          prompt: "La primera versión funciona, pero querés tres mejoras. ¿Cómo conviene pedirlas?",
          options: ["Todas juntas en un mensaje largo", "De a una, probando después de cada cambio", "No pedir ninguna", "Empezar de cero"],
          correct: 1,
          explanation: "De a un cambio es más fácil probar y volver atrás si algo se rompe.",
        },
        {
          prompt: "¿Qué tenés que hacer para que el sitio publicado en Netlify Drop no se borre?",
          options: ["Nada", "Crear una cuenta gratuita y reclamar el sitio", "Pagar un plan anual", "Mandarlo por mail"],
          correct: 1,
          explanation: "Los sitios sin reclamar se borran al poco tiempo.",
        },
        {
          prompt: "¿Qué corresponde con los valores clínicos que programó la IA?",
          options: [
            "Darlos por correctos",
            "Revisarlos con la bibliografía y con un colega antes de usar el simulador",
            "Ocultarlos a los estudiantes",
            "Cambiarlos al azar",
          ],
          correct: 1,
          explanation: "El simulador es un recurso de práctica y su contenido lo valida el docente.",
        },
      ],
    },

    // ───────────────────────── MÓDULO 4 ─────────────────────────
    {
      title: "Entornos inmersivos",
      goal: "Crear con Claude Code una escena 3D interactiva que se recorra en el navegador, en el celular o en un visor de realidad virtual y evaluarla con estudiantes.",
      steps: [
        {
          kind: "lectura",
          title: "Realidad virtual, aumentada y 360° en la formación en salud",
          body: `Los entornos inmersivos ponen al estudiante **dentro** de la situación: una habitación de internación, un quirófano, el interior de un órgano. Una revisión de estudios con visores en educación médica encontró que la mayoría de las intervenciones fueron efectivas, aunque muchas eran pilotos pequeños y de corta duración. La conclusión práctica: tienen mucho potencial, pero conviene empezar simple y evaluar.

## Tres tecnologías y qué aporta cada una

| Tecnología | Qué es | Qué aporta | Qué hace falta |
|---|---|---|---|
| Realidad virtual (RV) | Un entorno completamente digital que rodea al usuario | Practicar en espacios y situaciones difíciles de recrear | Un visor, o la computadora y el celular en modo pantalla |
| Realidad aumentada (RA) | Objetos digitales sobre el mundo real, vistos con el celular o un visor | Ver anatomía o equipos superpuestos al espacio real | Celular o visor compatible |
| Video y fotos 360° | Imágenes reales que se recorren girando | Conocer un lugar real (un quirófano, una guardia) antes de ir | Celular, computadora o visor |

## Empezar sin un laboratorio de realidad virtual

No hace falta un visor por estudiante. Una escena 3D hecha para el navegador se puede usar de tres formas:

- **En la computadora**, recorriéndola con el mouse y el teclado.
- **En el celular**, moviéndolo para mirar alrededor.
- **En un visor**, abriendo el enlace desde su navegador y entrando en modo realidad virtual.

Así, toda la clase puede trabajar con la misma escena aunque haya un solo visor, que se usa por turnos.

## Cómo se hace: escenas 3D para el navegador

Existe una biblioteca libre llamada **A-Frame** que permite crear escenas 3D y de realidad virtual que se abren en cualquier navegador moderno. No necesitás aprenderla: Claude Code la usa por vos. Solo tenés que describir la escena:

1. **El lugar:** «una habitación de internación con una cama, una mesa de luz, un soporte de suero y una ventana».
2. **Los objetos y su ubicación:** «un cable en el piso junto a la cama, una baranda baja, un frasco de medicación sin rótulo sobre la mesa».
3. **Qué pasa al tocarlos o mirarlos:** «al tocar un riesgo, se marca en verde y aparece una explicación breve».
4. **La meta y el cierre:** «encontrar los cinco riesgos de caída y de seguridad. Al final, puntaje y tiempo».

:::ejemplo Una escena para identificar riesgos
«Creá con A-Frame una escena 3D en un solo archivo: una habitación de internación con cama, mesa de luz, soporte de suero y ventana. Escondé cinco riesgos para la seguridad del paciente (un cable en el piso, la baranda baja, un frasco sin rótulo, el timbre fuera de alcance y el piso mojado). Al tocar cada riesgo, marcalo en verde y mostrá una explicación de dos frases. Arriba, un contador de riesgos encontrados. Al encontrar los cinco, mostrá el tiempo total. Que funcione con el mouse, en el celular y en un visor de realidad virtual.»
:::

## Cuidar la experiencia

- **Sesiones cortas:** de 5 a 10 minutos con visor. Algunas personas sienten mareo, sobre todo si la escena se mueve sola.
- **Movimiento controlado:** mejor que el usuario se mueva por puntos fijos o gire en el lugar.
- **Higiene del visor** entre usuarios y un espacio libre alrededor.
- **Alternativa sin visor** para quien no pueda o no quiera usarlo.

## Evaluar el recurso

Antes de incorporarlo, probalo con un grupo chico de estudiantes y evaluá con una lista de control: ¿se cumple el objetivo?, ¿el realismo alcanza?, ¿alguien sintió mareo?, ¿cuánto tiempo llevó?, ¿qué cambiarían? Esa información orienta la versión siguiente.

:::idea Para seguir aprendiendo
Una escena inmersiva rinde más dentro de una experiencia con prebriefing y debriefing. El curso **Simulación Clínica en la Formación en Salud** desarrolla esas etapas según los estándares internacionales.
:::

:::pasos Una escena 3D que se recorre con un visor
1. Elegí la escena y su meta: por ejemplo, encontrar cinco riesgos en una habitación de internación.
2. Abrí **Claude Code** en una carpeta nueva y pedí una escena 3D con **A-Frame** en un solo archivo, describiendo el lugar, los objetos, qué pasa al tocarlos y el cierre.
3. Abrí el archivo en el navegador de la computadora y recorrela con el mouse. Pedí ajustes de a uno (tamaños, ubicación, textos).
4. Publicala con **Netlify Drop**, como en el módulo 3. Abrí el enlace en el celular.
5. Si tenés un visor, abrí el enlace desde su navegador y usá la opción para entrar en realidad virtual (suele ser un botón con un visor dibujado).
6. Probala con dos o tres estudiantes y registrá su experiencia con una lista de control.

Si no lo encontrás:
- [Documentación oficial de A-Frame](${AFRAME}) (en inglés)
- [Documentación oficial de Claude Code](${CLAUDE_CODE})
- Pedile a Claude Code: «¿Cómo abro esta escena en el navegador del visor y entro en modo realidad virtual?».
:::`,
        },
        {
          kind: "esquema",
          title: "Tres tecnologías inmersivas",
          intro: "Qué aporta cada una y qué hace falta para usarla.",
          diagram: {
            type: "capas",
            layers: [
              { title: "Video y fotos 360°", text: "Imágenes reales que se recorren girando. Celular, computadora o visor." },
              { title: "Realidad aumentada", text: "Objetos digitales sobre el mundo real. Celular o visor compatible." },
              { title: "Realidad virtual", text: "Un entorno digital completo e interactivo. Visor, o computadora y celular en modo pantalla." },
            ],
          },
        },
        {
          kind: "audiovisual",
          format: "podcast",
          title: "Podcast: inmersión sin laboratorio",
          minutes: 5,
          script: [
            "Apertura: qué aportan los entornos inmersivos a la formación en salud y qué dice la investigación.",
            "Realidad virtual, realidad aumentada y video 360°: qué es cada una y qué hace falta.",
            "Empezar sin laboratorio: la misma escena en la computadora, en el celular y en un visor por turnos.",
            "Cómo se describe una escena para Claude Code con A-Frame: lugar, objetos, interacción y cierre.",
            "Cuidar la experiencia: sesiones cortas, mareo, higiene del visor y alternativa sin visor.",
            "Evaluar el recurso con estudiantes antes de incorporarlo y cierre del curso.",
          ],
        },
        {
          kind: "infografia",
          title: "Mapa del módulo",
          intro: "Lo que hace falta para una escena inmersiva que enseña.",
          map: {
            center: "Escena inmersiva",
            branches: [
              { title: "Tecnologías", items: ["Realidad virtual", "Realidad aumentada", "Video y fotos 360°"] },
              { title: "Descripción", items: ["Lugar y objetos", "Qué pasa al tocarlos", "Meta y cierre"] },
              { title: "Uso", items: ["Computadora, celular o visor", "Sesiones cortas", "Alternativa sin visor"] },
              { title: "Evaluación", items: ["Prueba con estudiantes", "Objetivo, realismo y mareo", "Ajustes para la versión siguiente"] },
            ],
          },
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Investigación sobre visores en educación médica y documentación de la herramienta.",
          items: [
            {
              title: "Visores de realidad aumentada, mixta y virtual en la educación médica: revisión sistemática",
              url: BARTEIT,
              source: "JMIR Serious Games",
              kind: "investigación",
              note: "Revisión de 27 estudios: la mayoría de las intervenciones con visores fueron efectivas. De acceso abierto.",
              lang: "en",
            },
            {
              title: "Introducción a A-Frame",
              url: AFRAME,
              source: "A-Frame",
              kind: "documentación",
              note: "La biblioteca libre para crear escenas 3D y de realidad virtual que se abren en el navegador.",
              lang: "en",
            },
          ],
        },
        {
          kind: "practica",
          title: "Tu escena inmersiva",
          intro: "Cuarta pieza del producto final: una escena 3D publicada y probada con estudiantes.",
          steps: [
            "Elegí la escena, su objetivo y su meta.",
            "Describila para Claude Code con la consigna de abajo.",
            "Recorrela en la computadora y ajustá de a un cambio.",
            "Publicala y probala en el celular y, si podés, en un visor.",
            "Probala con dos o tres estudiantes y registrá su experiencia.",
          ],
          prompt: `Creá con A-Frame una escena 3D en un solo archivo para estudiantes de [carrera].
Lugar: [descripción del espacio].
Objetos y ubicación: [lista].
Al tocar o mirar [objetos]: [qué pasa, por ejemplo marcarlo y mostrar una explicación breve].
Meta: [qué tiene que lograr el estudiante]. Al final: [puntaje, tiempo o resumen].
En castellano. Que funcione con el mouse, en el celular y en un visor de realidad virtual, con movimiento controlado para evitar mareos.`,
          checklist: [
            "La escena tiene un objetivo de aprendizaje y una meta clara.",
            "Funciona en la computadora y en el celular (y en el visor, si lo probaste).",
            "El contenido clínico fue revisado.",
            "Se probó con estudiantes y se registró su experiencia.",
          ],
          entrega: {
            title: "Tu escena inmersiva",
            ask: "Presentá el objetivo de tu escena, la descripción que le diste a Claude Code y en qué dispositivos la probaste. Resumí la experiencia de los estudiantes (objetivo, realismo, mareo, tiempo y sugerencias) y qué vas a cambiar en la versión siguiente. Pegá el enlace a la escena publicada.",
            maxWords: 500,
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Qué diferencia hay entre realidad virtual y realidad aumentada?", back: "La virtual rodea al usuario con un entorno digital. La aumentada suma objetos digitales al mundo real." },
            { front: "¿Cómo se usa una escena 3D si hay un solo visor?", back: "En la computadora, en el celular y en el visor por turnos." },
            { front: "¿Qué es A-Frame?", back: "Una biblioteca libre para escenas 3D y de realidad virtual en el navegador, que Claude Code usa por vos." },
            { front: "¿Cuánto conviene que dure una sesión con visor?", back: "De 5 a 10 minutos, con movimiento controlado." },
            { front: "¿Qué se evalúa al probar la escena con estudiantes?", back: "Objetivo, realismo, mareo, tiempo de uso y sugerencias." },
          ],
        },
      ],
      bibliografia: [
        `Barteit, S., Lanfermann, L., Bärnighausen, T., Neuhann, F., & Beiersmann, C. (2021). Augmented, mixed, and virtual reality-based head-mounted devices for medical education: Systematic review. *JMIR Serious Games, 9*(3), e29080. [${BARTEIT}](${BARTEIT})`,
        `A-Frame. (s. f.). *Introduction*. Recuperado el 18 de diciembre de 2026, de [${AFRAME}](${AFRAME})`,
      ],
      quiz: [
        {
          prompt: "Querés que los estudiantes conozcan un quirófano real antes de ir. ¿Qué tecnología conviene?",
          options: ["Video o fotos 360°", "Un cuestionario", "Un podcast", "Una tabla de posiciones"],
          correct: 0,
          explanation: "El video 360° permite recorrer un lugar real girando.",
        },
        {
          prompt: "Tenés un solo visor para 30 estudiantes. ¿Qué hacés?",
          options: [
            "Desistir de la actividad",
            "Usar la misma escena en computadoras y celulares y el visor por turnos",
            "Comprar 30 visores antes de empezar",
            "Que lo use solo el docente",
          ],
          correct: 1,
          explanation: "Una escena para el navegador funciona en pantalla y en el visor.",
        },
        {
          prompt: "¿Qué hace A-Frame en este módulo?",
          options: [
            "Genera música",
            "Permite crear escenas 3D y de realidad virtual que se abren en el navegador",
            "Publica sitios web",
            "Corrige subtítulos",
          ],
          correct: 1,
          explanation: "Es la biblioteca que Claude Code usa para construir la escena.",
        },
        {
          prompt: "¿Qué cuidado corresponde con el visor?",
          options: [
            "Sesiones de una hora seguida",
            "Sesiones cortas, movimiento controlado y una alternativa sin visor",
            "Que la escena se mueva sola todo el tiempo",
            "Compartirlo sin limpiarlo",
          ],
          correct: 1,
          explanation: "Así se reduce el mareo y se cuida a todos los participantes.",
        },
        {
          prompt: "Según la revisión citada, ¿qué limitación tenían muchos estudios con visores?",
          options: [
            "Eran pilotos pequeños y de corta duración",
            "No usaban visores",
            "No tenían estudiantes",
            "Eran todos de hace 30 años",
          ],
          correct: 0,
          explanation: "Por eso conviene empezar simple y evaluar cada recurso.",
        },
      ],
    },
  ],
  deliverable: {
    title: "Recurso de práctica clínica creado con IA, con su guía de uso y su evaluación",
    description: "Un conjunto de recursos de práctica para tu materia creados con Claude y Claude Code (un juego serio, un paciente virtual, un simulador y una escena inmersiva), con el recurso principal elegido, su guía de uso para estudiantes y su instrumento de evaluación.",
    steps: [
      "El juego serio con historia, misiones y recompensas (módulo 1).",
      "El paciente virtual con su ficha, sus instrucciones y su devolución final (módulo 2).",
      "El simulador construido con Claude Code y publicado (módulo 3).",
      "La escena inmersiva probada con estudiantes (módulo 4).",
      "Un texto de integración con el recurso principal, su guía de uso y su evaluación.",
    ],
    criteria: [
      "Cada recurso responde a un objetivo de aprendizaje clínico claro.",
      "Los recursos fueron construidos, probados y mejorados con IA siguiendo los pasos del curso.",
      "Todo el contenido clínico fue revisado y no se usaron datos de pacientes reales.",
      "Los recursos están publicados y funcionan en el celular.",
      "La guía de uso y la evaluación permiten llevar el recurso a clase.",
    ],
    integracion: {
      ask: "Elegí cuál de los cuatro recursos vas a usar primero con tus estudiantes y explicá por qué. Escribí su guía de uso (antes, durante y después de usarlo), cómo vas a evaluar lo que aprendieron y cómo vas a evaluar el recurso para mejorarlo. Cerrá con qué revisión clínica tuvo y qué cuidados tomaste.",
      maxWords: 350,
    },
  },
  final: [
    {
      prompt: "¿Qué es un juego serio?",
      options: [
        "Un juego sin reglas",
        "Un juego diseñado para aprender",
        "Una tabla de posiciones",
        "Un video con preguntas",
      ],
      correct: 1,
      explanation: "El juego serio se diseña con un objetivo de aprendizaje.",
    },
    {
      prompt: "En el viaje del héroe adaptado a la clase, ¿quién es el protagonista?",
      options: ["El docente", "El estudiante", "El mentor", "La IA"],
      correct: 1,
      explanation: "El estudiante vive la historia y supera las pruebas.",
    },
    {
      prompt: "¿Por qué la devolución vale más que las insignias?",
      options: [
        "Porque es más colorida",
        "Porque explica por qué una decisión es correcta o no y sostiene la motivación por aprender",
        "Porque da más puntos",
        "Porque es obligatoria",
      ],
      correct: 1,
      explanation: "La devolución promueve la motivación intrínseca: sentir que uno puede resolver.",
    },
    {
      prompt: "¿Qué instrucción es central para un paciente virtual conversacional?",
      options: [
        "Dar el diagnóstico apenas empieza",
        "Revelar el dato que orienta solo si le preguntan",
        "Responder con términos técnicos",
        "Salir del personaje si el estudiante insiste",
      ],
      correct: 1,
      explanation: "Así el estudiante tiene que preguntar bien para razonar.",
    },
    {
      prompt: "¿Qué datos se usan para crear pacientes virtuales con IA?",
      options: ["Datos reales anonimizados del hospital", "Datos inventados", "Los de los estudiantes", "Los de la historia clínica del docente"],
      correct: 1,
      explanation: "Nunca se usan datos de pacientes reales con herramientas de IA.",
    },
    {
      prompt: "¿Cuándo conviene Claude Code en lugar de un artefacto?",
      options: [
        "Para una pregunta simple",
        "Cuando el recurso necesita varias pantallas, valores que cambian o registro de acciones",
        "Para escribir un mail",
        "Nunca",
      ],
      correct: 1,
      explanation: "Claude Code construye aplicaciones más completas sobre una carpeta de archivos.",
    },
    {
      prompt: "¿Cuál es la forma recomendada de mejorar un simulador?",
      options: ["Pedir todo junto", "Un cambio por vez, probando después de cada uno", "No probarlo", "Empezar de cero cada vez"],
      correct: 1,
      explanation: "Cambiar de a uno permite detectar qué funciona y volver atrás.",
    },
    {
      prompt: "¿Cómo se publica gratis una aplicación de un solo archivo?",
      options: [
        "Arrastrando la carpeta a Netlify Drop",
        "Mandándola por WhatsApp",
        "Imprimiéndola",
        "Subiéndola a una red social",
      ],
      correct: 0,
      explanation: "Netlify Drop publica la carpeta y devuelve un enlace.",
    },
    {
      prompt: "¿Qué diferencia a la realidad aumentada de la virtual?",
      options: [
        "La aumentada suma objetos digitales al mundo real",
        "La aumentada siempre necesita un laboratorio",
        "No hay diferencia",
        "La virtual se ve solo en papel",
      ],
      correct: 0,
      explanation: "La realidad virtual rodea al usuario con un entorno digital completo.",
    },
    {
      prompt: "¿Qué se hace con todo recurso clínico creado con IA antes de usarlo con estudiantes?",
      options: [
        "Publicarlo directamente",
        "Revisar el contenido clínico, probarlo y evaluarlo con un grupo chico",
        "Pedirle a la IA que se revise sola",
        "Nada, la IA no se equivoca",
      ],
      correct: 1,
      explanation: "La IA puede equivocarse: el docente valida, prueba y evalúa cada recurso.",
    },
  ],
};

export default curso;
