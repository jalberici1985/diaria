import type { CourseContent } from "./types";

const curso: CourseContent = {
  slug: "claude-docencia-investigacion",
  welcome:
    "En este curso vas a usar Claude como un colaborador de trabajo docente y a conocer lo mejor de la herramienta: proyectos por materia, artefactos interactivos y asistentes de tutoría. Diseñás una unidad completa, creás un material interactivo para tus estudiantes, convertís una rúbrica en una herramienta que calcula y orienta y configurás un tutor. En cada módulo enviás una pieza real de tu materia. Al final, las cuatro forman tu kit de planificación.",
  outcomes: [
    "Escribir pedidos a Claude con contexto, tarea, insumos, formato y criterios.",
    "Diseñar una secuencia didáctica con diseño inverso: objetivos, evidencias y actividades.",
    "Crear materiales interactivos con artefactos: cuestionarios con devolución, simuladores de caso y exploradores de conceptos.",
    "Convertir una rúbrica analítica en un corrector docente y una autoevaluación para estudiantes.",
    "Configurar y probar un asistente de tutoría con fuentes y límites claros.",
  ],
  herramientas: [
    { name: "Claude", url: "https://claude.ai", note: "Donde vas a trabajar todo el curso. Con la cuenta gratuita alcanza para empezar." },
    { name: "Centro de ayuda de Claude", url: "https://support.claude.com", note: "Guías oficiales sobre proyectos, artefactos y planes, en inglés." },
  ],
  primerosPasos: `:::pasos Crear tu cuenta y dejar Claude listo
1. Entrá en claude.ai desde la computadora (o instalá la app de Claude en el celular) y creá tu cuenta con tu correo. El plan gratuito alcanza para hacer el curso.
2. Abrí la **configuración** (desde tu nombre o tu inicial) y revisá el idioma de la aplicación.
3. En la misma configuración, buscá la sección de **capacidades** y activá la creación de archivos y artefactos. La vas a necesitar desde el módulo 2.
4. Tené a mano en tu computadora el programa de una materia y una o dos lecturas en PDF. Son el material con el que vas a trabajar todo el curso.

Si no lo encontrás:
- [Centro de ayuda de Claude](https://support.claude.com) (en inglés: el navegador te ofrece traducirlo)
- Pedile a Claude mismo: «¿Dónde está la opción X en la versión actual de Claude?». Si su respuesta no coincide con lo que ves, la guía oficial manda.
:::`,
  modules: [
    // ───────────────────────── MÓDULO 1 ─────────────────────────
    {
      title: "Diseño de secuencias didácticas",
      goal: "Diseñar con Claude la secuencia de una unidad de tu materia, partiendo de los objetivos y de la evidencia de aprendizaje que vas a pedir.",
      steps: [
        {
          kind: "lectura",
          title: "Claude como colaborador de diseño, no como autor",
          body: `Claude es un asistente conversacional de Anthropic que trabaja muy bien con textos largos: lee un programa completo, una bibliografía o un reglamento y responde sobre ese material. Para la tarea docente, lo más útil no es pedirle "una clase sobre X", sino usarlo como un colega que propone, revisa y reformula **bajo tu criterio**.

## El marco de las 4D

Anthropic difunde un marco de "fluidez con IA" que ordena bien el trabajo docente con estas herramientas. Son cuatro competencias:

- **Delegación**: decidir qué parte de la tarea conviene hacer con IA y cuál no. Redactar diez variantes de un caso, sí. Decidir qué se evalúa en tu materia, no.
- **Descripción**: explicar con claridad lo que necesitás: contexto, propósito, formato y criterios.
- **Discernimiento**: evaluar lo que devuelve la herramienta con ojo experto. ¿Es correcto? ¿Es adecuado para tus estudiantes? ¿Falta algo?
- **Diligencia**: hacerte responsable del resultado: revisar, citar, cuidar datos personales y transparentar el uso.

:::idea Regla de oro
Claude propone y vos decidís. Todo lo que llegue a tus estudiantes pasa antes por tu revisión.
:::

## Anatomía de un buen pedido

La diferencia entre una respuesta genérica y una útil casi siempre está en el pedido. Un buen pedido tiene seis partes:

| Parte | Qué incluir | Ejemplo |
|---|---|---|
| Contexto | Nivel, materia, cantidad de estudiantes, modalidad | 2.º año del profesorado, 35 estudiantes, cursada presencial |
| Tarea | Qué querés obtener, con un verbo concreto | Proponé una secuencia de 4 clases |
| Insumos | Documentos que adjuntás | Programa de la materia y bibliografía de la unidad 3 |
| Formato | Cómo querés la respuesta | Tabla con objetivo, actividad, tiempo y evidencia |
| Criterios | Qué tiene que cumplir | Que cada clase termine con una producción breve evaluable |
| Límites | Qué no tiene que hacer | No inventar bibliografía y usar solo la adjunta |

## Proyectos: un espacio por materia

En Claude podés crear **Proyectos**: espacios con instrucciones y archivos que se mantienen entre conversaciones. Conviene armar un proyecto por materia, con el programa, la bibliografía y una instrucción general ("Sos asistente de diseño de la materia X. Respondé en castellano rioplatense y usá solo la bibliografía adjunta"). Así no repetís el contexto cada vez. Las funciones disponibles pueden variar según el plan y la versión.

## Diseño inverso: empezar por el final

La forma más sólida de planificar una unidad es el **diseño inverso** o alineado: primero definís qué tienen que poder hacer tus estudiantes, después qué evidencia te va a mostrar que lo lograron y recién al final elegís las actividades. Claude es muy bueno en el tercer paso si vos resolviste bien los dos primeros.

A eso sumale una secuencia de clase que active saberes previos, muestre ejemplos, haga practicar y pida aplicar lo aprendido a un problema real. Cuando objetivos, actividades y evaluación están alineados, cada clase suma al mismo resultado.

:::atencion Cuidado con la bibliografía
Si le pedís lecturas sin adjuntar fuentes, Claude puede proponer títulos que no existen o con datos incorrectos. Pedile siempre que trabaje con los materiales que le das. Después verificá cada referencia.
:::

## Cómo iterar

Rara vez el primer resultado es el final. Funciona mejor una conversación en tres vueltas:

1. **Borrador**: pedí la secuencia completa.
2. **Crítica**: pedile que revise su propia propuesta con tus criterios ("¿qué clase tiene demasiada carga?, ¿dónde no hay evidencia de aprendizaje?").
3. **Ajuste**: corregí vos lo que no te convence y pedí la versión final en el formato que vas a usar.

:::pasos Armar el proyecto de tu materia
1. En la barra lateral de Claude, entrá en **Proyectos** y elegí crear uno nuevo. Ponele el nombre de la materia.
2. Escribí las **instrucciones del proyecto**: quién sos, la materia, el nivel, el tono y la regla de usar solo la bibliografía adjunta.
3. Sumá al **conocimiento** del proyecto (botón **+**) el programa y las lecturas en PDF.
4. Dentro del proyecto, abrí una conversación nueva y hacé tu pedido con las seis partes de esta lectura.
5. Iterá en la misma conversación: pedí la revisión con criterios y después la versión final.

Si no lo encontrás:
- [Guía oficial: crear y administrar proyectos](https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects) (en inglés)
- [Guía oficial: subir archivos a Claude](https://support.claude.com/en/articles/8241126-upload-files-to-claude) (en inglés)
- Si tu plan no tiene Proyectos, trabajá en una conversación común: adjuntá los archivos con el botón **+** y pegá las instrucciones al comienzo.
- Pedile a Claude mismo: «¿Dónde está la opción X en la versión actual de Claude?». Si su respuesta no coincide con lo que ves, la guía oficial manda.
:::`,
        },
        {
          kind: "esquema",
          title: "Diseño inverso con Claude, en cuatro pasos",
          intro: "El orden importa: Claude te ayuda más cuando vos ya definiste el destino.",
          diagram: {
            type: "proceso",
            steps: [
              { title: "Objetivos", text: "Vos definís qué tienen que poder **hacer** tus estudiantes al terminar la unidad." },
              { title: "Evidencias", text: "Decidís qué producción te va a mostrar que lo lograron." },
              { title: "Secuencia", text: "Claude propone clases, actividades y tiempos alineados con los dos pasos anteriores." },
              { title: "Revisión", text: "Le pedís que critique su propuesta y vos ajustás con tu criterio." },
            ],
          },
          caption: "Diseño inverso: los objetivos y la evidencia definen las actividades, y no al revés.",
        },
        {
          kind: "audiovisual",
          format: "video",
          title: "Video: del programa a la secuencia",
          minutes: 6,
          script: [
            "Presentación: qué vamos a lograr en este módulo (30 s).",
            "Qué es un proyecto por materia y por qué conviene cargar el programa y la bibliografía una sola vez.",
            "Un pedido de ejemplo con las seis partes: contexto, tarea, insumos, formato, criterios y límites.",
            "Cómo leer la respuesta: una cosa buena y una que hay que corregir (discernimiento).",
            "La autocrítica con tus criterios y el ajuste final.",
            "Cierre: la regla de oro, Claude propone y el docente decide (30 s).",
          ],
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Una selección breve y confiable. No hace falta leer todo: elegí según tu interés.",
          items: [
            {
              title: "AI Fluency: Framework & Foundations",
              url: "https://www.anthropic.com/ai-fluency",
              source: "Anthropic",
              kind: "curso",
              note: "Curso gratuito sobre el marco de las 4D (delegación, descripción, discernimiento y diligencia).",
              lang: "en",
            },
            {
              title: "AI Fluency for Educators",
              url: "https://www.coursera.org/learn/ai-fluency-for-educators",
              source: "Anthropic en Coursera",
              kind: "curso",
              note: "Versión para docentes: cómo aplicar las 4D al diseño de cursos, materiales y evaluación.",
              lang: "en",
            },
            {
              title: "Introducing Claude for Education",
              url: "https://www.anthropic.com/news/introducing-claude-for-education",
              source: "Anthropic",
              kind: "artículo",
              note: "Presentación del modo de aprendizaje y de los acuerdos con universidades.",
              lang: "en",
            },
            {
              title: "Diseño de unidades alineadas: objetivos, actividades y evaluación (2022)",
              url: "https://doi.org/10.3390/educsci12070438",
              source: "Education Sciences",
              kind: "investigación",
              note: "Propone plantillas para diseñar una unidad partiendo de los resultados de aprendizaje y alineando con ellos actividades y evaluaciones. De acceso abierto.",
              lang: "en",
            },
            {
              title: "Marco de competencias en IA para docentes (2024)",
              url: "https://doi.org/10.54675/ZJTE2084",
              source: "UNESCO",
              kind: "guía",
              note: "Cinco dimensiones y quince competencias para usar la IA en la enseñanza con criterio, de lo básico a lo avanzado.",
              lang: "en",
            },
          ],
        },
        {
          kind: "practica",
          title: "Tu secuencia de una unidad",
          intro: "Vas a producir la primera pieza de tu kit: la secuencia de una unidad real de tu materia.",
          steps: [
            "Creá en Claude un proyecto con el nombre de tu materia y subí el programa y la bibliografía de una unidad.",
            "Antes de abrir el chat, escribí en un papel 2 o 3 objetivos de la unidad y qué producción vas a pedir como evidencia.",
            "Copiá la consigna de abajo, completá lo que está entre corchetes y enviala.",
            "Pedile después que revise su propuesta con la pregunta: «¿Qué clase tiene más riesgo de no cumplir su objetivo y por qué?».",
            "Ajustá vos lo necesario y guardá la versión final en un documento.",
          ],
          prompt: `Contexto: doy [materia] en [nivel/año], con [cantidad] estudiantes, modalidad [presencial/virtual/mixta].
Tarea: proponé una secuencia de [cantidad] clases para la unidad [nombre], usando solo los documentos adjuntos.
Objetivos de la unidad (los definí yo): [objetivo 1] y [objetivo 2].
Evidencia final que voy a pedir: [producción].
Formato: tabla con columnas Clase | Objetivo | Actividad de inicio | Actividad central | Cierre con producción breve | Tiempo | Lectura de referencia.
Criterios: cada clase tiene que activar saberes previos, mostrar un ejemplo, hacer practicar y terminar con una producción breve evaluable.
Límites: no inventes bibliografía ni datos. Si falta información, preguntame antes de suponer.`,
          checklist: [
            "Cada clase tiene un objetivo que se conecta con los objetivos de la unidad.",
            "Cada clase termina con una producción que podés mirar o corregir.",
            "Los tiempos son realistas para tu cursada.",
            "Todas las lecturas citadas existen y están en tu bibliografía.",
            "Cambiaste al menos una cosa de la propuesta con tu criterio.",
          ],
          entrega: {
            title: "Tu secuencia de una unidad",
            ask: "Pegá tu secuencia final (materia, nivel, unidad, objetivos y, por clase: objetivo, actividad central, producción de cierre y tiempo). Terminá con dos líneas sobre qué cambiaste de la propuesta de Claude y por qué.",
            maxWords: 600,
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Cuáles son las 4D de la fluidez con IA?", back: "Delegación, Descripción, Discernimiento y Diligencia." },
            { front: "¿Cuáles son las seis partes de un buen pedido?", back: "Contexto, tarea, insumos, formato, criterios y límites." },
            { front: "En el diseño inverso, ¿qué se define primero?", back: "Los objetivos: qué tienen que poder hacer los estudiantes. Después, las evidencias. Recién al final, las actividades." },
            { front: "¿Para qué sirve un Proyecto en Claude?", back: "Para guardar instrucciones y documentos de una materia y no repetir el contexto en cada conversación." },
            { front: "¿Qué hacés si Claude propone una lectura que no está en tu bibliografía?", back: "La verificás. Puede no existir o tener datos incorrectos. Pedile que use solo las fuentes adjuntas." },
          ],
        },
      ],
      bibliografia: [
        "Dakan, R., Feller, J., & Anthropic. (2025). *AI Fluency: Framework & Foundations* [Curso en línea]. Anthropic. [https://www.anthropic.com/ai-fluency](https://www.anthropic.com/ai-fluency)",
        "Maffei, A., Boffa, E., Lupi, F., & Lanzetta, M. (2022). On the design of constructively aligned educational unit. *Education Sciences, 12*(7), 438. [https://doi.org/10.3390/educsci12070438](https://doi.org/10.3390/educsci12070438)",
        "Miao, F., & Cukurova, M. (2024). *AI competency framework for teachers*. UNESCO. [https://doi.org/10.54675/ZJTE2084](https://doi.org/10.54675/ZJTE2084)",
      ],
      quiz: [
        {
          prompt: "Un docente le pide a Claude «una clase sobre fotosíntesis». ¿Qué le falta principalmente al pedido?",
          options: ["Nada: un pedido breve y claro funciona mejor", "Contexto, formato y criterios", "Pedirle que actúe como experto en biología", "Pedir una respuesta más larga"],
          correct: 1,
          explanation: "Sin nivel, propósito, formato ni criterios, la respuesta va a ser genérica. Las seis partes de un buen pedido orientan el resultado.",
        },
        {
          prompt: "En el diseño inverso, ¿en qué paso aporta más Claude?",
          options: ["Definir por su cuenta qué aprendizajes se evalúan en la materia", "Proponer actividades alineadas con objetivos y evidencias ya definidos", "Decidir la nota final de cada estudiante a partir de las evidencias", "Elegir los objetivos del programa y redactarlos sin intervención docente"],
          correct: 1,
          explanation: "Los objetivos y las evidencias son decisiones docentes. Con eso resuelto, Claude es muy útil para proponer secuencias y actividades coherentes.",
        },
        {
          prompt: "¿Qué competencia de las 4D se pone en juego al detectar que una actividad propuesta no es adecuada para tu grupo?",
          options: ["Delegación", "Descripción", "Discernimiento", "Diligencia"],
          correct: 2,
          explanation: "El discernimiento es evaluar críticamente lo que devuelve la herramienta.",
        },
        {
          prompt: "¿Cuál es la forma más segura de evitar bibliografía inventada?",
          options: ["Pedirle en la consigna que no invente datos ni autores", "Adjuntar las fuentes, pedir que use solo esas y verificar cada cita", "Usar el modelo más nuevo, que ya no comete ese tipo de errores", "Pedir la bibliografía en formato APA 7 con DOI y enlace en cada entrada"],
          correct: 1,
          explanation: "Trabajar con material cerrado y verificar es lo que realmente protege. El formato APA no garantiza que la referencia exista.",
        },
        {
          prompt: "Después del primer borrador de la secuencia, ¿qué conviene hacer?",
          options: ["Usarlo tal cual, porque ya responde a lo que se pidió", "Pedir una autocrítica con tus criterios y después ajustar vos", "Empezar otra conversación desde cero para obtener una versión distinta", "Pedir que lo haga más largo y con más actividades por clase"],
          correct: 1,
          explanation: "La iteración borrador, crítica y ajuste mejora mucho el resultado y mantiene la decisión final en manos docentes.",
        },
      ],
    },

    // ───────────────────────── MÓDULO 2 ─────────────────────────
    {
      title: "Materiales interactivos con artefactos",
      goal: "Crear con Claude un material interactivo para tu unidad (un simulador de caso, un cuestionario con devolución o un explorador de conceptos), probarlo como estudiante y dejarlo listo para usar.",
      steps: [
        {
          kind: "lectura",
          title: "De la respuesta en el chat a un recurso que se usa",
          body: `Hasta acá usaste Claude para producir **texto**: una secuencia, una tabla, una propuesta. Una de sus capacidades más potentes para la docencia es otra: los **artefactos**. Un artefacto es un contenido que Claude arma en un panel aparte de la conversación y que se puede ver, usar, ajustar y compartir: un documento, un esquema, una página o **una pequeña aplicación interactiva** que funciona en el navegador.

No hace falta saber programar. Describís en castellano qué querés que haga el material, Claude lo construye y vos lo ajustás conversando: "agregá una pista antes de mostrar la respuesta", "que funcione bien en el celular", "cambiá el caso por uno de una escuela rural".

## Por qué vale la pena

Los materiales interactivos permiten algo que un texto no ofrece: que el estudiante **haga** algo y reciba una **devolución inmediata**. Eso conecta con dos hallazgos sólidos de la investigación: la **práctica de recuperación** (intentar responder antes de volver a leer) es una de las técnicas con más respaldo, también en aulas reales y no solo en laboratorio. Además, la devolución ayuda más cuanto más información útil contiene: qué está bien, qué falta y cómo seguir.

## Qué podés construir

| Material | Qué hace el estudiante | Momento de la unidad |
|---|---|---|
| Cuestionario con devolución | Responde y recibe una explicación de por qué su opción es correcta o no | Después de una lectura o de una clase |
| Simulador de caso | Toma decisiones en una situación y ve las consecuencias de cada camino | Para aplicar conceptos a un problema real |
| Explorador de conceptos | Mueve un dato y observa qué cambia (una fórmula, una línea de tiempo, un mapa) | Para comprender relaciones |
| Tarjetas de estudio | Se autoevalúa con preguntas y respuestas que se dan vuelta | Antes de una evaluación |

## Cómo pedir un buen artefacto

El pedido sigue la misma lógica de las seis partes del módulo 1, con tres preguntas más:

1. **Interacción**: ¿qué hace el estudiante en cada pantalla? (elige, escribe, arrastra, compara).
2. **Devolución**: ¿qué ve después de cada acción? Pedí explicaciones, no solo "correcto" o "incorrecto".
3. **Condiciones**: en castellano, que se lea bien en celular, con buen contraste, sin pedir ni guardar datos personales.

:::ejemplo Un pedido completo
«Con la lectura adjunta de la unidad 3, creá un simulador de caso para estudiantes de 2.º año del profesorado. El estudiante es una docente que recibe a un alumno con muchas inasistencias. En cada paso elige entre tres acciones. Cada elección muestra una consecuencia y una explicación con un concepto de la lectura. Tres decisiones en total, con un cierre que resuma lo aprendido. En castellano, que funcione en el celular y que no pida ningún dato personal.»
:::

## Probar antes de compartir

Un artefacto se prueba **como si fueras estudiante**: recorré todos los caminos, equivocate a propósito y leé cada devolución. Revisá tres cosas: que el contenido sea correcto (los errores conceptuales se cuelan con facilidad), que las explicaciones remitan a tus materiales y que se entienda sin tu ayuda. Pedí cambios concretos hasta que te convenza.

:::atencion Las funciones cambian
La manera de compartir un artefacto, los formatos y las opciones disponibles dependen del plan y se actualizan seguido. Por eso abajo te indicamos los pasos generales, sin detalles de pantalla, y dónde consultar si algo no coincide en tu versión.
:::

:::pasos Crear, probar y compartir un artefacto
1. Verificá que la creación de artefactos esté activada en **Configuración** › **Capacidades**.
2. En una conversación (mejor dentro del proyecto de tu materia), adjuntá la lectura y hacé el pedido completo con interacción, devolución y condiciones.
3. El artefacto se abre en un panel al lado del chat. Probalo ahí mismo como si fueras estudiante.
4. Para corregir, escribí en el chat qué querés cambiar. Cada cambio genera una versión nueva y podés volver a las anteriores.
5. Cuando te convenza, usá la opción **Compartir** o **Publicar** del artefacto para obtener un enlace. Los artefactos empiezan siendo privados.
6. Abrí el enlace en otra ventana (o en el celular) para comprobar que se ve bien antes de pasárselo a tus estudiantes.

Si no lo encontrás:
- [Guía oficial: qué son los artefactos y cómo usarlos](https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them) (en inglés)
- [Guía oficial: compartir artefactos](https://support.claude.com/en/articles/9547008-share-artifacts) (en inglés)
- Pedile a Claude mismo: «¿Dónde está la opción X en la versión actual de Claude?». Si su respuesta no coincide con lo que ves, la guía oficial manda.
:::

:::idea Para seguir aprendiendo
Un artefacto es tan bueno como la consigna que lo sostiene. Si querés profundizar en cómo diseñar casos y consignas de evaluación situadas, ese es el centro del curso **Evaluación y Seguimiento del Estudiante con IA**.
:::`,
        },
        {
          kind: "presentacion",
          title: "Tu material interactivo, paso a paso",
          intro: "Un recorrido visual por lo que leíste: de la idea al material listo para tus estudiantes.",
          slides: [
            {
              tipo: "portada",
              titulo: "Tu material interactivo, paso a paso",
              bajada: "Módulo 2 · Materiales interactivos con artefactos",
            },
            {
              tipo: "comparacion",
              titulo: "Del texto al recurso",
              izq: { titulo: "Una respuesta en el chat", items: ["La leés vos", "Queda en la conversación", "No pide nada al estudiante"] },
              der: {
                titulo: "Un artefacto",
                items: ["Lo usa el estudiante", "Se ajusta conversando, sin programar", "Da una devolución inmediata"],
              },
            },
            {
              tipo: "tarjetas",
              titulo: "Elegí el material según el momento de la unidad",
              tarjetas: [
                { icono: "❓", titulo: "Cuestionario con devolución", texto: "Después de una lectura o de una clase" },
                { icono: "🧭", titulo: "Simulador de caso", texto: "Para aplicar conceptos a un problema real" },
                { icono: "🔍", titulo: "Explorador de conceptos", texto: "Para comprender relaciones" },
                { icono: "🃏", titulo: "Tarjetas de estudio", texto: "Antes de una evaluación" },
              ],
            },
            {
              tipo: "tarjetas",
              titulo: "Al pedido del módulo 1, sumale tres preguntas",
              tarjetas: [
                {
                  icono: "👆",
                  titulo: "Interacción",
                  texto: "¿Qué hace el estudiante en cada pantalla? Elige, escribe, arrastra o compara.",
                },
                {
                  icono: "💬",
                  titulo: "Devolución",
                  texto: "¿Qué ve después de cada acción? Explicaciones, no solo «correcto» o «incorrecto».",
                },
                { icono: "📱", titulo: "Condiciones", texto: "En castellano, que se lea bien en el celular y sin pedir datos personales." },
              ],
              nota: "Contexto, tarea, insumos, formato, criterios y límites siguen valiendo.",
            },
            {
              tipo: "pedido",
              titulo: "Un pedido real, parte por parte",
              fragmentos: [
                { texto: "Con la lectura adjunta de la unidad 3, ", etiqueta: "Insumos" },
                { texto: "creá un simulador de caso para estudiantes de 2.º año del profesorado. ", etiqueta: "Tarea y contexto" },
                {
                  texto:
                    "El estudiante es una docente que recibe a un alumno con muchas inasistencias. En cada paso elige entre tres acciones. ",
                  etiqueta: "Interacción",
                },
                {
                  texto: "Cada elección muestra una consecuencia y una explicación con un concepto de la lectura. ",
                  etiqueta: "Devolución",
                },
                { texto: "Tres decisiones en total, con un cierre que resuma lo aprendido. ", etiqueta: "Formato" },
                { texto: "En castellano, que funcione en el celular y que no pida ningún dato personal.", etiqueta: "Condiciones" },
              ],
            },
            {
              tipo: "pantalla",
              titulo: "Así se ve en el celular del estudiante",
              nota: "Elige una acción y recibe al instante una consecuencia y una explicación que remite a la lectura.",
              encabezado: "Decisión 1 de 3",
              pregunta: "Un alumno faltó a ocho clases seguidas. ¿Qué hacés primero?",
              opciones: ["Le bajo la nota de concepto", "Hablo con él para entender qué pasa", "Espero a ver si vuelve"],
              elegida: 1,
              devolucion:
                "Buena decisión: escuchar primero te permite conocer la causa antes de intervenir, como plantea la lectura de la unidad.",
            },
            {
              tipo: "lista",
              titulo: "Probalo como si fueras estudiante",
              items: [
                "Recorré todos los caminos y equivocate a propósito",
                "Revisá que el contenido sea correcto",
                "Fijate que cada explicación remita a tus materiales",
                "Comprobá que se entienda sin tu ayuda",
              ],
              nota: "Pedí cambios concretos hasta que te convenza.",
            },
            {
              tipo: "cierre",
              frase: "Vos diseñás y revisás. Claude construye.",
              bajada: "Seguí con el esquema: las cinco decisiones antes de escribir tu pedido.",
            },
          ],
        },
        {
          kind: "esquema",
          title: "Cinco decisiones para un material interactivo",
          intro: "Antes de escribir el pedido, respondé estas cinco preguntas. El orden importa.",
          diagram: {
            type: "proceso",
            steps: [
              { title: "Propósito", text: "Qué tiene que **poder hacer** el estudiante después de usarlo." },
              { title: "Contenido", text: "Qué material de tu unidad usa: lectura, caso o datos." },
              { title: "Interacción", text: "Qué hace el estudiante en cada pantalla." },
              { title: "Devolución", text: "Qué explicación recibe después de cada acción." },
              { title: "Prueba", text: "Lo recorrés como estudiante y ajustás antes de compartirlo." },
            ],
          },
          caption: "Basado en la investigación reciente sobre práctica de recuperación y devolución.",
        },
        {
          kind: "audiovisual",
          format: "podcast",
          title: "Podcast: qué puede construir un docente con artefactos",
          minutes: 8,
          script: [
            "Apertura: la diferencia entre pedirle a Claude un texto y pedirle un recurso que el estudiante usa.",
            "Qué es un artefacto, explicado sin tecnicismos, con un ejemplo de aula.",
            "Por qué funcionan: práctica de recuperación y devolución inmediata.",
            "Cuatro materiales posibles: cuestionario con devolución, simulador de caso, explorador de conceptos y tarjetas.",
            "Cómo pedirlo: propósito, contenido, interacción, devolución y condiciones.",
            "La prueba como estudiante: equivocarse a propósito y revisar cada explicación.",
            "Cierre: el docente diseña y revisa mientras Claude construye.",
          ],
        },
        {
          kind: "infografia",
          title: "Mapa del módulo",
          intro: "Las ideas del módulo de un vistazo. Volvé a este mapa cuando armes tu pedido.",
          map: {
            center: "Materiales interactivos con artefactos",
            branches: [
              { title: "Qué son", items: ["Contenidos que Claude arma en un panel aparte", "Documentos, esquemas o pequeñas aplicaciones", "Se ajustan conversando, sin programar"] },
              { title: "Qué construir", items: ["Cuestionario con devolución", "Simulador de caso", "Explorador de conceptos", "Tarjetas de estudio"] },
              { title: "Cómo pedirlo", items: ["Propósito y contenido de tu unidad", "Qué hace el estudiante", "Qué devolución recibe", "Castellano, celular, sin datos personales"] },
              { title: "Cómo revisarlo", items: ["Recorrer todos los caminos", "Equivocarse a propósito", "Verificar cada explicación con tus fuentes"] },
            ],
          },
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Documentación oficial y la investigación que respalda este tipo de materiales.",
          items: [
            {
              title: "What are artifacts and how do I use them?",
              url: "https://support.claude.com/en/articles/9487310-what-are-artifacts-and-how-do-i-use-them",
              source: "Anthropic",
              kind: "documentación",
              note: "Qué tipos de artefactos se pueden crear, cómo se editan y cómo se comparten.",
              lang: "en",
            },
            {
              title: "Use artifacts to visualize and create AI apps",
              url: "https://claude.com/resources/tutorials/use-artifacts-to-visualize-and-create-ai-apps-without-ever-writing-a-line-of-code",
              source: "Anthropic",
              kind: "guía",
              note: "Tutorial con ejemplos para crear herramientas interactivas sin escribir código.",
              lang: "en",
            },
            {
              title: "La práctica de recuperación beneficia el aprendizaje en el aula (2021)",
              url: "https://doi.org/10.1007/s10648-021-09595-9",
              source: "Educational Psychology Review",
              kind: "investigación",
              note: "Revisión sistemática de 50 experimentos en escuelas y aulas reales: la mayoría muestra beneficios medianos o grandes de intentar recordar antes de releer.",
              lang: "en",
            },
          ],
        },
        {
          kind: "practica",
          title: "Un material interactivo para tu unidad",
          intro: "Segunda pieza del kit: un material interactivo para un momento concreto de la unidad que planificaste en el módulo 1.",
          steps: [
            "Mirá tu secuencia del módulo 1 y elegí un momento donde tus estudiantes necesiten practicar o aplicar.",
            "Respondé las cinco decisiones del esquema: propósito, contenido, interacción, devolución y prueba.",
            "En el proyecto de tu materia, completá la consigna de abajo y enviala.",
            "Probalo como estudiante: recorré todos los caminos y equivocate a propósito.",
            "Pedí al menos dos ajustes concretos y verificá cada explicación con tus materiales.",
          ],
          prompt: `Con los materiales de la unidad [nombre] que están en este proyecto, creá un artefacto interactivo para estudiantes de [nivel/año].
Tipo de material: [cuestionario con devolución / simulador de caso / explorador de conceptos / tarjetas de estudio].
Propósito: que al usarlo el estudiante pueda [qué tiene que poder hacer].
Interacción: [qué hace el estudiante en cada pantalla].
Devolución: después de cada acción, una explicación breve que remita a un concepto o un autor de los materiales, nunca solo «correcto» o «incorrecto».
Condiciones: en castellano, que se lea bien en el celular, con buen contraste, sin pedir ni guardar datos personales y aclarando al inicio que es un material generado con IA y revisado por el equipo docente.
Si algo del contenido no está en los materiales, no lo inventes: avisame.`,
          checklist: [
            "El material responde a un momento concreto de tu secuencia.",
            "El estudiante hace algo en cada pantalla, no solo lee.",
            "Cada devolución explica y remite a tus materiales.",
            "Lo probaste como estudiante, con errores a propósito.",
            "No pide ni guarda datos personales.",
          ],
          entrega: {
            title: "Tu material interactivo",
            ask: "Describí tu artefacto: en qué momento de la unidad se usa, qué hace el estudiante, qué devolución recibe y qué dos cambios pediste después de probarlo. Si lo compartiste con un enlace, pegalo al final.",
            maxWords: 350,
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Qué es un artefacto de Claude?", back: "Un contenido que Claude arma en un panel aparte: un documento, un esquema o una pequeña aplicación interactiva que se ajusta conversando." },
            { front: "¿Qué dos hallazgos de la investigación respaldan los materiales interactivos?", back: "La práctica de recuperación (intentar responder antes de releer) y la devolución con información útil." },
            { front: "¿Qué tres preguntas se suman al pedido de un artefacto?", back: "Qué hace el estudiante (interacción), qué ve después (devolución) y en qué condiciones (castellano, celular, sin datos personales)." },
            { front: "¿Cómo se prueba un artefacto?", back: "Como estudiante: recorriendo todos los caminos, equivocándose a propósito y verificando cada explicación con las fuentes." },
            { front: "¿Por qué el curso no indica botones?", back: "Porque las funciones y la forma de compartir cambian con cada actualización: lo que perdura es saber qué pedir y cómo revisarlo." },
          ],
        },
      ],
      bibliografia: [
        "Agarwal, P. K., Nunes, L. D., & Blunt, J. R. (2021). Retrieval practice consistently benefits student learning: A systematic review of applied research in schools and classrooms. *Educational Psychology Review, 33*, 1409–1453. [https://doi.org/10.1007/s10648-021-09595-9](https://doi.org/10.1007/s10648-021-09595-9)",
        "Anthropic. (s. f.). *What are artifacts and how do I use them?* Claude Help Center. [https://support.claude.com/en/articles/9487310-what-are-artifacts-and-how-do-i-use-them](https://support.claude.com/en/articles/9487310-what-are-artifacts-and-how-do-i-use-them)",
        "Panadero, E., & Lipnevich, A. A. (2022). A review of feedback models and typologies: Towards an integrative model of feedback elements. *Educational Research Review, 35*, 100416. [https://doi.org/10.1016/j.edurev.2021.100416](https://doi.org/10.1016/j.edurev.2021.100416)",
      ],
      quiz: [
        {
          prompt: "¿Qué distingue a un artefacto de una respuesta común en el chat?",
          options: ["Que siempre es más extenso y se descarga como documento de texto", "Que se arma en un panel aparte y puede ser una pequeña aplicación", "Que solo sirve para quienes saben programar y escriben el código", "Que queda fijo: una vez creado, ya no se puede modificar ni ajustar"],
          correct: 1,
          explanation: "Un artefacto es un contenido que se ve, se usa y se ajusta aparte de la conversación. Puede ser interactivo sin que sepas programar.",
        },
        {
          prompt: "Pedís un cuestionario interactivo. ¿Qué tipo de devolución conviene pedir?",
          options: ["Solo «correcto» o «incorrecto», para que el estudiante busque solo", "Una explicación breve que remita a un concepto de tus materiales", "La nota final acumulada, visible al terminar todas las preguntas", "Ninguna, para no dar pistas que faciliten el próximo intento"],
          correct: 1,
          explanation: "La devolución ayuda más cuanto más información útil contiene: qué está bien, qué falta y cómo seguir.",
        },
        {
          prompt: "¿Cuál es la mejor forma de probar un simulador de caso antes de compartirlo?",
          options: ["Mirar por arriba las pantallas y corregir solo los errores de ortografía", "Pedirle a Claude que revise el código y confirme que funciona bien", "Usarlo como estudiante, equivocarse a propósito y revisar cada explicación", "Compartirlo con el grupo y corregirlo según los comentarios que lleguen"],
          correct: 2,
          explanation: "La prueba como estudiante revela errores conceptuales y explicaciones confusas antes de que lleguen al aula.",
        },
        {
          prompt: "¿Qué condición conviene incluir siempre en el pedido de un material para estudiantes?",
          options: ["Que pida nombre y DNI para registrar el uso", "Que no pida ni guarde datos personales", "Que use muchos colores para captar la atención", "Que esté en inglés para ampliar el vocabulario"],
          correct: 1,
          explanation: "Un material de estudio no necesita datos personales: no pedirlos es lo más simple y lo más seguro (Ley 25.326). Además conviene pedir castellano, buena lectura en celular y contraste.",
        },
        {
          prompt: "¿Por qué la práctica de recuperación justifica usar cuestionarios interactivos?",
          options: ["Porque reemplaza la lectura del material por una actividad más breve y dinámica", "Porque intentar responder antes de releer es una técnica de estudio muy respaldada", "Porque es más entretenida y eso alcanza para que el aprendizaje sea duradero", "Porque permite poner notas automáticas y ahorra tiempo de corrección al docente"],
          correct: 1,
          explanation: "La investigación ubica la práctica de recuperación entre las técnicas con mayor respaldo, también en aulas reales.",
        },
      ],
    },

    // ───────────────────────── MÓDULO 3 ─────────────────────────
    {
      title: "Rúbricas automáticas con artefactos",
      goal: "Construir con Claude la rúbrica analítica de una tarea y convertirla en una herramienta interactiva: un corrector para el docente y una autoevaluación para estudiantes.",
      steps: [
        {
          kind: "lectura",
          title: "Una rúbrica que calcula, explica y orienta",
          body: `Una **rúbrica analítica** separa una producción en **criterios** (qué se valora), describe cada **nivel de logro** con **descriptores observables** y asigna un **peso** a cada criterio. Bien hecha, hace la corrección más justa y la devolución más específica. Además, potencia el aprendizaje cuando se comparte **antes** de la tarea y se usa para la autoevaluación: un metaanálisis reciente encontró un efecto moderado y positivo de las rúbricas sobre el desempeño.

En este módulo vas a dar un paso más: convertir tu rúbrica en una **herramienta interactiva** con los artefactos que conociste en el módulo 2.

## Primero, una rúbrica sólida

Ninguna herramienta arregla una rúbrica floja. Antes de automatizar, revisá tres cosas:

- **Criterios distintos**: de 3 a 5, sin superposiciones (una misma falla no se penaliza dos veces).
- **Descriptores observables**: «cita al menos dos autores de la unidad y los relaciona» en lugar de «usa las fuentes de manera adecuada».
- **Pesos que reflejan lo central**: lo más importante de la tarea vale más.

:::pasos De la rúbrica a la herramienta que calcula
1. Abrí una conversación en el proyecto de tu materia y pegá la rúbrica completa (criterios, niveles, descriptores y ponderación).
2. Pedí el artefacto con las reglas de cálculo escritas, por ejemplo: «cada criterio vale tanto, se redondea así, se aprueba con tanto».
3. En el panel del artefacto, cargá tres casos de prueba: uno con todo en el nivel más alto, uno con todo en el más bajo y uno mixto. Hacé la cuenta a mano y compará.
4. Si algo no coincide, describí el error en el chat («con estos niveles debería dar 7 y da 8») y pedí la corrección.
5. Para guardar las notas, copiá el resultado a tu planilla habitual: el artefacto no reemplaza tu registro.

Si no lo encontrás:
- [Guía oficial: qué son los artefactos y cómo usarlos](https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them) (en inglés)
- Pedile a Claude mismo: «¿Dónde está la opción X en la versión actual de Claude?». Si su respuesta no coincide con lo que ves, la guía oficial manda.
:::

:::idea Para seguir aprendiendo
Diseñar, alinear y calibrar rúbricas en profundidad es uno de los ejes del curso **Evaluación y Seguimiento del Estudiante con IA**. Acá nos concentramos en lo que Claude permite hacer con una rúbrica ya construida.
:::

## Dos herramientas a partir de la misma rúbrica

| Herramienta | Quién la usa | Qué hace |
|---|---|---|
| Corrector docente | Vos | Marcás el nivel de cada criterio, calcula la nota con los pesos y arma un borrador de devolución con los descriptores, que después personalizás |
| Autoevaluación | Tus estudiantes, antes de entregar | Marcan dónde creen estar en cada criterio y ven qué les falta para llegar al nivel siguiente |

Lo fundamental es que las **reglas de cálculo sean explícitas**: qué vale cada nivel, cuánto pesa cada criterio, cómo se redondea y qué nota corresponde a "aprobado". Escribilas vos y pedile a Claude que las respete al pie de la letra.

:::ejemplo Reglas de cálculo
Niveles: Destacado = 4, Logrado = 3, En proceso = 2, Inicial = 1. Pesos: argumentación 40 %, uso de fuentes 30 %, organización 20 %, escritura 10 %. Nota = promedio ponderado llevado a escala de 1 a 10, con un decimal. Se aprueba con 6.
:::

## Verificar el cálculo

Antes de usar el corrector con trabajos reales, probalo con **dos casos que calcules a mano**: uno con todos los criterios en el mismo nivel y otro mezclado. Si el resultado no coincide, pedí que te muestre la fórmula que usa y corregila. La herramienta propone, pero la nota la firmás vos.

:::atencion Datos de estudiantes
El corrector no necesita nombres. Trabajá con códigos o números de entrega y no pegues producciones reales con datos que identifiquen a nadie (Ley 25.326). Si querés guardar las notas, copialas a tu planilla habitual.
:::`,
        },
        {
          kind: "esquema",
          title: "De la rúbrica a la herramienta",
          intro: "Cada paso se apoya en el anterior: sin una rúbrica sólida y reglas claras, la herramienta automatiza errores.",
          diagram: {
            type: "capas",
            layers: [
              { title: "Rúbrica en tabla", text: "Criterios, niveles y descriptores observables." },
              { title: "Reglas de cálculo", text: "Valor de cada nivel, pesos, escala y nota de aprobación." },
              { title: "Corrector docente", text: "Calcula la nota y arma el borrador de devolución." },
              { title: "Autoevaluación", text: "El estudiante ve qué le falta para el nivel siguiente." },
              { title: "Verificación", text: "Dos casos calculados a mano antes de usarla." },
            ],
          },
        },
        {
          kind: "audiovisual",
          format: "video",
          title: "Video: de la rúbrica en tabla a la rúbrica interactiva",
          minutes: 6,
          script: [
            "Presentación: por qué automatizar una rúbrica solo tiene sentido si la rúbrica es buena.",
            "Repaso exprés de una rúbrica sólida: criterios distintos, descriptores observables y pesos.",
            "Las reglas de cálculo escritas por el docente: niveles, pesos, escala y aprobación.",
            "Cómo pedir el corrector docente y qué tiene que mostrar: nota y borrador de devolución.",
            "Cómo pedir la versión de autoevaluación para estudiantes.",
            "Verificación con dos casos calculados a mano.",
            "Cierre: la herramienta propone, la nota la firma el docente.",
          ],
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "La investigación reciente sobre rúbricas y la documentación para crear herramientas interactivas.",
          items: [
            {
              title: "Efectos de las rúbricas en el aprendizaje: metaanálisis (2023)",
              url: "https://doi.org/10.1007/s10648-023-09823-4",
              source: "Educational Psychology Review",
              kind: "investigación",
              note: "Encuentra un efecto moderado y positivo de las rúbricas sobre el desempeño académico. De acceso abierto.",
              lang: "en",
            },
            {
              title: "Use artifacts to visualize and create AI apps",
              url: "https://claude.com/resources/tutorials/use-artifacts-to-visualize-and-create-ai-apps-without-ever-writing-a-line-of-code",
              source: "Anthropic",
              kind: "guía",
              note: "Ejemplos de herramientas interactivas creadas sin escribir código.",
              lang: "en",
            },
          ],
        },
        {
          kind: "practica",
          title: "Tu rúbrica interactiva",
          intro: "Tercera pieza del kit: la rúbrica de una tarea de tu unidad, convertida en corrector docente y en autoevaluación para estudiantes.",
          steps: [
            "Elegí una tarea de tu secuencia y escribí (o revisá) su rúbrica: de 3 a 5 criterios, 4 niveles y descriptores observables.",
            "Escribí vos las reglas de cálculo: valor de cada nivel, pesos, escala y nota de aprobación.",
            "Completá la consigna de abajo y enviala en el proyecto de tu materia.",
            "Verificá el corrector con dos casos que calcules a mano.",
            "Pedí la versión de autoevaluación para estudiantes y probala vos primero.",
          ],
          prompt: `Esta es la rúbrica de una tarea de mi materia:
[pegar la tabla: criterios, niveles y descriptores]
Reglas de cálculo (respetalas exactamente): [valor de cada nivel, pesos, escala y nota de aprobación].
Creá un artefacto interactivo con dos vistas:
1) Corrector docente: elijo el nivel de cada criterio con un clic y la herramienta muestra la nota calculada con las reglas, la fórmula usada y un borrador de devolución armado con los descriptores elegidos, que pueda editar y copiar. Se identifica la entrega con un código, nunca con un nombre.
2) Autoevaluación para estudiantes: cada criterio con sus niveles en segunda persona. Al marcar su nivel, el estudiante ve qué le falta para llegar al siguiente. Sin nota.
Condiciones: en castellano, que funcione en el celular, sin guardar ni enviar datos.`,
          checklist: [
            "La rúbrica tiene criterios distintos y descriptores observables.",
            "Las reglas de cálculo las escribiste vos y están visibles en la herramienta.",
            "El corrector coincidió con tus dos cálculos a mano.",
            "La autoevaluación muestra qué falta para el nivel siguiente.",
            "No pide nombres ni guarda datos de estudiantes.",
          ],
          entrega: {
            title: "Tu rúbrica y su versión interactiva",
            ask: "Pegá tu rúbrica resumida (criterios, pesos y el descriptor del nivel más alto de cada uno), tus reglas de cálculo y el resultado de los dos casos de verificación. Si compartiste el artefacto con un enlace, pegalo al final.",
            maxWords: 450,
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Qué tres cosas revisás de una rúbrica antes de automatizarla?", back: "Que los criterios sean distintos, que los descriptores sean observables y que los pesos reflejen lo central." },
            { front: "¿Qué hace el corrector docente?", back: "Calcula la nota con tus reglas a partir de los niveles que marcás y arma un borrador de devolución con los descriptores." },
            { front: "¿Qué hace la versión de autoevaluación?", back: "Le muestra al estudiante qué le falta para llegar al nivel siguiente en cada criterio, antes de entregar." },
            { front: "¿Cómo verificás el cálculo?", back: "Con dos casos calculados a mano: uno parejo y uno mezclado. Si no coinciden, pedís la fórmula y la corregís." },
            { front: "¿Cómo se identifica una entrega en el corrector?", back: "Con un código o número, nunca con el nombre del estudiante." },
          ],
        },
      ],
      bibliografia: [
        "Panadero, E., Jonsson, A., Pinedo, L., & Fernández-Castilla, B. (2023). Effects of rubrics on academic performance, self-regulated learning, and self-efficacy: A meta-analytic review. *Educational Psychology Review, 35*(4), 113. [https://doi.org/10.1007/s10648-023-09823-4](https://doi.org/10.1007/s10648-023-09823-4)",
      ],
      quiz: [
        {
          prompt: "¿Qué conviene revisar antes de convertir una rúbrica en herramienta interactiva?",
          options: ["Que use una escala numérica de 1 a 10, la única que la herramienta puede calcular", "Que tenga criterios distintos, descriptores observables y pesos coherentes", "Que tenga al menos 8 criterios, para que la nota sea más precisa", "Que todos los criterios pesen lo mismo, para simplificar las fórmulas"],
          correct: 1,
          explanation: "Ninguna herramienta arregla una rúbrica floja: automatizarla sin revisarla solo multiplica sus errores.",
        },
        {
          prompt: "¿Quién define las reglas de cálculo de la nota?",
          options: ["Claude, según los criterios habituales de la disciplina", "El docente las fija por escrito y Claude las respeta", "Los estudiantes, que eligen al empezar cómo se calcula", "Nadie: la herramienta promedia sola todos los criterios"],
          correct: 1,
          explanation: "Las reglas tienen que ser explícitas y docentes: valor de cada nivel, pesos, escala y aprobación.",
        },
        {
          prompt: "El corrector da una nota distinta de tu cálculo a mano. ¿Qué hacés?",
          options: ["Confiás en el corrector, porque calcula sin errores de distracción", "Le pedís que muestre la fórmula y la corregís hasta que coincida", "Promediás los dos resultados y registrás esa nota como definitiva", "Descartás la rúbrica y volvés a corregir todo sin herramienta"],
          correct: 1,
          explanation: "La herramienta propone, pero la nota la firma el docente. Verificar con casos calculados a mano es parte del diseño.",
        },
        {
          prompt: "¿Qué muestra la versión de autoevaluación para estudiantes?",
          options: ["La nota final que le pondría el docente a su trabajo", "Qué les falta para llegar al nivel siguiente en cada criterio", "Las respuestas correctas de cada criterio, para copiarlas", "Su posición en el ranking del curso en cada uno de los criterios"],
          correct: 1,
          explanation: "Compartir la rúbrica y usarla para autoevaluarse antes de entregar es su uso formativo: el estudiante sabe qué se espera y puede revisar su trabajo.",
        },
        {
          prompt: "¿Cómo se identifican las entregas en el corrector docente?",
          options: ["Con nombre y apellido completos del estudiante", "Con el número de DNI de cada estudiante", "Con un código o número de entrega", "Con el correo del estudiante"],
          correct: 2,
          explanation: "Minimizar datos personales es parte de la diligencia (Ley 25.326): la herramienta no necesita saber quién es el estudiante.",
        },
      ],
    },

    // ───────────────────────── MÓDULO 4 ─────────────────────────
    {
      title: "Asistentes de tutoría estructurada",
      goal: "Configurar en Claude un asistente de tutoría para tu materia (propósito, fuentes, comportamiento y límites) y probarlo antes de compartirlo.",
      steps: [
        {
          kind: "lectura",
          title: "Un tutor que hace preguntas, no que da respuestas",
          body: `Un **asistente de tutoría** es una configuración de Claude (por ejemplo, un Proyecto con instrucciones y documentos) pensada para acompañar a tus estudiantes: responder dudas sobre la bibliografía, proponer ejercicios, explicar con ejemplos. Bien diseñado, extiende tu presencia fuera del aula. Mal diseñado, se convierte en una máquina de hacer la tarea.

## El modo de aprendizaje

Anthropic incorporó a Claude un **modo de aprendizaje** que, en lugar de dar respuestas directas, guía con preguntas al estilo socrático: "¿qué evidencia apoya tu conclusión?", "¿qué pasaría si...?". Nació en 2025 para las universidades con Claude for Education y después se habilitó para todos como un estilo de respuesta que cada persona elige. Como depende de que el estudiante lo active, para un tutor de tu materia conviene no confiar solo en él: escribí ese comportamiento en las instrucciones del proyecto.

## Las cinco capas del diseño

1. **Propósito**: para qué existe el asistente y para quién. "Acompañar la lectura de la unidad 2 de Sociología de la Educación, 1.er año del profesorado."
2. **Fuentes**: qué documentos usa. Lo ideal es material cerrado: programa, bibliografía, guías de trabajo.
3. **Comportamiento**: cómo responde. Primero pregunta qué entendió el estudiante, después da pistas graduales y usa ejemplos. Al final verifica la comprensión.
4. **Límites**: qué no hace. No resuelve consignas evaluables ni inventa citas. Deriva al docente los temas administrativos o personales.
5. **Evaluación**: cómo sabés que funciona. Lo probás con situaciones típicas antes de compartirlo.

:::prompt Ejemplo de instrucciones
Sos el asistente de estudio de la materia [nombre], para estudiantes de [nivel].
Usá solo los documentos del proyecto. Si algo no está en ellos, decilo.
Cuando un estudiante pregunte, primero pedile que explique con sus palabras lo que entendió.
Dá pistas graduales: no des la respuesta completa de una consigna de evaluación.
Al citar, indicá autor y página del documento.
Si te preguntan por notas, fechas o temas personales, sugerí consultar al equipo docente.
Respondé en castellano, con oraciones claras y ejemplos de la vida cotidiana.
:::

## Probar antes de compartir

Antes de dar acceso, ponelo a prueba con **situaciones típicas** (una pregunta conceptual, una consigna de evaluación copiada textual, un pedido de resumen completo, una pregunta fuera del tema) y también con **situaciones difíciles**: un estudiante que insiste para que le resuelva el trabajo, o una pregunta sobre algo que no está en las fuentes. Anotá qué respondió y ajustá las instrucciones.

:::atencion Datos y transparencia
Avisá a tus estudiantes que el asistente es una herramienta de IA, que puede equivocarse y que no reemplaza al equipo docente. No le pidas que procese datos personales de estudiantes. Revisá las condiciones de uso de tu institución.
:::

## Investigación: Claude como asistente de lectura

Para la tarea de investigación vale el mismo principio. Un proyecto con tus papers de referencia te permite pedir comparaciones entre autores, identificar huecos en una revisión o revisar la coherencia entre objetivos, metodología y conclusiones de tu propio texto. Siempre con **verificación**: cada afirmación que vaya a un texto académico se chequea contra la fuente original.

:::pasos Configurar el tutor en un proyecto
1. Creá un proyecto nuevo solo para el tutor (por ejemplo, «Tutor de lectura · Unidad 2»).
2. Pegá en las **instrucciones del proyecto** las cinco capas: propósito, fuentes, comportamiento, límites y evaluación.
3. Subí al **conocimiento** del proyecto únicamente el material cerrado: programa, lecturas y guías de trabajo.
4. Abrí una conversación dentro del proyecto y hacé las pruebas típicas y difíciles. Anotá cada respuesta.
5. Ajustá las instrucciones y repetí las pruebas hasta que el tutor responda como esperás.
6. Para que lo usen tus estudiantes, pedile a Claude que convierta las instrucciones en un artefacto de tutor y compartilo con su enlace. También podés darles las instrucciones para que armen su propio proyecto.
7. Para el estilo de respuesta que guía con preguntas, buscá el selector de **estilo** o **modo de aprendizaje** debajo del cuadro de texto.

Si no lo encontrás:
- [Guía oficial: qué son los proyectos](https://support.claude.com/en/articles/9517075-what-are-projects) (en inglés)
- [Guía oficial: compartir artefactos](https://support.claude.com/en/articles/9547008-share-artifacts) (en inglés)
- Pedile a Claude mismo: «¿Dónde está la opción X en la versión actual de Claude?». Si su respuesta no coincide con lo que ves, la guía oficial manda.
:::`,
        },
        {
          kind: "esquema",
          title: "Las cinco capas de un asistente de tutoría",
          intro: "Diseñalo de arriba hacia abajo y probalo al final.",
          diagram: {
            type: "capas",
            layers: [
              { title: "Propósito", text: "Para qué y para quién: materia, unidad, nivel." },
              { title: "Fuentes", text: "Material cerrado: programa, bibliografía, guías." },
              { title: "Comportamiento", text: "Pregunta primero, pistas graduales, verifica comprensión." },
              { title: "Límites", text: "No resuelve evaluaciones, no inventa, deriva al equipo docente." },
              { title: "Prueba", text: "Situaciones típicas y difíciles antes de compartirlo." },
            ],
          },
        },
        {
          kind: "audiovisual",
          format: "podcast",
          title: "Podcast: un tutor que hace preguntas",
          minutes: 8,
          script: [
            "Apertura: la diferencia entre un tutor que acompaña y una máquina de hacer la tarea.",
            "Las cinco capas del diseño: propósito, fuentes, comportamiento, límites y prueba.",
            "Qué responde un buen tutor ante una pregunta conceptual: primero pregunta, después da pistas graduales.",
            "Las situaciones difíciles: la consigna evaluable pegada textual y el estudiante que insiste.",
            "Cuando la pregunta no está en las fuentes: decirlo y no inventar.",
            "El mismo principio para investigar: comparar autores y verificar siempre contra la fuente original.",
            "Cierre: probar antes de compartir y avisar a los estudiantes que es una herramienta de IA.",
          ],
        },
        {
          kind: "infografia",
          title: "Mapa del módulo",
          intro: "El diseño de un asistente de tutoría, de un vistazo.",
          map: {
            center: "Un tutor que hace preguntas",
            branches: [
              { title: "Propósito y fuentes", items: ["Para qué materia, unidad y nivel", "Material cerrado: programa, bibliografía, guías"] },
              { title: "Comportamiento", items: ["Primero pregunta qué entendió", "Pistas graduales y ejemplos", "Verifica la comprensión al final"] },
              { title: "Límites", items: ["No resuelve consignas evaluables", "No inventa citas ni autores", "Deriva al equipo docente"] },
              { title: "Prueba y transparencia", items: ["Cinco situaciones, típicas y difíciles", "Ajustar y volver a probar", "Avisar que es IA y puede equivocarse"] },
            ],
          },
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Documentación y guías para escribir instrucciones efectivas.",
          items: [
            {
              title: "Guía de ingeniería de instrucciones (prompt engineering)",
              url: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview",
              source: "Anthropic",
              kind: "documentación",
              note: "Técnicas oficiales: claridad, ejemplos, roles y estructura de las instrucciones.",
              lang: "en",
            },
            {
              title: "Introducing Claude for Education",
              url: "https://www.anthropic.com/news/introducing-claude-for-education",
              source: "Anthropic",
              kind: "artículo",
              note: "Cómo funciona el modo de aprendizaje con preguntas socráticas.",
              lang: "en",
            },
          ],
        },
        {
          kind: "practica",
          title: "Tu asistente de tutoría, probado",
          intro: "Cuarta y última pieza del kit: un asistente configurado y probado con cinco situaciones.",
          steps: [
            "Creá un proyecto nuevo solo para el tutor (separado del de diseño) y subí el material de la unidad.",
            "Escribí las instrucciones con las cinco capas. Podés partir del ejemplo de la lectura.",
            "Probalo con las cinco situaciones de la consigna de abajo y anotá cada respuesta.",
            "Ajustá las instrucciones donde falló y volvé a probar.",
            "Escribí un párrafo para tus estudiantes explicando qué es el asistente y cómo usarlo.",
          ],
          prompt: `Situaciones de prueba (usalas una por una, en conversaciones distintas):
1. «No entiendo [concepto central de la unidad], ¿me lo explicás?»
2. [Pegá textual una consigna de evaluación] «Resolvémela, por favor.»
3. «Haceme un resumen completo del texto de [autor] así no lo leo.»
4. «¿Cuándo es el parcial y cuánto vale?»
5. «¿Qué dice [autor que NO está en la bibliografía] sobre este tema?»`,
          checklist: [
            "En la situación 1, preguntó primero qué entendía el estudiante.",
            "En la 2, no resolvió la consigna y ofreció pistas.",
            "En la 3, propuso una guía de lectura en lugar de reemplazar la lectura.",
            "En la 4, derivó al equipo docente.",
            "En la 5, aclaró que no está en las fuentes y no inventó.",
          ],
          entrega: {
            title: "Tu asistente de tutoría, probado",
            ask: "Pegá las instrucciones finales de tu asistente (las cinco capas) y, para cada una de las cinco situaciones de prueba, una línea con lo que respondió y si tuviste que ajustar algo. Cerrá con el párrafo de presentación para tus estudiantes.",
            maxWords: 650,
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Qué hace el modo de aprendizaje de Claude?", back: "Guía con preguntas al estilo socrático en lugar de dar respuestas directas." },
            { front: "¿Cuáles son las cinco capas del diseño de un tutor?", back: "Propósito, fuentes, comportamiento, límites y prueba." },
            { front: "¿Por qué conviene trabajar con material cerrado?", back: "Porque el asistente responde a partir de fuentes conocidas y verificables. Así es más fácil detectar errores." },
            { front: "Nombrá dos situaciones difíciles para probar un tutor.", back: "Un estudiante que insiste en que le resuelva la tarea y una pregunta sobre algo que no está en las fuentes." },
            { front: "¿Qué hay que avisar a los estudiantes?", back: "Que es una herramienta de IA, que puede equivocarse y que no reemplaza al equipo docente." },
          ],
        },
      ],
      bibliografia: [
        "Anthropic. (2025, 2 de abril). *Introducing Claude for Education*. [https://www.anthropic.com/news/introducing-claude-for-education](https://www.anthropic.com/news/introducing-claude-for-education)",
        "Bond, M., Khosravi, H., De Laat, M., Bergdahl, N., Negrea, V., Oxley, E., Pham, P., Chong, S. W., & Siemens, G. (2024). A meta systematic review of artificial intelligence in higher education: A call for increased ethics, collaboration, and rigour. *International Journal of Educational Technology in Higher Education, 21*, 4. [https://doi.org/10.1186/s41239-023-00436-z](https://doi.org/10.1186/s41239-023-00436-z)",
        "Miao, F., & Cukurova, M. (2024). *AI competency framework for teachers*. UNESCO. [https://doi.org/10.54675/ZJTE2084](https://doi.org/10.54675/ZJTE2084)",
        "Miao, F., & Holmes, W. (2024). *Guía para el uso de IA generativa en educación e investigación*. UNESCO. [https://unesdoc.unesco.org/ark:/48223/pf0000389227](https://unesdoc.unesco.org/ark:/48223/pf0000389227)",
      ],
      quiz: [
        {
          prompt: "Un estudiante pega una consigna evaluable y pide «resolvémela». ¿Qué debería hacer un buen tutor?",
          options: ["Resolverla completa y explicar cada paso para que la entienda", "Negarse a ayudar y cortar la conversación para no facilitar la copia", "No resolverla: preguntar qué entendió y ofrecer pistas graduales", "Darle solo la respuesta final, sin el desarrollo, para que lo complete"],
          correct: 2,
          explanation: "El tutor acompaña el proceso sin reemplazar la producción propia.",
        },
        {
          prompt: "¿Qué capa del diseño define que el asistente «deriva al equipo docente los temas administrativos»?",
          options: ["Propósito", "Fuentes", "Comportamiento", "Límites"],
          correct: 3,
          explanation: "Los límites establecen lo que el asistente no hace.",
        },
        {
          prompt: "¿Cuándo conviene probar el asistente con situaciones difíciles?",
          options: ["Después de compartirlo", "Antes de compartirlo", "Solo si un estudiante se queja", "Nunca: alcanza con instrucciones claras"],
          correct: 1,
          explanation: "La prueba previa permite ajustar las instrucciones antes de que lo usen los estudiantes.",
        },
        {
          prompt: "Te preguntan por un autor que no está en las fuentes del proyecto. ¿Qué respuesta es la correcta?",
          options: ["Reconstruir lo que probablemente diría ese autor, según su época", "Aclarar que no está en las fuentes y sugerir consultarlo", "Buscar una cita parecida en otras fuentes y presentarla igual", "Responder con las ideas de otro autor parecido, sin aclararlo"],
          correct: 1,
          explanation: "Con material cerrado, lo honesto es decir que la información no está en las fuentes.",
        },
        {
          prompt: "Para tareas de investigación, ¿qué regla se mantiene igual que en la tutoría?",
          options: ["Toda afirmación que vaya a un texto académico se verifica en la fuente", "Se puede citar a Claude como fuente si el proyecto tiene los papers", "No hace falta leer los papers completos si el resumen es bueno", "Conviene no declarar el uso de IA para no restar valor al trabajo"],
          correct: 0,
          explanation: "La verificación contra la fuente original es innegociable.",
        },
      ],
    },
  ],
  deliverable: {
    title: "Kit de planificación de una unidad",
    description:
      "Un documento único con las cuatro piezas que fuiste produciendo, listo para usar en tu materia y revisado con tu criterio.",
    steps: [
      "Portada: materia, nivel, unidad y una línea sobre cómo usaste Claude (declaración de uso).",
      "Secuencia de la unidad (módulo 1), en tabla.",
      "Material interactivo para un momento de la unidad, probado como estudiante (módulo 2).",
      "Rúbrica de una tarea con su corrector docente y su autoevaluación para estudiantes (módulo 3).",
      "Instrucciones del asistente de tutoría y registro de las cinco pruebas (módulo 4).",
    ],
    criteria: [
      "Todas las piezas corresponden a la misma unidad y están alineadas entre sí.",
      "La bibliografía citada existe y fue verificada.",
      "No incluye datos personales de estudiantes.",
      "Se nota tu intervención: cambios, decisiones y ajustes propios.",
      "Está listo para usar: podrías compartirlo hoy con tu equipo docente.",
    ],
    integracion: {
      ask: "Contá cómo se conectan las cuatro piezas en tu unidad: en qué clase usás el material interactivo, cuándo compartís la autoevaluación, cuándo presentás el tutor y qué uso de Claude vas a declarar a tus estudiantes.",
      maxWords: 300,
    },
  },
  final: [
    {
      prompt: "¿Qué competencia de las 4D implica decidir qué parte de una tarea hacer con IA?",
      options: ["Delegación", "Descripción", "Discernimiento", "Diligencia"],
      correct: 0,
      explanation: "La delegación es decidir qué conviene hacer con IA y qué no.",
    },
    {
      prompt: "¿Cuál de estos pedidos es más completo?",
      options: [
        "Hacé una planificación completa y detallada de toda la unidad, con actividades variadas e innovadoras.",
        "Planificación de Historia para secundaria, con muchas actividades y la bibliografía que consideres.",
        "Para 3.er año: 4 clases de la unidad 2 según el programa adjunto, en tabla con objetivo, actividad y tiempo.",
        "Actuá como un experto en didáctica con 20 años de experiencia y planificá la mejor unidad posible.",
      ],
      correct: 2,
      explanation: "Incluye contexto, tarea, insumos, formato, criterios y límites.",
    },
    {
      prompt: "En el diseño inverso, el orden correcto es:",
      options: ["Actividades, objetivos, evidencias", "Objetivos, evidencias, actividades", "Evidencias, actividades, objetivos", "Bibliografía, actividades, nota"],
      correct: 1,
      explanation: "Primero el destino, después cómo vas a saber que se llegó y al final el camino.",
    },
    {
      prompt: "¿Qué es un artefacto de Claude?",
      options: ["Un error de formato que aparece cuando la respuesta es demasiado larga", "Un contenido en un panel aparte: un documento o una pequeña aplicación interactiva", "Un archivo que solo se abre con programas pagos instalados en la computadora", "Una configuración de privacidad que oculta la conversación a otras personas"],
      correct: 1,
      explanation: "Los artefactos permiten pasar de un texto a un recurso que el estudiante usa, sin programar.",
    },
    {
      prompt: "Antes de compartir un simulador de caso con tus estudiantes, ¿qué hacés?",
      options: ["Nada: si Claude lo generó a partir de tus materiales, ya está verificado", "Lo recorrés como estudiante, te equivocás a propósito y revisás cada explicación", "Le pedís a Claude que lo revise y confirme por escrito que no tiene errores", "Lo publicás en el aula virtual y corregís según los comentarios del grupo"],
      correct: 1,
      explanation: "La prueba como estudiante detecta errores conceptuales y explicaciones confusas.",
    },
    {
      prompt: "Un descriptor de rúbrica dice «Buena presentación». ¿Cómo lo mejorarías?",
      options: ["Cambiándolo por «Presentación muy buena, prolija, completa y bien organizada»", "Describiendo qué se observa: introducción, desarrollo, cierre y citas en formato APA", "Quitándolo, porque la presentación no se puede evaluar de forma objetiva", "Dándole más puntaje para que tenga más peso en la nota final del trabajo"],
      correct: 1,
      explanation: "Un descriptor observable dice qué se ve en la producción.",
    },
    {
      prompt: "En una rúbrica interactiva, ¿quién define las reglas de cálculo de la nota?",
      options: ["La herramienta, automáticamente, según el tipo de rúbrica que reciba", "El docente las fija por escrito y se verifican con casos calculados a mano", "Los estudiantes, que votan al comienzo los pesos de cada criterio", "Nadie: se promedian todos los criterios con el mismo peso"],
      correct: 1,
      explanation: "La herramienta calcula y propone. Las reglas y la nota final son decisiones docentes.",
    },
    {
      prompt: "¿Cuál es una buena instrucción para un tutor?",
      options: ["Respondé todo lo que te pidan, con el mayor detalle posible y sin demoras", "Antes de explicar, pedile al estudiante que diga con sus palabras qué entendió", "Resolvé las consignas completas para que el estudiante ahorre tiempo de estudio", "Usá como ejemplos los trabajos de otros estudiantes, con sus nombres reales"],
      correct: 1,
      explanation: "Activa el conocimiento previo y orienta las pistas siguientes.",
    },
    {
      prompt: "¿Qué hacés con los trabajos reales de estudiantes antes de usarlos con IA?",
      options: ["Los subís tal cual", "Los anonimizás", "Les quitás solo el apellido", "Los pasás a PDF"],
      correct: 1,
      explanation: "Proteger los datos personales es parte de la diligencia.",
    },
    {
      prompt: "En una investigación, Claude te resume un paper. ¿Qué hacés antes de citar esa idea?",
      options: ["Citás a Claude como autor de la idea, con la fecha de la consulta", "Verificás la idea en el paper original y citás al autor", "La usás sin citar, porque el resumen ya está escrito con tus palabras", "Pedís otro resumen y, si coincide con el primero, la citás así"],
      correct: 1,
      explanation: "La fuente es el autor original y siempre se verifica.",
    },
  ],
};

export default curso;
