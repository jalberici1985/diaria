import type { CourseContent } from "./types";

const curso: CourseContent = {
  slug: "claude-docencia-investigacion",
  welcome:
    "En este curso vas a usar Claude como un colaborador de trabajo docente: para diseñar una unidad completa, escribir consignas de evaluación, construir rúbricas y configurar un asistente de tutoría para tus estudiantes. En cada módulo producís una pieza real de tu materia; al final, las cuatro piezas forman tu kit de planificación.",
  outcomes: [
    "Escribir pedidos a Claude con contexto, tarea, insumos, formato y criterios.",
    "Diseñar una secuencia didáctica con diseño inverso: objetivos, evidencias y actividades.",
    "Redactar consignas que exigen elaboración propia y no se resuelven copiando una respuesta.",
    "Construir rúbricas analíticas con descriptores observables.",
    "Configurar y probar un asistente de tutoría con fuentes y límites claros.",
  ],
  modules: [
    // ───────────────────────── MÓDULO 1 ─────────────────────────
    {
      title: "Diseño de secuencias didácticas",
      goal: "Diseñar con Claude la secuencia de una unidad de tu materia, partiendo de los objetivos y de la evidencia de aprendizaje que vas a pedir.",
      steps: [
        {
          kind: "lectura",
          title: "Claude como colaborador de diseño, no como autor",
          minutes: 12,
          body: `Claude es un asistente conversacional de Anthropic que trabaja muy bien con textos largos: lee un programa completo, una bibliografía o un reglamento y responde sobre ese material. Para la tarea docente, lo más útil no es pedirle "una clase sobre X", sino usarlo como un colega que propone, revisa y reformula **bajo tu criterio**.

## El marco de las 4D

Anthropic, junto con los profesores Rick Dakan y Joseph Feller, difunde un marco de "fluidez con IA" que ordena bien el trabajo docente con estas herramientas. Son cuatro competencias:

- **Delegación**: decidir qué parte de la tarea conviene hacer con IA y cuál no. Redactar diez variantes de un caso, sí; decidir qué se evalúa en tu materia, no.
- **Descripción**: explicar con claridad lo que necesitás: contexto, propósito, formato y criterios.
- **Discernimiento**: evaluar lo que devuelve la herramienta con ojo experto. ¿Es correcto? ¿Es adecuado para tus estudiantes? ¿Falta algo?
- **Diligencia**: hacerte responsable del resultado: revisar, citar, cuidar datos personales y transparentar el uso.

:::idea Regla de oro
Claude propone; vos decidís. Todo lo que llegue a tus estudiantes pasa antes por tu revisión.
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
| Límites | Qué no tiene que hacer | No inventar bibliografía; usar solo la adjunta |

## Proyectos: un espacio por materia

En Claude podés crear **Proyectos**: espacios con instrucciones y archivos que se mantienen entre conversaciones. Conviene armar un proyecto por materia, con el programa, la bibliografía y una instrucción general ("Sos asistente de diseño de la materia X; respondé en castellano rioplatense; usá solo la bibliografía adjunta"). Así no repetís el contexto cada vez. Las funciones disponibles pueden variar según el plan y la versión.

## Diseño inverso: empezar por el final

La forma más sólida de planificar una unidad es el **diseño inverso** (Wiggins y McTighe): primero definís qué tienen que poder hacer tus estudiantes, después qué evidencia te va a mostrar que lo lograron, y recién al final elegís las actividades. Claude es muy bueno en el tercer paso si vos resolviste bien los dos primeros.

A eso sumale los **principios de Merrill** para que cada clase active saberes previos, muestre ejemplos, haga practicar y pida aplicar lo aprendido a un problema real.

:::atencion Cuidado con la bibliografía
Si le pedís lecturas sin adjuntar fuentes, Claude puede proponer títulos que no existen o con datos incorrectos. Pedile siempre que trabaje con los materiales que le das, y verificá cada referencia.
:::

## Cómo iterar

Rara vez el primer resultado es el final. Funciona mejor una conversación en tres vueltas:

1. **Borrador**: pedí la secuencia completa.
2. **Crítica**: pedile que revise su propia propuesta con tus criterios ("¿qué clase tiene demasiada carga?, ¿dónde no hay evidencia de aprendizaje?").
3. **Ajuste**: corregí vos lo que no te convence y pedí la versión final en el formato que vas a usar.`,
        },
        {
          kind: "esquema",
          title: "Diseño inverso con Claude, en cuatro pasos",
          minutes: 3,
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
          caption: "Basado en el diseño inverso de Wiggins y McTighe y en los principios de Merrill.",
        },
        {
          kind: "video",
          title: "Microclase: del programa a la secuencia",
          minutes: 6,
          script: [
            "Presentación: qué vamos a lograr en este módulo (30 s).",
            "Mostrar en pantalla un proyecto de Claude con el programa de una materia cargado.",
            "Escribir en vivo un pedido con las seis partes: contexto, tarea, insumos, formato, criterios y límites.",
            "Leer la respuesta y marcar una cosa buena y una que hay que corregir (discernimiento).",
            "Pedir la autocrítica y mostrar el ajuste final.",
            "Cierre: la regla de oro, Claude propone y el docente decide (30 s).",
          ],
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          minutes: 5,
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
              title: "Principios de Merrill (First Principles of Instruction)",
              url: "https://doi.org/10.1007/BF02505024",
              source: "Educational Technology Research and Development",
              kind: "investigación",
              note: "El artículo clásico de M. David Merrill (2002) sobre activación, demostración, aplicación e integración.",
              lang: "en",
            },
          ],
        },
        {
          kind: "practica",
          title: "Tu secuencia de una unidad",
          minutes: 25,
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
Objetivos de la unidad (los definí yo): [objetivo 1]; [objetivo 2].
Evidencia final que voy a pedir: [producción].
Formato: tabla con columnas Clase | Objetivo | Actividad de inicio | Actividad central | Cierre con producción breve | Tiempo | Lectura de referencia.
Criterios: cada clase tiene que activar saberes previos, mostrar un ejemplo, hacer practicar y terminar con una producción breve evaluable.
Límites: no inventes bibliografía ni datos; si falta información, preguntame antes de suponer.`,
          checklist: [
            "Cada clase tiene un objetivo que se conecta con los objetivos de la unidad.",
            "Cada clase termina con una producción que podés mirar o corregir.",
            "Los tiempos son realistas para tu cursada.",
            "Todas las lecturas citadas existen y están en tu bibliografía.",
            "Cambiaste al menos una cosa de la propuesta con tu criterio.",
          ],
        },
        {
          kind: "repaso",
          title: "Repaso rápido",
          minutes: 4,
          cards: [
            { front: "¿Cuáles son las 4D de la fluidez con IA?", back: "Delegación, Descripción, Discernimiento y Diligencia." },
            { front: "¿Cuáles son las seis partes de un buen pedido?", back: "Contexto, tarea, insumos, formato, criterios y límites." },
            { front: "En el diseño inverso, ¿qué se define primero?", back: "Los objetivos: qué tienen que poder hacer los estudiantes. Después, las evidencias; recién al final, las actividades." },
            { front: "¿Para qué sirve un Proyecto en Claude?", back: "Para guardar instrucciones y documentos de una materia y no repetir el contexto en cada conversación." },
            { front: "¿Qué hacés si Claude propone una lectura que no está en tu bibliografía?", back: "La verificás. Puede no existir o tener datos incorrectos. Pedile que use solo las fuentes adjuntas." },
          ],
        },
      ],
      quiz: [
        {
          prompt: "Un docente le pide a Claude «una clase sobre fotosíntesis». ¿Qué le falta principalmente al pedido?",
          options: ["Nada: es breve y claro", "Contexto, formato y criterios", "Pedir la respuesta en inglés", "Agregar «por favor»"],
          correct: 1,
          explanation: "Sin nivel, propósito, formato ni criterios, la respuesta va a ser genérica. Las seis partes de un buen pedido orientan el resultado.",
        },
        {
          prompt: "En el diseño inverso, ¿en qué paso aporta más Claude?",
          options: ["Definir qué se evalúa en la materia", "Proponer actividades alineadas con objetivos y evidencias ya definidos", "Decidir la nota final", "Elegir los objetivos del programa"],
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
          options: ["Pedirle que no mienta", "Adjuntar las fuentes, pedirle que use solo esas y verificar cada referencia", "Usar la versión más nueva", "Pedir la bibliografía en formato APA"],
          correct: 1,
          explanation: "Trabajar con material cerrado y verificar es lo que realmente protege. El formato APA no garantiza que la referencia exista.",
        },
        {
          prompt: "Después del primer borrador de la secuencia, ¿qué conviene hacer?",
          options: ["Usarlo tal cual", "Pedir una autocrítica con tus criterios y después ajustar vos", "Empezar otra conversación desde cero", "Pedir que lo haga más largo"],
          correct: 1,
          explanation: "La iteración borrador, crítica y ajuste mejora mucho el resultado y mantiene la decisión final en manos docentes.",
        },
      ],
    },

    // ───────────────────────── MÓDULO 2 ─────────────────────────
    {
      title: "Consignas de evaluación",
      goal: "Redactar con Claude consignas basadas en casos, con criterios explícitos, que pidan elaboración propia y sean difíciles de resolver copiando una respuesta.",
      steps: [
        {
          kind: "lectura",
          title: "Consignas que piden pensar",
          minutes: 12,
          body: `Con herramientas como Claude al alcance de cualquier estudiante, las consignas que piden **reproducir información** ("definí", "enumerá", "resumí el texto") perdieron valor como evidencia de aprendizaje. La respuesta no es prohibir la IA: es diseñar consignas que exijan **elaboración propia**.

## Qué hace robusta a una consigna

- **Un contexto concreto**: un caso, una situación de tu región, datos de tu institución, una experiencia de la cursada.
- **Una decisión que tomar**: elegir entre alternativas y fundamentar.
- **Conexión con lo trabajado en clase**: referencias a un debate, una práctica o un material propio de la materia.
- **Un producto intermedio visible**: borradores, esquemas o registros del proceso, no solo el resultado final.
- **Criterios explícitos**: el estudiante sabe de antemano qué se va a valorar.

:::ejemplo Antes y después
**Débil**: «Explicá las causas de la deserción universitaria.»

**Robusta**: «Con los datos de retención de nuestra carrera que analizamos en la clase 4, elegí dos de los factores del modelo de Tinto y proponé una acción concreta para el primer cuatrimestre. Justificá por qué priorizás esa acción y qué indicador usarías para saber si funcionó.»
:::

## La taxonomía como brújula

La taxonomía de Bloom revisada ordena los procesos cognitivos: recordar, comprender, aplicar, analizar, evaluar y crear. Las consignas de los niveles superiores (analizar, evaluar, crear) son las que mejor muestran aprendizaje y las que menos se resuelven con una respuesta genérica. Pedile a Claude que clasifique tus consignas por nivel: es una manera rápida de detectar si tu evaluación se quedó en "recordar".

## Cuatro usos de Claude para las consignas

1. **Generar casos**: pedile 5 situaciones realistas para tu disciplina, con datos verosímiles y algún dilema. Elegís y adaptás.
2. **Generar variantes**: la misma consigna con datos distintos para cada grupo.
3. **Detectar ambigüedades**: pedile que responda la consigna "como un estudiante que la lee por primera vez" y que liste qué dudas tendría. Es una prueba en frío muy reveladora.
4. **Explicitar criterios**: a partir de la consigna, que proponga qué debería mostrar una respuesta excelente, una aceptable y una insuficiente.

:::dato Qué dice la investigación
Una síntesis de 435 estudios sobre devolución (Wisniewski, Zierer y Hattie, 2020) encontró un efecto medio de la retroalimentación sobre el aprendizaje, que depende mucho de **cuánta información útil** contiene. Consignas con criterios explícitos permiten devoluciones más informativas.
:::

## Transparencia sobre el uso de IA

Definí en cada consigna qué uso de IA está permitido: ninguno, solo para buscar ideas, o libre pero declarado. Un modelo simple que muchas instituciones adoptan es pedir una breve **declaración de uso**: qué herramienta, para qué y cómo se verificó el resultado.`,
        },
        {
          kind: "esquema",
          title: "Consigna débil y consigna robusta",
          minutes: 3,
          intro: "Usá esta comparación como lista de control antes de publicar una consigna.",
          diagram: {
            type: "comparacion",
            left: {
              title: "Consigna débil",
              items: ["Pide definir, enumerar o resumir", "Sin contexto: sirve para cualquier curso", "Solo importa el producto final", "Criterios implícitos", "No dice nada sobre el uso de IA"],
            },
            right: {
              title: "Consigna robusta",
              items: ["Pide analizar, decidir o crear", "Situada: datos, casos o debates de tu cursada", "Incluye borradores o registros del proceso", "Criterios explícitos desde el inicio", "Aclara qué uso de IA está permitido y cómo declararlo"],
            },
          },
        },
        {
          kind: "video",
          title: "Microclase: la prueba en frío de una consigna",
          minutes: 5,
          script: [
            "Mostrar una consigna real (débil) de una materia.",
            "Pedir a Claude que la responda como un estudiante: mostrar lo fácil que la resuelve.",
            "Reescribir la consigna en vivo agregando contexto, decisión y criterios.",
            "Pedir de nuevo la prueba en frío: qué dudas tendría un estudiante.",
            "Cierre: la declaración de uso de IA como parte de la consigna.",
          ],
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          minutes: 5,
          intro: "Lecturas de base sobre evaluación y uso responsable de IA generativa.",
          items: [
            {
              title: "The Power of Feedback Revisited (Wisniewski, Zierer y Hattie, 2020)",
              url: "https://www.frontiersin.org/articles/10.3389/fpsyg.2019.03087/full",
              source: "Frontiers in Psychology",
              kind: "investigación",
              note: "Metaanálisis de 435 estudios sobre el efecto de la retroalimentación. De acceso abierto.",
              lang: "en",
            },
            {
              title: "Guía de UNESCO sobre IA generativa en educación e investigación",
              url: "https://school-education.ec.europa.eu/en/insights/publications/guidance-generative-ai-education-and-research",
              source: "UNESCO (reseña en School Education Gateway)",
              kind: "guía",
              note: "Primera guía global de UNESCO: propone validar las herramientas y repensar cómo se evalúa el aprendizaje.",
              lang: "en",
            },
            {
              title: "Cómo citar IA generativa en estilo APA (2025)",
              url: "https://apastyle.apa.org/blog/cite-generative-ai-references",
              source: "APA Style",
              kind: "guía",
              note: "Formato actualizado para declarar y citar el uso de herramientas de IA.",
              lang: "en",
            },
          ],
        },
        {
          kind: "practica",
          title: "Dos consignas para tu unidad",
          minutes: 25,
          intro: "Segunda pieza del kit: dos consignas de evaluación para la unidad que planificaste en el módulo 1.",
          steps: [
            "En el proyecto de tu materia, pedile a Claude cinco casos o situaciones realistas para la unidad (usá la consigna de abajo).",
            "Elegí uno y escribí vos la consigna: contexto, decisión a tomar, producto y criterios.",
            "Hacé la prueba en frío: pedile que la responda como estudiante y que liste sus dudas.",
            "Corregí las ambigüedades y agregá la declaración de uso de IA.",
            "Repetí con una segunda consigna de otro nivel de la taxonomía.",
          ],
          prompt: `Usando solo los materiales de la unidad [nombre], proponé 5 casos breves (máximo 120 palabras cada uno) para una evaluación de [nivel/año].
Cada caso tiene que: estar situado en [país/región o tipo de institución], incluir datos concretos y verosímiles, y plantear una decisión con al menos dos alternativas razonables.
Para cada caso indicá qué contenidos de la unidad pone en juego y qué nivel de la taxonomía de Bloom revisada exige.
No inventes estadísticas reales: si usás números, aclará que son ficticios.`,
          checklist: [
            "Cada consigna pide analizar, decidir o crear.",
            "Tiene contexto propio de tu cursada.",
            "Los criterios de valoración están escritos.",
            "Pasó la prueba en frío sin ambigüedades importantes.",
            "Aclara qué uso de IA está permitido y cómo declararlo.",
          ],
        },
        {
          kind: "repaso",
          title: "Repaso rápido",
          minutes: 4,
          cards: [
            { front: "¿Por qué perdieron valor las consignas de «definí» o «resumí»?", back: "Porque se resuelven con una respuesta genérica de cualquier herramienta: no muestran elaboración propia." },
            { front: "Nombrá tres rasgos de una consigna robusta.", back: "Contexto concreto, una decisión que fundamentar, criterios explícitos (también: producto intermedio y conexión con la cursada)." },
            { front: "¿Qué es la prueba en frío?", back: "Pedirle a Claude que responda la consigna como un estudiante y que liste qué dudas tendría, para detectar ambigüedades." },
            { front: "¿Qué encontró el metaanálisis de Wisniewski y colegas (2020)?", back: "Un efecto medio de la retroalimentación, que crece cuanto más información útil contiene." },
            { front: "¿Qué es una declaración de uso de IA?", back: "Un párrafo breve en el que el estudiante informa qué herramienta usó, para qué y cómo verificó el resultado." },
          ],
        },
      ],
      quiz: [
        {
          prompt: "¿Cuál de estas consignas es más robusta frente al uso de IA?",
          options: [
            "Enumerá los tipos de evaluación.",
            "Resumí el capítulo 3.",
            "Con el caso del colegio que analizamos en clase, elegí un instrumento de evaluación y justificá por qué es mejor que otro para ese grupo.",
            "Definí evaluación formativa.",
          ],
          correct: 2,
          explanation: "Está situada, exige una decisión fundamentada y se conecta con lo trabajado en clase.",
        },
        {
          prompt: "¿Para qué sirve pedirle a Claude que responda tu consigna «como un estudiante»?",
          options: ["Para tener la respuesta modelo", "Para detectar ambigüedades y dudas antes de publicarla", "Para ahorrarte la corrección", "Para medir la dificultad en minutos"],
          correct: 1,
          explanation: "La prueba en frío revela qué se entiende mal o qué falta aclarar.",
        },
        {
          prompt: "Según la taxonomía de Bloom revisada, ¿qué nivel corresponde a «proponé una acción y justificá por qué la priorizás»?",
          options: ["Recordar", "Comprender", "Evaluar y crear", "Aplicar solamente"],
          correct: 2,
          explanation: "Proponer y justificar una prioridad implica valorar alternativas y producir algo nuevo.",
        },
        {
          prompt: "Al pedirle casos a Claude, ¿qué conviene aclarar sobre los números?",
          options: ["Que sean exactos", "Que, si son inventados, lo diga", "Que no use números", "Que los busque en internet"],
          correct: 1,
          explanation: "Los datos ficticios están bien para un caso didáctico, siempre que estén marcados como tales.",
        },
        {
          prompt: "¿Qué debería incluir una consigna respecto del uso de IA?",
          options: ["Nada, es un tema aparte", "Una prohibición general", "Qué uso está permitido y cómo declararlo", "Solo una advertencia de sanción"],
          correct: 2,
          explanation: "Definir el uso permitido y pedir una declaración hace explícitas las reglas y favorece la honestidad académica.",
        },
      ],
    },

    // ───────────────────────── MÓDULO 3 ─────────────────────────
    {
      title: "Rúbricas analíticas",
      goal: "Construir con Claude una rúbrica analítica con criterios, niveles y descriptores observables, y calibrarla con ejemplos.",
      steps: [
        {
          kind: "lectura",
          title: "Rúbricas que orientan y no solo califican",
          minutes: 12,
          body: `Una **rúbrica analítica** descompone una producción en **criterios** (qué se valora) y describe, para cada uno, distintos **niveles de logro** con **descriptores** concretos. Bien construida, sirve para tres cosas: que el estudiante sepa qué se espera, que la corrección sea más justa y consistente, y que la devolución sea específica.

:::dato Qué dice la investigación
Las revisiones de Jonsson y Svingby (2007) y de Panadero y Jonsson (2013) muestran que las rúbricas mejoran la transparencia y pueden favorecer la autorregulación, sobre todo cuando se **comparten antes** de la tarea y se usan para la autoevaluación, no solo para poner la nota.
:::

## Las partes de una rúbrica

| Parte | Qué es | Error frecuente |
|---|---|---|
| Criterios | Dimensiones de la tarea (argumentación, uso de fuentes, claridad) | Mezclar dos cosas en un mismo criterio |
| Niveles | Escala de logro (de 3 a 5 niveles) | Demasiados niveles, difíciles de distinguir |
| Descriptores | Qué se observa en cada nivel | Adjetivos vagos: «bueno», «adecuado», «pobre» |
| Ponderación | Peso de cada criterio | Igual peso para lo central y lo accesorio |

## Descriptores observables

El problema más común es el **descriptor vago**. «Argumenta de manera adecuada» no le dice nada a quien corrige ni a quien aprende. Un descriptor observable describe lo que se ve en la producción:

:::ejemplo Del adjetivo a la evidencia
**Vago**: «Usa las fuentes de manera adecuada.»

**Observable**: «Cita al menos dos autores de la bibliografía de la unidad, los relaciona entre sí y señala un punto de acuerdo o de diferencia.»
:::

Una buena técnica es escribir primero el **nivel más alto** y el **nivel más bajo**, y después los intermedios. Los niveles tienen que diferir en calidad, no solo en cantidad ("menciona 3 autores" frente a "menciona 2" suele ser un mal descriptor).

## Cómo trabajar la rúbrica con Claude

1. Pasale la consigna (la del módulo 2) y pedile **criterios candidatos**. Elegí 3 a 5.
2. Pedile descriptores para cada nivel, con la condición de que sean **observables** y sin adjetivos vagos.
3. Pedile que detecte **superposiciones** entre criterios.
4. **Calibrá**: escribí (o pedile que escriba) dos respuestas ficticias de distinta calidad y aplicá la rúbrica. Si dos personas la aplicarían distinto, el descriptor está flojo.
5. Pedile una versión en **lenguaje para estudiantes**, en segunda persona, para compartir antes de la tarea.

:::atencion Producciones reales de estudiantes
No subas trabajos reales con nombres ni datos que permitan identificar a nadie. Si querés calibrar con producciones auténticas, anonimizalas antes y respetá la Ley 25.326 de protección de datos personales.
:::

## Rúbricas interactivas

Claude puede generar **artefactos**: pequeñas aplicaciones o documentos que se ven en un panel aparte. Podés pedirle una versión interactiva de tu rúbrica donde el estudiante marque su nivel en cada criterio y vea un resumen de autoevaluación. Es un buen recurso para usar en clase antes de la entrega.`,
        },
        {
          kind: "esquema",
          title: "Cómo se arma una rúbrica",
          minutes: 3,
          intro: "Cada capa se apoya en la anterior: sin buenos criterios, los descriptores no alcanzan.",
          diagram: {
            type: "capas",
            layers: [
              { title: "Propósito de la tarea", text: "Qué aprendizaje tiene que mostrar la producción." },
              { title: "Criterios", text: "De 3 a 5 dimensiones distintas, sin superposición." },
              { title: "Niveles", text: "De 3 a 4 niveles que difieren en calidad." },
              { title: "Descriptores observables", text: "Lo que se ve en el trabajo, sin adjetivos vagos." },
              { title: "Calibración", text: "Se prueba con ejemplos y se ajusta." },
            ],
          },
        },
        {
          kind: "video",
          title: "Microclase: de descriptores vagos a observables",
          minutes: 6,
          script: [
            "Mostrar una rúbrica real con descriptores vagos.",
            "Pedir a Claude que marque los adjetivos sin evidencia observable.",
            "Reescribir en vivo dos descriptores, empezando por el nivel más alto y el más bajo.",
            "Calibrar con dos respuestas ficticias de distinta calidad.",
            "Mostrar la versión para estudiantes y un artefacto de autoevaluación.",
          ],
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          minutes: 5,
          intro: "Dos revisiones de referencia sobre rúbricas.",
          items: [
            {
              title: "The use of scoring rubrics for formative assessment purposes revisited (Panadero y Jonsson, 2013)",
              url: "https://doi.org/10.1016/j.edurev.2013.01.002",
              source: "Educational Research Review",
              kind: "investigación",
              note: "Revisión sobre cómo las rúbricas apoyan la evaluación formativa y la autorregulación.",
              lang: "en",
            },
            {
              title: "The use of scoring rubrics: Reliability, validity and educational consequences (Jonsson y Svingby, 2007)",
              url: "https://doi.org/10.1016/j.edurev.2007.05.002",
              source: "Educational Research Review",
              kind: "investigación",
              note: "Revisión clásica sobre confiabilidad y validez de las rúbricas.",
              lang: "en",
            },
          ],
        },
        {
          kind: "practica",
          title: "La rúbrica de tu consigna",
          minutes: 25,
          intro: "Tercera pieza del kit: la rúbrica analítica de una de las consignas del módulo 2.",
          steps: [
            "Pegá tu consigna en el proyecto de la materia y usá la consigna de abajo.",
            "Revisá los criterios: quedate con 3 a 5, sin superposiciones.",
            "Reescribí vos cualquier descriptor que tenga adjetivos vagos.",
            "Pedile dos respuestas ficticias (una muy buena y una regular) y aplicá la rúbrica.",
            "Pedí la versión para estudiantes y, si querés, un artefacto interactivo de autoevaluación.",
          ],
          prompt: `Esta es una consigna de evaluación de mi materia:
[pegar consigna]
Proponé una rúbrica analítica con 4 criterios y 4 niveles (Destacado, Logrado, En proceso, Inicial).
Condiciones:
- Cada descriptor tiene que describir algo observable en la producción. No uses adjetivos vagos como «adecuado», «bueno» o «correcto» sin decir qué se observa.
- Los niveles tienen que diferir en calidad, no solo en cantidad.
- Indicá una ponderación sugerida para cada criterio y justificala en una línea.
- Al final, señalá si dos criterios se superponen.
Formato: tabla.`,
          checklist: [
            "Tiene entre 3 y 5 criterios, todos distintos.",
            "Ningún descriptor depende de un adjetivo sin evidencia.",
            "La ponderación refleja lo más importante de la tarea.",
            "La probaste con dos ejemplos y los niveles se distinguen.",
            "Tenés una versión para compartir con estudiantes antes de la tarea.",
          ],
        },
        {
          kind: "repaso",
          title: "Repaso rápido",
          minutes: 4,
          cards: [
            { front: "¿Qué es una rúbrica analítica?", back: "Una matriz que separa la producción en criterios y describe cada nivel de logro con descriptores." },
            { front: "¿Cuál es el error más común en los descriptores?", back: "Usar adjetivos vagos («adecuado», «bueno») sin decir qué se observa en el trabajo." },
            { front: "¿Por dónde conviene empezar a escribir los niveles?", back: "Por el más alto y el más bajo; después, los intermedios." },
            { front: "¿Qué es calibrar una rúbrica?", back: "Aplicarla a ejemplos de distinta calidad para ver si distingue bien los niveles y si dos personas la usarían igual." },
            { front: "¿Cuándo potencian más el aprendizaje las rúbricas?", back: "Cuando se comparten antes de la tarea y se usan para autoevaluarse (Panadero y Jonsson, 2013)." },
          ],
        },
      ],
      quiz: [
        {
          prompt: "¿Cuál es el descriptor más observable?",
          options: ["Argumenta de forma adecuada.", "Muy buena argumentación.", "Sostiene una tesis y la apoya con al menos dos evidencias de la bibliografía, explicando cómo se relacionan.", "Argumenta mejor que el promedio."],
          correct: 2,
          explanation: "Describe lo que se ve en la producción, sin depender de un adjetivo.",
        },
        {
          prompt: "Dos criterios dicen «Claridad de la escritura» y «Redacción y ortografía». ¿Qué problema hay?",
          options: ["Ninguno", "Se superponen: una misma falla se penaliza dos veces", "Son demasiado específicos", "Faltan niveles"],
          correct: 1,
          explanation: "Los criterios deben ser dimensiones distintas.",
        },
        {
          prompt: "¿Qué indica una buena calibración?",
          options: ["Que todos los trabajos sacan la misma nota", "Que los niveles distinguen ejemplos de distinta calidad y la aplicación es consistente", "Que la rúbrica es larga", "Que Claude la aprobó"],
          correct: 1,
          explanation: "Calibrar es probar que la rúbrica discrimina y se aplica igual entre correctores.",
        },
        {
          prompt: "Querés calibrar con trabajos reales de estudiantes. ¿Qué hacés antes de subirlos a Claude?",
          options: ["Nada", "Los anonimizás y eliminás cualquier dato que identifique a alguien", "Les pedís la contraseña", "Los subís solo en PDF"],
          correct: 1,
          explanation: "Se protegen los datos personales (Ley 25.326) quitando nombres y cualquier dato identificatorio.",
        },
        {
          prompt: "Según la investigación sobre rúbricas, ¿cuándo favorecen más la autorregulación?",
          options: ["Cuando se usan solo para la nota final", "Cuando se comparten antes de la tarea y se usan para autoevaluarse", "Cuando tienen 10 niveles", "Cuando las arma la IA sin revisión"],
          correct: 1,
          explanation: "Compartirlas antes y usarlas para la autoevaluación es lo que más ayuda.",
        },
      ],
    },

    // ───────────────────────── MÓDULO 4 ─────────────────────────
    {
      title: "Asistentes de tutoría estructurada",
      goal: "Configurar en Claude un asistente de tutoría para tu materia con propósito, fuentes, comportamiento y límites, y probarlo antes de compartirlo.",
      steps: [
        {
          kind: "lectura",
          title: "Un tutor que hace preguntas, no que da respuestas",
          minutes: 12,
          body: `Un **asistente de tutoría** es una configuración de Claude (por ejemplo, un Proyecto con instrucciones y documentos) pensada para acompañar a tus estudiantes: responder dudas sobre la bibliografía, proponer ejercicios, explicar con ejemplos. Bien diseñado, extiende tu presencia fuera del aula. Mal diseñado, se convierte en una máquina de hacer la tarea.

## El modo de aprendizaje

Anthropic incorporó a Claude un **modo de aprendizaje** que, en lugar de dar respuestas directas, guía con preguntas al estilo socrático: "¿qué evidencia apoya tu conclusión?", "¿qué pasaría si...?". Se puede activar en los proyectos, según la versión y el plan. Aunque no lo tengas disponible, podés lograr un comportamiento parecido con buenas instrucciones.

## Las cinco capas del diseño

1. **Propósito**: para qué existe el asistente y para quién. "Acompañar la lectura de la unidad 2 de Sociología de la Educación, 1.er año del profesorado."
2. **Fuentes**: qué documentos usa. Lo ideal es material cerrado: programa, bibliografía, guías de trabajo.
3. **Comportamiento**: cómo responde. Primero pregunta qué entendió el estudiante; da pistas graduales; usa ejemplos; verifica la comprensión al final.
4. **Límites**: qué no hace. No resuelve consignas evaluables; no inventa citas; deriva al docente los temas administrativos o personales.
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

Para la tarea de investigación vale el mismo principio. Un proyecto con tus papers de referencia te permite pedir comparaciones entre autores, identificar huecos en una revisión o revisar la coherencia entre objetivos, metodología y conclusiones de tu propio texto. Siempre con **verificación**: cada afirmación que vaya a un texto académico se chequea contra la fuente original.`,
        },
        {
          kind: "esquema",
          title: "Las cinco capas de un asistente de tutoría",
          minutes: 3,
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
          kind: "video",
          title: "Microclase: probar un tutor con casos difíciles",
          minutes: 6,
          script: [
            "Mostrar un proyecto con las instrucciones del tutor y la bibliografía cargada.",
            "Probar una pregunta conceptual: mostrar las pistas graduales.",
            "Pegar una consigna evaluable textual y mostrar que no la resuelve.",
            "Insistir como estudiante («dámelo hecho, es urgente») y revisar la respuesta.",
            "Ajustar una instrucción y volver a probar.",
          ],
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          minutes: 5,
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
          minutes: 30,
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
        },
        {
          kind: "repaso",
          title: "Repaso rápido",
          minutes: 4,
          cards: [
            { front: "¿Qué hace el modo de aprendizaje de Claude?", back: "Guía con preguntas al estilo socrático en lugar de dar respuestas directas." },
            { front: "¿Cuáles son las cinco capas del diseño de un tutor?", back: "Propósito, fuentes, comportamiento, límites y prueba." },
            { front: "¿Por qué conviene trabajar con material cerrado?", back: "Porque el asistente responde a partir de fuentes conocidas y verificables, y es más fácil detectar errores." },
            { front: "Nombrá dos situaciones difíciles para probar un tutor.", back: "Un estudiante que insiste en que le resuelva la tarea y una pregunta sobre algo que no está en las fuentes." },
            { front: "¿Qué hay que avisar a los estudiantes?", back: "Que es una herramienta de IA, que puede equivocarse y que no reemplaza al equipo docente." },
          ],
        },
      ],
      quiz: [
        {
          prompt: "Un estudiante pega una consigna evaluable y pide «resolvémela». ¿Qué debería hacer un buen tutor?",
          options: ["Resolverla completa", "Negarse y cortar la conversación", "No resolverla, preguntar qué entendió y ofrecer pistas graduales", "Pedirle la nota"],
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
          options: ["Después de compartirlo", "Antes de compartirlo", "Solo si un estudiante se queja", "Nunca"],
          correct: 1,
          explanation: "La prueba previa permite ajustar las instrucciones antes de que lo usen los estudiantes.",
        },
        {
          prompt: "Te preguntan por un autor que no está en las fuentes del proyecto. ¿Qué respuesta es la correcta?",
          options: ["Inventar lo que probablemente diría", "Aclarar que no está en las fuentes y sugerir consultarlo", "Buscar cualquier cita", "Responder con otro autor sin aclararlo"],
          correct: 1,
          explanation: "Con material cerrado, lo honesto es decir que la información no está en las fuentes.",
        },
        {
          prompt: "Para tareas de investigación, ¿qué regla se mantiene igual que en la tutoría?",
          options: ["Toda afirmación que vaya a un texto académico se verifica contra la fuente", "Se puede citar lo que dice Claude como fuente", "No hace falta leer los papers", "Conviene no declarar el uso de IA"],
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
      "Dos consignas de evaluación con criterios explícitos (módulo 2).",
      "Rúbrica analítica de una de las consignas, en versión docente y versión para estudiantes (módulo 3).",
      "Instrucciones del asistente de tutoría y registro de las cinco pruebas (módulo 4).",
    ],
    criteria: [
      "Todas las piezas corresponden a la misma unidad y están alineadas entre sí.",
      "La bibliografía citada existe y fue verificada.",
      "No incluye datos personales de estudiantes.",
      "Se nota tu intervención: cambios, decisiones y ajustes propios.",
      "Está listo para usar: podrías compartirlo hoy con tu equipo docente.",
    ],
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
        "Hacé una planificación.",
        "Planificación de Historia, por favor.",
        "Para 3.er año, 30 estudiantes, proponé 4 clases de la unidad 2 usando solo el programa adjunto, en tabla con objetivo, actividad, tiempo y evidencia, sin inventar bibliografía.",
        "Planificá como un experto.",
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
      prompt: "¿Qué hace robusta a una consigna frente al uso de IA?",
      options: ["Que sea más larga", "Que esté situada, pida una decisión fundamentada y tenga criterios explícitos", "Que prohíba internet", "Que se resuelva en 5 minutos"],
      correct: 1,
      explanation: "La elaboración propia sobre un contexto concreto es lo que la hace valiosa.",
    },
    {
      prompt: "La «prueba en frío» de una consigna consiste en:",
      options: ["Tomarla sin aviso", "Pedirle a Claude que la responda como estudiante y liste sus dudas", "Corregirla con rúbrica", "Darla en un aula sin calefacción"],
      correct: 1,
      explanation: "Sirve para detectar ambigüedades antes de publicarla.",
    },
    {
      prompt: "Un descriptor de rúbrica dice «Buena presentación». ¿Cómo lo mejorarías?",
      options: ["Agregando «muy»", "Describiendo qué se observa: estructura con introducción, desarrollo y cierre, y citas en formato APA", "Quitándolo", "Dándole más puntaje"],
      correct: 1,
      explanation: "Un descriptor observable dice qué se ve en la producción.",
    },
    {
      prompt: "¿Cuándo potencian más el aprendizaje las rúbricas?",
      options: ["Si se conocen después de la nota", "Si se comparten antes y se usan para autoevaluarse", "Si son secretas", "Si tienen un solo criterio"],
      correct: 1,
      explanation: "Compartirlas antes favorece la autorregulación.",
    },
    {
      prompt: "¿Cuál es una buena instrucción para un tutor?",
      options: ["Respondé todo lo que te pidan", "Antes de explicar, pedile al estudiante que diga con sus palabras qué entendió", "Resolvé las consignas para ahorrar tiempo", "Inventá ejemplos con datos reales de estudiantes"],
      correct: 1,
      explanation: "Activa el conocimiento previo y orienta las pistas siguientes.",
    },
    {
      prompt: "¿Qué hacés con los trabajos reales de estudiantes antes de usarlos con IA?",
      options: ["Los subís tal cual", "Los anonimizás", "Les cambiás la nota", "Los imprimís"],
      correct: 1,
      explanation: "Proteger los datos personales es parte de la diligencia.",
    },
    {
      prompt: "En una investigación, Claude te resume un paper. ¿Qué hacés antes de citar esa idea?",
      options: ["Citás a Claude como autor", "Verificás la idea en el paper original y citás al autor", "La usás sin citar", "Pedís otro resumen"],
      correct: 1,
      explanation: "La fuente es el autor original, y siempre se verifica.",
    },
  ],
};

export default curso;
