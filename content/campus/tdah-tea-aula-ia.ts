import type { CourseContent } from "./types";

const DSM = "https://doi.org/10.1176/appi.books.9780890425787";
const PELLICANO = "https://doi.org/10.1111/jcpp.13534";
const HUME = "https://doi.org/10.1007/s10803-020-04844-2";
const HUME_PMC = "https://pmc.ncbi.nlm.nih.gov/articles/PMC8510990/";
const ALDABBAGH = "https://doi.org/10.1007/s10864-022-09491-4";
const LOVETT = "https://doi.org/10.1016/j.jaac.2020.07.891";
const ISO_CLARO = "https://www.iso.org/standard/78907.html";
const UDL = "https://udlguidelines.cast.org/";
const ARASAAC = "https://arasaac.org";
const GOBLIN = "https://goblin.tools";
const CLAUDE_PROYECTOS = "https://support.claude.com/en/articles/9517075-what-are-projects";
const GEMINI_AYUDA = "https://support.google.com/gemini?hl=es-419";
const GEMINI_CANVAS = "https://support.google.com/gemini/answer/16047321?hl=es-419";
const FORMS_AYUDA = "https://support.google.com/docs/answer/6281888?hl=es-419";
const LECTOR_INMERSIVO = "https://support.microsoft.com/es-ES/Education/use-immersive-reader-in-microsoft-edge";

