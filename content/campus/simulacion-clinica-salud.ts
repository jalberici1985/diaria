import type { CourseContent } from "./types";

const CLAUDE_AYUDA = "https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects";
const GEMINI_AYUDA = "https://support.google.com/gemini/answer/14903178?hl=es-419";
const INACSL_ES = "https://www.rets.epsjv.fiocruz.br/sites/default/files/arquivos/inacsl_hssobp_spanish_1_1.pdf";
const INACSL = "https://inacsl.memberclicks.net/healthcare-simulation-standards";
const DOCS_SUGERIR = "https://support.google.com/docs/answer/6033474?hl=es-419";
const FORMS_AYUDA = "https://support.google.com/docs/answer/6281888?hl=es-419";

const curso: CourseContent = {
  slug: "simulacion-clinica-salud",
  welcome:
    "La simulación clínica permite practicar lo que en la atención real no se puede ensayar: decidir con un paciente que empeora, comunicar una mala noticia, coordinar un equipo en una emergencia. Pero una simulación no enseña sola: lo que la vuelve formativa es su diseño, el modo de conducirla y, sobre todo, la conversación posterior. En este curso vas a recorrer las bases, los referentes y los estándares internacionales y después cada etapa de una simulación, hasta dejar listo un escenario completo para tu materia o tu servicio.",
  outcomes: [
    "Fundamentar el uso de la simulación con la teoría y los estándares internacionales vigentes.",
    "Diseñar un escenario de simulación con objetivos, caso, roles, progresión y criterios de evaluación.",
    "Planificar el prebriefing y conducir el escenario cuidando la seguridad psicológica.",
    "Conducir un debriefing estructurado y evaluar el desempeño con instrumentos adecuados.",
    "Usar la IA como apoyo para preparar materiales, con verificación clínica experta.",
  ],
  herramientas: [
    { name: "Claude", url: "https://claude.ai", note: "Asistente de IA para preparar borradores de casos, guiones y listas de cotejo." },
    { name: "Gemini", url: "https://gemini.google.com", note: "Asistente de IA de Google, otra opción para las mismas tareas." },
    { name: "Estándares INACSL en castellano", url: INACSL_ES, note: "Traducción al castellano de los estándares de buenas prácticas en simulación (versión 2021)." },
    { name: "FLASIC", url: "https://www.flasic.org/", note: "Federación Latinoamericana de Simulación Clínica y Seguridad del Paciente." },
  ],
  primerosPasos: `:::pasos Dejar listos los estándares y la IA
1. Descargá la **traducción al castellano de los estándares INACSL** (enlace en «Lo que vas a usar»). Vas a consultarla en todos los módulos.
2. Elegí un asistente de IA para el curso: **Claude** (claude.ai) o **Gemini** (gemini.google.com). Los planes gratuitos alcanzan.
3. Pensá en un contenido de tu materia o de tu servicio que se aprendería mejor practicándolo: será el tema de tu escenario.
4. Averiguá qué recursos de simulación tiene tu institución: centro de simulación, simuladores de tarea, maniquíes, actores o espacios para simulación en el lugar de trabajo.

Si no lo encontrás:
- [Página oficial de los estándares INACSL](${INACSL}) (en inglés, con las revisiones más recientes)
- [Guía oficial: proyectos en Claude](${CLAUDE_AYUDA}) (en inglés)
- Si tu institución no tiene centro de simulación, el curso también sirve para simulación con recursos simples o en el lugar de trabajo.
:::`,
  modules: [
    // ───────────────────────── MÓDULO 1 ─────────────────────────
    {
      title: "Bases, estándares y referentes de la simulación clínica",
      goal: "Fundamentar el uso de la simulación clínica con sus teorías de referencia, sus modalidades y los estándares internacionales que la orientan.",
      steps: [
        {
          kind: "lectura",
          title: "Por qué y cómo enseña la simulación",
          body: `La **simulación clínica** es una estrategia de enseñanza que recrea situaciones de la práctica de salud para que los participantes actúen, decidan y reflexionen sin poner en riesgo a pacientes reales. Uno de los referentes del campo, el anestesiólogo **David Gaba**, insistió en una idea que sigue vigente: la simulación es una **técnica, no una tecnología**. Lo que enseña no es el maniquí sino la experiencia guiada que se construye alrededor de él.

## Las teorías de referencia

**El aprendizaje experiencial.** El ciclo propuesto por **David Kolb** describe cómo se aprende de la experiencia en cuatro momentos: vivir una experiencia concreta, observarla y reflexionar sobre ella, conceptualizarla y probar lo aprendido en una situación nueva. Una simulación completa recorre ese ciclo: el escenario es la experiencia y el debriefing es la reflexión y la conceptualización.

**La práctica reflexiva.** Lo que se hace en el escenario solo se convierte en aprendizaje cuando se analiza. Por eso el debriefing no es un agregado final: es el núcleo de la simulación.

**La teoría de simulación de Jeffries.** La enfermera e investigadora **Pamela Jeffries** desarrolló, con la Liga Nacional de Enfermería de los Estados Unidos (NLN), un marco que relaciona el **contexto** (dónde y para qué se simula), los **antecedentes** (participantes, facilitadores, recursos), el **diseño** del escenario, la **experiencia** de simulación y los **resultados** en los participantes, los pacientes y el sistema. Su segunda edición, de 2021, es uno de los marcos teóricos más usados en la investigación sobre simulación.

## Modalidades

| Modalidad | Para qué sirve |
|---|---|
| Simulador de tarea | Entrenar procedimientos: accesos venosos, suturas, intubación |
| Maniquí de alta tecnología | Escenarios con parámetros que cambian: signos vitales, respuesta a tratamientos |
| Paciente simulado o estandarizado | Comunicación, entrevista, examen físico, malas noticias |
| Simulación híbrida | Combinar un actor con un simulador de tarea |
| Simulación en el lugar de trabajo | Practicar con el equipo real, en el espacio real |
| Simulación virtual | Toma de decisiones en pantalla, a distancia |

## Realismo y fidelidad

Más tecnología no significa mejor aprendizaje. Conviene pensar el realismo en tres dimensiones: **físico** (cómo se ve y se siente), **conceptual** (si el caso tiene sentido clínico) y **psicológico** (si los participantes se involucran como en la realidad). El nivel de fidelidad se elige según los objetivos: para practicar una comunicación difícil, un buen actor vale más que el maniquí más caro.

## Los estándares internacionales

- **INACSL** (Asociación Internacional de Enfermería para la Simulación Clínica y el Aprendizaje) publica los **Estándares de buenas prácticas en simulación sanitaria**: diseño, prebriefing, facilitación, debriefing, evaluación, resultados y objetivos, entre otros. Se publicaron en 2021 y varios se revisaron en 2025. Hay traducción al castellano de la versión 2021.
- **SSH** (Sociedad para la Simulación en el Cuidado de la Salud) impulsó, junto con la Agencia de Investigación y Calidad en Salud de los Estados Unidos (AHRQ), el **Diccionario de simulación sanitaria**, que unifica la terminología del campo.
- **ASPiH** (Asociación de Simulación en la Práctica de la Salud, Reino Unido) publicó sus **Estándares 2023** para la práctica basada en simulación.
- **FLASIC**, la Federación Latinoamericana de Simulación Clínica y Seguridad del Paciente, fundada en 2007, impulsa en la región la certificación de educadores en simulación y la acreditación de centros.

:::idea Seguridad psicológica
Todos los estándares coinciden en un punto: nadie aprende si tiene miedo de equivocarse delante de otros. La simulación tiene que ser un espacio donde el error es material de aprendizaje, no motivo de vergüenza ni de sanción.
:::

## Dónde ayuda la IA

- **Resumir y comparar** estándares para tu contexto, siempre volviendo al documento original.
- **Proponer temas** de tu materia que se aprenderían mejor con simulación.
- **Ordenar** los recursos disponibles y sugerir qué modalidad conviene a cada objetivo.

:::atencion La IA no reemplaza el criterio clínico
La IA puede producir datos clínicos incorrectos con mucha seguridad. Todo contenido clínico que prepares con su ayuda tiene que ser revisado por un profesional con experiencia en el tema antes de usarlo con estudiantes.
:::

:::pasos Un espacio de trabajo con los estándares en tu asistente de IA
1. En Claude, creá un **proyecto** para el curso (en la barra lateral, **Proyectos**). En Gemini, abrí una conversación nueva y usala solo para este curso.
2. En las **instrucciones del proyecto** escribí tu profesión, tu ámbito de enseñanza y que vas a diseñar escenarios de simulación siguiendo estándares internacionales.
3. Subí con el botón **+** la traducción al castellano de los estándares INACSL.
4. Pedí que te ayude a elegir la modalidad para tu tema, citando la parte del estándar en la que se apoya.
5. Verificá cada cita en el documento original antes de usarla.

Si no lo encontrás:
- [Guía oficial: proyectos en Claude](${CLAUDE_AYUDA}) (en inglés)
- [Guía oficial de Gemini: subir y analizar archivos](${GEMINI_AYUDA})
- Pedile a la misma IA: «¿Dónde está la opción X en la versión actual de esta aplicación?». Si la respuesta no coincide con lo que ves, la guía oficial manda.
:::`,
        },
        {
          kind: "esquema",
          title: "El ciclo del aprendizaje experiencial en la simulación",
          intro: "Cada simulación completa recorre los cuatro momentos.",
          diagram: {
            type: "ciclo",
            center: "Simulación",
            steps: [
              { title: "Experiencia concreta", text: "Actuar en el escenario." },
              { title: "Observación reflexiva", text: "Revisar lo que pasó en el debriefing." },
              { title: "Conceptualización", text: "Relacionar lo vivido con conceptos y criterios." },
              { title: "Experimentación activa", text: "Aplicar lo aprendido en una situación nueva." },
            ],
          },
          caption: "Ciclo de aprendizaje experiencial de Kolb aplicado a la simulación.",
        },
        {
          kind: "audiovisual",
          format: "video",
          title: "Video: la simulación como técnica, no como tecnología",
          minutes: 5,
          script: [
            "Bienvenida al curso: qué vas a construir (un escenario completo) y cómo está organizado el campus.",
            "Qué es la simulación clínica y por qué es una técnica y no una tecnología.",
            "Las teorías de referencia: aprendizaje experiencial, práctica reflexiva y teoría de simulación de Jeffries.",
            "Modalidades y las tres dimensiones del realismo: física, conceptual y psicológica.",
            "Los estándares internacionales: INACSL, SSH, ASPiH y FLASIC en la región.",
            "La seguridad psicológica como condición y la IA como apoyo con revisión clínica experta.",
          ],
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Los estándares y referencias internacionales del campo.",
          items: [
            {
              title: "Estándares de buenas prácticas en simulación sanitaria (traducción al castellano)",
              url: INACSL_ES,
              source: "INACSL",
              kind: "guía",
              note: "Traducción al castellano de los estándares INACSL 2021: diseño, prebriefing, facilitación, debriefing, evaluación y más.",
            },
            {
              title: "Diccionario de simulación sanitaria (3.ª edición)",
              url: "https://www.ahrq.gov/patient-safety/resources/simulation/terms.html",
              source: "AHRQ y SSH",
              kind: "documentación",
              note: "Terminología unificada del campo de la simulación, con definiciones consensuadas.",
              lang: "en",
            },
            {
              title: "Estándares ASPiH 2023",
              url: "https://www.qub.ac.uk/sites/intersim/PDFFileStore/ASPiH-Standards-2023-CDN-Final.pdf",
              source: "ASPiH",
              kind: "guía",
              note: "Estándares del Reino Unido para la práctica basada en simulación en salud y cuidados.",
              lang: "en",
            },
            {
              title: "Federación Latinoamericana de Simulación Clínica y Seguridad del Paciente",
              url: "https://www.flasic.org/",
              source: "FLASIC",
              kind: "guía",
              note: "Referente regional en simulación clínica: congresos, certificación de educadores y acreditación de centros.",
            },
          ],
        },
        {
          kind: "practica",
          title: "La fundamentación de tu simulación",
          intro: "Primera pieza del entregable: por qué simular este contenido, con qué modalidad y con qué respaldo teórico.",
          steps: [
            "Elegí el contenido de tu materia o servicio que vas a enseñar con simulación.",
            "Explicá por qué conviene simularlo y no enseñarlo de otra forma.",
            "Elegí la modalidad y el nivel de realismo, según los objetivos y los recursos disponibles.",
            "Relacioná tu propuesta con el ciclo de aprendizaje experiencial y con al menos un estándar.",
            "Usá la consigna de abajo para revisar la fundamentación.",
          ],
          prompt: `Soy [profesión] y enseño [materia o ámbito] a [destinatarios].
Quiero diseñar una simulación sobre [contenido].
Tengo estos recursos: [centro de simulación, simuladores, actores, espacio de trabajo].
1. Ayudame a fundamentar por qué conviene simular este contenido.
2. Proponé dos modalidades posibles y el nivel de realismo físico, conceptual y psicológico de cada una.
3. Indicá qué apartado de los estándares INACSL que te subí respalda la propuesta.
Citá solo lo que está en el documento.`,
          checklist: [
            "El contenido elegido se aprende mejor practicándolo.",
            "La modalidad responde a los objetivos, no a la tecnología disponible.",
            "Se distinguen el realismo físico, conceptual y psicológico.",
            "La fundamentación cita el ciclo experiencial y al menos un estándar verificado.",
          ],
          entrega: {
            title: "La fundamentación de tu simulación",
            ask: "Presentá el contenido que vas a enseñar con simulación, por qué conviene simularlo, la modalidad elegida con su nivel de realismo físico, conceptual y psicológico, y su fundamentación teórica (ciclo de aprendizaje experiencial y al menos un estándar internacional).",
            maxWords: 500,
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Por qué se dice que la simulación es una técnica y no una tecnología?", back: "Porque lo que enseña es la experiencia guiada, no el equipamiento." },
            { front: "¿Cuáles son los cuatro momentos del ciclo de Kolb?", back: "Experiencia concreta, observación reflexiva, conceptualización y experimentación activa." },
            { front: "¿Qué relaciona la teoría de simulación de Jeffries?", back: "Contexto, antecedentes, diseño, experiencia de simulación y resultados." },
            { front: "¿Cuáles son las tres dimensiones del realismo?", back: "Física, conceptual y psicológica." },
            { front: "¿Qué organización impulsa la simulación clínica en América Latina?", back: "FLASIC, la Federación Latinoamericana de Simulación Clínica y Seguridad del Paciente." },
          ],
        },
      ],
      bibliografia: [
        "Diaz-Navarro, C., Laws-Chapman, C., Moneypenny, M., & Purva, M. (2023). *The ASPiH Standards – 2023: Guiding simulation-based practice in health and care*. Association for Simulated Practice in Healthcare. [https://www.qub.ac.uk/sites/intersim/PDFFileStore/ASPiH-Standards-2023-CDN-Final.pdf](https://www.qub.ac.uk/sites/intersim/PDFFileStore/ASPiH-Standards-2023-CDN-Final.pdf)",
        "Jeffries, P. R. (Ed.). (2021). *The NLN Jeffries simulation theory* (2.ª ed.). Wolters Kluwer.",
        "Lioce, L., Lopreiato, J., & Anderson, M. (Eds.). (2024). *Healthcare simulation dictionary* (3.ª ed., AHRQ Publication No. 24-0077). Agency for Healthcare Research and Quality. [https://www.ahrq.gov/patient-safety/resources/simulation/terms.html](https://www.ahrq.gov/patient-safety/resources/simulation/terms.html)",
      ],
      quiz: [
        {
          prompt: "¿Qué significa que la simulación sea una técnica y no una tecnología?",
          options: [
            "Que solo sirve con maniquíes de alta tecnología",
            "Que lo que enseña es la experiencia guiada, no el equipamiento",
            "Que no necesita planificación previa",
            "Que reemplaza por completo la práctica con pacientes",
          ],
          correct: 1,
          explanation: "El aprendizaje depende del diseño y la conducción, no del simulador.",
        },
        {
          prompt: "En el ciclo de Kolb, ¿qué momento corresponde sobre todo al debriefing?",
          options: [
            "La experiencia concreta",
            "La observación reflexiva y la conceptualización",
            "La compra de los simuladores",
            "La redacción del caso clínico",
          ],
          correct: 1,
          explanation: "El debriefing es donde se reflexiona sobre lo vivido y se lo conceptualiza.",
        },
        {
          prompt: "Querés practicar la comunicación de malas noticias. ¿Qué modalidad conviene?",
          options: ["Simulador de tarea", "Paciente simulado", "Maniquí de alta tecnología", "Simulación virtual de procedimientos"],
          correct: 1,
          explanation: "Para la comunicación, el realismo psicológico de un actor entrenado vale más que la tecnología.",
        },
        {
          prompt: "¿Qué dimensión del realismo se refiere a que el caso tenga sentido clínico?",
          options: ["La física", "La conceptual", "La psicológica", "La tecnológica"],
          correct: 1,
          explanation: "El realismo conceptual es la coherencia clínica del caso.",
        },
        {
          prompt: "¿Qué organización publica los estándares de buenas prácticas en simulación sanitaria más difundidos?",
          options: ["INACSL", "UNESCO", "W3C", "ISO"],
          correct: 0,
          explanation: "Los estándares INACSL de 2021, con revisiones en 2025, son la referencia internacional.",
        },
      ],
    },

    // ───────────────────────── MÓDULO 2 ─────────────────────────
    {
      title: "Diseño del escenario de simulación",
      goal: "Diseñar un escenario completo siguiendo el estándar internacional de diseño: necesidades, objetivos, caso, roles, progresión, recursos y prueba piloto.",
      steps: [
        {
          kind: "lectura",
          title: "Un escenario se diseña, no se improvisa",
          body: `La primera etapa de toda simulación es el **diseño**. El estándar de diseño de INACSL propone un recorrido ordenado que empieza mucho antes de pensar en el maniquí: qué necesidad se quiere atender, qué tienen que lograr los participantes y cómo se va a saber si lo lograron.

## Los pasos del diseño según el estándar

1. **Análisis de necesidades**: qué problema de formación o de seguridad del paciente justifica la simulación (errores frecuentes, situaciones de baja frecuencia y alto riesgo, competencias nuevas).
2. **Objetivos medibles**: qué van a poder hacer los participantes al terminar. Se escriben con verbos observables.
3. **Modalidad**: la que mejor sirve a los objetivos (lo trabajaste en el módulo 1).
4. **Caso clínico**: la historia, el paciente, el contexto y la información inicial.
5. **Progresión del escenario**: cómo cambia el paciente según lo que hacen o no hacen los participantes.
6. **Realismo**: qué elementos dan credibilidad (ambientación, equipamiento, moulage, documentos).
7. **Roles**: participantes, observadores, paciente simulado y personal de apoyo.
8. **Prebriefing y debriefing**: se planifican desde el diseño (módulos 3 y 4).
9. **Evaluación**: qué instrumento va a registrar el desempeño.
10. **Prueba piloto**: correr el escenario antes de usarlo con participantes.

## Objetivos medibles

Un escenario de 15 a 20 minutos no puede abarcar todo. Con **dos o tres objetivos** alcanza:

- «Reconocer los signos de deterioro de un paciente con sepsis en los primeros cinco minutos».
- «Aplicar la secuencia de evaluación inicial en el orden correcto».
- «Comunicar la situación al médico de guardia con una herramienta estructurada».

## La progresión del caso

El corazón del escenario es una **tabla de estados**: cómo está el paciente al inicio, qué cambia si los participantes actúan bien y qué cambia si no actúan o se equivocan.

| Estado | Signos | Acción esperada | Si se hace | Si no se hace |
|---|---|---|---|---|
| Inicial | FC 112, TA 95/60, T 38,9 °C | Evaluación inicial | Pasa a «estable» | Pasa a «deterioro» |
| Deterioro | FC 128, TA 82/50, confusión | Avisar y pedir ayuda | Pasa a «estable» | Se ofrece una pista |

Las **pistas** son ayudas previstas que el facilitador introduce para reorientar el escenario sin detenerlo: un llamado del laboratorio con un resultado, un familiar que pregunta, un cambio en el monitor.

:::ejemplo Un guion para el paciente simulado
Además de la tabla, el paciente simulado necesita un guion: quién es, qué sabe, qué siente, qué dice si le preguntan por sus antecedentes y qué no dice salvo que le pregunten. Sin guion, cada actor inventa y el escenario deja de ser comparable.
:::

## La prueba piloto

Correr el escenario con colegas antes de usarlo revela problemas que en el papel no se ven: tiempos que no alcanzan, pistas que nadie entiende, equipos que faltan. El estándar la considera parte del diseño, no un extra.

## Dónde ayuda la IA

La IA es muy útil para producir **borradores** de los materiales del escenario:

- Una **tabla de progresión** con signos vitales para cada estado.
- El **guion del paciente simulado** a partir del caso.
- Una **lista de cotejo** de las acciones esperadas, derivada de los objetivos.
- **Documentos de ambientación**: una hoja de indicaciones, un resultado de laboratorio ficticio.

:::atencion Revisión clínica obligatoria
Los valores, dosis y conductas que propone la IA pueden ser incorrectos o no corresponder a las guías locales. Cada dato clínico del escenario se revisa con las guías vigentes y con un profesional con experiencia antes de la prueba piloto. Nunca uses datos de pacientes reales para construir un caso.
:::

:::pasos Preparar los materiales del escenario con IA
1. Abrí el **proyecto** del curso en Claude (o la conversación del curso en Gemini), donde ya están los estándares.
2. Pegá tus objetivos y el caso, y pedí una tabla de progresión con estados, signos, acciones esperadas y pistas.
3. Pedí el guion del paciente simulado y una lista de cotejo derivada de los objetivos, en pedidos separados.
4. Copiá cada material a un documento y marcá en otro color cada dato clínico que tenés que verificar.
5. Revisá esos datos con las guías vigentes y con un colega antes de la prueba piloto.

Si no lo encontrás:
- [Guía oficial: proyectos en Claude](${CLAUDE_AYUDA}) (en inglés)
- [Guía oficial de Gemini: subir y analizar archivos](${GEMINI_AYUDA})
- [Estándar de diseño en castellano](${INACSL_ES}) (apartado «Diseño de la simulación»)
:::`,
        },
        {
          kind: "presentacion",
          title: "Diseñar un escenario, paso a paso",
          intro: "Un recorrido visual por lo que leíste: del análisis de necesidades a la prueba piloto.",
          slides: [
            { tipo: "portada", titulo: "Diseñar un escenario de simulación", bajada: "Módulo 2 · Diseño del escenario" },
            {
              tipo: "tarjetas",
              titulo: "Antes del caso",
              tarjetas: [
                { icono: "🔎", titulo: "Necesidad", texto: "Qué problema de formación o de seguridad lo justifica" },
                { icono: "🎯", titulo: "Objetivos", texto: "Dos o tres, con verbos observables" },
                { icono: "🧰", titulo: "Modalidad", texto: "La que mejor sirve a los objetivos" },
              ],
              nota: "El maniquí se elige al final, no al principio.",
            },
            {
              tipo: "tabla",
              titulo: "La tabla de progresión",
              columnas: ["Estado", "Signos", "Si actúan bien"],
              filas: [
                ["Inicial", "FC 112, TA 95/60", "Pasa a estable"],
                ["Deterioro", "FC 128, TA 82/50", "Pasa a estable"],
                ["Estable", "FC 96, TA 110/70", "Cierre del escenario"],
              ],
              nota: "Si no actúan, el paciente empeora o se ofrece una pista.",
            },
            {
              tipo: "tarjetas",
              titulo: "Roles del escenario",
              tarjetas: [
                { icono: "🩺", titulo: "Participantes", texto: "Actúan y deciden en el escenario" },
                { icono: "👀", titulo: "Observadores", texto: "Registran con una guía de observación" },
                { icono: "🎭", titulo: "Paciente simulado", texto: "Sigue su guion" },
                { icono: "🎛️", titulo: "Facilitador", texto: "Conduce, introduce pistas y cuida el clima" },
              ],
            },
            {
              tipo: "pedido",
              titulo: "Un pedido a la IA para el escenario",
              fragmentos: [
                { texto: "Con estos objetivos y este caso,", etiqueta: "Material propio" },
                { texto: "armá una tabla de progresión con tres estados,", etiqueta: "Tarea" },
                { texto: "signos vitales, acciones esperadas y una pista por estado.", etiqueta: "Formato" },
                { texto: "Marcá los valores que tengo que verificar.", etiqueta: "Revisión" },
              ],
            },
            {
              tipo: "lista",
              titulo: "Antes de la prueba piloto",
              items: [
                "Cada dato clínico revisado con las guías vigentes",
                "Guion del paciente simulado completo",
                "Lista de cotejo derivada de los objetivos",
                "Equipamiento y ambientación listos",
              ],
              nota: "La prueba piloto es parte del diseño.",
            },
            { tipo: "cierre", frase: "Un escenario se diseña, no se improvisa.", bajada: "Seguí con el esquema del módulo." },
          ],
        },
        {
          kind: "esquema",
          title: "Las etapas de una simulación",
          intro: "El diseño prepara todas las etapas que vienen después.",
          diagram: {
            type: "proceso",
            steps: [
              { title: "Diseño", text: "Necesidades, objetivos, caso, progresión y piloto." },
              { title: "Prebriefing", text: "Preparación y orientación de los participantes." },
              { title: "Escenario", text: "La experiencia simulada, con facilitación." },
              { title: "Debriefing", text: "La reflexión guiada sobre lo vivido." },
              { title: "Evaluación", text: "Del desempeño y de la propia simulación." },
            ],
          },
        },
        {
          kind: "audiovisual",
          format: "podcast",
          title: "Podcast: anatomía de un escenario",
          minutes: 5,
          script: [
            "Apertura: el diseño como primera etapa de toda simulación.",
            "Los pasos del estándar de diseño: de las necesidades a la prueba piloto.",
            "Objetivos medibles: por qué dos o tres alcanzan en un escenario breve.",
            "La tabla de progresión, las pistas y el guion del paciente simulado.",
            "La prueba piloto como parte del diseño.",
            "La IA para producir borradores, con revisión clínica obligatoria.",
          ],
        },
        {
          kind: "infografia",
          title: "Mapa del módulo",
          intro: "Las piezas de un escenario bien diseñado.",
          map: {
            center: "Escenario de simulación",
            branches: [
              { title: "Punto de partida", items: ["Análisis de necesidades", "Dos o tres objetivos medibles", "Modalidad adecuada"] },
              { title: "El caso", items: ["Historia e información inicial", "Tabla de progresión", "Pistas previstas"] },
              { title: "Las personas", items: ["Participantes y observadores", "Guion del paciente simulado", "Facilitador"] },
              { title: "Antes de usarlo", items: ["Revisión clínica", "Lista de cotejo", "Prueba piloto"] },
            ],
          },
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "El estándar internacional de diseño y su versión vigente.",
          items: [
            {
              title: "Estándar de buenas prácticas: diseño de la simulación (2021)",
              url: "https://doi.org/10.1016/j.ecns.2021.08.009",
              source: "Clinical Simulation in Nursing",
              kind: "guía",
              note: "El estándar internacional de diseño de escenarios, con sus criterios paso a paso. De acceso abierto.",
              lang: "en",
            },
            {
              title: "Estándares INACSL: versiones vigentes",
              url: INACSL,
              source: "INACSL",
              kind: "guía",
              note: "Página oficial con todos los estándares y sus revisiones de 2025.",
              lang: "en",
            },
          ],
        },
        {
          kind: "practica",
          title: "El diseño de tu escenario",
          intro: "Segunda pieza del entregable: el escenario diseñado, con sus materiales revisados.",
          steps: [
            "Escribí la necesidad que justifica el escenario y dos o tres objetivos medibles.",
            "Redactá el caso: paciente, contexto e información inicial.",
            "Armá con ayuda de la IA la tabla de progresión, el guion del paciente simulado y la lista de cotejo.",
            "Revisá cada dato clínico con las guías vigentes y con un colega.",
            "Definí roles, recursos y ambientación, y planificá la prueba piloto.",
          ],
          prompt: `Estoy diseñando un escenario de simulación para [destinatarios] sobre [tema].
Objetivos: [dos o tres objetivos medibles].
Caso: [paciente, contexto e información inicial, sin datos de pacientes reales].
1. Armá una tabla de progresión con tres estados: signos vitales, acción esperada, qué pasa si se hace y si no se hace, y una pista por estado.
2. Escribí el guion del paciente simulado: quién es, qué siente, qué dice y qué no dice salvo que le pregunten.
3. Derivá de los objetivos una lista de cotejo de acciones observables.
Marcá con [VERIFICAR] cada valor clínico, dosis o conducta.`,
          checklist: [
            "La necesidad y los objetivos están escritos antes que el caso.",
            "La tabla de progresión prevé qué pasa si los participantes actúan y si no.",
            "Cada dato clínico fue verificado con guías vigentes y con un colega.",
            "El paciente simulado tiene un guion completo.",
            "Ningún dato proviene de pacientes reales.",
          ],
          entrega: {
            title: "El diseño de tu escenario",
            ask: "Presentá el diseño del escenario: necesidad, objetivos medibles, caso, tabla de progresión con pistas, roles, recursos y ambientación, y la lista de cotejo. Indicá qué datos propuestos por la IA corregiste después de la revisión clínica.",
            maxWords: 800,
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Con qué empieza el diseño de un escenario según el estándar?", back: "Con el análisis de necesidades." },
            { front: "¿Cuántos objetivos conviene tener en un escenario breve?", back: "Dos o tres, con verbos observables." },
            { front: "¿Qué muestra la tabla de progresión?", back: "Cómo cambia el paciente según lo que hacen o no hacen los participantes." },
            { front: "¿Qué es una pista en un escenario?", back: "Una ayuda prevista que el facilitador introduce para reorientar el escenario sin detenerlo." },
            { front: "¿Qué se hace con los datos clínicos que propone la IA?", back: "Se verifican con las guías vigentes y con un profesional con experiencia antes de la prueba piloto." },
          ],
        },
      ],
      bibliografia: [
        "INACSL Standards Committee, Watts, P. I., McDermott, D. S., Alinier, G., Charnetski, M., Ludlow, J., Horsley, E., Meakim, C., & Nawathe, P. A. (2021). Healthcare Simulation Standards of Best Practice: Simulation design. *Clinical Simulation in Nursing, 58*, 14–21. [https://doi.org/10.1016/j.ecns.2021.08.009](https://doi.org/10.1016/j.ecns.2021.08.009)",
      ],
      quiz: [
        {
          prompt: "Según el estándar de diseño, ¿cuál es el primer paso?",
          options: ["Elegir el maniquí", "Analizar las necesidades", "Escribir el guion del actor", "Armar la ambientación"],
          correct: 1,
          explanation: "El diseño parte de la necesidad de formación o de seguridad que lo justifica.",
        },
        {
          prompt: "¿Cuál de estos objetivos es medible?",
          options: [
            "Conocer la sepsis",
            "Valorar el trabajo en equipo",
            "Reconocer los signos de deterioro en los primeros cinco minutos",
            "Comprender la importancia de la evaluación inicial",
          ],
          correct: 2,
          explanation: "Describe una acción observable con un criterio de tiempo.",
        },
        {
          prompt: "Los participantes no avanzan y el escenario se estanca. ¿Qué prevé el diseño?",
          options: [
            "Detener la simulación y explicar la respuesta",
            "Una pista prevista para reorientar sin detener",
            "Repetir el escenario desde el comienzo",
            "Cambiar de participantes en ese momento",
          ],
          correct: 1,
          explanation: "Las pistas reorientan el escenario sin cortar la experiencia.",
        },
        {
          prompt: "¿Para qué sirve el guion del paciente simulado?",
          options: [
            "Para que el actor improvise con libertad",
            "Para que el escenario sea consistente y comparable",
            "Para reemplazar la tabla de progresión",
            "Para entregárselo a los participantes antes",
          ],
          correct: 1,
          explanation: "Sin guion, cada actor inventa y el escenario cambia de una vez a otra.",
        },
        {
          prompt: "La IA propuso una dosis para el escenario. ¿Qué hacés?",
          options: [
            "La usás: la IA conoce las guías",
            "La verificás con las guías vigentes y con un colega",
            "La reemplazás por cualquier valor redondo",
            "La dejás para que los participantes la corrijan",
          ],
          correct: 1,
          explanation: "Todo dato clínico se revisa antes de usarlo.",
        },
      ],
    },

    // ───────────────────────── MÓDULO 3 ─────────────────────────
    {
      title: "Prebriefing y desarrollo del escenario",
      goal: "Planificar el prebriefing, conducir el escenario y cuidar la seguridad psicológica de los participantes durante toda la experiencia.",
      steps: [
        {
          kind: "lectura",
          title: "Preparar y conducir la experiencia",
          body: `Con el escenario diseñado, llegan dos etapas que se juegan en vivo: el **prebriefing**, que prepara a los participantes, y el **desarrollo del escenario**, que el facilitador conduce. Las dos tienen estándares propios en INACSL: el de prebriefing (preparación y orientación) y el de facilitación, ambos revisados en 2025.

## El prebriefing: preparación y orientación

El estándar distingue dos momentos:

- **Preparación**: los materiales que los participantes reciben antes (lecturas, videos, protocolos) para llegar con los conocimientos necesarios.
- **Orientación** (briefing): lo que se hace justo antes del escenario, en persona.

Una orientación completa incluye:

1. **Bienvenida y propósito**: qué se va a practicar y para qué, sin revelar el caso.
2. **Objetivos** del escenario.
3. **Reglas y confidencialidad**: lo que pasa en la simulación queda en la simulación.
4. **El contrato de ficción**: el facilitador reconoce que la simulación no es real y les pide a los participantes que actúen como si lo fuera. A cambio, se compromete a que el escenario sea lo más realista posible y a respetar su esfuerzo.
5. **Familiarización** con el espacio, el simulador y el equipamiento: qué puede hacer el maniquí y qué no, cómo se piden estudios, cómo se llama a otros.
6. **Roles**: quién actúa, quién observa y qué registra cada observador.
7. **Información del caso**: el pase o la situación inicial.

:::idea La suposición básica
Muchos centros de simulación comparten con los participantes una premisa explícita: creemos que todas las personas que participan son inteligentes, capaces, se preocupan por hacer las cosas bien y quieren mejorar. Decirlo en voz alta cambia el clima y prepara el terreno para el debriefing.
:::

## Seguridad psicológica

La **seguridad psicológica** es la convicción de que se puede hablar, preguntar o equivocarse sin ser humillado ni sancionado. Se construye antes, durante y después:

- **Antes**: con un prebriefing claro, sin sorpresas sobre las reglas.
- **Durante**: sin interrupciones que expongan a alguien, con pistas en lugar de correcciones públicas.
- **Después**: con un debriefing centrado en las decisiones, no en las personas.

:::atencion Simulación y evaluación sumativa
Si una simulación va a contar para la nota, hay que decirlo desde el prebriefing. Mezclar sin aviso una instancia formativa con una calificación destruye la confianza y la seguridad psicológica del grupo.
:::

## Conducir el escenario

Durante el escenario, el facilitador:

- **Observa** el desempeño en relación con los objetivos, con la lista de cotejo a mano.
- **Ajusta la progresión** según lo previsto en la tabla de estados.
- **Introduce pistas** cuando el escenario se estanca o se desvía de los objetivos.
- **Decide el cierre**: cuando se cumplieron los objetivos o se agotó el tiempo previsto.
- **Coordina al equipo**: operador del simulador, paciente simulado y personal de apoyo.

Los **observadores** no son espectadores: registran con una guía de observación aspectos concretos (comunicación, secuencia de acciones, trabajo en equipo) que después aportan al debriefing.

## Dónde ayuda la IA

- **Redactar el guion del prebriefing**, que después adaptás a tu voz y a tu grupo.
- **Preparar la guía de observación** para los observadores, derivada de los objetivos.
- **Armar el material de preparación previa** con lecturas breves y preguntas de repaso.

:::pasos Compartir el guion del escenario con tu equipo
1. Pasá a un documento de Google el guion del prebriefing, la tabla de progresión y la guía de observación.
2. Compartí el documento con el equipo (operador, paciente simulado, cofacilitador) con permiso de **comentarista** o de **editor**.
3. Pediles que propongan cambios con el **modo Sugerencias**, desde el selector de modo de edición de la esquina superior derecha: así ves cada propuesta y decidís.
4. Resolvé las sugerencias antes de la prueba piloto.
5. El día de la simulación, imprimí la tabla de progresión y la guía de observación para tenerlas a mano.

Si no lo encontrás:
- [Guía oficial: sugerir cambios en Documentos de Google](${DOCS_SUGERIR})
- [Estándar de prebriefing en castellano](${INACSL_ES}) (apartado «Prebriefing: preparación y briefing», versión 2021)
- Pedile a la IA: «¿Dónde está la opción X en la versión actual de Documentos de Google?». Si la respuesta no coincide con lo que ves, la guía oficial manda.
:::`,
        },
        {
          kind: "esquema",
          title: "Preparación, orientación y escenario",
          intro: "Lo que pasa antes del escenario decide cómo se vive.",
          diagram: {
            type: "proceso",
            steps: [
              { title: "Preparación", text: "Materiales previos para llegar con lo necesario." },
              { title: "Orientación", text: "Propósito, reglas y contrato de ficción." },
              { title: "Familiarización", text: "Espacio, simulador, equipamiento y roles." },
              { title: "Escenario", text: "Observación, progresión, pistas y cierre." },
            ],
          },
        },
        {
          kind: "audiovisual",
          format: "video",
          title: "Video: el contrato de ficción y la conducción del escenario",
          minutes: 5,
          script: [
            "Apertura: el prebriefing y el desarrollo del escenario como etapas que se juegan en vivo.",
            "Preparación y orientación según el estándar de prebriefing.",
            "El contrato de ficción y la suposición básica.",
            "La seguridad psicológica antes, durante y después del escenario.",
            "Qué hace el facilitador durante el escenario: observar, ajustar, dar pistas y cerrar.",
            "El rol activo de los observadores y la IA para preparar guiones y guías.",
          ],
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Los estándares de prebriefing y facilitación.",
          items: [
            {
              title: "Estándar de buenas prácticas: prebriefing, preparación y briefing (2021)",
              url: "https://doi.org/10.1016/j.ecns.2021.08.008",
              source: "Clinical Simulation in Nursing",
              kind: "guía",
              note: "Criterios para preparar a los participantes y orientarlos antes del escenario. De acceso abierto.",
              lang: "en",
            },
            {
              title: "Estándar de prebriefing revisado (2025)",
              url: "https://doi.org/10.1016/j.ecns.2025.101777",
              source: "Clinical Simulation in Nursing",
              kind: "guía",
              note: "Versión revisada del estándar, con terminología actualizada para la preparación y la orientación.",
              lang: "en",
            },
          ],
        },
        {
          kind: "practica",
          title: "El prebriefing y la conducción de tu escenario",
          intro: "Tercera pieza del entregable: la guía de prebriefing y el plan de conducción del escenario.",
          steps: [
            "Definí el material de preparación previa que van a recibir los participantes.",
            "Escribí el guion de la orientación con sus siete partes.",
            "Prepará la guía de observación para los observadores.",
            "Planificá la conducción: cuándo das cada pista y cómo decidís el cierre.",
            "Revisá el guion con tu equipo y ajustalo después de la prueba piloto.",
          ],
          prompt: `Estoy preparando el prebriefing de un escenario de simulación sobre [tema] para [destinatarios].
Objetivos: [objetivos].
Recursos: [simulador, paciente simulado, espacio].
1. Escribí un guion de orientación con estas partes: bienvenida y propósito, objetivos, reglas y confidencialidad, contrato de ficción, familiarización, roles e información inicial del caso.
2. Usá un tono cálido y claro, sin revelar el desarrollo del caso.
3. Proponé una guía de observación con tres aspectos concretos para los observadores.`,
          checklist: [
            "La preparación previa es breve y está alineada con los objetivos.",
            "La orientación incluye el contrato de ficción y la familiarización.",
            "Se aclara si la simulación es formativa o cuenta para la nota.",
            "Los observadores tienen una guía con aspectos concretos.",
            "El plan de conducción indica cuándo dar pistas y cómo cerrar.",
          ],
          entrega: {
            title: "El prebriefing y la conducción de tu escenario",
            ask: "Presentá el material de preparación previa, el guion de la orientación (con contrato de ficción, familiarización y roles), la guía de observación y el plan de conducción del escenario. Explicá qué decisiones tomaste para cuidar la seguridad psicológica del grupo.",
            maxWords: 700,
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Qué dos momentos distingue el estándar de prebriefing?", back: "La preparación previa y la orientación justo antes del escenario." },
            { front: "¿Qué es el contrato de ficción?", back: "El acuerdo por el que los participantes actúan como si fuera real y el facilitador se compromete con el realismo y el respeto." },
            { front: "¿Qué es la seguridad psicológica?", back: "La convicción de que se puede hablar o equivocarse sin ser humillado ni sancionado." },
            { front: "¿Qué hace el facilitador durante el escenario?", back: "Observa, ajusta la progresión, introduce pistas, decide el cierre y coordina al equipo." },
            { front: "¿Qué hacen los observadores?", back: "Registran con una guía aspectos concretos que después aportan al debriefing." },
          ],
        },
      ],
      bibliografia: [
        "McDermott, D. S., Ludlow, J., Horsley, E., & Meakim, C. (2021). Healthcare Simulation Standards of Best Practice: Prebriefing: Preparation and briefing. *Clinical Simulation in Nursing, 58*, 9–13. [https://doi.org/10.1016/j.ecns.2021.08.008](https://doi.org/10.1016/j.ecns.2021.08.008)",
        "Comisión de Certificación FLASIC. (2024). Consenso latinoamericano sobre competencias de los educadores en simulación. *Revista Latinoamericana de Simulación Clínica, 6*(3), 110–118. [https://doi.org/10.35366/118837](https://doi.org/10.35366/118837)",
      ],
      quiz: [
        {
          prompt: "¿Qué incluye la preparación previa del prebriefing?",
          options: [
            "El desarrollo completo del caso, para que no haya sorpresas",
            "Materiales para llegar con los conocimientos necesarios",
            "La lista de cotejo con la que se los va a evaluar",
            "El debriefing anticipado del escenario",
          ],
          correct: 1,
          explanation: "La preparación da los conocimientos necesarios sin revelar el caso.",
        },
        {
          prompt: "¿Qué es el contrato de ficción?",
          options: [
            "Un documento legal que firman los participantes",
            "El acuerdo de actuar como si fuera real, con compromiso de respeto",
            "La promesa de que nadie va a equivocarse",
            "El guion que sigue el paciente simulado",
          ],
          correct: 1,
          explanation: "Reconoce los límites de la simulación y pide compromiso de ambas partes.",
        },
        {
          prompt: "La simulación va a contar para la nota. ¿Cuándo se avisa?",
          options: ["En el prebriefing", "Durante el escenario", "En el debriefing", "Al publicar las notas"],
          correct: 0,
          explanation: "Avisarlo desde el inicio protege la confianza y la seguridad psicológica.",
        },
        {
          prompt: "Un participante se equivoca en una acción. ¿Qué hace el facilitador durante el escenario?",
          options: [
            "Detiene todo y lo corrige delante del grupo",
            "Sigue la progresión prevista o da una pista",
            "Le pide que salga y entre otra persona",
            "Termina el escenario de inmediato",
          ],
          correct: 1,
          explanation: "El error se trabaja en el debriefing: durante el escenario se usan la progresión y las pistas.",
        },
        {
          prompt: "¿Para qué sirve la familiarización con el simulador?",
          options: [
            "Para que sepan qué puede hacer el maniquí y cómo pedir ayuda",
            "Para revelar los cambios que va a tener el caso",
            "Para evaluar los conocimientos previos",
            "Para reemplazar la preparación previa",
          ],
          correct: 0,
          explanation: "Evita que el desconocimiento del equipo interfiera con el aprendizaje.",
        },
      ],
    },

    // ───────────────────────── MÓDULO 4 ─────────────────────────
    {
      title: "Debriefing y evaluación",
      goal: "Conducir un debriefing estructurado con un modelo reconocido y evaluar tanto el desempeño de los participantes como la propia simulación.",
      steps: [
        {
          kind: "lectura",
          title: "Donde ocurre el aprendizaje",
          body: `El **debriefing** es la conversación guiada que sigue al escenario. Es la etapa en la que la experiencia se convierte en aprendizaje: los participantes revisan lo que hicieron, entienden por qué lo hicieron y piensan qué harían distinto. El estándar de INACSL sobre el proceso de debriefing, publicado en 2021 y revisado en 2025, lo define como una etapa planificada, conducida por alguien formado y basada en un marco teórico.

## La estructura en fases

Casi todos los modelos de debriefing comparten tres fases:

1. **Reacciones**: los participantes expresan cómo se sintieron. Permite descargar la tensión del escenario antes de analizar.
2. **Análisis**: se revisan las decisiones y acciones en relación con los objetivos. Es la fase más larga.
3. **Resumen**: se identifican los aprendizajes centrales y cómo se van a llevar a la práctica.

Muchos modelos agregan, después de las reacciones, una **descripción** breve de lo que pasó para que todos partan de la misma base.

## El modelo PEARLS

El modelo **PEARLS**, propuesto por **Walter Eppich** y **Adam Cheng**, es uno de los más usados porque integra distintas estrategias en una sola estructura. En la fase de análisis, el facilitador elige según la situación:

| Estrategia | Cuándo conviene | Ejemplo |
|---|---|---|
| Autoevaluación del participante | Poco tiempo, muchos temas | «¿Qué salió bien y qué cambiarían?» (más/menos) |
| Discusión focalizada | Entender el razonamiento detrás de una decisión | Indagación con buen juicio |
| Información directiva | Un error de conocimiento o de técnica | Enseñanza breve y precisa |

## Indagar con buen juicio

La psicóloga **Jenny Rudolph** y su equipo describieron el **debriefing con buen juicio**: el facilitador combina una **observación** concreta, su **punto de vista** honesto y una **pregunta** genuina por el razonamiento del participante. Se lo suele llamar **defensa e indagación**:

:::ejemplo Defensa e indagación
«Vi que la medicación se administró recién a los ocho minutos (**observación**). Me preocupó, porque en un paciente así cada minuto cuenta (**punto de vista**). ¿Qué estaba pasando en el equipo en ese momento? (**pregunta**)».
:::

La pregunta no es retórica: busca comprender el marco mental que llevó a la acción. Cambiar ese marco es lo que cambia la práctica.

## Debriefing sin facilitador

Una revisión integradora de 2024 analizó los debriefings **autoconducidos**, en los que los participantes se guían con una estructura escrita, sin facilitador presente. Encontró que pueden ser una alternativa cuando faltan facilitadores formados, siempre que haya una guía clara y objetivos bien definidos.

## Evaluar el desempeño

La evaluación en simulación puede ser **formativa** (para orientar), **sumativa** (para calificar) o de **alto impacto** (para certificar o decidir). Cada una pide instrumentos distintos:

- **Listas de cotejo** de acciones observables, derivadas de los objetivos.
- **Escalas globales** de desempeño, para aspectos como el trabajo en equipo o la comunicación.
- **Varios observadores formados** cuando la evaluación tiene consecuencias.

La pirámide propuesta por **George Miller** ayuda a ubicar la simulación: evalúa el nivel del **«demuestra cómo»** (desempeño en un entorno controlado), entre el «sabe cómo» de un examen escrito y el «hace» de la práctica real.

## Evaluar la propia simulación

Los participantes también evalúan la experiencia: claridad del prebriefing, realismo, utilidad del debriefing, clima. Esa información vuelve al diseño de la próxima versión del escenario.

:::atencion Debriefing y datos
No grabes ni compartas videos de una simulación sin consentimiento explícito de los participantes, y no subas grabaciones, nombres ni evaluaciones individuales a herramientas de IA.
:::

## Dónde ayuda la IA

- **Preparar preguntas** de debriefing para cada fase, derivadas de los objetivos.
- **Ensayar defensa e indagación**: le describís una situación y te devuelve formulaciones posibles.
- **Armar el formulario** de evaluación de la experiencia.

:::pasos Un formulario para evaluar la experiencia
1. Entrá en **Formularios de Google** (forms.google.com) y creá un **formulario en blanco**.
2. Agregá preguntas con escala lineal sobre la claridad del prebriefing, el realismo, la utilidad del debriefing y el clima del grupo.
3. Sumá una pregunta abierta: «¿Qué cambiarías del escenario?».
4. Desde **Enviar**, copiá el enlace y compartilo con los participantes al terminar el debriefing.
5. Revisá las respuestas en la pestaña **Respuestas** y anotá los ajustes para la próxima versión.

Si no lo encontrás:
- [Guía oficial: cómo usar Formularios de Google](${FORMS_AYUDA})
- [Estándar de debriefing en castellano](${INACSL_ES}) (apartado «El proceso de debriefing», versión 2021)
- Pedile a la IA: «¿Dónde está la opción X en la versión actual de Formularios de Google?». Si la respuesta no coincide con lo que ves, la guía oficial manda.
:::`,
        },
        {
          kind: "esquema",
          title: "Las fases del debriefing",
          intro: "Una estructura común a casi todos los modelos.",
          diagram: {
            type: "proceso",
            steps: [
              { title: "Reacciones", text: "Cómo se sintieron: descargar la tensión." },
              { title: "Descripción", text: "Qué pasó: una base común para todos." },
              { title: "Análisis", text: "Por qué: decisiones y acciones frente a los objetivos." },
              { title: "Resumen", text: "Qué se llevan: aprendizajes para la práctica." },
            ],
          },
        },
        {
          kind: "audiovisual",
          format: "podcast",
          title: "Podcast: el arte de la conversación después del escenario",
          minutes: 5,
          script: [
            "Apertura: por qué el debriefing es donde la experiencia se convierte en aprendizaje.",
            "Las fases comunes: reacciones, descripción, análisis y resumen.",
            "El modelo PEARLS y sus tres estrategias para la fase de análisis.",
            "El debriefing con buen juicio: defensa e indagación con un ejemplo.",
            "Evaluar el desempeño y la pirámide de Miller.",
            "Evaluar la propia simulación y volver al diseño.",
          ],
        },
        {
          kind: "infografia",
          title: "Mapa del módulo",
          intro: "Del debriefing a la mejora del escenario.",
          map: {
            center: "Debriefing y evaluación",
            branches: [
              { title: "Fases", items: ["Reacciones", "Descripción", "Análisis", "Resumen"] },
              { title: "Estrategias", items: ["Autoevaluación (más/menos)", "Discusión focalizada", "Información directiva"] },
              { title: "Buen juicio", items: ["Observación concreta", "Punto de vista honesto", "Pregunta genuina"] },
              { title: "Evaluación", items: ["Lista de cotejo y escalas", "Nivel «demuestra cómo»", "Opinión de los participantes"] },
            ],
          },
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "El estándar de debriefing y la investigación reciente.",
          items: [
            {
              title: "Estándar de buenas prácticas: el proceso de debriefing (2021)",
              url: "https://doi.org/10.1016/j.ecns.2021.08.011",
              source: "Clinical Simulation in Nursing",
              kind: "guía",
              note: "Criterios para planificar y conducir el debriefing. De acceso abierto.",
              lang: "en",
            },
            {
              title: "Estándar de debriefing revisado (2025)",
              url: "https://doi.org/10.1016/j.ecns.2025.101775",
              source: "Clinical Simulation in Nursing",
              kind: "guía",
              note: "Versión revisada del estándar de debriefing.",
              lang: "en",
            },
            {
              title: "Debriefings autoconducidos en grupo: revisión integradora (2024)",
              url: "https://doi.org/10.1186/s41077-023-00274-z",
              source: "Advances in Simulation",
              kind: "investigación",
              note: "Analiza cuándo funcionan los debriefings guiados por los propios participantes. De acceso abierto.",
              lang: "en",
            },
          ],
        },
        {
          kind: "practica",
          title: "El debriefing y la evaluación de tu escenario",
          intro: "Cuarta pieza del entregable: la guía de debriefing, el instrumento de evaluación y el plan de mejora.",
          steps: [
            "Escribí la guía de debriefing con sus fases y dos o tres preguntas por fase.",
            "Prepará tres formulaciones de defensa e indagación para situaciones probables del escenario.",
            "Definí el tipo de evaluación (formativa o sumativa) y el instrumento de desempeño.",
            "Armá el formulario para que los participantes evalúen la experiencia.",
            "Describí cómo vas a usar esa información para mejorar el escenario.",
          ],
          prompt: `Estoy preparando el debriefing de un escenario de simulación sobre [tema].
Objetivos: [objetivos].
Situaciones probables en el escenario: [errores o decisiones que esperás ver].
1. Proponé una guía de debriefing con las fases de reacciones, descripción, análisis y resumen, con dos o tres preguntas por fase.
2. Para cada situación, escribí una formulación de defensa e indagación: observación concreta, punto de vista y pregunta genuina.
3. Indicá en qué casos convendría la información directiva en lugar de la indagación.`,
          checklist: [
            "La guía de debriefing tiene las cuatro fases.",
            "Las preguntas de análisis están ligadas a los objetivos.",
            "Las formulaciones de indagación tienen observación, punto de vista y pregunta.",
            "El instrumento de evaluación corresponde al tipo de evaluación elegido.",
            "Hay un formulario de opinión y un plan para usar sus resultados.",
          ],
          entrega: {
            title: "El debriefing y la evaluación de tu escenario",
            ask: "Presentá la guía de debriefing (fases y preguntas), tres formulaciones de defensa e indagación, el instrumento de evaluación del desempeño con su tipo de evaluación y el formulario de opinión de los participantes, con cómo vas a usar sus resultados para mejorar el escenario.",
            maxWords: 700,
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Cuáles son las fases comunes del debriefing?", back: "Reacciones, descripción, análisis y resumen." },
            { front: "¿Qué tres estrategias integra el modelo PEARLS para el análisis?", back: "Autoevaluación del participante, discusión focalizada e información directiva." },
            { front: "¿Qué tres partes tiene una intervención de defensa e indagación?", back: "Una observación concreta, un punto de vista honesto y una pregunta genuina." },
            { front: "¿En qué nivel de la pirámide de Miller se ubica la simulación?", back: "En el «demuestra cómo»: desempeño en un entorno controlado." },
            { front: "¿Para qué sirve la opinión de los participantes sobre la simulación?", back: "Para mejorar el diseño de la próxima versión del escenario." },
          ],
        },
      ],
      bibliografia: [
        "INACSL Standards Committee, Decker, S., Alinier, G., Crawford, S. B., Gordon, R. M., Jenkins, D., & Wilson, C. (2021). Healthcare Simulation Standards of Best Practice: The debriefing process. *Clinical Simulation in Nursing, 58*, 27–32. [https://doi.org/10.1016/j.ecns.2021.08.011](https://doi.org/10.1016/j.ecns.2021.08.011)",
        "Kumar, P., & Somerville, S. (2024). Exploring in-person self-led debriefings for groups of learners in simulation-based education: An integrative review. *Advances in Simulation, 9*, 5. [https://doi.org/10.1186/s41077-023-00274-z](https://doi.org/10.1186/s41077-023-00274-z)",
      ],
      quiz: [
        {
          prompt: "¿Para qué sirve la fase de reacciones al comienzo del debriefing?",
          options: [
            "Para calificar el desempeño de cada participante",
            "Para descargar la tensión antes de analizar",
            "Para explicar la respuesta correcta del caso",
            "Para repetir el escenario desde el comienzo",
          ],
          correct: 1,
          explanation: "Expresar cómo se sintieron prepara a los participantes para el análisis.",
        },
        {
          prompt: "Queda poco tiempo y hay muchos temas. ¿Qué estrategia de PEARLS conviene?",
          options: [
            "La autoevaluación del participante",
            "La discusión focalizada en un solo punto",
            "Una clase completa sobre el tema",
            "Suspender el debriefing para otro día",
          ],
          correct: 0,
          explanation: "La autoevaluación (más/menos) permite recorrer muchos temas en poco tiempo.",
        },
        {
          prompt: "¿Cuál de estas intervenciones es de defensa e indagación?",
          options: [
            "«¿Por qué no le diste la medicación a tiempo?»",
            "«Eso estuvo mal: la medicación va primero.»",
            "«Vi que la medicación llegó a los ocho minutos. Me preocupó. ¿Qué estaba pasando?»",
            "«¿Alguien quiere decir algo sobre la medicación?»",
          ],
          correct: 2,
          explanation: "Combina observación, punto de vista y una pregunta genuina por el razonamiento.",
        },
        {
          prompt: "Un participante usa una técnica incorrecta por falta de conocimiento. ¿Qué estrategia conviene?",
          options: [
            "Indagar largamente su marco mental",
            "Información directiva breve y precisa",
            "No mencionarlo para cuidar el clima",
            "Pedirle al grupo que vote si estuvo bien",
          ],
          correct: 1,
          explanation: "Ante una falta de conocimiento, la enseñanza directa es lo más eficaz.",
        },
        {
          prompt: "Según la pirámide de Miller, ¿qué evalúa la simulación?",
          options: ["El «sabe»", "El «sabe cómo»", "El «demuestra cómo»", "El «hace» en la práctica real"],
          correct: 2,
          explanation: "La simulación muestra el desempeño en un entorno controlado.",
        },
      ],
    },
  ],
  deliverable: {
    title: "Escenario de simulación completo, con guía de briefing y de debriefing",
    description: "Un escenario de simulación clínica listo para usar en tu materia o servicio, fundamentado en la teoría y en los estándares internacionales, con su prebriefing, su plan de conducción, su debriefing y su evaluación.",
    steps: [
      "La fundamentación teórica y la modalidad elegida (módulo 1).",
      "El diseño del escenario con tabla de progresión, guion y lista de cotejo revisados (módulo 2).",
      "La guía de prebriefing y el plan de conducción del escenario (módulo 3).",
      "La guía de debriefing, el instrumento de evaluación y el plan de mejora (módulo 4).",
      "Un texto de integración que explique la coherencia del escenario.",
    ],
    criteria: [
      "La propuesta se fundamenta en la teoría y en al menos un estándar internacional.",
      "El diseño sigue los pasos del estándar, con objetivos medibles y progresión prevista.",
      "El prebriefing incluye contrato de ficción y cuida la seguridad psicológica.",
      "El debriefing sigue un modelo reconocido y está ligado a los objetivos.",
      "Todo dato clínico fue verificado y no se usaron datos de pacientes ni participantes con herramientas de IA.",
    ],
    integracion: {
      ask: "Explicá la coherencia de tu escenario: cómo se conectan la necesidad y los objetivos con el caso, el prebriefing, el debriefing y la evaluación, qué estándares internacionales lo respaldan y qué vas a revisar después de usarlo por primera vez.",
      maxWords: 300,
    },
  },
  final: [
    {
      prompt: "¿Qué etapa de la simulación es considerada su núcleo formativo?",
      options: ["La ambientación", "El debriefing", "La compra del simulador", "La inscripción de los participantes"],
      correct: 1,
      explanation: "En el debriefing la experiencia se convierte en aprendizaje.",
    },
    {
      prompt: "¿Qué teoría describe el aprendizaje en cuatro momentos, de la experiencia a la experimentación activa?",
      options: ["La pirámide de Miller", "El ciclo de aprendizaje experiencial de Kolb", "El modelo PEARLS", "La taxonomía de Bloom"],
      correct: 1,
      explanation: "Experiencia, reflexión, conceptualización y experimentación activa.",
    },
    {
      prompt: "¿Qué organización publica los estándares de buenas prácticas en simulación sanitaria?",
      options: ["INACSL", "FLASIC", "OMS", "UNESCO"],
      correct: 0,
      explanation: "INACSL publicó los estándares en 2021 y revisó varios en 2025.",
    },
    {
      prompt: "¿Qué organización impulsa la certificación de educadores en simulación en América Latina?",
      options: ["ASPiH", "FLASIC", "SSH", "AHRQ"],
      correct: 1,
      explanation: "FLASIC, la federación latinoamericana, impulsa la certificación en la región.",
    },
    {
      prompt: "Según el estándar de diseño, ¿qué viene antes de escribir el caso clínico?",
      options: [
        "El análisis de necesidades y los objetivos medibles",
        "La compra del equipamiento",
        "El debriefing del escenario",
        "La evaluación de los participantes",
      ],
      correct: 0,
      explanation: "El caso se construye a partir de la necesidad y los objetivos.",
    },
    {
      prompt: "¿Qué elemento del diseño muestra cómo cambia el paciente según lo que hacen los participantes?",
      options: ["La lista de cotejo", "La tabla de progresión", "El contrato de ficción", "La guía de observación"],
      correct: 1,
      explanation: "La tabla de estados prevé la evolución del caso.",
    },
    {
      prompt: "¿Qué se acuerda en el contrato de ficción?",
      options: [
        "Que nadie va a cometer errores",
        "Actuar como si fuera real, con compromiso de realismo y respeto",
        "Que la simulación siempre cuenta para la nota",
        "Que el caso se revela antes de empezar",
      ],
      correct: 1,
      explanation: "Es un acuerdo de doble compromiso entre participantes y facilitador.",
    },
    {
      prompt: "¿Qué tres elementos combina el debriefing con buen juicio?",
      options: [
        "Nota, comentario y corrección",
        "Observación, punto de vista y pregunta genuina",
        "Resumen, crítica y repetición",
        "Video, lista de cotejo y calificación",
      ],
      correct: 1,
      explanation: "Es la estructura de defensa e indagación.",
    },
    {
      prompt: "¿Qué hacés con los valores clínicos que propone la IA para un escenario?",
      options: [
        "Los usás tal cual",
        "Los verificás con guías vigentes y con un profesional",
        "Los dejás para que los corrijan los participantes",
        "Los redondeás para simplificar",
      ],
      correct: 1,
      explanation: "La IA puede producir datos clínicos incorrectos.",
    },
    {
      prompt: "¿Qué nivel de la pirámide de Miller evalúa la simulación?",
      options: ["Sabe", "Sabe cómo", "Demuestra cómo", "Hace"],
      correct: 2,
      explanation: "Desempeño en un entorno controlado, entre el examen escrito y la práctica real.",
    },
  ],
};

export default curso;
