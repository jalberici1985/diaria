import type { CourseContent } from "./types";

const GEMINI_AYUDA = "https://support.google.com/gemini?hl=es-419";
const GEMINI_LIVE = "https://support.google.com/gemini/answer/15274899?hl=es-419";
const GEMINI_ACTIVIDAD = "https://support.google.com/gemini/answer/13278892?hl=es-419";
const CHATGPT_FAQ = "https://help.openai.com/en/articles/12677804-what-is-chatgpt-faq";
const CHATGPT_DATOS = "https://help.openai.com/en/articles/7730893-data-controls-faq";
const CLAUDE_VOZ = "https://support.claude.com/en/articles/11101966-using-voice-mode-on-claude-mobile-apps";
const UNESCO_IAG = "https://unesdoc.unesco.org/ark:/48223/pf0000386693";
const DELLACQUA = "https://papers.ssrn.com/abstract=4573321";
const NOY = "https://doi.org/10.1126/science.adh2586";
const JI = "https://doi.org/10.1145/3571730";
const FTC_VOCES = "https://consumer.ftc.gov/scams/family-emergency-scams";

const curso: CourseContent = {
  slug: "ia-desde-cero",
  welcome:
    "Este curso es para quien nunca usó una inteligencia artificial o la probó un par de veces y no supo bien qué pedirle. No hay teoría ni palabras raras: en cada módulo vas a hacer cosas concretas de tu día a día, desde el celular o la computadora. Vas a escribir mensajes y mails, resumir documentos, organizar la semana, sacarle una foto a algo y preguntar qué es, y aprender a usarla con cuidado. Al terminar vas a tener tu propio kit de pedidos probados, listos para usar cuando los necesites.",
  outcomes: [
    "Abrir una cuenta gratuita en una IA y mantener una conversación para resolver algo concreto.",
    "Escribir pedidos claros con una fórmula simple de tres partes y pedir cambios hasta llegar a lo que querés.",
    "Usar la IA para escribir, corregir, resumir y organizar tareas de todos los días.",
    "Usar la IA desde el celular hablando, con fotos y con la cámara.",
    "Revisar lo que responde, cuidar tus datos y reconocer estafas que usan voces o videos falsos.",
  ],
  herramientas: [
    { name: "Gemini", url: "https://gemini.google.com", note: "La IA de Google. Se usa con tu cuenta de Gmail, en la web o en la aplicación del celular. Gratis." },
    { name: "ChatGPT", url: "https://chatgpt.com", note: "La IA de OpenAI. Cuenta gratuita con el correo, Google, Microsoft o Apple. Gratis con límites." },
    { name: "Claude", url: "https://claude.ai", note: "La IA de Anthropic. Muy buena para escribir y revisar textos. Gratis con límite diario." },
  ],
  primerosPasos: `:::pasos Abrir tu primera cuenta
1. Elegí **una** de las tres herramientas para empezar. Si ya usás Gmail, lo más simple es **Gemini**: entrás a gemini.google.com con tu cuenta de Google y listo.
2. Si preferís **ChatGPT**, entrá a chatgpt.com y tocá **Registrarse**. Podés usar tu correo o tu cuenta de Google, Microsoft o Apple.
3. En el celular, buscá la aplicación oficial en la tienda (Google Play o App Store) con el nombre de la herramienta. Fijate que la publique **Google**, **OpenAI** o **Anthropic**: hay muchas copias.
4. Cuando entres, vas a ver un recuadro para escribir. Escribí «Hola, es la primera vez que uso una IA. ¿Qué cosas puedo pedirte?» y mandalo.
5. Creá en tu computadora o tu celular una nota llamada «Mi kit de IA». Ahí vas a ir guardando los pedidos que te sirvan.

Si no lo encontrás:
- [Centro de ayuda oficial de Gemini](${GEMINI_AYUDA})
- [Preguntas frecuentes oficiales de ChatGPT](${CHATGPT_FAQ}) (en inglés)
- Pedile ayuda a alguien de confianza que ya la use, o preguntale a la misma IA: «¿Cómo hago para…?». Te responde paso a paso.
:::`,
  modules: [
    // ───────────────────────── MÓDULO 1 ─────────────────────────
    {
      title: "Tu primera conversación con una IA",
      goal: "Mantener una conversación con una IA para resolver algo concreto: pedir con la fórmula de tres partes, pedir cambios y saber cuándo empezar de nuevo.",
      steps: [
        {
          kind: "lectura",
          title: "Hablarle como a una persona que sabe mucho",
          body: `Una IA como Gemini, ChatGPT o Claude es un programa con el que **conversás escribiendo** (o hablando, como vas a ver en el módulo 3). Le pedís algo con tus palabras y te responde. No hace falta saber de computación ni usar palabras especiales: se le habla como a una persona que sabe un poco de todo y tiene mucha paciencia.

## Qué cosas le podés pedir

- **Escribir:** un mensaje para el grupo de la familia, un mail para pedir un turno, una tarjeta de cumpleaños.
- **Explicar:** qué significa una palabra de una boleta, cómo funciona algo, qué quiere decir un trámite.
- **Ideas:** qué cocinar con lo que hay en la heladera, qué regalarle a alguien, actividades para un fin de semana con lluvia.
- **Organizar:** una lista de compras, la agenda de la semana, los pasos de una mudanza.
- **Resumir:** un texto largo, un documento, las instrucciones de un aparato.

:::ejemplo Una primera conversación
Vos: «Tengo arroz, dos huevos, una cebolla y medio morrón. ¿Qué puedo cocinar para dos personas?»
IA: «Podés hacer un arroz salteado con huevo: …» (y te da la receta paso a paso).
Vos: «No tengo wok, solo una sartén común.»
IA: «Perfecto, funciona igual en sartén. …»
:::

Fijate en lo último: **no hizo falta empezar de nuevo**. Le diste un dato más y ajustó la respuesta. Así se usa: conversando.

## La fórmula de las tres partes

Las respuestas mejoran mucho cuando el pedido tiene tres cosas:

1. **Qué querés:** «Escribime un mensaje…», «Explicame…», «Armame una lista…».
2. **El contexto:** para quién es, para qué, qué datos tiene que tener en cuenta.
3. **Cómo lo querés:** corto o largo, formal o informal, en una lista, con pasos numerados.

:::ejemplo Pedido sin fórmula y con fórmula
Sin fórmula: «Mensaje para la vecina.»
Con fórmula: «Escribime un mensaje para mi vecina (**qué**) avisándole que el sábado a la tarde va a haber ruido porque festejamos un cumpleaños y que la invitamos a pasar (**contexto**). Que sea corto, amable y para mandar por WhatsApp (**cómo**).»
:::

## Pedir cambios

La primera respuesta casi nunca es perfecta, y está bien. Pedí lo que falta con frases simples:

- «Más corto.» «Más formal.» «Sin tantos signos de exclamación.»
- «Cambiá la parte del final.»
- «Dame tres opciones distintas.»
- «No entendí la parte de… ¿me lo explicás más simple?»

:::idea Cuándo empezar una conversación nueva
Si cambiás de tema (de la receta a un mail del trabajo), empezá una conversación nueva con el botón **Nuevo chat** o el signo **+**. Así la IA no mezcla un tema con otro.
:::

## Lo que conviene saber desde el primer día

- **Puede equivocarse.** A veces responde con seguridad algo que no es cierto. En el módulo 4 vas a ver cómo darte cuenta.
- **No escribas datos privados:** contraseñas, números de tarjeta, tu número de documento ni datos de salud de otras personas.
- **La versión gratuita alcanza** para todo lo que hacemos en este curso.

:::pasos Tu primera conversación útil
1. Entrá a la herramienta que elegiste y tocá **Nuevo chat** (o el signo **+**).
2. Pensá en algo que necesites esta semana: un mensaje, una receta, una explicación.
3. Escribí el pedido con las tres partes: qué querés, el contexto y cómo lo querés. Mandalo.
4. Pedí al menos dos cambios: por ejemplo, «más corto» y «más amable».
5. Si el resultado te sirve, copiá el pedido en tu nota «Mi kit de IA».

Si no lo encontrás:
- [Centro de ayuda oficial de Gemini](${GEMINI_AYUDA})
- [Preguntas frecuentes oficiales de ChatGPT](${CHATGPT_FAQ}) (en inglés)
- Preguntale a la misma IA: «¿Dónde está el botón para empezar una conversación nueva?».
:::`,
        },
        {
          kind: "esquema",
          title: "La fórmula de las tres partes",
          intro: "Con estas tres cosas, cualquier pedido mejora.",
          diagram: {
            type: "proceso",
            steps: [
              { title: "Qué querés", text: "Escribir, explicar, resumir, armar una lista, dar ideas." },
              { title: "El contexto", text: "Para quién es, para qué y qué datos tiene que tener en cuenta." },
              { title: "Cómo lo querés", text: "Corto o largo, formal o informal, en lista o en pasos." },
              { title: "Pedir cambios", text: "«Más corto», «más simple», «dame tres opciones»." },
            ],
          },
        },
        {
          kind: "audiovisual",
          format: "video",
          title: "Video: tu primera conversación con una IA",
          minutes: 5,
          script: [
            "Bienvenida al curso: es para quien recién empieza, sin teoría, con cosas concretas del día a día. En la portada están las herramientas con sus enlaces, cómo se aprueba y los módulos.",
            "Qué es una IA como Gemini, ChatGPT o Claude: un programa con el que conversás con tus palabras.",
            "Qué cosas le podés pedir: escribir, explicar, dar ideas, organizar y resumir, con ejemplos cotidianos.",
            "La fórmula de las tres partes: qué querés, el contexto y cómo lo querés, con el ejemplo del mensaje a la vecina.",
            "Pedir cambios conversando y cuándo empezar una conversación nueva.",
            "Tres cosas para saber desde el primer día: puede equivocarse, no escribir datos privados y la versión gratuita alcanza.",
          ],
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Las ayudas oficiales de las herramientas, por si te trabás.",
          items: [
            {
              title: "Centro de ayuda de Gemini",
              url: GEMINI_AYUDA,
              source: "Google",
              kind: "guía",
              note: "Respuestas oficiales sobre cómo usar Gemini en la web y en el celular.",
            },
            {
              title: "Qué es ChatGPT: preguntas frecuentes",
              url: CHATGPT_FAQ,
              source: "OpenAI",
              kind: "guía",
              note: "Qué incluye la cuenta gratuita y cómo empezar.",
              lang: "en",
            },
            {
              title: "Guía para el uso de IA generativa en educación e investigación",
              url: UNESCO_IAG,
              source: "UNESCO",
              kind: "guía",
              note: "Para quien quiera entender mejor qué es la IA generativa y cómo usarla con criterio.",
            },
          ],
        },
        {
          kind: "practica",
          title: "Tus primeras tres conversaciones",
          intro: "Primera parte de tu kit: tres conversaciones reales que te hayan servido.",
          steps: [
            "Elegí tres cosas que necesites: por ejemplo, un mensaje, una receta y una explicación de algo que no entendés.",
            "Para cada una, escribí el pedido con las tres partes.",
            "En cada conversación pedí al menos dos cambios hasta que el resultado te sirva.",
            "Guardá los tres pedidos en tu nota «Mi kit de IA».",
          ],
          prompt: `[Qué querés: Escribime / Explicame / Armame / Dame ideas para…]
[El contexto: para quién es, para qué, qué datos tiene que tener en cuenta]
[Cómo lo querés: corto o largo, formal o informal, en una lista o en pasos]`,
          checklist: [
            "Cada pedido tiene las tres partes.",
            "Pediste cambios conversando, sin empezar de nuevo.",
            "No escribiste contraseñas, números de tarjeta ni datos privados.",
            "Guardaste los pedidos que te sirvieron.",
          ],
          entrega: {
            title: "Tus primeras tres conversaciones",
            ask: "Contá qué tres cosas resolviste con la IA. Para cada una, copiá el pedido que escribiste, qué cambios pediste y si el resultado final te sirvió. Contá también qué fue lo que más te sorprendió y qué te costó.",
            maxWords: 400,
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Cuáles son las tres partes de un buen pedido?", back: "Qué querés, el contexto y cómo lo querés." },
            { front: "La respuesta no te convence. ¿Qué hacés?", back: "Pedís cambios en la misma conversación: «más corto», «más simple», «dame tres opciones»." },
            { front: "¿Cuándo conviene empezar una conversación nueva?", back: "Cuando cambiás de tema, para que la IA no mezcle una cosa con otra." },
            { front: "¿Qué datos no se escriben nunca?", back: "Contraseñas, números de tarjeta, documento ni datos de salud de otras personas." },
            { front: "¿Hace falta pagar para hacer el curso?", back: "No: la versión gratuita de cualquiera de las tres herramientas alcanza." },
          ],
        },
      ],
      bibliografia: [
        `Miao, F., & Holmes, W. (2023). *Guidance for generative AI in education and research*. UNESCO. [${UNESCO_IAG}](${UNESCO_IAG})`,
        `Noy, S., & Zhang, W. (2023). Experimental evidence on the productivity effects of generative artificial intelligence. *Science, 381*(6654), 187-192. [${NOY}](${NOY})`,
      ],
      quiz: [
        {
          prompt: "¿Cuál de estos pedidos tiene las tres partes de la fórmula?",
          options: [
            "«Mail.»",
            "«Escribime un mail para pedir un turno con el dentista el martes a la mañana, corto y formal.»",
            "«Hola.»",
            "«Mail dentista.»",
          ],
          correct: 1,
          explanation: "Dice qué querés (un mail), el contexto (turno con el dentista el martes) y cómo (corto y formal).",
        },
        {
          prompt: "La IA te dio una receta pero no tenés horno. ¿Qué hacés?",
          options: [
            "Cerrás la herramienta",
            "Le escribís en la misma conversación «no tengo horno» para que la ajuste",
            "Empezás una cuenta nueva",
            "La hacés igual",
          ],
          correct: 1,
          explanation: "Se conversa: le das el dato que falta y ajusta la respuesta.",
        },
        {
          prompt: "Terminaste con la receta y ahora querés ayuda con un mail del trabajo. ¿Qué conviene?",
          options: [
            "Seguir en la misma conversación de la receta",
            "Empezar una conversación nueva",
            "Borrar la cuenta",
            "Escribir todo junto en un solo mensaje",
          ],
          correct: 1,
          explanation: "Un tema nuevo, una conversación nueva: así no mezcla la receta con el mail.",
        },
        {
          prompt: "¿Cuál de estos datos NO deberías escribirle a una IA?",
          options: ["Los ingredientes que tenés", "El número de tu tarjeta de crédito", "El nombre de tu ciudad", "Que el mensaje es para tu vecina"],
          correct: 1,
          explanation: "Contraseñas, tarjetas y documentos nunca se escriben en una IA.",
        },
        {
          prompt: "La IA te respondió algo con mucha seguridad. ¿Eso garantiza que sea cierto?",
          options: ["Sí, siempre", "No: puede equivocarse aunque suene segura", "Solo si es la versión paga", "Solo si la respuesta es larga"],
          correct: 1,
          explanation: "Las IA a veces se equivocan con total seguridad. En el módulo 4 vas a ver cómo revisarlo.",
        },
      ],
    },

    // ───────────────────────── MÓDULO 2 ─────────────────────────
    {
      title: "Escribir, resumir y organizar",
      goal: "Usar la IA para las tareas de escritura y organización de todos los días: mensajes y mails, corregir un texto, resumir un documento y armar un plan.",
      steps: [
        {
          kind: "lectura",
          title: "Cuatro tareas que se resuelven en minutos",
          body: `Escribir y organizar son las tareas en las que la IA más tiempo ahorra. En este módulo vas a practicar cuatro que aparecen todas las semanas.

## 1. Mensajes y mails

Contale a la IA qué tenés que decir, a quién y con qué tono. Ella lo redacta y vos lo ajustás.

:::ejemplo Un reclamo amable
«Escribime un mail para la empresa de internet. Hace tres días que no tengo servicio, ya llamé dos veces y no me dieron solución. Quiero que me manden un técnico y que me descuenten esos días. Tono firme pero educado, no más de diez renglones.»
:::

**Antes de mandarlo, leelo siempre:** revisá que los datos (fechas, nombres, números) sean los tuyos y que diga lo que querés decir.

## 2. Corregir y mejorar un texto tuyo

Pegá un texto que escribiste y pedí lo que necesites:

- «Corregí la ortografía y la puntuación, sin cambiar lo que digo.»
- «Hacelo más claro y más corto.»
- «Cambiá el tono: que sea más formal.»
- «Marcame qué cambiaste, así aprendo.»

:::idea Que no cambie tu voz
Si querés que el texto siga sonando a vos, pedilo: «Mantené mi forma de escribir, solo corregí los errores». La IA tiende a escribir todo con el mismo estilo.
:::

## 3. Resumir un documento

Podés **subir un archivo** (un PDF, un documento, una foto de una hoja) con el botón del **clip** o del signo **+** que está al lado del recuadro para escribir. Después pedí:

- «Resumí este documento en cinco puntos.»
- «¿Qué tengo que hacer y para cuándo?»
- «Explicame este contrato en palabras simples. ¿Hay algo que me convenga revisar?»
- «Armá una tabla con las fechas y los montos que aparecen.»

:::atencion Lo que no se sube
No subas documentos con datos muy sensibles tuyos o de otras personas (historias clínicas, resúmenes de cuenta completos, documentos de identidad). Si necesitás ayuda con uno, tapá o borrá antes esos datos.
:::

## 4. Organizar y planificar

La IA es muy buena para ordenar. Dale los datos y pedile el formato:

- **La semana:** «Tengo que ir al médico el martes, hacer las compras, llevar el auto al taller y estudiar cuatro horas. Trabajo de 9 a 17. Armame un plan de lunes a viernes en una tabla.»
- **Un viaje:** «Voy a Córdoba tres días con dos chicos de 8 y 11 años. Proponé un itinerario con actividades al aire libre y una opción si llueve.»
- **La plata:** «Gano 800.000 pesos por mes. Estos son mis gastos fijos: … Ayudame a armar un presupuesto simple en una tabla.»
- **Una lista:** «Lista de compras para cuatro cenas saludables, ordenada por góndola.»

:::pasos Subir un archivo y pedir un resumen
1. Abrí una conversación nueva.
2. Tocá el botón del **clip** o del signo **+** al lado del recuadro para escribir y elegí **Subir archivo** (en el celular también podés elegir una foto).
3. Elegí un documento que tengas que leer: un reglamento, instrucciones, un folleto, una nota del colegio.
4. Escribí: «Resumí este documento en cinco puntos y decime si tengo que hacer algo y para cuándo.»
5. Pedí lo que te falte: «Explicame mejor el punto 3» o «Armá una tabla con las fechas».

Si no lo encontrás:
- [Centro de ayuda oficial de Gemini](${GEMINI_AYUDA})
- [Preguntas frecuentes oficiales de ChatGPT](${CHATGPT_FAQ}) (en inglés)
- Preguntale a la misma IA: «¿Cómo te subo un archivo desde mi celular?».
:::`,
        },
        {
          kind: "presentacion",
          title: "Cuatro tareas de todos los días",
          intro: "Un recorrido visual por lo que leíste, con pedidos listos para copiar.",
          slides: [
            { tipo: "portada", titulo: "Escribir, resumir y organizar", bajada: "Módulo 2 · IA desde Cero" },
            {
              tipo: "tarjetas",
              titulo: "Las cuatro tareas",
              tarjetas: [
                { icono: "✉️", titulo: "Mensajes y mails", texto: "Le contás qué decir y a quién" },
                { icono: "✏️", titulo: "Corregir", texto: "Tu texto, sin errores y más claro" },
                { icono: "📄", titulo: "Resumir", texto: "Subís un documento y preguntás" },
                { icono: "🗓️", titulo: "Organizar", texto: "La semana, un viaje, la plata" },
              ],
            },
            {
              tipo: "pedido",
              titulo: "Un mail en un solo pedido",
              fragmentos: [
                { texto: "Escribime un mail para la empresa de internet.", etiqueta: "Qué querés" },
                { texto: "Hace tres días que no tengo servicio y quiero un técnico.", etiqueta: "Contexto" },
                { texto: "Tono firme pero educado, no más de diez renglones.", etiqueta: "Cómo lo querés" },
              ],
            },
            {
              tipo: "comparacion",
              titulo: "Corregir sin perder tu voz",
              izq: { titulo: "Pedido común", items: ["«Mejorá este texto»", "Cambia todo el estilo", "Ya no suena a vos"] },
              der: { titulo: "Pedido cuidado", items: ["«Solo corregí los errores»", "«Mantené mi forma de escribir»", "«Marcame qué cambiaste»"] },
            },
            {
              tipo: "tabla",
              titulo: "Un plan de la semana en una tabla",
              columnas: ["Día", "Mañana", "Tarde"],
              filas: [
                ["Lunes", "Trabajo", "Compras"],
                ["Martes", "Médico 8 h", "Trabajo"],
                ["Miércoles", "Trabajo", "Estudiar 2 h"],
              ],
              nota: "Pedí siempre el formato: «en una tabla», «en una lista».",
            },
            {
              tipo: "lista",
              titulo: "Antes de usar lo que escribió",
              items: ["Leerlo completo", "Revisar fechas, nombres y números", "Que diga lo que querés decir", "Sin datos sensibles en los archivos"],
            },
            { tipo: "cierre", frase: "Vos decidís qué decir: la IA te ayuda a decirlo mejor.", bajada: "Seguí con el esquema del módulo." },
          ],
        },
        {
          kind: "esquema",
          title: "Qué pedir según lo que tenés",
          intro: "El punto de partida define el pedido.",
          diagram: {
            type: "matriz",
            xLabel: "Escribir ↔ Ordenar",
            yLabel: "Parto de cero ↔ Parto de un texto",
            cells: [
              { title: "Escribir desde cero", text: "«Escribime un mensaje para…» con las tres partes." },
              { title: "Ordenar desde cero", text: "«Armame un plan, una lista o una tabla con estos datos…»" },
              { title: "Mejorar un texto tuyo", text: "«Corregí los errores sin cambiar lo que digo.»" },
              { title: "Entender un documento", text: "Subirlo y pedir «resumí en cinco puntos»." },
            ],
          },
        },
        {
          kind: "audiovisual",
          format: "podcast",
          title: "Podcast: escribir, resumir y organizar con IA",
          minutes: 5,
          script: [
            "Por qué escribir y organizar son las tareas en las que más tiempo ahorra la IA.",
            "Mensajes y mails: contar qué decir, a quién y con qué tono, y revisar siempre antes de mandar.",
            "Corregir un texto propio sin perder tu forma de escribir.",
            "Resumir un documento subiéndolo: qué preguntar y qué no subir.",
            "Organizar la semana, un viaje, un presupuesto o una lista, pidiendo el formato.",
            "Lo que se repite en todo: vos decidís qué decir y revisás antes de usar.",
          ],
        },
        {
          kind: "infografia",
          title: "Mapa del módulo",
          intro: "Las cuatro tareas, para recorrer de un vistazo.",
          map: {
            center: "Escribir, resumir y organizar",
            branches: [
              { title: "Mensajes y mails", items: ["Qué decir y a quién", "El tono", "Revisar antes de mandar"] },
              { title: "Corregir", items: ["Ortografía y claridad", "Mantener tu voz", "Pedir que marque los cambios"] },
              { title: "Resumir", items: ["Subir el archivo", "Cinco puntos y qué hacer", "Sin datos sensibles"] },
              { title: "Organizar", items: ["La semana en una tabla", "Un viaje", "Un presupuesto", "Listas"] },
            ],
          },
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Ayudas oficiales y una investigación sobre cuánto tiempo ahorra la IA al escribir.",
          items: [
            {
              title: "Centro de ayuda de Gemini",
              url: GEMINI_AYUDA,
              source: "Google",
              kind: "guía",
              note: "Cómo subir archivos y fotos a Gemini.",
            },
            {
              title: "La IA generativa y el tiempo de escritura",
              url: NOY,
              source: "Science",
              kind: "investigación",
              note: "Un experimento con tareas de escritura del trabajo: con IA se terminaron más rápido y con mejor calidad.",
              lang: "en",
            },
          ],
        },
        {
          kind: "practica",
          title: "Un mensaje, un resumen y un plan",
          intro: "Segunda parte de tu kit: tres tareas reales de tu semana resueltas con la IA.",
          steps: [
            "Escribí con la IA un mensaje o un mail que tengas que mandar esta semana.",
            "Subí un documento que tengas que leer y pedí un resumen y qué tenés que hacer.",
            "Armá con la IA un plan: tu semana, un viaje, un presupuesto o una lista de compras.",
            "Revisá cada resultado antes de usarlo y guardá los pedidos en tu kit.",
          ],
          prompt: `Resumí este documento en cinco puntos, en palabras simples.
Después decime:
- si tengo que hacer algo y para cuándo,
- qué partes conviene que lea con atención.
Si algo no está claro en el documento, decímelo en lugar de suponerlo.`,
          checklist: [
            "El mensaje dice lo que querés decir y los datos son correctos.",
            "El documento que subiste no tenía datos sensibles (o los tapaste).",
            "Comparaste el resumen con el documento en al menos un punto.",
            "El plan tiene el formato que pediste (tabla o lista).",
          ],
          entrega: {
            title: "Un mensaje, un resumen y un plan",
            ask: "Contá las tres tareas que resolviste: el mensaje o mail, el documento que resumiste y el plan que armaste. Para cada una, copiá el pedido que usaste y contá qué ajustaste. En el resumen, contá si comparaste algún punto con el documento original y si encontraste algo que la IA no había entendido bien.",
            maxWords: 450,
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Qué hacés siempre antes de mandar un mail escrito con IA?", back: "Lo leés completo y revisás fechas, nombres y números." },
            { front: "¿Cómo pedís que corrija sin cambiar tu estilo?", back: "«Solo corregí los errores y mantené mi forma de escribir.»" },
            { front: "¿Dónde se sube un archivo?", back: "Con el botón del clip o del signo + al lado del recuadro para escribir." },
            { front: "¿Qué documentos no conviene subir?", back: "Los que tienen datos muy sensibles, salvo que los tapes antes." },
            { front: "¿Cómo conseguís un plan ordenado?", back: "Dándole todos los datos y pidiendo el formato: «en una tabla de lunes a viernes»." },
          ],
        },
      ],
      bibliografia: [
        `Noy, S., & Zhang, W. (2023). Experimental evidence on the productivity effects of generative artificial intelligence. *Science, 381*(6654), 187-192. [${NOY}](${NOY})`,
      ],
      quiz: [
        {
          prompt: "Querés que la IA corrija tu texto pero que siga sonando a vos. ¿Qué le pedís?",
          options: [
            "«Mejorá este texto»",
            "«Solo corregí los errores y mantené mi forma de escribir»",
            "«Escribilo de nuevo»",
            "«Hacelo más largo»",
          ],
          correct: 1,
          explanation: "Si no lo aclarás, la IA tiende a cambiar el estilo.",
        },
        {
          prompt: "¿Qué conviene hacer con un mail escrito por la IA antes de mandarlo?",
          options: ["Mandarlo sin leer", "Leerlo y revisar los datos", "Mandarlo dos veces", "Borrarlo"],
          correct: 1,
          explanation: "La IA puede poner un dato equivocado: lo revisás antes de mandarlo.",
        },
        {
          prompt: "Tenés que entender el reglamento del consorcio. ¿Qué es lo más práctico?",
          options: [
            "Copiarlo a mano en el chat",
            "Subir el archivo y pedir un resumen con lo que tenés que hacer",
            "Pedirle a la IA que lo invente",
            "No usar la IA para eso",
          ],
          correct: 1,
          explanation: "Se sube el archivo y se pregunta lo que necesitás saber.",
        },
        {
          prompt: "¿Cuál de estos documentos NO deberías subir tal cual?",
          options: ["Un folleto de un museo", "Las instrucciones de la heladera", "Una historia clínica de un familiar", "El menú de un restaurante"],
          correct: 2,
          explanation: "Los datos de salud de otras personas son sensibles: no se suben, o se tapan antes.",
        },
        {
          prompt: "Querés tu semana organizada de un vistazo. ¿Qué agregás al pedido?",
          options: ["«En una tabla de lunes a viernes»", "«Hacelo como quieras»", "Nada", "«Con muchos emojis»"],
          correct: 0,
          explanation: "Pedir el formato es la tercera parte de la fórmula: cómo lo querés.",
        },
      ],
    },

    // ───────────────────────── MÓDULO 3 ─────────────────────────
    {
      title: "En el celular: voz, fotos y cámara",
      goal: "Usar la IA desde el celular hablando en lugar de escribir, preguntando con una foto y conversando en vivo con la cámara, y crear una imagen simple.",
      steps: [
        {
          kind: "lectura",
          title: "La IA en el bolsillo",
          body: `En el celular la IA se vuelve todavía más práctica: no hace falta escribir, podés **hablarle**, mostrarle **una foto** o incluso **la cámara en vivo**. Es ideal para cuando estás en la calle, cocinando o con las manos ocupadas.

## Instalar la aplicación oficial

Buscá la aplicación en Google Play o en la App Store y fijate que la publique la empresa correcta: **Google** (Gemini), **OpenAI** (ChatGPT) o **Anthropic** (Claude). Hay muchas aplicaciones con nombres parecidos que cobran o piden datos. Entrá con la misma cuenta que usás en la computadora y vas a ver tus conversaciones en los dos lados.

## Hablar en lugar de escribir

Hay dos formas:

- **Dictar:** tocás el **micrófono**, hablás y el texto aparece escrito. Después lo mandás como siempre.
- **Conversar con la voz:** tocás el botón de **voz en vivo** (en Gemini se llama **Live** y en ChatGPT y Claude es el ícono de **ondas de sonido**). La IA te responde hablando y podés interrumpirla, como en una llamada.

:::ejemplo Conversación con la voz
Mientras cocinás: «Estoy haciendo un bizcochuelo y no tengo manteca. ¿Con qué la reemplazo?» … «¿Y cuánto aceite pongo si la receta lleva 100 gramos de manteca?»
:::

## Preguntar con una foto

Tocá el **clip**, el signo **+** o el ícono de **cámara**, sacá una foto o elegí una de tu galería y preguntá:

- **Un cartel o un menú en otro idioma:** «Traducime esto.»
- **Una boleta o una factura:** «¿Qué es este cargo? ¿Cuánto tengo que pagar y para cuándo?»
- **Una planta:** «¿Qué planta es y cómo la cuido?»
- **Un aparato:** «¿Qué significa esta luz que titila en el lavarropas?»
- **Un problema de la tarea de tus hijos:** «Explicame cómo se resuelve, así se lo explico yo.»

:::idea Foto clara, respuesta mejor
Sacá la foto con buena luz, de frente y que se vea entero lo que querés preguntar. Si la respuesta no coincide con lo que ves, sacá otra foto más cerca.
:::

## La cámara en vivo

En Gemini Live y en el modo de voz de ChatGPT podés **encender la cámara** durante la conversación y mostrarle lo que tenés adelante: «¿Qué cable va en cada lugar?», «¿Esta fruta ya está madura?». Es como hacer una videollamada con alguien que te ayuda.

## Crear una imagen simple

Gemini y ChatGPT también **crean imágenes** a partir de una descripción. Sirve para una tarjeta de cumpleaños, una invitación o un dibujo para un cartel:

«Creá una tarjeta de cumpleaños para mi sobrina de 7 años que ama los dinosaurios: un dinosaurio verde con un gorrito de fiesta y globos, estilo dibujo infantil, colores alegres. Sin texto.»

El texto conviene agregarlo vos después (en el celular, con la opción de editar la foto), porque las letras dentro de la imagen a veces salen con errores.

:::atencion Cuidado con las fotos
No le mandes fotos de documentos de identidad, de tarjetas ni de personas que no te dieron permiso. Tampoco pidas imágenes de personas reales.
:::

:::pasos Hablar y preguntar con una foto desde el celular
1. Instalá la aplicación oficial de la herramienta que usás y entrá con tu cuenta.
2. Tocá el **micrófono** y dictá un pedido. Mandalo.
3. Probá la **voz en vivo** (en Gemini, **Live**; en ChatGPT y Claude, el ícono de ondas) y hacé una pregunta hablando.
4. Tocá el **clip**, el signo **+** o la **cámara**, sacá una foto de algo que quieras entender y preguntá.
5. Si querés, encendé la cámara durante la conversación en vivo y mostrale lo que tenés adelante.

Si no lo encontrás:
- [Guía oficial de Gemini Live](${GEMINI_LIVE})
- [Guía oficial del modo de voz de Claude](${CLAUDE_VOZ}) (en inglés)
- Preguntale a la misma IA: «¿Cómo uso la voz en vivo en el celular?».
:::`,
        },
        {
          kind: "esquema",
          title: "Cuatro formas de usarla en el celular",
          intro: "De la más simple a la más completa.",
          diagram: {
            type: "capas",
            layers: [
              { title: "Dictar", text: "Tocás el micrófono, hablás y se escribe solo." },
              { title: "Conversar con la voz", text: "Te responde hablando, como en una llamada." },
              { title: "Preguntar con una foto", text: "Sacás una foto y preguntás qué es o qué dice." },
              { title: "Cámara en vivo", text: "Le mostrás lo que tenés adelante mientras conversan." },
            ],
          },
        },
        {
          kind: "audiovisual",
          format: "video",
          title: "Video: la IA en el celular, con voz, fotos y cámara",
          minutes: 5,
          script: [
            "Bienvenida al módulo 3: en el celular no hace falta escribir.",
            "Instalar la aplicación oficial y reconocer las copias.",
            "Dictar y conversar con la voz, con el ejemplo del bizcochuelo sin manteca.",
            "Preguntar con una foto: carteles, boletas, plantas, aparatos y tareas, y cómo sacar una buena foto.",
            "La cámara en vivo, como una videollamada con alguien que te ayuda.",
            "Crear una imagen simple para una tarjeta y los cuidados con las fotos.",
          ],
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Las guías oficiales de voz y cámara.",
          items: [
            {
              title: "Hablar con Gemini Live",
              url: GEMINI_LIVE,
              source: "Google",
              kind: "guía",
              note: "Cómo conversar con la voz y compartir la cámara o la pantalla.",
            },
            {
              title: "Usar el modo de voz en Claude",
              url: CLAUDE_VOZ,
              source: "Anthropic",
              kind: "guía",
              note: "Cómo activar la voz en el celular y elegir el idioma.",
              lang: "en",
            },
          ],
        },
        {
          kind: "practica",
          title: "Tu IA en el celular",
          intro: "Tercera parte de tu kit: usar la IA desde el celular en situaciones reales.",
          steps: [
            "Instalá la aplicación oficial y entrá con tu cuenta.",
            "Resolvé algo hablando con la voz en vivo.",
            "Sacale una foto a algo que no entiendas (una boleta, un cartel, un aparato) y preguntá.",
            "Creá una imagen simple para una tarjeta o un cartel.",
          ],
          prompt: `[Con la foto adjunta]
¿Qué es esto y qué dice? Explicámelo en palabras simples.
Si tengo que hacer algo (pagar, configurar, cuidar), decime qué y en qué orden.
Si no se ve bien en la foto, decímelo y te mando otra.`,
          checklist: [
            "Instalaste la aplicación oficial, no una copia.",
            "Probaste dictar y conversar con la voz.",
            "La foto que mandaste no tenía documentos, tarjetas ni personas sin permiso.",
            "Revisaste que la respuesta coincida con lo que ves.",
          ],
          entrega: {
            title: "Tu IA en el celular",
            ask: "Contá qué resolviste con la voz en vivo y qué le preguntaste con una foto. ¿La respuesta coincidió con lo que veías? Describí la imagen que creaste y para qué la usaste o la vas a usar. Contá cuál de las formas de usarla en el celular te resultó más útil y por qué.",
            maxWords: 400,
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Cómo reconocés la aplicación oficial?", back: "Porque la publica Google (Gemini), OpenAI (ChatGPT) o Anthropic (Claude)." },
            { front: "¿Qué diferencia hay entre dictar y conversar con la voz?", back: "Al dictar se escribe tu mensaje. En la voz en vivo la IA te responde hablando." },
            { front: "¿Cómo sacás una buena foto para preguntar?", back: "Con buena luz, de frente y que se vea entero lo que querés preguntar." },
            { front: "¿Qué fotos no se mandan?", back: "Documentos de identidad, tarjetas y personas que no dieron permiso." },
            { front: "¿Por qué agregar el texto de la tarjeta después?", back: "Porque las letras dentro de la imagen a veces salen con errores." },
          ],
        },
      ],
      bibliografia: [
        `Google. (s. f.). *Hablar con Gemini Live*. Ayuda de las Apps de Gemini. [${GEMINI_LIVE}](${GEMINI_LIVE})`,
        `Anthropic. (s. f.). *Using voice mode on Claude mobile apps*. Claude Help Center. [${CLAUDE_VOZ}](${CLAUDE_VOZ})`,
      ],
      quiz: [
        {
          prompt: "Estás cocinando con las manos ocupadas. ¿Qué forma de usar la IA conviene?",
          options: ["Escribir un mensaje largo", "Conversar con la voz en vivo", "Mandar un mail", "Ninguna"],
          correct: 1,
          explanation: "La voz en vivo responde hablando y no necesitás tocar el celular.",
        },
        {
          prompt: "Encontraste en la tienda una aplicación «Chat IA Gemini Pro Gratis» de una empresa desconocida. ¿Qué hacés?",
          options: [
            "La instalás porque dice Gemini",
            "Buscás la oficial, publicada por Google",
            "Le das tus datos para probar",
            "Pagás la suscripción",
          ],
          correct: 1,
          explanation: "Hay muchas copias: la oficial la publica la empresa dueña de la herramienta.",
        },
        {
          prompt: "Llegó una boleta con un cargo que no entendés. ¿Qué es lo más práctico?",
          options: [
            "Sacarle una foto y preguntarle a la IA qué es ese cargo",
            "Pagarla sin mirar",
            "Mandar una foto de tu tarjeta de crédito",
            "Tirarla",
          ],
          correct: 0,
          explanation: "La foto con la pregunta resuelve la duda. Sin mandar datos de tarjetas.",
        },
        {
          prompt: "La IA te dice que tu planta es un cactus, pero claramente tiene hojas grandes. ¿Qué hacés?",
          options: [
            "Le creés igual",
            "Sacás otra foto más clara y le decís que no coincide",
            "Dejás de usarla",
            "Le das la razón",
          ],
          correct: 1,
          explanation: "Si la respuesta no coincide con lo que ves, mandás otra foto y se lo decís.",
        },
        {
          prompt: "¿Qué conviene hacer con el texto de una tarjeta creada con IA?",
          options: [
            "Pedir que la IA escriba todo dentro de la imagen",
            "Pedir la imagen sin texto y agregarlo vos después",
            "No poner texto nunca",
            "Escribirlo en inglés",
          ],
          correct: 1,
          explanation: "Las letras dentro de la imagen pueden salir con errores: es más seguro agregarlas vos.",
        },
      ],
    },

    // ───────────────────────── MÓDULO 4 ─────────────────────────
    {
      title: "Usarla con criterio y con cuidado",
      goal: "Revisar lo que responde la IA, saber para qué no usarla, cuidar tus datos, reconocer estafas con voces y videos falsos y armar tu kit personal de pedidos.",
      steps: [
        {
          kind: "lectura",
          title: "Sacarle provecho sin que te juegue en contra",
          body: `Ya sabés usarla para muchas cosas. Este módulo es para usarla **bien**: saber cuándo confiar, cuándo revisar y cómo cuidarte.

## La IA se equivoca, y con seguridad

A veces la IA **inventa** un dato, una fecha, un nombre o una dirección y lo dice con total seguridad. No lo hace a propósito: arma las respuestas a partir de lo que es más probable, no consultando una lista de datos verdaderos. Por eso conviene revisar lo importante.

:::ejemplo Un dato inventado
Pedido: «¿Qué horario tiene la farmacia de turno de mi barrio hoy?»
La IA puede responder un horario que suena perfecto… y que no es real. Para eso, mejor la página oficial o un llamado.
:::

**Cómo revisar:**

- **Preguntá de dónde lo sacó:** «¿De dónde sale ese dato? Pasame el enlace.» Después abrí el enlace y fijate que diga eso.
- **Contrastá** con una fuente oficial (la página del organismo, del banco, del médico).
- **Desconfiá** de números exactos, citas textuales, leyes y direcciones si no tienen fuente.
- **Preguntale lo mismo de otra forma** o en otra herramienta: si las respuestas no coinciden, hay que revisar.

## Para qué no usarla sola

La IA puede ayudarte a **entender** o a **preparar preguntas**, pero no reemplaza a un profesional en:

- **Salud:** síntomas, medicamentos, dosis. Sirve para entender lo que te dijo el médico, no para decidir un tratamiento.
- **Temas legales:** contratos, herencias, despidos.
- **Plata e inversiones:** préstamos, inversiones, impuestos.

:::idea Usala para preparar la consulta
«Mañana tengo turno con el cardiólogo por presión alta. ¿Qué preguntas le conviene hacer?» Es un uso excelente: llegás mejor preparado y el profesional decide.
:::

## Tus datos

Lo que escribís puede quedar guardado en tu cuenta y, en algunos casos, usarse para mejorar la herramienta. Para cuidarte:

- **No escribas** contraseñas, números de tarjeta ni de documento, ni datos de salud de otras personas.
- **Revisá la configuración:** en ChatGPT podés desactivar que tus conversaciones se usen para mejorar el modelo (en **Configuración**, **Controles de datos**). En Gemini podés pausar o borrar la **Actividad en las Apps de Gemini**.
- **Borrá** las conversaciones que ya no necesites.

## Estafas con voces y videos falsos

Con IA se puede **imitar la voz de una persona** con unos segundos de audio y crear **videos falsos** de famosos. Las estafas más comunes:

- Un llamado o un audio de un «familiar» desesperado que pide plata urgente.
- Un video de un famoso o de un político que recomienda una inversión «segura».
- Un mensaje del «banco» con un enlace para «verificar tu cuenta».

**Cómo cuidarte:**

- **Cortá y llamá vos** al número que ya tenés de esa persona.
- **Acordá con tu familia una palabra secreta** para emergencias, que solo ustedes conozcan.
- **Nunca** pases códigos que te llegan por mensaje ni transfieras plata por un pedido urgente sin confirmar.
- Desconfiá de las inversiones que prometen ganancias seguras, aunque las recomiende alguien famoso en un video.

:::atencion Si te pasa
Si sospechás una estafa, no respondas. Avisá a tu banco por los canales oficiales y contale a tu familia, para que estén atentos.
:::

## Tu kit personal

Durante el curso fuiste guardando pedidos en tu nota «Mi kit de IA». Ahora ordenalo para que te sirva de verdad: agrupá los pedidos por tema (escribir, organizar, celular, consultas) y dejalos con corchetes donde va lo que cambia cada vez, por ejemplo «Escribime un mail para [a quién] sobre [tema], en tono [formal o amable]». Así, la próxima vez solo completás y pegás.

:::pasos Revisar tu configuración de privacidad
1. En **ChatGPT**: tocá tu nombre o tu foto, entrá a **Configuración** y después a **Controles de datos**. Ahí podés desactivar **Mejorar el modelo para todos**.
2. En **Gemini**: abrí el menú, entrá a **Actividad** (o **Actividad en las Apps de Gemini**) y elegí si querés pausarla o borrar lo guardado.
3. En **Claude**: entrá a **Configuración** y después a **Privacidad** para ver cómo se usan tus conversaciones.
4. Borrá las conversaciones que ya no necesites desde la lista de conversaciones.
5. Anotá en tu kit qué configuraste, para recordarlo.

Si no lo encontrás:
- [Guía oficial de ChatGPT: controles de datos](${CHATGPT_DATOS}) (en inglés)
- [Guía oficial de Gemini: actividad en las Apps de Gemini](${GEMINI_ACTIVIDAD})
- Preguntale a la misma IA: «¿Dónde están las opciones de privacidad en la versión actual?».
:::`,
        },
        {
          kind: "esquema",
          title: "Confiar, revisar o consultar",
          intro: "Qué hacer según el tipo de respuesta.",
          diagram: {
            type: "comparacion",
            left: {
              title: "Podés usarla tranquilo",
              items: ["Redactar y corregir textos tuyos", "Ideas, listas y planes", "Explicar algo para entenderlo", "Preparar preguntas para una consulta"],
            },
            right: {
              title: "Revisá o consultá",
              items: ["Datos, fechas, horarios y direcciones", "Salud, temas legales y plata", "Citas textuales y leyes", "Pedidos urgentes de plata por voz o video"],
            },
          },
        },
        {
          kind: "audiovisual",
          format: "podcast",
          title: "Podcast: usar la IA con criterio y con cuidado",
          minutes: 5,
          script: [
            "Por qué la IA a veces inventa datos con total seguridad, con el ejemplo de la farmacia de turno.",
            "Cómo revisar: pedir la fuente, contrastar con la página oficial y preguntar de otra forma.",
            "Para qué no usarla sola: salud, temas legales y plata, y cómo usarla para preparar la consulta.",
            "Tus datos: qué no escribir y dónde está la configuración de privacidad.",
            "Estafas con voces y videos falsos: cortar y llamar vos, la palabra secreta familiar, nunca pasar códigos.",
            "Tu kit personal de pedidos, ordenado por tema y listo para completar.",
          ],
        },
        {
          kind: "infografia",
          title: "Mapa del módulo",
          intro: "Lo central para usar la IA con criterio.",
          map: {
            center: "Usarla con criterio",
            branches: [
              { title: "Revisar", items: ["Pedir la fuente", "Contrastar con lo oficial", "Desconfiar de números sin fuente"] },
              { title: "No sola", items: ["Salud", "Temas legales", "Plata", "Sí para preparar la consulta"] },
              { title: "Tus datos", items: ["Nada de contraseñas ni tarjetas", "Configuración de privacidad", "Borrar lo que no necesitás"] },
              { title: "Estafas", items: ["Cortar y llamar vos", "Palabra secreta familiar", "Nunca pasar códigos"] },
            ],
          },
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Guías oficiales de privacidad y un aviso sobre estafas con voces clonadas.",
          items: [
            {
              title: "Controles de datos en ChatGPT",
              url: CHATGPT_DATOS,
              source: "OpenAI",
              kind: "guía",
              note: "Cómo evitar que tus conversaciones se usen para mejorar el modelo.",
              lang: "en",
            },
            {
              title: "Actividad en las Apps de Gemini",
              url: GEMINI_ACTIVIDAD,
              source: "Google",
              kind: "guía",
              note: "Cómo pausar, revisar y borrar lo que guarda Gemini.",
            },
            {
              title: "Estafas de emergencias familiares",
              url: FTC_VOCES,
              source: "Comisión Federal de Comercio de Estados Unidos (FTC)",
              kind: "guía",
              note: "Cómo funcionan las estafas con voces clonadas y qué hacer si te llaman.",
              lang: "en",
            },
            {
              title: "La frontera irregular de la IA",
              url: DELLACQUA,
              source: "Harvard Business School",
              kind: "investigación",
              note: "Un experimento que muestra que la IA ayuda mucho en algunas tareas y hace equivocar en otras.",
              lang: "en",
            },
          ],
        },
        {
          kind: "practica",
          title: "Tus reglas y tu kit personal",
          intro: "Cuarta parte de tu kit: revisar una respuesta, configurar tu privacidad y dejar tu kit ordenado.",
          steps: [
            "Hacele a la IA una pregunta sobre un dato concreto (un horario, una fecha, un trámite) y verificalo con la fuente oficial.",
            "Revisá y ajustá la configuración de privacidad de tu herramienta.",
            "Hablá con tu familia sobre las estafas con voces falsas y acuerden una palabra secreta.",
            "Ordená tu kit: agrupá los pedidos por tema y dejalos con corchetes para completar.",
          ],
          prompt: `Te paso los pedidos que guardé durante el curso. Ordenalos por tema (escribir, organizar, celular, consultas) y convertí cada uno en una plantilla, con corchetes donde va lo que cambia cada vez. No agregues pedidos nuevos.
[Pegá acá tus pedidos]`,
          checklist: [
            "Verificaste al menos un dato con una fuente oficial.",
            "Revisaste la configuración de privacidad.",
            "Tu kit está ordenado por tema y con plantillas para completar.",
            "Tenés claras tus reglas: qué no escribir y qué consultar con un profesional.",
          ],
          entrega: {
            title: "Tus reglas y tu kit personal",
            ask: "Contá qué dato le preguntaste a la IA y si coincidió con la fuente oficial. Explicá qué cambiaste en la configuración de privacidad. Escribí tus tres reglas personales para usar la IA con cuidado (por ejemplo, qué no vas a escribir nunca y qué vas a consultar siempre con un profesional). Pegá tu kit ordenado con al menos seis pedidos.",
            maxWords: 600,
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Por qué la IA a veces inventa datos?", back: "Porque arma las respuestas con lo más probable, no consultando una lista de datos verdaderos." },
            { front: "¿Cómo revisás un dato importante?", back: "Pedís la fuente, abrís el enlace y lo contrastás con la página oficial." },
            { front: "¿Para qué temas no se usa sola?", back: "Salud, temas legales y plata: sirve para entender o preparar la consulta." },
            { front: "Te llega un audio de un familiar pidiendo plata urgente. ¿Qué hacés?", back: "Cortás y lo llamás vos al número que ya tenés, o preguntás la palabra secreta." },
            { front: "¿Cómo dejás tu kit listo para usar?", back: "Ordenado por tema y con corchetes donde va lo que cambia cada vez." },
          ],
        },
      ],
      bibliografia: [
        `Ji, Z., Lee, N., Frieske, R., Yu, T., Su, D., Xu, Y., Ishii, E., Bang, Y. J., Madotto, A., & Fung, P. (2023). Survey of hallucination in natural language generation. *ACM Computing Surveys, 55*(12), 1-38. [${JI}](${JI})`,
        `Dell'Acqua, F., McFowland, E., III, Mollick, E. R., Lifshitz-Assaf, H., Kellogg, K., Rajendran, S., Krayer, L., Candelon, F., & Lakhani, K. R. (2023). *Navigating the jagged technological frontier: Field experimental evidence of the effects of AI on knowledge worker productivity and quality* (Working Paper 24-013). Harvard Business School. [${DELLACQUA}](${DELLACQUA})`,
        `Federal Trade Commission. (s. f.). *Family emergency scams*. Consumer Advice. [${FTC_VOCES}](${FTC_VOCES})`,
      ],
      quiz: [
        {
          prompt: "La IA te dio la dirección y el horario de una oficina pública. ¿Qué hacés?",
          options: [
            "Vas directo, seguro que está bien",
            "Lo verificás en la página oficial de la oficina",
            "Le preguntás a la IA si está segura y le creés",
            "Lo compartís con todos tus contactos",
          ],
          correct: 1,
          explanation: "Direcciones, horarios y fechas se verifican en la fuente oficial.",
        },
        {
          prompt: "¿Cuál es el mejor uso de la IA antes de una consulta médica?",
          options: [
            "Que te indique qué medicamento tomar",
            "Preparar las preguntas para hacerle al médico",
            "Reemplazar la consulta",
            "Calcular la dosis",
          ],
          correct: 1,
          explanation: "Sirve para llegar mejor preparado. Las decisiones de salud las toma el profesional.",
        },
        {
          prompt: "Te llega un audio con la voz de tu hijo pidiendo que le transfieras plata ya. ¿Qué hacés primero?",
          options: [
            "Transferís enseguida",
            "Cortás y lo llamás vos a su número de siempre",
            "Le mandás el código que te llegó por mensaje",
            "Respondés el audio con tus datos bancarios",
          ],
          correct: 1,
          explanation: "Con IA se puede imitar una voz: siempre se confirma llamando vos.",
        },
        {
          prompt: "¿Dónde se desactiva en ChatGPT que tus conversaciones se usen para mejorar el modelo?",
          options: ["En Configuración, Controles de datos", "No se puede", "Borrando la aplicación", "En la tienda de aplicaciones"],
          correct: 0,
          explanation: "Está en Configuración, Controles de datos: «Mejorar el modelo para todos».",
        },
        {
          prompt: "Ves un video de un famoso que recomienda una inversión con ganancia segura. ¿Qué pensás?",
          options: [
            "Que es una oportunidad",
            "Que puede ser un video falso hecho con IA y una estafa",
            "Que si lo dice un famoso es cierto",
            "Que conviene invertir rápido",
          ],
          correct: 1,
          explanation: "Las promesas de ganancias seguras con videos de famosos son una estafa frecuente.",
        },
      ],
    },
  ],
  deliverable: {
    title: "Tu kit personal de IA para el día a día",
    description:
      "Un kit con los pedidos que probaste y te sirvieron, ordenado por tema y listo para completar, más tus reglas personales para usar la IA con criterio y con cuidado.",
    steps: [
      "Tres conversaciones reales con la fórmula de las tres partes (módulo 1).",
      "Un mensaje, un resumen de un documento y un plan (módulo 2).",
      "Usos en el celular: voz en vivo, una pregunta con foto y una imagen creada (módulo 3).",
      "Un dato verificado, la privacidad configurada, tus reglas y tu kit ordenado (módulo 4).",
      "Un texto de integración sobre cómo vas a usar la IA de ahora en más.",
    ],
    criteria: [
      "Los pedidos tienen las tres partes y se ajustaron conversando.",
      "Las tareas resueltas son reales y útiles para tu día a día.",
      "Se revisaron los resultados antes de usarlos y se verificó al menos un dato.",
      "No se compartieron datos privados y se revisó la configuración de privacidad.",
      "El kit está ordenado por tema y con plantillas para completar.",
    ],
    integracion: {
      ask: "Contá cómo usabas la IA antes del curso y cómo la vas a usar de ahora en más. ¿Qué tres pedidos de tu kit creés que vas a usar más seguido? ¿Qué tarea te ahorró más tiempo? ¿Qué cuidado vas a tener siempre? Si tuvieras que explicarle a alguien de tu familia cómo empezar, ¿qué le dirías?",
      maxWords: 300,
    },
  },
  final: [
    {
      prompt: "¿Cuáles son las tres partes de un buen pedido?",
      options: ["Saludo, pregunta y despedida", "Qué querés, el contexto y cómo lo querés", "Título, texto y firma", "Nombre, edad y ciudad"],
      correct: 1,
      explanation: "Con qué querés, el contexto y cómo lo querés, la respuesta mejora mucho.",
    },
    {
      prompt: "La respuesta está casi bien, pero es muy larga. ¿Qué hacés?",
      options: ["Empezás de cero", "Le pedís «más corto» en la misma conversación", "Cambiás de herramienta", "La usás igual"],
      correct: 1,
      explanation: "Se piden cambios conversando, sin empezar de nuevo.",
    },
    {
      prompt: "¿Qué conviene hacer al cambiar de tema?",
      options: ["Seguir en la misma conversación", "Empezar una conversación nueva", "Cerrar la cuenta", "Escribir más rápido"],
      correct: 1,
      explanation: "Una conversación nueva evita que la IA mezcle temas.",
    },
    {
      prompt: "¿Cómo pedís que corrija tu texto sin cambiar tu estilo?",
      options: [
        "«Reescribilo entero»",
        "«Solo corregí los errores y mantené mi forma de escribir»",
        "«Hacelo más largo»",
        "No se puede",
      ],
      correct: 1,
      explanation: "Hay que aclararlo: si no, la IA cambia el estilo.",
    },
    {
      prompt: "Querés entender un documento largo. ¿Qué es lo más práctico?",
      options: [
        "Subirlo con el clip o el signo + y pedir un resumen",
        "Pedirle a la IA que adivine qué dice",
        "Leerlo en voz alta a la IA",
        "No se puede",
      ],
      correct: 0,
      explanation: "Se sube el archivo y se pregunta lo que necesitás saber.",
    },
    {
      prompt: "Estás en un país extranjero frente a un menú que no entendés. ¿Qué hacés?",
      options: ["Le sacás una foto y pedís «traducime esto»", "Pedís cualquier cosa", "Escribís el menú a mano", "Te vas"],
      correct: 0,
      explanation: "La foto con una pregunta es una de las formas más útiles de usarla en el celular.",
    },
    {
      prompt: "¿Qué hacés con un dato importante que te dio la IA, como una fecha de vencimiento?",
      options: [
        "Lo das por cierto",
        "Lo verificás con la fuente oficial",
        "Lo olvidás",
        "Se lo preguntás a otra persona al azar",
      ],
      correct: 1,
      explanation: "La IA puede inventar datos con seguridad: lo importante se verifica.",
    },
    {
      prompt: "¿Para cuál de estos temas la IA NO reemplaza a un profesional?",
      options: ["Una receta de cocina", "Un tratamiento médico", "Una lista de compras", "Un mensaje de cumpleaños"],
      correct: 1,
      explanation: "En salud, temas legales y plata, la IA ayuda a entender, pero decide el profesional.",
    },
    {
      prompt: "¿Cuál de estos datos nunca se escribe en una IA?",
      options: ["Lo que hay en tu heladera", "Tu contraseña del banco", "El tema de un mail", "La ciudad de un viaje"],
      correct: 1,
      explanation: "Contraseñas, tarjetas y documentos nunca se escriben.",
    },
    {
      prompt: "Recibís una llamada con la voz de un familiar que pide plata urgente. ¿Qué te protege mejor?",
      options: [
        "Transferir rápido para ayudar",
        "Cortar, llamar vos al número que ya tenés y usar la palabra secreta familiar",
        "Pasar el código que te llegó por mensaje",
        "Mandar tus datos bancarios",
      ],
      correct: 1,
      explanation: "Las voces se pueden imitar con IA: siempre se confirma por otro medio.",
    },
  ],
};

export default curso;