const curso: CourseContent = {
  slug: "tdah-tea-aula-ia",
  welcome:
    "En casi todas las aulas hay estudiantes con TDAH o dentro del espectro autista, con o sin diagnóstico. Lo que más los ayuda no es un material especial que llega tarde, sino clases que anticipan, ordenan, dan consignas claras y cuidan el entorno. Ese trabajo lleva tiempo y es ahí donde la IA puede ser una aliada del docente: para armar en minutos una agenda visual, una historia social, una consigna dividida en pasos o una tarjeta de pausa. En este curso vas a comprender cómo se presentan el TDAH y el TEA en el aula, aprender las estrategias con mejor respaldo de la investigación y producir con IA los materiales de un plan de apoyos para un caso de tu aula, sin exponer nunca los datos de un estudiante.",
  outcomes: [
    "Reconocer cómo se presentan el TDAH y el TEA en el aula y qué barreras de la clase les afectan más.",
    "Elegir estrategias con respaldo de la investigación: apoyos visuales, anticipación, división de tareas y refuerzo positivo.",
    "Usar la IA para producir agendas visuales, historias sociales, consignas adaptadas y tarjetas de autorregulación.",
    "Cuidar los datos sensibles y trabajar siempre con descripciones anonimizadas.",
    "Armar un plan de apoyos con familias y equipos, con seguimiento simple y revisión periódica.",
  ],
  herramientas: [
    { name: "Claude", url: "https://claude.ai", note: "Para analizar barreras, redactar historias sociales y adaptar consignas. Proyectos con instrucciones guardadas. Plan gratuito con límite diario." },
    { name: "Gemini", url: "https://gemini.google.com", note: "Alternativa gratuita con cuenta de Google. Canvas para armar materiales de una página." },
    { name: "ARASAAC", url: ARASAAC, note: "Pictogramas gratuitos para agendas y apoyos visuales, del Gobierno de Aragón. Licencia de uso no comercial." },
    { name: "Goblin Tools", url: GOBLIN, note: "Divide una tarea en pasos chicos y estima tiempos. Gratis en la web, sin cuenta." },
    { name: "Formularios de Google", url: "https://forms.google.com", note: "Para un registro de seguimiento simple, sin datos sensibles." },
  ],
  primerosPasos: `:::pasos Preparar las herramientas y el caso
1. Entrá a **Claude** o **Gemini** con tu cuenta y comprobá que podés iniciar una conversación nueva.
2. Abrí **ARASAAC** en el navegador, buscá un pictograma (por ejemplo, «leer») y fijate que podés descargarlo.
3. Abrí **Goblin Tools**, elegí la herramienta para dividir tareas y probá con una tarea cualquiera (por ejemplo, «preparar la mochila»).
4. Pensá en **un caso de tu aula** (o un caso típico que conozcas) de un estudiante con TDAH o dentro del espectro autista. Describilo en dos o tres líneas **sin nombre, curso exacto ni diagnóstico textual**: solo lo que pasa en clase.
5. Creá un documento llamado «Plan de apoyos» y pegá ahí esa descripción anonimizada. Todo el curso gira alrededor de ese caso.

Si no lo encontrás:
- [Guía oficial de Gemini](${GEMINI_AYUDA})
- [Guía oficial de Claude: proyectos](${CLAUDE_PROYECTOS}) (en inglés)
:::`,
  modules: [
    // ───────────────────────── MÓDULO 1 ─────────────────────────
    {
      title: "Comprender el TDAH y el TEA en el aula",
      goal: "Reconocer cómo se presentan el TDAH y el TEA en clase, mirar las barreras del entorno en lugar del déficit y saber qué le toca al docente y qué no.",
      steps: [
        {
          kind: "lectura",
          title: "Dos formas distintas de funcionar, muchas formas de presentarse",
          body: `El trastorno por déficit de atención con hiperactividad (**TDAH**) y el trastorno del espectro autista (**TEA**) son condiciones del neurodesarrollo: forman parte de cómo funciona la persona desde la infancia y la acompañan a lo largo de la vida. Los describe el manual de diagnóstico de la Asociación Americana de Psiquiatría (APA, 2022), pero el diagnóstico lo hacen profesionales de la salud, nunca el docente.

## El TDAH en el aula

Se caracteriza por dificultades persistentes de **atención**, de **hiperactividad e impulsividad**, o de ambas, que interfieren en la vida diaria. En clase puede verse como:

- Perder el hilo de una consigna larga o de una explicación oral.
- Empezar tareas y no terminarlas, olvidar materiales o entregas.
- Moverse mucho, levantarse, interrumpir o responder antes de que termine la pregunta.
- Mucha dificultad para organizarse, calcular el tiempo y planificar.

No todos los estudiantes con TDAH son inquietos: hay quienes se ven tranquilos pero «desconectados», algo que suele pasar desapercibido, sobre todo en chicas.

## El TEA en el aula

Se caracteriza por diferencias en la **comunicación y la interacción social** y por **intereses, conductas o rutinas restringidos o repetitivos**, que muchas veces incluyen una **sensibilidad sensorial** distinta (a ruidos, luces, texturas). En clase puede verse como:

- Dificultad para entender ironías, dobles sentidos o consignas implícitas.
- Malestar intenso frente a cambios de rutina no anticipados.
- Sobrecarga en ambientes ruidosos o con mucho movimiento.
- Intereses muy profundos en temas específicos, que pueden ser una gran puerta de entrada al aprendizaje.

Se habla de **espectro** porque las presentaciones son muy diversas: hay estudiantes que hablan con fluidez y otros que se comunican de otras maneras, con muy distintas necesidades de apoyo. Además, TDAH y TEA aparecen juntos con frecuencia.

:::idea Mirar las barreras, no solo el diagnóstico
La perspectiva de la neurodiversidad propone dejar de ver estas condiciones solo como déficits y mirar también el contexto: qué del aula facilita y qué obstaculiza (Pellicano y den Houting, 2022). Para el docente, la pregunta útil no es «¿qué tiene?» sino «¿qué barreras de mi clase le impiden aprender y participar?».
:::

## Qué funciona según la investigación

- En autismo, una revisión de casi mil estudios identificó **28 prácticas con evidencia**, entre ellas los apoyos visuales, las narrativas sociales, el análisis de tareas (dividirlas en pasos), las intervenciones sobre el antes de una situación difícil y el refuerzo positivo (Hume et al., 2021).
- En TDAH, las estrategias que el docente aplica en el aula (consignas claras, rutinas, devolución positiva inmediata, sistemas de seguimiento) reducen síntomas y problemas de conducta (Aldabbagh et al., 2022).
- En cambio, muchas **adecuaciones** aisladas, como dar más tiempo, tienen poco respaldo para el TDAH cuando se usan solas: conviene combinarlas con estrategias de enseñanza (Lovett y Nelson, 2021).

## Qué le toca al docente

| Le toca | No le toca |
|---|---|
| Observar y describir lo que pasa en clase | Diagnosticar o sugerir un diagnóstico |
| Ajustar la clase y los materiales | Recomendar medicación o tratamientos |
| Trabajar con el equipo de orientación, la familia y los profesionales | Decidir solo un plan de apoyos |
| Cuidar la información del estudiante | Compartir informes o diagnósticos |

En Argentina, la inclusión de estudiantes con discapacidad en la escuela común está respaldada por la Convención sobre los Derechos de las Personas con Discapacidad (con jerarquía constitucional) y por la Resolución 311/16 del Consejo Federal de Educación, que prevé un proyecto individual para la inclusión cuando hace falta. Muchos estudiantes con TDAH o TEA no tienen certificado ni proyecto individual y también necesitan una clase pensada para ellos.

## Dónde entra la IA

La IA es útil para **pensar la clase y producir materiales**, no para analizar al estudiante. Por eso, todo lo que le escribas tiene que estar **anonimizado** y sin el diagnóstico textual: describí la situación de aula, no a la persona.

:::atencion La IA no diagnostica ni reemplaza al equipo
Si una IA sugiere que un estudiante «podría tener» TDAH o TEA, no lo tomes como dato. Lo que observás en clase se conversa con el equipo de orientación y con la familia.
:::

:::pasos Analizar las barreras de una actividad con IA
1. Abrí **Claude** o **Gemini** y empezá una conversación nueva.
2. Describí una actividad habitual de tu clase, paso por paso: cómo empieza, qué consignas das, cuánto dura, cómo es el ambiente.
3. Pegá el pedido de la práctica de este módulo para que la IA señale posibles barreras para estudiantes con dificultades de atención, de comunicación o de sensibilidad sensorial.
4. Leé la respuesta con ojo crítico: quedate con las barreras que realmente ves en tu aula y descartá las genéricas.
5. Guardá el análisis en tu documento «Plan de apoyos».

Si no lo encontrás:
- [Guía oficial de Gemini](${GEMINI_AYUDA})
- [Guía oficial de Claude: proyectos](${CLAUDE_PROYECTOS}) (en inglés)
- Preguntale a la misma IA: «¿Cómo empiezo una conversación nueva?». Si no coincide con lo que ves, la guía oficial manda.
:::`,
        },
        {
          kind: "esquema",
          title: "Del diagnóstico a las barreras de la clase",
          intro: "La misma situación vista desde el déficit y desde las barreras del entorno.",
          diagram: {
            type: "comparacion",
            left: {
              title: "Mirada desde el déficit",
              items: ["«No presta atención»", "«No acepta los cambios»", "«Se porta mal en el recreo»", "El problema está en el estudiante"],
            },
            right: {
              title: "Mirada desde las barreras",
              items: ["La consigna oral es larga y sin apoyo escrito", "El cambio no se anticipó", "El patio es ruidoso y sin reglas claras", "La clase se puede ajustar"],
            },
          },
        },
        {
          kind: "audiovisual",
          format: "video",
          title: "Video: el TDAH y el TEA en el aula, sin mitos",
          minutes: 5,
          script: [
            "Bienvenida al curso: vas a armar con IA un plan de apoyos para un caso de tu aula. En la portada están las herramientas, cómo se aprueba y los módulos.",
            "Qué son el TDAH y el TEA: condiciones del neurodesarrollo, muy diversas, que con frecuencia aparecen juntas.",
            "Cómo se ven en clase: atención, organización e impulsividad en el TDAH, comunicación, rutinas y sensibilidad sensorial en el TEA.",
            "La mirada de la neurodiversidad: de qué tiene el estudiante a qué barreras tiene la clase.",
            "Qué dice la investigación: prácticas con evidencia en autismo, estrategias docentes en TDAH y el límite de las adecuaciones aisladas.",
            "Qué le toca al docente y qué no. Dónde entra la IA: para pensar la clase y producir materiales, siempre con datos anonimizados.",
          ],
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Las revisiones de investigación que sostienen el curso.",
          items: [
            {
              title: "Prácticas con evidencia para niñas, niños y jóvenes autistas",
              url: HUME_PMC,
              source: "Journal of Autism and Developmental Disorders",
              kind: "investigación",
              note: "La revisión que identificó 28 prácticas con evidencia, con su descripción. Texto completo gratuito.",
              lang: "en",
            },
            {
              title: "Intervenciones aplicadas por docentes en el aula",
              url: ALDABBAGH,
              source: "Journal of Behavioral Education",
              kind: "investigación",
              note: "Metaanálisis: las estrategias del docente reducen síntomas de TDAH y problemas de conducta.",
              lang: "en",
            },
            {
              title: "De la «ciencia normal» a la neurodiversidad",
              url: PELLICANO,
              source: "Journal of Child Psychology and Psychiatry",
              kind: "artículo",
              note: "Por qué mirar el contexto y las fortalezas, además de las dificultades.",
              lang: "en",
            },
            {
              title: "Adecuaciones para estudiantes con TDAH: qué dice la evidencia",
              url: LOVETT,
              source: "Journal of the American Academy of Child and Adolescent Psychiatry",
              kind: "investigación",
              note: "Revisión sistemática: las adecuaciones aisladas tienen poco respaldo si no se combinan con enseñanza.",
              lang: "en",
            },
          ],
        },
        {
          kind: "practica",
          title: "El mapa de barreras de tu caso",
          intro: "Primera parte del producto final: el caso anonimizado y las barreras de una actividad de tu clase que lo afectan.",
          steps: [
            "Revisá la descripción anonimizada de tu caso: que no tenga nombre, curso exacto ni diagnóstico textual.",
            "Describí paso por paso una actividad habitual de tu clase en la que ese estudiante suele tener dificultades.",
            "Usá el pedido de abajo para que la IA te ayude a identificar barreras de atención, comunicación, organización y entorno sensorial.",
            "Quedate con las tres a cinco barreras que realmente ves en tu aula y anotá también una fortaleza o interés del estudiante.",
            "Escribí qué información te falta y con quién la vas a conversar (equipo de orientación, familia, profesionales).",
          ],
          prompt: `Soy docente de [materia] en [nivel]. Te describo una actividad habitual de mi clase:
[describí cómo empieza, qué consignas doy, cuánto dura, el ambiente y cómo termina]
En el grupo hay un estudiante a quien le cuesta [describí lo que pasa en clase, sin nombre ni diagnóstico].
Identificá posibles barreras de esta actividad en cuatro aspectos: atención, comunicación y comprensión de consignas, organización y tiempo, entorno sensorial.
No diagnostiques ni supongas condiciones del estudiante. Hablá solo de la actividad y del entorno.
Para cada barrera, proponé un ajuste simple que yo pueda aplicar para todo el grupo.`,
          checklist: [
            "El caso no permite identificar al estudiante.",
            "Las barreras son de la actividad y del entorno, no del estudiante.",
            "Hay al menos una fortaleza o interés del estudiante.",
            "Está claro qué información falta y con quién la vas a conversar.",
          ],
          entrega: {
            title: "El mapa de barreras de tu caso",
            ask: "Presentá tu caso anonimizado y el mapa de barreras: la actividad que elegiste, las tres a cinco barreras que identificaste (de atención, comunicación, organización o entorno sensorial), un ajuste posible para cada una, una fortaleza o interés del estudiante y con quién vas a conversar para completar la información.",
            maxWords: 450,
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Qué tienen en común el TDAH y el TEA?", back: "Son condiciones del neurodesarrollo, muy diversas en cómo se presentan y con frecuencia aparecen juntas." },
            { front: "¿Por qué se habla de «espectro» autista?", back: "Porque las presentaciones y las necesidades de apoyo son muy diversas de una persona a otra." },
            { front: "¿Qué propone la mirada de la neurodiversidad para el docente?", back: "Preguntarse qué barreras de la clase impiden aprender y participar, no solo qué tiene el estudiante." },
            { front: "¿Qué dicen las investigaciones sobre las adecuaciones aisladas en TDAH?", back: "Que tienen poco respaldo si no se combinan con estrategias de enseñanza." },
            { front: "¿Para qué sirve la IA en este curso?", back: "Para pensar la clase y producir materiales, siempre con datos anonimizados. Nunca para diagnosticar." },
          ],
        },
      ],
      bibliografia: [
        `Aldabbagh, R., Glazebrook, C., Sayal, K., & Daley, D. (2022). Systematic review and meta-analysis of the effectiveness of teacher delivered interventions for externalizing behaviors. *Journal of Behavioral Education*. [${ALDABBAGH}](${ALDABBAGH})`,
        `American Psychiatric Association. (2022). *Diagnostic and statistical manual of mental disorders* (5.ª ed., texto revisado). [${DSM}](${DSM})`,
        `Hume, K., Steinbrenner, J. R., Odom, S. L., Morin, K. L., Nowell, S. W., Tomaszewski, B., Szendrey, S., McIntyre, N. S., Yücesoy-Özkan, S., & Savage, M. N. (2021). Evidence-based practices for children, youth, and young adults with autism: Third generation review. *Journal of Autism and Developmental Disorders, 51*(11), 4013-4032. [${HUME}](${HUME})`,
        `Lovett, B. J., & Nelson, J. M. (2021). Systematic review: Educational accommodations for children and adolescents with attention-deficit/hyperactivity disorder. *Journal of the American Academy of Child and Adolescent Psychiatry, 60*(4), 448-457. [${LOVETT}](${LOVETT})`,
        `Pellicano, E., & den Houting, J. (2022). Annual research review: Shifting from «normal science» to neurodiversity in autism science. *Journal of Child Psychology and Psychiatry, 63*(4), 381-396. [${PELLICANO}](${PELLICANO})`,
      ],
      quiz: [
        {
          prompt: "Una estudiante se ve tranquila pero pierde el hilo de las explicaciones y no termina las tareas. ¿Qué conviene tener en cuenta?",
          options: [
            "Que no puede tener dificultades de atención porque no es inquieta",
            "Que las dificultades de atención no siempre vienen con hiperactividad y conviene conversarlo con el equipo de orientación",
            "Que hay que decirle a la familia que tiene TDAH",
            "Que es falta de interés y se resuelve con una sanción",
          ],
          correct: 1,
          explanation: "La presentación con predominio de inatención suele pasar desapercibida. El docente observa y conversa, no diagnostica.",
        },
        {
          prompt: "¿Qué significa mirar desde las barreras y no desde el déficit?",
          options: [
            "Ignorar las dificultades del estudiante",
            "Preguntarse qué de la clase y del entorno obstaculiza el aprendizaje y se puede ajustar",
            "Pedir siempre un diagnóstico antes de actuar",
            "Bajar las exigencias para todo el grupo",
          ],
          correct: 1,
          explanation: "Las barreras están en la interacción con el entorno y muchas dependen de cómo se diseña la clase.",
        },
        {
          prompt: "Según la revisión de Hume y su equipo, ¿cuál de estas es una práctica con evidencia en autismo?",
          options: ["Los apoyos visuales", "Los castigos prolongados", "Evitar toda rutina", "Hablar más rápido para que se concentre"],
          correct: 0,
          explanation: "Los apoyos visuales están entre las 28 prácticas con evidencia identificadas.",
        },
        {
          prompt: "¿Qué encontró la revisión de Lovett y Nelson sobre las adecuaciones para estudiantes con TDAH?",
          options: [
            "Que más tiempo siempre mejora los resultados",
            "Que muchas adecuaciones aisladas tienen poco respaldo y conviene combinarlas con estrategias de enseñanza",
            "Que no hay que hacer ningún ajuste",
            "Que solo sirven con medicación",
          ],
          correct: 1,
          explanation: "La revisión sugiere no confiar solo en adecuaciones como el tiempo extra y combinarlas con enseñanza.",
        },
        {
          prompt: "¿Qué información de un estudiante es adecuado escribir en una IA de uso general?",
          options: [
            "Su nombre y su diagnóstico, para que la respuesta sea más precisa",
            "Una descripción de lo que pasa en clase, sin datos que lo identifiquen ni el diagnóstico textual",
            "Una foto del informe del equipo de orientación",
            "Su legajo completo",
          ],
          correct: 1,
          explanation: "El diagnóstico es un dato sensible. Se describe la situación de aula de forma anónima.",
        },
      ],
    },

    // ───────────────────────── MÓDULO 2 ─────────────────────────
    {
      title: "Anticipar y estructurar",
      goal: "Producir con IA y pictogramas una agenda visual y una historia social que anticipen la jornada y los cambios, con criterios para que sean respetuosas y útiles.",
      steps: [
        {
          kind: "lectura",
          title: "Que el estudiante sepa qué va a pasar",
          body: `La incertidumbre cansa a todos, pero para muchos estudiantes dentro del espectro autista es una fuente de angustia. Para muchos estudiantes con TDAH es lo que hace que se pierdan. **Anticipar y estructurar** es una de las formas más simples y con más respaldo de bajar esa carga (Hume et al., 2021). Tiene tres herramientas centrales.

## 1. La agenda visual

Una secuencia de imágenes o palabras que muestra qué se va a hacer y en qué orden: la jornada, la clase o una tarea.

- **Para quién:** sirve para todo el grupo y es indispensable para algunos estudiantes. Pegada en el pizarrón o en el banco, ayuda a todos.
- **Cómo:** de arriba hacia abajo o de izquierda a derecha, con pictogramas y una palabra debajo y una forma de marcar lo que ya pasó (tachar, dar vuelta, mover a «terminado»).
- **Nivel de detalle:** algunos estudiantes necesitan la jornada completa y otros solo «ahora» y «después».

:::dato Pictogramas gratuitos
ARASAAC, el Centro Aragonés para la Comunicación Aumentativa y Alternativa, ofrece miles de pictogramas gratuitos con licencia Creative Commons no comercial. Se puede usar en la escuela citando el origen. Son más claros y consistentes que las imágenes generadas con IA, que pueden tener detalles confusos.
:::

## 2. La historia social

Un texto breve, en primera persona, que describe una situación (una salida, un simulacro, un acto, la llegada de una docente nueva) y lo que va a pasar, para que el estudiante pueda anticiparla. En la investigación se llaman **narrativas sociales** y figuran entre las prácticas con evidencia.

Una buena historia social:

- **Describe más de lo que ordena:** cuenta qué pasa, quiénes están, qué se siente y propone lo que la persona puede hacer, sin un tono de reto.
- **Es positiva y concreta:** «Cuando suene la alarma, voy a caminar con mi grupo hasta el patio», no «No tengo que asustarme».
- **Es breve:** entre cinco y diez oraciones cortas, con un pictograma o imagen por oración si ayuda.
- **Es verdadera:** no promete lo que puede no pasar. Usa «a veces», «puede ser que».
- **Se arma con el estudiante y la familia** cuando es posible y se lee antes de la situación, no en el medio de una crisis.

:::ejemplo Una historia social para una salida
El jueves vamos a ir al museo con mi grado. Vamos a viajar en micro. El viaje dura media hora, más o menos. En el micro puedo llevar mis auriculares. En el museo puede haber mucha gente y ruido. Si necesito descansar, puedo decirle a la seño «necesito una pausa». Después del museo volvemos a la escuela en el mismo micro.
:::

## 3. El aviso de los cambios

Un cambio sin aviso es una de las situaciones más difíciles para muchos estudiantes autistas. Algunas estrategias:

- Anunciarlo lo antes posible y mostrarlo en la agenda con un símbolo de «cambio».
- Avisar los finales de actividad con tiempo: «faltan cinco minutos», con un temporizador visible.
- Usar transiciones con una señal fija (una canción, una imagen, una frase).

Para estudiantes con TDAH, la misma estructura ayuda a no perderse: saber cuántos pasos tiene la clase, cuánto falta y qué viene después.

:::idea La IA escribe, el docente decide
La IA puede redactar en un minuto la secuencia de la agenda y un primer borrador de la historia social. Lo que no sabe es cómo es tu escuela, qué palabras usa el estudiante y qué lo tranquiliza. Esa parte es tuya, de la familia y del propio estudiante.
:::

:::atencion Las imágenes de personas generadas con IA
Para agendas e historias sociales, preferí pictogramas o fotos reales del lugar (sin personas reconocibles). Las imágenes de personas generadas con IA pueden tener manos o gestos raros que confunden y no conviene usar fotos de estudiantes.
:::

:::pasos Armar una agenda visual con IA y pictogramas
1. En **Claude** o **Gemini**, pedí la secuencia de la jornada o de la clase en pasos cortos, con una palabra clara para cada paso (usá el pedido de la práctica).
2. Abrí **ARASAAC** y buscá un pictograma para cada palabra en el buscador de pictogramas.
3. Descargá cada pictograma (podés elegir el color de fondo o el tamaño antes de descargar).
4. Pegalos en orden en un documento o una presentación, con la palabra debajo y dejá un espacio para marcar lo que ya pasó.
5. Imprimilo o mostralo en pantalla. Al pie, citá el origen: «Pictogramas: Sergio Palao. Origen: ARASAAC. Licencia CC BY-NC-SA».

Si no lo encontrás:
- [Sitio oficial de ARASAAC](${ARASAAC})
- ARASAAC también tiene herramientas en línea para armar agendas y tableros: buscalas en la sección de recursos del sitio.
:::`,
        },
        {
          kind: "esquema",
          title: "Las tres herramientas para anticipar",
          intro: "Qué es cada una y cuándo conviene usarla.",
          diagram: {
            type: "proceso",
            steps: [
              { title: "Agenda visual", text: "Qué vamos a hacer y en qué orden. Para la jornada, la clase o una tarea." },
              { title: "Historia social", text: "Qué va a pasar en una situación nueva y qué puedo hacer. Se lee antes." },
              { title: "Aviso de cambios", text: "Anunciar lo antes posible, mostrarlo en la agenda y avisar los finales." },
              { title: "Revisión", text: "Ajustar con lo que dicen el estudiante, la familia y lo que se ve en clase." },
            ],
          },
        },
        {
          kind: "audiovisual",
          format: "podcast",
          title: "Podcast: anticipar para bajar la incertidumbre",
          minutes: 5,
          script: [
            "Por qué la incertidumbre pesa tanto para muchos estudiantes autistas y con TDAH. Por qué anticipar es una práctica con evidencia.",
            "La agenda visual: para quién sirve, cómo se arma, qué nivel de detalle y cómo marcar lo que ya pasó.",
            "Los pictogramas de ARASAAC frente a las imágenes generadas con IA.",
            "La historia social: los cinco criterios, con el ejemplo de la salida al museo.",
            "Cómo avisar los cambios y los finales de actividad, con temporizador y señales fijas.",
            "El reparto de tareas: la IA redacta, el docente, la familia y el estudiante deciden.",
          ],
        },
        {
          kind: "infografia",
          title: "Mapa del módulo",
          intro: "Lo central de anticipar y estructurar, para recorrer de un vistazo.",
          map: {
            center: "Anticipar y estructurar",
            branches: [
              { title: "Agenda visual", items: ["Pictograma y palabra", "En orden", "Marcar lo que pasó", "Para todo el grupo"] },
              { title: "Historia social", items: ["Primera persona", "Describe más de lo que ordena", "Breve y verdadera", "Se lee antes"] },
              { title: "Cambios", items: ["Avisar lo antes posible", "Temporizador visible", "Señal fija de transición"] },
              { title: "Con IA", items: ["Redacta la secuencia", "Borrador de la historia", "El docente ajusta y decide"] },
            ],
          },
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Pictogramas gratuitos y la evidencia sobre apoyos visuales y narrativas sociales.",
          items: [
            {
              title: "ARASAAC: pictogramas y materiales",
              url: ARASAAC,
              source: "Gobierno de Aragón",
              kind: "plantilla",
              note: "Buscador de pictogramas y herramientas en línea para armar agendas y tableros.",
            },
            {
              title: "Prácticas con evidencia en autismo",
              url: HUME_PMC,
              source: "Journal of Autism and Developmental Disorders",
              kind: "investigación",
              note: "La descripción de los apoyos visuales y las narrativas sociales como prácticas con evidencia.",
              lang: "en",
            },
            {
              title: "Pautas del Diseño Universal para el Aprendizaje",
              url: UDL,
              source: "CAST",
              kind: "guía",
              note: "Por qué anticipar y dar opciones de percepción ayuda a todo el grupo.",
              lang: "en",
            },
          ],
        },
        {
          kind: "practica",
          title: "Una agenda visual y una historia social",
          intro: "Segunda parte del producto final: dos materiales de anticipación para tu caso, armados con IA y revisados por vos.",
          steps: [
            "Elegí una jornada o una clase típica y armá la agenda visual con el paso a paso del módulo.",
            "Elegí una situación nueva o un cambio que se viene (una salida, un acto, una evaluación, un reemplazo) y pedí un borrador de historia social con el pedido de abajo.",
            "Revisá la historia con los cinco criterios: describe más de lo que ordena, es positiva, breve, verdadera y con las palabras del estudiante.",
            "Sumá un pictograma por oración si ayuda, desde ARASAAC.",
            "Anotá con quién vas a revisar los materiales antes de usarlos (el estudiante, la familia, el equipo).",
          ],
          prompt: `Escribí un borrador de historia social para un estudiante de [edad o nivel].
La situación es: [describí la situación nueva o el cambio, dónde, cuándo y qué va a pasar].
Al estudiante lo ayuda [lo que lo tranquiliza, por ejemplo auriculares, saber cuánto dura, una pausa].
Criterios:
- En primera persona, entre cinco y diez oraciones cortas.
- Que describa lo que va a pasar y lo que puedo hacer, sin órdenes ni tono de reto.
- Positiva y concreta. Usá «a veces» o «puede ser que» para lo que no es seguro.
- Sin prometer lo que puede no pasar.
Al final, sugerí una palabra para buscar un pictograma para cada oración.`,
          checklist: [
            "La agenda tiene pictogramas con su palabra y una forma de marcar lo que ya pasó.",
            "La historia social cumple los cinco criterios.",
            "Se citó el origen de los pictogramas de ARASAAC.",
            "Ningún material incluye fotos de estudiantes ni datos identificatorios.",
          ],
          entrega: {
            title: "Una agenda visual y una historia social",
            ask: "Describí la agenda visual que armaste (para qué momento, qué pasos tiene y cómo se marca lo que ya pasó) y pegá el texto final de la historia social. Explicá qué cambiaste del borrador de la IA y por qué, cómo vas a presentar los materiales al estudiante y con quién los vas a revisar antes de usarlos.",
            maxWords: 450,
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Para quién sirve una agenda visual?", back: "Para todo el grupo y es indispensable para algunos estudiantes. Pegada a la vista ayuda a todos." },
            { front: "¿Qué es una historia social?", back: "Un texto breve, en primera persona, que describe una situación nueva y lo que la persona puede hacer." },
            { front: "¿Cuáles son los criterios de una buena historia social?", back: "Describe más de lo que ordena, es positiva, breve, verdadera y se arma con el estudiante y la familia." },
            { front: "¿Por qué preferir pictogramas a imágenes generadas con IA?", back: "Son más claros y consistentes. Las imágenes de IA pueden tener detalles confusos." },
            { front: "¿Cómo se cita un pictograma de ARASAAC?", back: "Autor: Sergio Palao. Origen: ARASAAC. Licencia CC BY-NC-SA." },
          ],
        },
      ],
      bibliografia: [
        `Hume, K., Steinbrenner, J. R., Odom, S. L., Morin, K. L., Nowell, S. W., Tomaszewski, B., Szendrey, S., McIntyre, N. S., Yücesoy-Özkan, S., & Savage, M. N. (2021). Evidence-based practices for children, youth, and young adults with autism: Third generation review. *Journal of Autism and Developmental Disorders, 51*(11), 4013-4032. [${HUME}](${HUME})`,
        `CAST. (2024). *Universal Design for Learning Guidelines version 3.0*. [${UDL}](${UDL})`,
      ],
      quiz: [
        {
          prompt: "¿Cuál de estas frases es más adecuada para una historia social?",
          options: [
            "«No tengo que gritar en el acto»",
            "«En el acto vamos a estar en el patio. Puede haber música fuerte. Si me molesta, puedo usar mis auriculares»",
            "«Si me porto mal, me quedo sin recreo»",
            "«El acto va a ser perfecto y nada va a cambiar»",
          ],
          correct: 1,
          explanation: "Describe lo que va a pasar y ofrece algo que la persona puede hacer, sin órdenes ni promesas falsas.",
        },
        {
          prompt: "¿Cuándo conviene leer una historia social?",
          options: [
            "En medio de una crisis, para calmar",
            "Antes de la situación, con tiempo para anticiparla",
            "Después, como reto por lo que pasó",
            "Nunca: se entrega impresa y listo",
          ],
          correct: 1,
          explanation: "La historia social sirve para anticipar. En plena crisis no es el momento.",
        },
        {
          prompt: "¿Qué ventaja tienen los pictogramas de ARASAAC frente a imágenes de personas generadas con IA?",
          options: [
            "Son más coloridos",
            "Son claros, consistentes y de uso libre no comercial citando el origen",
            "No necesitan ninguna cita",
            "Se pueden vender",
          ],
          correct: 1,
          explanation: "Son consistentes y gratuitos para uso no comercial, con la cita del autor y el origen.",
        },
        {
          prompt: "Se suspende la clase de música y viene otra docente. ¿Qué es lo más adecuado para un estudiante que necesita anticipación?",
          options: [
            "No decir nada para que no se angustie",
            "Avisarlo lo antes posible, mostrar el cambio en la agenda y, si hace falta, usar una historia social breve",
            "Decírselo solo cuando llegue la otra docente",
            "Retirarlo del aula ese día",
          ],
          correct: 1,
          explanation: "Anticipar el cambio con apoyo visual reduce la incertidumbre.",
        },
        {
          prompt: "En la producción de una historia social con IA, ¿qué parte no puede hacer la IA?",
          options: [
            "Redactar oraciones cortas en primera persona",
            "Saber qué palabras usa el estudiante y qué lo tranquiliza",
            "Sugerir pictogramas para cada oración",
            "Ordenar los pasos de la situación",
          ],
          correct: 1,
          explanation: "Eso lo saben el estudiante, la familia y el docente. La IA solo arma el borrador.",
        },
      ],
    },

    // ───────────────────────── MÓDULO 3 ─────────────────────────
    {
      title: "Consignas y materiales que bajan la carga",
      goal: "Transformar consignas y materiales con IA para que sean más claros y manejables: dividir tareas en pasos, escribir en lenguaje claro, dar estructura visual y ofrecer opciones.",
      steps: [
        {
          kind: "lectura",
          title: "Lo mismo, pero más fácil de empezar y de terminar",
          body: `Una consigna larga, con varias acciones mezcladas y escrita en un párrafo denso, es una barrera para muchos estudiantes: los que tienen dificultades de atención se pierden en la mitad, los que procesan el lenguaje de forma más literal no saben qué se espera y los que se angustian frente a lo incierto no logran empezar. Ajustar la consigna **no es bajar la exigencia**: es sacar del camino lo que no es parte de lo que se quiere aprender.

## 1. Dividir la tarea en pasos

El **análisis de tareas** (dividir una tarea compleja en pasos chicos y ordenados) es una de las prácticas con evidencia en autismo (Hume et al., 2021) y una ayuda central para la organización en el TDAH.

- Un paso, una acción. Con un verbo al principio: «Leé», «Subrayá», «Escribí».
- Numerados y con una casilla para marcar lo terminado.
- Con una estimación de tiempo si ayuda («unos 10 minutos»).

Goblin Tools es una herramienta gratuita pensada para personas neurodivergentes que divide una tarea en pasos y deja elegir cuánto detalle se quiere. Puede ser útil para el docente al preparar materiales y, con los estudiantes más grandes, como herramienta propia.

## 2. Lenguaje claro

La norma internacional de lenguaje claro define un texto claro como aquel que permite a quien lo lee **encontrar lo que necesita, entenderlo y usarlo** (ISO 24495-1:2023). Para consignas, eso significa:

- Oraciones cortas, una idea por oración.
- Palabras conocidas. Si hay un término de la materia, explicarlo o dar un ejemplo.
- Decir de forma explícita lo que se espera: cuánto, cómo y para cuándo.
- Evitar dobles negaciones, ironías y frases hechas que pueden tomarse literalmente.
- Un ejemplo de respuesta esperada, cuando sea posible.

:::ejemplo Antes y después
Antes: «Realizá un análisis crítico del texto considerando el contexto de producción y las ideas principales y elaborá una conclusión personal fundamentada.»
Después:
1. Leé el texto «La ciudad», páginas 12 y 13.
2. Escribí quién lo escribió y en qué año (está al pie).
3. Subrayá las tres ideas más importantes.
4. Escribí en tres oraciones si estás de acuerdo con el autor y por qué.
Tenés 40 minutos. Podés usar el diccionario.
:::

## 3. Estructura visual

- Mucho espacio en blanco, letra clara y de buen tamaño, títulos visibles.
- Lo importante en **negrita**, no en mayúsculas ni subrayado.
- Una tarea por página o por bloque, cuando el material es largo.
- Una lista de control al final: «¿Escribí mi nombre? ¿Respondí las cuatro partes?».

## 4. Opciones y apoyos para todos

- Ofrecer el texto también en audio, por ejemplo con el lector de voz del dispositivo o el Lector inmersivo. Leer en voz alta es de las pocas adecuaciones con respaldo en TDAH para estudiantes más chicos (Lovett y Nelson, 2021).
- Permitir responder de más de una forma cuando el objetivo lo permite (escrito, oral, con un esquema).
- Partir una evaluación larga en dos partes con una pausa breve en el medio.
- Usar los intereses profundos del estudiante como contexto de los ejercicios cuando sea posible.

:::idea Diseñar para todos, ajustar para algunos
Muchos de estos cambios sirven a todo el grupo y se pueden aplicar desde el principio. Es la idea del Diseño Universal para el Aprendizaje. Lo que quede pendiente se ajusta de forma individual.
:::

:::atencion No infantilizar
Una consigna clara no es una consigna para chicos más chicos. Mantené el nivel de lo que se pide y el respeto por la edad del estudiante. Simplificá la forma, no el contenido central.
:::

:::pasos Transformar una consigna con IA y dividirla en pasos
1. Copiá una consigna real de tu materia que suela traer dificultades.
2. En **Claude** o **Gemini**, pegá el pedido de la práctica con tu consigna: la IA propone una versión en lenguaje claro, en pasos numerados, sin cambiar lo que se evalúa.
3. Si querés más detalle en algún paso, abrí **Goblin Tools**, elegí la herramienta para dividir tareas, pegá ese paso y elegí el nivel de detalle.
4. Revisá la versión final: que se evalúe lo mismo, que el lenguaje sea respetuoso para la edad y que haya una lista de control al final.
5. Si vas a ofrecer el texto en audio, abrilo en el navegador **Microsoft Edge** con el **Lector inmersivo** y probá la lectura en voz alta.

Si no lo encontrás:
- [Sitio oficial de Goblin Tools](${GOBLIN}) (en inglés, con opción de idioma)
- [Guía oficial del Lector inmersivo en Microsoft Edge](${LECTOR_INMERSIVO})
- [Guía oficial de Gemini](${GEMINI_AYUDA})
:::`,
        },
        {
          kind: "presentacion",
          title: "De la consigna larga a la consigna clara",
          intro: "Un recorrido visual por lo que leíste: cómo bajar la carga sin bajar la exigencia.",
          slides: [
            { tipo: "portada", titulo: "Consignas que bajan la carga", bajada: "Módulo 3 · TDAH y TEA en el aula" },
            {
              tipo: "comparacion",
              titulo: "La misma consigna, dos formas",
              izq: { titulo: "Consigna densa", items: ["Un párrafo con varias acciones", "Términos sin explicar", "Sin tiempo ni ejemplo"] },
              der: { titulo: "Consigna clara", items: ["Un paso, una acción", "Palabras conocidas y un ejemplo", "Tiempo y lista de control"] },
            },
            {
              tipo: "tarjetas",
              titulo: "Cuatro ajustes",
              tarjetas: [
                { icono: "🪜", titulo: "Pasos", texto: "Numerados, con verbo y casilla" },
                { icono: "💬", titulo: "Lenguaje claro", texto: "Oraciones cortas, sin dobles sentidos" },
                { icono: "🧾", titulo: "Estructura", texto: "Espacio, negrita y lista de control" },
                { icono: "🔀", titulo: "Opciones", texto: "Audio, formas de responder, pausas" },
              ],
              nota: "Simplificá la forma, no el contenido central.",
            },
            {
              tipo: "pedido",
              titulo: "Un pedido para adaptar una consigna",
              fragmentos: [
                { texto: "Reescribí esta consigna en pasos numerados con un verbo al principio,", etiqueta: "Formato" },
                { texto: "en lenguaje claro para estudiantes de 2.º año,", etiqueta: "Destinatarios" },
                { texto: "sin cambiar lo que se evalúa", etiqueta: "Límite" },
                { texto: "y con una lista de control al final.", etiqueta: "Apoyo" },
              ],
            },
            {
              tipo: "lista",
              titulo: "Lista de control para el estudiante",
              items: ["☐ Escribí mi nombre", "☐ Leí las páginas 12 y 13", "☐ Subrayé tres ideas", "☐ Escribí mi opinión en tres oraciones"],
              nota: "Ayuda a todos a saber cuándo terminaron.",
            },
            {
              tipo: "pantalla",
              titulo: "¿Qué versión ayuda más?",
              encabezado: "Consigna de Ciencias",
              pregunta: "¿Cuál de estas consignas es más clara para empezar?",
              opciones: ["«Investigá sobre el agua y hacé algo creativo»", "«1. Leé la ficha. 2. Elegí un estado del agua. 3. Dibujalo con tres rótulos»", "«No te olvides de no copiar»"],
              elegida: 1,
              devolucion: "Pasos concretos, una acción por paso y un producto claro.",
            },
            { tipo: "cierre", frase: "Ajustar la consigna no es bajar la exigencia: es sacar lo que sobra del camino.", bajada: "Seguí con el esquema del módulo." },
          ],
        },
        {
          kind: "esquema",
          title: "Cuatro capas de una consigna accesible",
          intro: "Lo que se revisa, de lo más simple a lo más fino.",
          diagram: {
            type: "capas",
            layers: [
              { title: "Pasos", text: "Una acción por paso, numerados, con verbo al principio." },
              { title: "Lenguaje claro", text: "Oraciones cortas, palabras conocidas, sin dobles sentidos." },
              { title: "Estructura visual", text: "Espacio, negrita para lo importante, lista de control." },
              { title: "Opciones", text: "Audio, más de una forma de responder, pausas, intereses del estudiante." },
            ],
          },
        },
        {
          kind: "audiovisual",
          format: "video",
          title: "Video: consignas claras que no bajan la exigencia",
          minutes: 5,
          script: [
            "Bienvenida al módulo 3: la consigna como una de las barreras más comunes y más fáciles de ajustar.",
            "Dividir la tarea en pasos: por qué funciona y cómo hacerlo, con la ayuda de la IA y de Goblin Tools.",
            "Lenguaje claro: la definición de la norma internacional y cinco reglas para consignas.",
            "El ejemplo del antes y después: la misma consigna de Lengua, densa y clara.",
            "Estructura visual y opciones: espacio, negrita, lista de control, audio y formas de responder.",
            "Diseñar para todos y ajustar para algunos, sin infantilizar.",
          ],
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Herramientas para dividir tareas y leer en voz alta, más la norma de lenguaje claro.",
          items: [
            {
              title: "Goblin Tools",
              url: GOBLIN,
              source: "Goblin Tools",
              kind: "documentación",
              note: "Divide tareas en pasos, estima tiempos y ajusta el tono de un texto. Gratis en la web.",
              lang: "en",
            },
            {
              title: "Lector inmersivo en Microsoft Edge",
              url: LECTOR_INMERSIVO,
              source: "Microsoft",
              kind: "documentación",
              note: "Lectura en voz alta, espaciado y resaltado de líneas para cualquier página.",
            },
            {
              title: "Norma ISO de lenguaje claro",
              url: ISO_CLARO,
              source: "ISO",
              kind: "documentación",
              note: "Los principios de un texto claro: encontrar, entender y usar la información.",
              lang: "en",
            },
            {
              title: "Adecuaciones para estudiantes con TDAH",
              url: LOVETT,
              source: "Journal of the American Academy of Child and Adolescent Psychiatry",
              kind: "investigación",
              note: "Qué adecuaciones tienen respaldo y por qué conviene combinarlas con enseñanza.",
              lang: "en",
            },
          ],
        },
        {
          kind: "practica",
          title: "Una consigna adaptada en tres versiones",
          intro: "Tercera parte del producto final: una consigna real de tu materia transformada para bajar la carga sin cambiar lo que se evalúa.",
          steps: [
            "Elegí una consigna real que suela traer dificultades a tu caso y al grupo.",
            "Pedí a la IA, con el pedido de abajo, una versión en pasos y en lenguaje claro.",
            "Armá tres versiones: la consigna para todo el grupo (más clara desde el inicio), una versión con más apoyos (pasos más chicos, ejemplo, lista de control) y una versión con otra forma de responder si el objetivo lo permite.",
            "Revisá que las tres evalúen lo mismo y que respeten la edad del estudiante.",
            "Probá la versión en audio con el Lector inmersivo o el lector de voz del dispositivo.",
          ],
          prompt: `Soy docente de [materia] en [nivel]. Esta es una consigna que uso:
"[pegá la consigna]"
Lo que se evalúa es: [objetivo].
Reescribila así:
1. Una versión para todo el grupo, en lenguaje claro, con pasos numerados que empiecen con un verbo y una lista de control al final.
2. Una versión con más apoyos: pasos más chicos, un ejemplo de respuesta y una estimación de tiempo por paso.
3. Si el objetivo lo permite, una opción para responder de otra forma (oral, con un esquema o con imágenes).
No cambies lo que se evalúa ni bajes el nivel del contenido. Usá un lenguaje respetuoso para la edad de los estudiantes.`,
          checklist: [
            "Las tres versiones evalúan lo mismo que la consigna original.",
            "Cada paso tiene una sola acción y empieza con un verbo.",
            "Hay lista de control y, en la versión con más apoyos, un ejemplo.",
            "El lenguaje es claro y respetuoso para la edad.",
          ],
          entrega: {
            title: "Una consigna adaptada en tres versiones",
            ask: "Presentá la consigna original y las tres versiones: la consigna clara para todo el grupo, la versión con más apoyos y la opción con otra forma de responder (o explicá por qué el objetivo no lo permite). Contá qué cambiaste de lo que propuso la IA y cómo comprobaste que las tres evalúan lo mismo.",
            maxWords: 500,
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Qué es el análisis de tareas?", back: "Dividir una tarea compleja en pasos chicos y ordenados. Es una práctica con evidencia en autismo." },
            { front: "¿Qué es un texto claro según la norma ISO?", back: "Uno que permite a quien lo lee encontrar lo que necesita, entenderlo y usarlo." },
            { front: "¿Ajustar una consigna es bajar la exigencia?", back: "No. Es sacar del camino lo que no es parte de lo que se quiere aprender." },
            { front: "¿Qué adecuación tiene respaldo en TDAH para estudiantes más chicos?", back: "La lectura en voz alta de los textos y consignas." },
            { front: "¿Qué no hay que hacer al simplificar una consigna?", back: "Infantilizarla: se simplifica la forma, no el contenido central ni el respeto por la edad." },
          ],
        },
      ],
      bibliografia: [
        `Hume, K., Steinbrenner, J. R., Odom, S. L., Morin, K. L., Nowell, S. W., Tomaszewski, B., Szendrey, S., McIntyre, N. S., Yücesoy-Özkan, S., & Savage, M. N. (2021). Evidence-based practices for children, youth, and young adults with autism: Third generation review. *Journal of Autism and Developmental Disorders, 51*(11), 4013-4032. [${HUME}](${HUME})`,
        `International Organization for Standardization. (2023). *Plain language. Part 1: Governing principles and guidelines* (ISO 24495-1:2023). [${ISO_CLARO}](${ISO_CLARO})`,
        `Lovett, B. J., & Nelson, J. M. (2021). Systematic review: Educational accommodations for children and adolescents with attention-deficit/hyperactivity disorder. *Journal of the American Academy of Child and Adolescent Psychiatry, 60*(4), 448-457. [${LOVETT}](${LOVETT})`,
      ],
      quiz: [
        {
          prompt: "¿Cuál de estos pasos de una consigna está mejor escrito?",
          options: [
            "«Leé el texto, subrayá lo importante y después pensá qué opinás»",
            "«Subrayá las tres ideas más importantes del texto»",
            "«No dejes de no olvidarte de subrayar»",
            "«Hacé lo que sabés que hay que hacer»",
          ],
          correct: 1,
          explanation: "Una sola acción, con verbo al principio y con una cantidad concreta.",
        },
        {
          prompt: "¿Qué significa que ajustar una consigna no baja la exigencia?",
          options: [
            "Que hay que pedir más cosas",
            "Que se mantiene lo que se evalúa y se saca lo que no forma parte del aprendizaje buscado",
            "Que solo se ajusta para algunos estudiantes",
            "Que no hace falta ajustar nada",
          ],
          correct: 1,
          explanation: "Se quita la barrera de forma, no el contenido que se quiere aprender.",
        },
        {
          prompt: "¿Qué recurso conviene para destacar lo importante en una consigna?",
          options: ["TODO EN MAYÚSCULAS", "Subrayado y cursiva juntos", "Negrita en pocas palabras", "Cambiar de color cada palabra"],
          correct: 2,
          explanation: "La negrita destaca sin dificultar la lectura. Las mayúsculas y el exceso de formato cansan.",
        },
        {
          prompt: "¿Para qué sirve una lista de control al final de una consigna?",
          options: [
            "Para que el docente corrija más rápido",
            "Para que el estudiante sepa cuándo terminó y qué revisar",
            "Para alargar la consigna",
            "Para reemplazar la explicación",
          ],
          correct: 1,
          explanation: "La lista de control ayuda a organizarse y a revisar, algo especialmente útil con dificultades de atención.",
        },
        {
          prompt: "Al pedirle a la IA que adapte una consigna, ¿qué límite conviene escribir en el pedido?",
          options: [
            "Que use palabras difíciles",
            "Que no cambie lo que se evalúa ni baje el nivel del contenido",
            "Que la haga lo más larga posible",
            "Que agregue ejercicios nuevos",
          ],
          correct: 1,
          explanation: "Sin ese límite, la IA puede simplificar de más y cambiar el objetivo de la actividad.",
        },
      ],
    },

    // ───────────────────────── MÓDULO 4 ─────────────────────────
    {
      title: "Entorno, regulación y trabajo en equipo",
      goal: "Ajustar el entorno del aula, ofrecer herramientas de autorregulación, comunicarte con familias y equipos y armar el plan de apoyos con su seguimiento.",
      steps: [
        {
          kind: "lectura",
          title: "El aula como un lugar donde se puede estar",
          body: `Una buena consigna no alcanza si el estudiante está sobrepasado por el ruido, si no sabe qué hacer cuando se desborda o si la escuela y la casa dicen cosas distintas. Este módulo reúne lo que rodea a la clase: el entorno, la autorregulación, el refuerzo positivo, el trabajo con familias y equipos y el seguimiento.

## 1. El entorno sensorial

Muchos estudiantes autistas y también muchos con TDAH, perciben con más intensidad ruidos, luces o movimiento. Algunos ajustes simples:

- Reducir el ruido de fondo y las interrupciones en los momentos de trabajo individual.
- Ofrecer un lugar más tranquilo en el aula, lejos de la puerta o la ventana.
- Permitir auriculares o protectores auditivos en momentos acordados.
- Un **rincón de calma** o un lugar acordado de la escuela para salir unos minutos.
- Pocos estímulos en las paredes cerca del pizarrón.

## 2. Autorregulación

Regularse es reconocer lo que uno siente y hacer algo para volver a estar bien. Se aprende y el docente puede ofrecer herramientas:

- **Tarjeta de pausa:** una tarjeta que el estudiante muestra para pedir unos minutos fuera de la actividad, sin tener que explicarlo en voz alta.
- **Escala visual:** un termómetro de cinco niveles con colores para identificar cómo se siente y qué puede hacer en cada nivel.
- **Pausas de movimiento:** para estudiantes con TDAH, pausas breves programadas (repartir materiales, ir a buscar algo) ayudan a sostener la atención. El ejercicio y el movimiento figuran entre las prácticas con evidencia en autismo (Hume et al., 2021).
- **Temporizador visible:** para ver cuánto falta y organizarse.

:::atencion En una crisis, menos palabras
Si un estudiante está desbordado, no es momento de explicar ni de negociar. Bajar la voz, reducir estímulos, ofrecer el lugar acordado y esperar. La conversación viene después, cuando está tranquilo.
:::

## 3. Refuerzo positivo y seguimiento

Las estrategias del docente que más respaldo tienen en TDAH combinan **expectativas claras**, **devolución positiva inmediata** y algún **sistema de seguimiento** (Aldabbagh et al., 2022). Un ejemplo es la **tarjeta de seguimiento diario**: dos o tres metas concretas y en positivo («Empiezo la tarea dentro de los primeros cinco minutos»), que el docente marca al final de cada clase y la familia ve en casa. Funciona si las metas son pocas, alcanzables y se celebran los logros.

## 4. Trabajo con familias y equipos

Nadie arma un plan de apoyos solo. La familia conoce al estudiante desde siempre y el equipo de orientación, los profesionales externos y, si lo hay, el acompañante tienen información valiosa. Algunas ideas para trabajar juntos:

- Empezar por lo que funciona, no solo por los problemas.
- Mensajes breves, concretos y sin juicios: qué pasó, qué se hizo, qué se propone.
- Acordar las mismas palabras y apoyos en la escuela y en la casa cuando sea posible.
- Pedir permiso antes de compartir información y guardarla con cuidado.

:::ejemplo Un mensaje a la familia
«Hola. Esta semana Tomi usó muy bien la tarjeta de pausa: la pidió dos veces y volvió solo a la actividad. Estamos probando dividir las tareas largas en pasos con una lista para marcar. ¿Les parece que la usemos también para la tarea de casa? Cualquier cosa, me escriben.»
:::

## 5. El plan de apoyos

Un plan de apoyos ordena todo en una página y se revisa cada tanto:

1. **Fortalezas e intereses** del estudiante.
2. **Barreras** principales de la clase (las del módulo 1).
3. **Apoyos** para cada barrera: anticipación, consignas, entorno, regulación.
4. **Materiales** listos (agenda, historia social, consignas, tarjeta de pausa).
5. **Quién hace qué:** docente, familia, equipo, el propio estudiante.
6. **Seguimiento:** cómo se registra si funciona y cuándo se revisa (por ejemplo, cada seis semanas).

Si el estudiante tiene un proyecto individual para la inclusión, el plan del aula tiene que ser coherente con él.

:::idea El estudiante también opina
Cuando la edad lo permite, preguntale qué lo ayuda y qué no. Muchas veces sabe exactamente qué necesita y un apoyo elegido se usa mucho más que uno impuesto.
:::

:::pasos Armar un registro de seguimiento simple con Formularios de Google
1. Entrá a **Formularios de Google** y creá un formulario en blanco.
2. Ponele un título sin datos personales, por ejemplo «Seguimiento plan de apoyos A».
3. Agregá una pregunta de fecha y una pregunta de escala lineal del 1 al 5 por cada meta del plan («¿Empezó la tarea en los primeros cinco minutos?»).
4. Sumá una pregunta de respuesta corta para anotar qué funcionó ese día.
5. Completalo al final de cada clase desde el celular y mirá las respuestas cada dos semanas para ver la tendencia. No escribas nombres ni diagnósticos.

Si no lo encontrás:
- [Guía oficial de Formularios de Google](${FORMS_AYUDA})
- También sirve una planilla en papel con las mismas columnas.
:::`,
        },
        {
          kind: "esquema",
          title: "El plan de apoyos en un ciclo",
          intro: "Un plan que se prueba, se registra y se ajusta.",
          diagram: {
            type: "ciclo",
            center: "Plan de apoyos",
            steps: [
              { title: "Conocer", text: "Fortalezas, intereses y barreras, con la familia y el equipo." },
              { title: "Planificar", text: "Apoyos para cada barrera y quién hace qué." },
              { title: "Aplicar", text: "Materiales en uso: agenda, consignas, tarjeta de pausa." },
              { title: "Registrar", text: "Seguimiento simple al final de cada clase." },
              { title: "Revisar", text: "Cada seis semanas: qué funcionó y qué se ajusta." },
            ],
          },
        },
        {
          kind: "audiovisual",
          format: "podcast",
          title: "Podcast: entorno, regulación y trabajo con la familia",
          minutes: 5,
          script: [
            "El entorno sensorial del aula: ruido, luz, movimiento y el rincón de calma.",
            "Herramientas de autorregulación: la tarjeta de pausa, la escala visual, las pausas de movimiento y el temporizador.",
            "Qué hacer en una crisis: menos palabras, menos estímulos y la conversación después.",
            "Refuerzo positivo y la tarjeta de seguimiento diario: pocas metas, en positivo y alcanzables.",
            "Cómo comunicarse con las familias y los equipos, con el ejemplo de un mensaje breve.",
            "El plan de apoyos en seis partes y la voz del propio estudiante.",
          ],
        },
        {
          kind: "infografia",
          title: "Mapa del módulo",
          intro: "Lo central del entorno, la regulación y el plan de apoyos, para recorrer de un vistazo.",
          map: {
            center: "Entorno y plan de apoyos",
            branches: [
              { title: "Entorno", items: ["Menos ruido de fondo", "Lugar tranquilo", "Auriculares acordados", "Rincón de calma"] },
              { title: "Regulación", items: ["Tarjeta de pausa", "Escala visual", "Pausas de movimiento", "Temporizador"] },
              { title: "Equipo", items: ["Empezar por lo que funciona", "Mensajes breves y sin juicio", "Mismas palabras en casa y escuela"] },
              { title: "Plan", items: ["Fortalezas y barreras", "Apoyos y materiales", "Quién hace qué", "Seguimiento y revisión"] },
            ],
          },
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Evidencia sobre estrategias docentes y herramientas para el seguimiento.",
          items: [
            {
              title: "Intervenciones aplicadas por docentes",
              url: ALDABBAGH,
              source: "Journal of Behavioral Education",
              kind: "investigación",
              note: "Expectativas claras, devolución positiva y seguimiento: qué funciona en el aula.",
              lang: "en",
            },
            {
              title: "Prácticas con evidencia en autismo",
              url: HUME_PMC,
              source: "Journal of Autism and Developmental Disorders",
              kind: "investigación",
              note: "Ejercicio y movimiento, refuerzo y autogestión entre las prácticas con evidencia.",
              lang: "en",
            },
            {
              title: "Formularios de Google",
              url: FORMS_AYUDA,
              source: "Google",
              kind: "documentación",
              note: "Para armar el registro de seguimiento del plan.",
            },
            {
              title: "Canvas en Gemini",
              url: GEMINI_CANVAS,
              source: "Google",
              kind: "documentación",
              note: "Para armar el plan de apoyos y las tarjetas como documento de una página.",
            },
          ],
        },
        {
          kind: "practica",
          title: "El plan de apoyos",
          intro: "Cuarta parte del producto final: el plan de apoyos de tu caso, con su tarjeta de pausa, su seguimiento y el mensaje para la familia.",
          steps: [
            "Retomá el mapa de barreras (módulo 1), la agenda y la historia social (módulo 2) y la consigna adaptada (módulo 3).",
            "Diseñá una tarjeta de pausa o una escala visual con pictogramas de ARASAAC.",
            "Definí dos o tres metas en positivo para el seguimiento y armá el registro.",
            "Usá el pedido de abajo para ordenar el plan en una página y revisalo con tu criterio.",
            "Escribí un mensaje breve para la familia que empiece por lo que funciona.",
          ],
          prompt: `Ayudame a ordenar un plan de apoyos de aula en una página. No incluyas datos personales ni diagnósticos.
Fortalezas e intereses: [lista].
Barreras principales de la clase: [lista del módulo 1].
Apoyos que ya preparé: agenda visual, historia social sobre [situación], consigna adaptada de [materia] y tarjeta de pausa.
Metas para el seguimiento: [dos o tres metas en positivo].
Organizalo en seis partes: fortalezas e intereses, barreras, apoyos para cada barrera, materiales, quién hace qué (docente, familia, equipo, estudiante) y seguimiento con fecha de revisión.
Usá un lenguaje claro, respetuoso y sin etiquetas. No agregues apoyos que no mencioné sin marcarlos como sugerencia.`,
          checklist: [
            "El plan tiene las seis partes y entra en una página.",
            "Cada barrera tiene al menos un apoyo concreto.",
            "Las metas del seguimiento son pocas, en positivo y alcanzables.",
            "El mensaje a la familia empieza por lo que funciona.",
            "Ningún material tiene datos personales ni diagnósticos.",
          ],
          entrega: {
            title: "El plan de apoyos",
            ask: "Presentá el plan de apoyos de tu caso con sus seis partes: fortalezas e intereses, barreras, apoyos, materiales, quién hace qué y seguimiento con fecha de revisión. Describí la tarjeta de pausa o la escala visual que diseñaste, las metas del registro y pegá el mensaje para la familia.",
            maxWords: 600,
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Para qué sirve una tarjeta de pausa?", back: "Para que el estudiante pida unos minutos fuera de la actividad sin tener que explicarlo en voz alta." },
            { front: "¿Qué conviene hacer en una crisis?", back: "Usar menos palabras, bajar estímulos, ofrecer el lugar acordado y conversar después." },
            { front: "¿Qué combinan las estrategias docentes con más respaldo en TDAH?", back: "Expectativas claras, devolución positiva inmediata y un sistema de seguimiento." },
            { front: "¿Cómo conviene empezar un mensaje a la familia?", back: "Por lo que funciona, con datos concretos y sin juicios." },
            { front: "¿Cuáles son las seis partes del plan de apoyos?", back: "Fortalezas, barreras, apoyos, materiales, quién hace qué y seguimiento." },
          ],
        },
      ],
      bibliografia: [
        `Aldabbagh, R., Glazebrook, C., Sayal, K., & Daley, D. (2022). Systematic review and meta-analysis of the effectiveness of teacher delivered interventions for externalizing behaviors. *Journal of Behavioral Education*. [${ALDABBAGH}](${ALDABBAGH})`,
        `Hume, K., Steinbrenner, J. R., Odom, S. L., Morin, K. L., Nowell, S. W., Tomaszewski, B., Szendrey, S., McIntyre, N. S., Yücesoy-Özkan, S., & Savage, M. N. (2021). Evidence-based practices for children, youth, and young adults with autism: Third generation review. *Journal of Autism and Developmental Disorders, 51*(11), 4013-4032. [${HUME}](${HUME})`,
        `Pellicano, E., & den Houting, J. (2022). Annual research review: Shifting from «normal science» to neurodiversity in autism science. *Journal of Child Psychology and Psychiatry, 63*(4), 381-396. [${PELLICANO}](${PELLICANO})`,
      ],
      quiz: [
        {
          prompt: "Un estudiante se tapa los oídos y se agita durante los trabajos en grupo. ¿Qué ajuste es más adecuado para empezar?",
          options: [
            "Pedirle que se acostumbre",
            "Reducir el ruido de fondo y acordar un lugar más tranquilo o el uso de auriculares",
            "Sacarlo de los trabajos en grupo para siempre",
            "Subir la voz para que escuche",
          ],
          correct: 1,
          explanation: "Ajustar el entorno sensorial es lo primero y suele ayudar también al resto del grupo.",
        },
        {
          prompt: "¿Qué es lo más adecuado cuando un estudiante está desbordado?",
          options: [
            "Explicarle con detalle por qué tiene que calmarse",
            "Bajar la voz, reducir estímulos, ofrecer el lugar acordado y conversar después",
            "Negociar una recompensa en ese momento",
            "Pedirle que pida perdón al grupo",
          ],
          correct: 1,
          explanation: "En plena crisis las palabras sobran. La conversación viene cuando está tranquilo.",
        },
        {
          prompt: "¿Cuál de estas metas es mejor para una tarjeta de seguimiento diario?",
          options: [
            "«No molestar en clase»",
            "«Empiezo la tarea dentro de los primeros cinco minutos»",
            "«Portarme bien siempre»",
            "«Ser el mejor del grupo»",
          ],
          correct: 1,
          explanation: "Es concreta, en positivo y observable. Las otras son vagas o en negativo.",
        },
        {
          prompt: "¿Cómo conviene comunicarse con la familia?",
          options: [
            "Solo cuando hay problemas",
            "Con mensajes breves y concretos que empiezan por lo que funciona y proponen un acuerdo",
            "Con un informe largo de todo lo que salió mal",
            "A través de otros estudiantes",
          ],
          correct: 1,
          explanation: "Empezar por lo positivo y proponer construye confianza y acuerdos.",
        },
        {
          prompt: "¿Cada cuánto conviene revisar un plan de apoyos?",
          options: [
            "Nunca: una vez hecho, queda fijo",
            "Periódicamente, por ejemplo cada seis semanas, con el registro de seguimiento",
            "Solo a fin de año",
            "Solo si la familia lo pide",
          ],
          correct: 1,
          explanation: "El plan se ajusta con lo que muestra el seguimiento y con la voz del estudiante y la familia.",
        },
      ],
    },
  ],
  deliverable: {
    title: "Plan de apoyos para un caso de tu aula, con cinco materiales listos",
    description:
      "Un plan de apoyos de aula para un caso anonimizado de estudiante con TDAH o dentro del espectro autista, con sus materiales hechos con IA y revisados por vos: agenda visual, historia social, consigna adaptada, tarjeta de pausa y registro de seguimiento.",
    steps: [
      "El caso anonimizado y el mapa de barreras de una actividad (módulo 1).",
      "Una agenda visual y una historia social (módulo 2).",
      "Una consigna adaptada en tres versiones (módulo 3).",
      "El plan de apoyos con tarjeta de pausa, seguimiento y mensaje a la familia (módulo 4).",
      "Un texto de integración con lo que aprendiste y cómo vas a sostener el plan.",
    ],
    criteria: [
      "El caso está anonimizado y ningún material expone datos sensibles.",
      "Las barreras están en la clase y el entorno, no en el estudiante.",
      "Los materiales siguen los criterios del curso y fueron revisados por el docente.",
      "Las consignas adaptadas evalúan lo mismo que las originales.",
      "El plan prevé el trabajo con la familia y el equipo, con una revisión periódica.",
    ],
    integracion: {
      ask: "Contá qué cambió en tu forma de mirar a estudiantes con TDAH o dentro del espectro autista después del curso. Explicá qué material te pareció más útil, en qué te ayudó la IA y en qué no. Contá también qué apoyos del plan vas a aplicar para todo el grupo desde el inicio.",
      maxWords: 300,
    },
  },
  final: [
    {
      prompt: "¿Quién puede diagnosticar TDAH o TEA?",
      options: ["El docente, con observación en clase", "Profesionales de la salud", "Una IA con la descripción del caso", "La familia con un cuestionario en internet"],
      correct: 1,
      explanation: "El diagnóstico es tarea de profesionales de la salud. El docente observa y trabaja con el equipo.",
    },
    {
      prompt: "¿Qué propone la mirada de la neurodiversidad?",
      options: [
        "Que no hay que hacer ningún ajuste",
        "Mirar también el contexto y las fortalezas, no solo los déficits",
        "Separar a los estudiantes neurodivergentes",
        "Esperar a que el estudiante se adapte solo",
      ],
      correct: 1,
      explanation: "Se trata de ver qué del entorno facilita u obstaculiza, además de las dificultades.",
    },
    {
      prompt: "¿Cuál de estas es una práctica con evidencia en autismo según Hume y su equipo?",
      options: ["Las narrativas sociales", "El aislamiento prolongado", "Evitar toda anticipación", "Los retos en público"],
      correct: 0,
      explanation: "Las narrativas sociales, como las historias sociales, figuran entre las 28 prácticas con evidencia.",
    },
    {
      prompt: "¿Qué hay que evitar al escribirle a una IA sobre un caso de aula?",
      options: [
        "Describir la actividad paso por paso",
        "Incluir el nombre, el curso exacto o el diagnóstico textual del estudiante",
        "Pedir que no diagnostique",
        "Pedir ajustes para todo el grupo",
      ],
      correct: 1,
      explanation: "Son datos que identifican o datos sensibles. Se describe la situación de forma anónima.",
    },
    {
      prompt: "¿Qué característica tiene una buena historia social?",
      options: [
        "Usa órdenes y advertencias",
        "Describe lo que va a pasar y lo que la persona puede hacer, en primera persona y de forma positiva",
        "Es larga y detallada",
        "Promete que todo va a salir perfecto",
      ],
      correct: 1,
      explanation: "Describe más de lo que ordena, es breve, positiva y verdadera.",
    },
    {
      prompt: "¿Por qué conviene usar pictogramas en lugar de imágenes de personas generadas con IA en una agenda visual?",
      options: [
        "Porque son más caros",
        "Porque son claros y consistentes y evitan detalles confusos",
        "Porque las imágenes de IA están prohibidas",
        "Porque no hace falta citarlos",
      ],
      correct: 1,
      explanation: "La claridad y la consistencia son lo central en un apoyo visual.",
    },
    {
      prompt: "¿Qué significa dividir una tarea en pasos?",
      options: [
        "Hacer la tarea más corta quitando contenidos",
        "Ordenar la tarea en acciones chicas, una por paso, con un verbo al principio",
        "Darle la tarea resuelta al estudiante",
        "Repartirla entre compañeros",
      ],
      correct: 1,
      explanation: "Es el análisis de tareas: se mantiene el contenido y se ordena el camino.",
    },
    {
      prompt: "¿Qué dice la evidencia sobre dar más tiempo como única adecuación para el TDAH?",
      options: [
        "Que es la mejor estrategia",
        "Que tiene poco respaldo si no se combina con estrategias de enseñanza",
        "Que siempre perjudica",
        "Que es obligatoria",
      ],
      correct: 1,
      explanation: "La revisión de Lovett y Nelson recomienda combinar las adecuaciones con enseñanza.",
    },
    {
      prompt: "¿Qué combinan las estrategias docentes con más respaldo en TDAH?",
      options: [
        "Castigos y advertencias",
        "Expectativas claras, devolución positiva inmediata y seguimiento",
        "Más tarea para la casa",
        "Silencio absoluto en el aula",
      ],
      correct: 1,
      explanation: "Es lo que muestra el metaanálisis de Aldabbagh y su equipo sobre intervenciones docentes.",
    },
    {
      prompt: "¿Qué debería tener un plan de apoyos de aula?",
      options: [
        "Solo la lista de dificultades",
        "Fortalezas, barreras, apoyos, materiales, quién hace qué y seguimiento",
        "El diagnóstico y la medicación",
        "Las notas del estudiante",
      ],
      correct: 1,
      explanation: "Esas seis partes permiten aplicar, registrar y revisar el plan con la familia y el equipo.",
    },
  ],
};

export default curso;
