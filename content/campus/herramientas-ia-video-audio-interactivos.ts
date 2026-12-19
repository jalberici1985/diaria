import type { CourseContent } from "./types";

const GEMINI_IMAGENES = "https://support.google.com/gemini/answer/14286560?hl=es-419";
const GEMINI_VIDEO = "https://support.google.com/gemini/answer/16126339?hl=es-419";
const GEMINI_CANVAS = "https://support.google.com/gemini/answer/16047321?hl=es-419";
const NOTEBOOK_AUDIO = "https://support.google.com/notebooklm/answer/16212820?hl=es-419";
const CANVA_EDU = "https://www.canva.com/learn/canva-for-education/";
const ELEVEN_TTS = "https://elevenlabs.io/docs/product-guides/playground/text-to-speech";
const SUNO_GRATIS = "https://help.suno.com/en/articles/9601601";
const AUDACITY_MEZCLA = "https://manual.audacityteam.org/man/tutorial_mixing_a_narration_with_background_music.html";
const ADOBE_PODCAST = "https://podcast.adobe.com/en/guides/what-is-enhance-speech";
const HEYGEN_AYUDA = "https://help.heygen.com/en/articles/12903996-quick-avatar-video";
const KLING_PEDIDOS = "https://kling.ai/quickstart/text-to-video-prompt-guide";
const CAPCUT_SUBTITULOS = "https://www.capcut.com/help/how-to-recognise-subtitles";
const CLAUDE_ARTEFACTOS = "https://support.claude.com/en/articles/9487310-what-are-artifacts-and-how-do-i-use-them";
const GENIALLY_ESCAPE = "https://genially.com/templates/games/escape-room";
const LUMI = "https://lumi.education/";
const UNESCO_IAG = "https://unesdoc.unesco.org/ark:/48223/pf0000386693";
const WCAG = "https://www.w3.org/TR/WCAG22/";
const UDL = "https://udlguidelines.cast.org/";
const NOETEL = "https://doi.org/10.3102/0034654321990713";

const curso: CourseContent = {
  slug: "herramientas-ia-video-audio-interactivos",
  welcome:
    "Cada mes aparecen herramientas nuevas de IA para crear imágenes, voces, música, videos y actividades. Probarlas todas lleva tiempo y casi nunca termina en un material listo para clase. Este curso propone otro camino: un tipo de recurso por módulo, las mejores herramientas de cada uno (con sus planes gratuitos) y un paso a paso que termina siempre en algo concreto. Al final vas a tener un kit de recursos para una clase tuya y un método que sirve aunque las herramientas cambien.",
  outcomes: [
    "Elegir la herramienta de IA adecuada para cada tipo de recurso según el propósito, el costo y las licencias.",
    "Crear imágenes, láminas e infografías con pedidos bien escritos y armarlas en una pieza final.",
    "Producir un audio narrado con música de fondo a partir de un guion pensado para el oído.",
    "Producir un video corto con avatar o con clips generados, con subtítulos corregidos.",
    "Crear una actividad interactiva sin programar, publicarla y sumarla al aula virtual con criterios de accesibilidad.",
  ],
  herramientas: [
    { name: "Gemini", url: "https://gemini.google.com", note: "Imágenes con Nano Banana, video con Veo y actividades con Canvas. Plan gratuito con límites diarios." },
    { name: "Claude", url: "https://claude.ai", note: "Guiones y actividades interactivas como artefactos. Plan gratuito con límite diario." },
    { name: "Canva", url: "https://www.canva.com", note: "Armado de láminas, infografías y videos. Gratis (Canva Educación es gratis para docentes verificados de escuelas)." },
    { name: "ElevenLabs", url: "https://elevenlabs.io", note: "Voces narradas en castellano. Plan gratuito de unos minutos por mes, uso no comercial." },
    { name: "Suno", url: "https://suno.com", note: "Música a partir de una descripción. Créditos gratis diarios, uso no comercial." },
    { name: "Audacity", url: "https://www.audacityteam.org", note: "Edición y mezcla de audio. Gratis y libre." },
    { name: "HeyGen", url: "https://www.heygen.com", note: "Avatares que presentan un guion. Plan gratuito de pocos videos por mes con marca de agua." },
    { name: "CapCut", url: "https://www.capcut.com", note: "Edición de video y subtítulos automáticos. Gratis en la web, la computadora y el celular." },
  ],
  primerosPasos: `:::pasos Dejar listas las cuentas del curso
1. Creá o usá tu cuenta de **Google** para Gemini (gemini.google.com) y NotebookLM (notebooklm.google.com).
2. Creá tu cuenta gratuita en **Claude** (claude.ai) y en **Canva** (canva.com). Si trabajás en una escuela, pedí Canva Educación con tu correo institucional.
3. Las cuentas de ElevenLabs, Suno, HeyGen y CapCut las vas a crear en el módulo que las usa: no hace falta abrirlas todas hoy.
4. Armá una carpeta en tu computadora o en tu nube llamada «Kit de recursos» con cuatro subcarpetas: Imagen, Audio, Video e Interactivo.
5. Elegí el tema de una clase tuya: todos los recursos del curso van a ser para esa clase.

Si no lo encontrás:
- [Guía oficial de Canva Educación](${CANVA_EDU}) (en inglés)
- [Guía oficial de Gemini: crear y editar imágenes](${GEMINI_IMAGENES})
- Cada herramienta tiene un buscador de ayuda en su sitio. También podés pedirle a Claude o Gemini: «¿Cómo creo una cuenta gratuita en X?».
:::`,
  modules: [
    // ───────────────────────── MÓDULO 1 ─────────────────────────
    {
      title: "Imágenes, ilustraciones e infografías",
      goal: "Crear con IA una lámina o infografía para una clase: escribir el pedido, elegir la herramienta, corregir conversando y armar la pieza final.",
      steps: [
        {
          kind: "lectura",
          title: "De la idea a la imagen: qué herramienta usar y cómo pedir",
          body: `La imagen es el recurso más simple de producir con IA y el mejor para aprender el método que se repite en todo el curso: **definir el propósito, escribir un buen pedido, generar, corregir conversando y revisar antes de usar**.

## Las mejores herramientas y para qué sirve cada una

| Herramienta | La mejor para | Plan gratuito |
|---|---|---|
| Gemini (Nano Banana) | Crear y editar imágenes conversando, mantener un mismo estilo en varias imágenes | Sí, con límite diario |
| ChatGPT (imágenes) | Escenas complejas e imágenes con texto legible | Sí, con límite diario |
| Ideogram | Carteles, portadas e imágenes con texto en castellano | Sí, con límite |
| Napkin | Convertir un texto en un esquema, un diagrama o una infografía | Sí |
| Canva | Armar la pieza final: lámina, infografía, presentación | Sí (Canva Educación es gratis para docentes verificados de escuelas) |
| Adobe Firefly | Imágenes entrenadas con contenido con licencia, más seguras para uso comercial | Créditos gratis por mes |

**Cómo elegir:** para una ilustración o una escena, Gemini o ChatGPT. Si la imagen lleva texto (un cartel, una portada), ChatGPT o Ideogram. Para un esquema que ordena ideas, Napkin. Y para juntar todo en una pieza prolija, Canva.

## Cómo escribir el pedido

Un buen pedido de imagen tiene cinco partes. No hace falta un lenguaje técnico: alcanza con describir lo que querés ver.

1. **Qué se ve:** el tema, los elementos y su ubicación. «Una mesa de laboratorio con un microscopio, tres tubos de ensayo y un cuaderno abierto».
2. **Estilo:** fotografía realista, ilustración plana, acuarela, dibujo de línea, 3D.
3. **Colores y luz:** «tonos verdes y blancos, luz natural de día».
4. **Formato:** horizontal para una presentación, vertical para el celular, cuadrado para redes.
5. **Qué evitar:** «sin texto», «sin personas», «sin logos».

:::ejemplo Un pedido completo
«Ilustración plana del ciclo del agua para estudiantes de 12 años: un río, una montaña, nubes y lluvia, con flechas que muestran evaporación, condensación y precipitación. Colores celestes y verdes suaves, fondo blanco. Formato horizontal. Sin texto: los nombres los agrego yo.»
:::

## Corregir conversando

La primera imagen casi nunca es la definitiva. En lugar de empezar de cero, pedí cambios puntuales sobre la que tenés: «más simple», «sacá las personas», «el río más ancho», «mismo estilo pero de noche». Gemini y ChatGPT también editan una **imagen que subís vos**: una foto del pizarrón, un esquema dibujado a mano, una imagen vieja que querés actualizar.

:::idea Pedí el texto aparte
Aunque las herramientas escriben cada vez mejor, el texto dentro de la imagen sigue siendo el punto débil: letras cambiadas, palabras inventadas. Lo más seguro es pedir la imagen **sin texto** y agregar títulos y rótulos en Canva.
:::

## Infografías y esquemas

Para una infografía, el camino más rápido es partir del texto. En **Napkin** pegás un párrafo (por ejemplo, las etapas de un proceso), elegís uno de los esquemas que propone y ajustás colores y textos. Después lo descargás y lo sumás a tu lámina en Canva junto con la ilustración.

## Derechos, ética y cuidado

- **Nunca** generes imágenes de personas reales (estudiantes, colegas, figuras públicas) ni subas fotos de estudiantes a estas herramientas.
- Revisá los datos: una IA puede dibujar un mapa con fronteras incorrectas o un órgano con partes que no existen.
- Aclará al pie: «Imagen generada con IA». Muchas herramientas agregan además una marca de agua visible o invisible.
- Para uso comercial (por ejemplo, un material que se vende), revisá la licencia de cada herramienta: no todas lo permiten en el plan gratuito.

:::pasos Una lámina para tu clase, de punta a punta
1. Anotá el propósito de la lámina: tema, destinatarios y dónde se va a ver (pantalla, impreso o celular).
2. Escribí el pedido con las cinco partes (qué se ve, estilo, colores, formato y qué evitar) y pegalo en **Gemini** (opción para crear imágenes) o en **ChatGPT**.
3. Elegí la mejor versión y pedí uno o dos cambios puntuales conversando. Descargala.
4. Si la lámina necesita un esquema, pegá el texto en **Napkin**, elegí un diseño y descargalo.
5. En **Canva**, creá un diseño del tamaño que necesitás, subí la imagen y el esquema, agregá título, rótulos y la aclaración «Imagen generada con IA».
6. Revisá datos, ortografía y legibilidad desde el celular y descargá en PNG (pantalla) o PDF (impresión).

Si no lo encontrás:
- [Guía oficial de Gemini: crear y editar imágenes](${GEMINI_IMAGENES})
- [Guía oficial de Canva Educación](${CANVA_EDU}) (en inglés)
- Pedile a la misma IA: «¿Dónde está la opción para crear imágenes en la versión actual?». Si la respuesta no coincide con lo que ves, la guía oficial manda.
:::`,
        },
        {
          kind: "esquema",
          title: "El método que se repite en todo el curso",
          intro: "Sirve para cualquier herramienta y cualquier tipo de recurso.",
          diagram: {
            type: "proceso",
            steps: [
              { title: "Propósito", text: "Qué querés lograr, para quién y dónde se va a ver." },
              { title: "Pedido", text: "Qué se ve, estilo, colores, formato y qué evitar." },
              { title: "Generar", text: "En la herramienta que mejor sirve a ese propósito." },
              { title: "Corregir", text: "Cambios puntuales conversando, sin empezar de cero." },
              { title: "Revisar", text: "Datos, derechos, accesibilidad y aclaración de uso de IA." },
            ],
          },
        },
        {
          kind: "audiovisual",
          format: "video",
          title: "Video: el método para crear con IA, empezando por la imagen",
          minutes: 5,
          script: [
            "Bienvenida al curso: un tipo de recurso por módulo, las mejores herramientas de cada uno y un kit de recursos para una clase tuya como producto final. En la portada están las herramientas con sus enlaces, cómo se aprueba y los módulos.",
            "El método que se repite en todo el curso: propósito, pedido, generar, corregir y revisar.",
            "Las herramientas de imagen y para qué sirve cada una: Gemini, ChatGPT, Ideogram, Napkin, Canva y Firefly.",
            "Las cinco partes de un buen pedido, con un ejemplo del ciclo del agua.",
            "Corregir conversando, editar una imagen propia y pedir la imagen sin texto.",
            "Derechos y cuidados: nada de personas reales, revisar los datos y aclarar el uso de IA.",
          ],
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Guías oficiales de las herramientas del módulo.",
          items: [
            {
              title: "Crear y editar imágenes con Gemini",
              url: GEMINI_IMAGENES,
              source: "Google",
              kind: "guía",
              note: "Cómo pedir imágenes, editar fotos propias y combinar varias imágenes en una nueva.",
            },
            {
              title: "Canva Educación",
              url: CANVA_EDU,
              source: "Canva",
              kind: "guía",
              note: "Qué incluye la versión gratuita para docentes y cómo pedirla con el correo institucional.",
              lang: "en",
            },
            {
              title: "Guía para el uso de IA generativa en educación e investigación",
              url: UNESCO_IAG,
              source: "UNESCO",
              kind: "guía",
              note: "Criterios éticos y de cuidado para usar IA generativa en la enseñanza.",
            },
          ],
        },
        {
          kind: "practica",
          title: "La lámina de tu clase",
          intro: "Primera pieza del kit: una lámina o infografía creada con IA para la clase que elegiste.",
          steps: [
            "Definí el propósito de la lámina: tema, destinatarios y dónde se va a ver.",
            "Escribí el pedido con las cinco partes y generá la imagen en Gemini o ChatGPT.",
            "Pedí al menos dos cambios conversando hasta llegar a la versión final.",
            "Si suma, creá un esquema con Napkin a partir de un texto de tu clase.",
            "Armá la pieza final en Canva con título, rótulos y la aclaración de uso de IA.",
          ],
          prompt: `Quiero una ilustración para una clase de [materia] sobre [tema], para estudiantes de [nivel o edad].
Qué se ve: [elementos y ubicación].
Estilo: [fotografía realista, ilustración plana, acuarela, dibujo de línea].
Colores y luz: [colores].
Formato: [horizontal, vertical o cuadrado].
Evitá: texto dentro de la imagen, personas reales y logos.`,
          checklist: [
            "La imagen responde al propósito y se entiende sin explicación.",
            "Los datos que muestra son correctos.",
            "El texto está agregado en Canva, sin errores.",
            "No hay personas reales ni marcas. Figura la aclaración de uso de IA.",
          ],
          entrega: {
            title: "La lámina de tu clase",
            ask: "Contá para qué clase es la lámina y qué querés que aprendan con ella. Copiá el pedido que usaste y los cambios que pediste, explicá por qué elegiste esa herramienta y qué revisaste antes de darla por terminada (datos, texto, derechos). Pegá el enlace a la lámina terminada.",
            maxWords: 400,
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Cuáles son las cinco partes de un buen pedido de imagen?", back: "Qué se ve, estilo, colores y luz, formato y qué evitar." },
            { front: "¿Qué herramienta conviene para un esquema a partir de un texto?", back: "Napkin: convierte un párrafo en diagramas e infografías editables." },
            { front: "¿Por qué conviene pedir la imagen sin texto?", back: "Porque el texto generado suele tener errores. Es más seguro agregarlo en Canva." },
            { front: "¿Qué hacés si la primera imagen no te convence?", back: "Pedís cambios puntuales sobre la misma imagen en lugar de empezar de cero." },
            { front: "¿Qué nunca se sube a estas herramientas?", back: "Fotos de estudiantes ni imágenes de personas reales." },
          ],
        },
      ],
      bibliografia: [
        `Miao, F., & Holmes, W. (2023). *Guidance for generative AI in education and research*. UNESCO. [${UNESCO_IAG}](${UNESCO_IAG})`,
        "Mayer, R. E. (2021). *Multimedia learning* (3.ª ed.). Cambridge University Press.",
      ],
      quiz: [
        {
          prompt: "Necesitás un cartel con el título «Semana de la Ciencia» bien escrito. ¿Qué opción es la más segura?",
          options: [
            "Pedir la imagen sin texto y agregar el título en Canva",
            "Pedirle a cualquier herramienta que escriba el título y no revisarlo",
            "Usar Napkin para generar la foto",
            "Copiar una imagen de internet sin licencia",
          ],
          correct: 0,
          explanation: "El texto generado puede salir con errores. Agregarlo en Canva garantiza que esté bien escrito.",
        },
        {
          prompt: "¿Cuál de estos elementos NO forma parte de las cinco partes del pedido?",
          options: ["Qué se ve", "El estilo", "El precio de la herramienta", "Qué evitar"],
          correct: 2,
          explanation: "Las cinco partes son qué se ve, estilo, colores y luz, formato y qué evitar.",
        },
        {
          prompt: "Tenés un párrafo con las etapas de un proceso y querés un esquema. ¿Qué herramienta conviene?",
          options: ["Suno", "Napkin", "HeyGen", "Audacity"],
          correct: 1,
          explanation: "Napkin convierte un texto en esquemas, diagramas e infografías.",
        },
        {
          prompt: "La imagen salió casi bien, pero con personas que no querías. ¿Qué hacés?",
          options: [
            "Empezar una conversación nueva desde cero",
            "Pedir sobre la misma imagen: «sacá las personas»",
            "Abandonar la herramienta",
            "Usarla igual",
          ],
          correct: 1,
          explanation: "Corregir conversando ahorra tiempo y conserva lo que ya estaba bien.",
        },
        {
          prompt: "¿Qué cuidado es correcto al usar imágenes generadas con IA en clase?",
          options: [
            "Subir fotos de los estudiantes para que salgan en la imagen",
            "Aclarar que la imagen fue generada con IA y revisar sus datos",
            "Dar por correctos los datos que muestra",
            "Usarlas en materiales que se venden sin mirar la licencia",
          ],
          correct: 1,
          explanation: "Se aclara el uso de IA, se revisan los datos y no se usan personas reales.",
        },
      ],
    },

    // ───────────────────────── MÓDULO 2 ─────────────────────────
    {
      title: "Audio: narración, voces, podcasts y música",
      goal: "Producir un audio narrado de 2 a 3 minutos con música de fondo: guion para el oído, voz generada, música propia y mezcla final.",
      steps: [
        {
          kind: "lectura",
          title: "Escribir para el oído y darle voz con IA",
          body: `El audio acompaña cuando no se puede mirar una pantalla: en el colectivo, cocinando, caminando. Sirve para presentar una unidad, explicar un concepto en pocos minutos, dar consignas o hacer un resumen para repasar. Con IA se puede producir sin micrófono ni estudio y con voces muy naturales en castellano.

## Las mejores herramientas y para qué sirve cada una

| Herramienta | La mejor para | Plan gratuito |
|---|---|---|
| ElevenLabs | Las voces narradas más naturales en castellano, con acento rioplatense disponible | Sí, unos minutos por mes, uso no comercial |
| Google AI Studio (voces de Gemini) | Narraciones largas con una o dos voces, con indicaciones de tono | Sí, con límite diario |
| NotebookLM | Un podcast automático de dos voces a partir de tus documentos | Sí |
| Adobe Podcast | Limpiar ruido y eco de una grabación hecha con el celular | Sí, con límite diario |
| Suno | Música instrumental o canciones a partir de una descripción | Sí, créditos diarios, uso no comercial |
| Audacity | Editar, cortar y mezclar la voz con la música | Gratis y libre |

**Cómo elegir:** si tenés un guion escrito, ElevenLabs o las voces de Gemini. Si tenés un texto largo y querés una conversación que lo resuma, NotebookLM. Si preferís tu propia voz, grabate con el celular y limpiá el audio con Adobe Podcast.

## Escribir para el oído

Un texto pensado para leer no funciona igual en voz alta. El guion de un audio necesita:

- **Frases cortas**, de una idea cada una.
- **Una pregunta o una situación al comienzo** que despierte interés.
- **Anticipar la estructura:** «Vamos a ver tres cosas…».
- **Repetir lo central** al final, porque quien escucha no puede volver atrás con la vista.
- **Evitar tablas, listas largas y siglas** sin explicar.

:::ejemplo De texto escrito a guion
Texto escrito: «La fotosíntesis (proceso anabólico) transforma energía lumínica en química (ver Tabla 2).»
Guion: «¿De dónde sacan su alimento las plantas? De la luz. En la fotosíntesis, la planta usa la energía del sol para fabricar su propio alimento. Veamos cómo.»
:::

Se le puede pedir a Claude o Gemini que adapte un texto tuyo a guion para el oído. Después lo ajustás con tu forma de hablar.

## Generar la voz

En **ElevenLabs** pegás el guion, elegís una voz en castellano y escuchás. Si una palabra suena mal, probá escribirla como se pronuncia o separar una sigla con puntos. En **Google AI Studio** podés indicar el tono («cálido, pausado, como una docente que explica») y usar dos voces para un diálogo.

:::atencion Clonar una voz
Varias herramientas permiten **clonar una voz** a partir de una grabación. Solo hacelo con tu propia voz o con autorización escrita de la persona. Nunca imites la voz de colegas, estudiantes o figuras públicas.
:::

## La música

En **Suno** describís el estilo y obtenés una pieza original: «instrumental tranquila, piano y cuerdas suaves, sin voz, para fondo de una explicación». Con el plan gratuito la música es para uso no comercial: sirve para tus clases, pero no para un material que se vende. Otra opción es la biblioteca de audio gratuita de YouTube o la música de Canva.

## La mezcla

En **Audacity** importás la voz y la música en dos pistas, bajás bastante el volumen de la música, hacés que entre y salga de forma suave y exportás en MP3. La regla práctica: la música nunca tiene que competir con la voz.

:::pasos Un audio narrado con música, de punta a punta
1. Escribí o adaptá con Claude o Gemini un guion de 300 a 400 palabras para el oído (2 a 3 minutos).
2. En **ElevenLabs** (opción de texto a voz) o en **Google AI Studio** (opción de generar voz), pegá el guion, elegí una voz en castellano, escuchá y corregí pronunciaciones. Descargá el audio.
3. En **Suno**, describí la música («instrumental tranquila, sin voz») y descargá la versión que más te guste.
4. En **Audacity**, abrí la voz y después importá la música: queda en una segunda pista.
5. Bajá el volumen de la pista de música, aplicá un fundido de entrada y de salida. Recortala para que termine con la voz.
6. Exportá en MP3 y escuchalo completo con auriculares antes de compartirlo.

Si no lo encontrás:
- [Guía oficial de ElevenLabs: texto a voz](${ELEVEN_TTS}) (en inglés)
- [Manual oficial de Audacity: mezclar una narración con música](${AUDACITY_MEZCLA}) (en inglés)
- [Guía oficial de NotebookLM: resúmenes en audio](${NOTEBOOK_AUDIO})
:::`,
        },
        {
          kind: "presentacion",
          title: "Del guion al audio, paso a paso",
          intro: "Un recorrido visual por lo que leíste: del texto escrito al MP3 listo para compartir.",
          slides: [
            { tipo: "portada", titulo: "Producir un audio con IA", bajada: "Módulo 2 · Audio" },
            {
              tipo: "comparacion",
              titulo: "Escrito para leer o para escuchar",
              izq: { titulo: "Para leer", items: ["Frases largas", "Tablas y siglas", "Paréntesis y referencias"] },
              der: { titulo: "Para escuchar", items: ["Una idea por frase", "Pregunta inicial", "Repetir lo central al final"] },
            },
            {
              tipo: "tarjetas",
              titulo: "Qué herramienta para qué",
              tarjetas: [
                { icono: "🎙️", titulo: "ElevenLabs", texto: "Narrar un guion con voz natural" },
                { icono: "🗣️", titulo: "NotebookLM", texto: "Podcast de dos voces desde tus textos" },
                { icono: "🎵", titulo: "Suno", texto: "Música original para el fondo" },
                { icono: "🎚️", titulo: "Audacity", texto: "Unir voz y música" },
              ],
            },
            {
              tipo: "pedido",
              titulo: "Un pedido para la música",
              fragmentos: [
                { texto: "Instrumental tranquila,", etiqueta: "Carácter" },
                { texto: "piano y cuerdas suaves,", etiqueta: "Instrumentos" },
                { texto: "sin voz,", etiqueta: "Qué evitar" },
                { texto: "para fondo de una explicación de tres minutos.", etiqueta: "Uso" },
              ],
            },
            {
              tipo: "lista",
              titulo: "La mezcla en Audacity",
              items: ["Voz en una pista y música en otra", "Música bien baja", "Fundido de entrada y de salida", "Exportar en MP3"],
              nota: "La música nunca compite con la voz.",
            },
            {
              tipo: "lista",
              titulo: "Antes de compartir",
              items: ["Nombres y siglas bien pronunciados", "Volumen parejo", "Licencia de la música revisada", "Escuchado completo con auriculares"],
            },
            { tipo: "cierre", frase: "Un buen audio empieza por un guion escrito para el oído.", bajada: "Seguí con el esquema del módulo." },
          ],
        },
        {
          kind: "esquema",
          title: "Qué herramienta de audio según lo que tenés",
          intro: "El punto de partida define la herramienta.",
          diagram: {
            type: "matriz",
            xLabel: "Voz generada ↔ Voz propia",
            yLabel: "Guion propio ↔ Documento largo",
            cells: [
              { title: "Guion y voz generada", text: "ElevenLabs o las voces de Gemini." },
              { title: "Guion y voz propia", text: "Grabar con el celular y limpiar con Adobe Podcast." },
              { title: "Documento y voz generada", text: "NotebookLM arma la conversación." },
              { title: "Documento y voz propia", text: "Pedir a Claude un guion breve y grabarlo." },
            ],
          },
        },
        {
          kind: "audiovisual",
          format: "podcast",
          title: "Podcast: escribir para el oído",
          minutes: 5,
          script: [
            "Apertura: cuándo conviene un audio y qué ventajas tiene para los estudiantes.",
            "Las herramientas de audio y para qué sirve cada una: ElevenLabs, voces de Gemini, NotebookLM, Adobe Podcast, Suno y Audacity.",
            "Escribir para el oído: frases cortas, pregunta inicial, anticipar y repetir. Un ejemplo de texto convertido en guion.",
            "Generar la voz y corregir pronunciaciones. El cuidado al clonar voces.",
            "La música con Suno y sus licencias en el plan gratuito.",
            "La mezcla final: la música siempre por debajo de la voz.",
          ],
        },
        {
          kind: "infografia",
          title: "Mapa del módulo",
          intro: "Las piezas de un audio bien producido.",
          map: {
            center: "Audio narrado",
            branches: [
              { title: "Guion", items: ["Frases cortas", "Pregunta inicial", "Repetir lo central"] },
              { title: "Voz", items: ["ElevenLabs o Gemini", "Pronunciación revisada", "Voz propia con Adobe Podcast"] },
              { title: "Música", items: ["Suno con una descripción", "Uso no comercial en el plan gratuito"] },
              { title: "Mezcla", items: ["Audacity con dos pistas", "Música baja y fundidos", "Exportar en MP3"] },
            ],
          },
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Guías oficiales de las herramientas de audio.",
          items: [
            {
              title: "Texto a voz en ElevenLabs",
              url: ELEVEN_TTS,
              source: "ElevenLabs",
              kind: "documentación",
              note: "Cómo elegir voces, ajustar la estabilidad y generar la narración.",
              lang: "en",
            },
            {
              title: "Resúmenes en audio de NotebookLM",
              url: NOTEBOOK_AUDIO,
              source: "Google",
              kind: "guía",
              note: "Cómo generar y personalizar una conversación en audio a partir de tus fuentes.",
            },
            {
              title: "Qué derechos tenés con el plan gratuito de Suno",
              url: SUNO_GRATIS,
              source: "Suno",
              kind: "documentación",
              note: "Uso no comercial de la música creada con el plan gratuito.",
              lang: "en",
            },
            {
              title: "Mejorar la voz con Adobe Podcast",
              url: ADOBE_PODCAST,
              source: "Adobe",
              kind: "guía",
              note: "Cómo limpiar ruido y eco de una grabación hecha en casa.",
              lang: "en",
            },
          ],
        },
        {
          kind: "practica",
          title: "El audio de tu clase",
          intro: "Segunda pieza del kit: un audio narrado de 2 a 3 minutos con música de fondo.",
          steps: [
            "Elegí qué va a hacer el audio: presentar la clase, explicar un concepto o dar una consigna.",
            "Escribí o adaptá el guion para el oído con la consigna de abajo y ajustalo a tu forma de hablar.",
            "Generá la voz en ElevenLabs o Google AI Studio y corregí pronunciaciones.",
            "Creá la música en Suno y mezclá todo en Audacity.",
            "Escuchalo completo con auriculares y revisá la lista de control.",
          ],
          prompt: `Adaptá este texto a un guion para escuchar, de 300 a 400 palabras, para estudiantes de [nivel].
Usá frases cortas, empezá con una pregunta, anticipá las partes y repetí lo central al final.
Sin tablas, sin listas largas y sin siglas sin explicar. Usá voseo.
Texto: [pegá tu texto].`,
          checklist: [
            "El guion se entiende escuchándolo una sola vez.",
            "La voz pronuncia bien nombres, siglas y números.",
            "La música está por debajo de la voz y tiene fundidos.",
            "La licencia de la voz y de la música permite el uso que le vas a dar.",
          ],
          entrega: {
            title: "El audio de tu clase",
            ask: "Contá para qué momento de la clase es el audio y qué herramientas usaste para la voz, la música y la mezcla. Pegá el guion final, explicá qué cambiaste para que funcione escuchado y qué licencia tiene cada parte. Agregá el enlace al MP3.",
            maxWords: 500,
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Qué distingue a un guion para el oído?", back: "Frases cortas, pregunta inicial, anticipar la estructura y repetir lo central al final." },
            { front: "¿Qué herramienta arma un podcast de dos voces desde tus documentos?", back: "NotebookLM, con sus resúmenes en audio." },
            { front: "¿Qué hacés si grabaste con el celular y hay ruido?", back: "Limpiar la grabación con Adobe Podcast." },
            { front: "¿Qué permite el plan gratuito de Suno?", back: "Crear música para uso no comercial, como tus clases." },
            { front: "¿Cuándo se puede clonar una voz?", back: "Solo la propia o con autorización escrita de la persona." },
          ],
        },
      ],
      bibliografia: [
        "Mayer, R. E. (2021). *Multimedia learning* (3.ª ed.). Cambridge University Press.",
        `Suno. (s. f.). *What rights do I have with the free plan?* Suno Help Center. Recuperado el 18 de diciembre de 2026, de [${SUNO_GRATIS}](${SUNO_GRATIS})`,
      ],
      quiz: [
        {
          prompt: "¿Cuál de estas frases funciona mejor en un guion para escuchar?",
          options: [
            "«El proceso anabólico (ver Tabla 2) transforma energía lumínica en química.»",
            "«¿De dónde sacan su alimento las plantas? De la luz.»",
            "«Según el cuadro 3, punto b, inciso ii…»",
            "«Ver las siglas en el glosario.»",
          ],
          correct: 1,
          explanation: "Una pregunta inicial y frases cortas funcionan mejor al oído.",
        },
        {
          prompt: "Tenés un documento de 20 páginas y querés un resumen en audio con dos voces. ¿Qué herramienta conviene?",
          options: ["Suno", "Audacity", "NotebookLM", "Napkin"],
          correct: 2,
          explanation: "NotebookLM genera conversaciones en audio a partir de tus fuentes.",
        },
        {
          prompt: "¿Qué uso permite la música creada con el plan gratuito de Suno?",
          options: [
            "Cualquier uso, incluso venderla",
            "Uso no comercial, como tus clases",
            "Solo escucharla dentro de Suno",
            "Ninguno",
          ],
          correct: 1,
          explanation: "El plan gratuito permite uso no comercial. Para vender, hace falta un plan pago.",
        },
        {
          prompt: "En la mezcla final, ¿cómo tiene que quedar la música?",
          options: ["Más fuerte que la voz", "Igual de fuerte que la voz", "Bastante más baja que la voz, con fundidos", "Sin cortes ni fundidos"],
          correct: 2,
          explanation: "La música acompaña: nunca compite con la voz.",
        },
        {
          prompt: "Un colega te pide clonar la voz de otro docente para un audio. ¿Qué corresponde?",
          options: [
            "Hacerlo, porque es para una clase",
            "Hacerlo solo con autorización escrita de esa persona",
            "Hacerlo si el audio dura poco",
            "Hacerlo con el plan pago",
          ],
          correct: 1,
          explanation: "Clonar una voz ajena requiere autorización escrita.",
        },
      ],
    },

    // ───────────────────────── MÓDULO 3 ─────────────────────────
    {
      title: "Video y avatares",
      goal: "Producir un video corto de 1 a 2 minutos con avatar o con clips generados, editado y con subtítulos corregidos.",
      steps: [
        {
          kind: "lectura",
          title: "Tres caminos para un video corto con IA",
          body: `El video ayuda a aprender, sobre todo cuando se **suma** a la clase en lugar de reemplazarla y cuando muestra algo que cuesta explicar con palabras: un procedimiento, un lugar, un fenómeno que cambia. Una revisión de 105 estudios en educación superior encontró que agregar video a la enseñanza mejora el aprendizaje, en especial el de habilidades.

## Las mejores herramientas y para qué sirve cada una

| Herramienta | La mejor para | Plan gratuito |
|---|---|---|
| Veo (en Gemini y en Flow) | Clips de video realistas de 8 segundos, con sonido | Con límites de uso, más amplios en planes pagos |
| Kling | Clips generados con buena calidad y créditos gratis | Créditos gratis diarios |
| Runway | Edición creativa y efectos con IA sobre tus videos | Créditos gratis de prueba |
| HeyGen | Un avatar que presenta tu guion, con traducción de voz | Sí, pocos videos por mes con marca de agua |
| Synthesia | Avatares para capacitación institucional | Sí, pocos minutos por mes |
| CapCut | Editar, generar subtítulos automáticos y pasar a formato vertical | Sí |
| Descript | Editar el video como si fuera un texto: borrás palabras y se cortan | Sí, con límite |
| Clipchamp | Edición simple, viene con Windows | Sí |

## Tres caminos

**1. Avatar que explica.** Escribís el guion, elegís un avatar y una voz. La herramienta genera a una persona digital que lo dice. Sirve para consignas, bienvenidas y explicaciones breves. Es rápido, pero puede resultar frío: conviene para piezas cortas.

**2. Clips generados para ilustrar.** Describís cada escena y la herramienta genera clips de 5 a 10 segundos. Sirve para mostrar lo que no podés filmar: el interior de una célula, una escena histórica, un experimento peligroso. Después unís los clips con tu narración del módulo 2.

**3. Tu pantalla o tu cámara, editadas con IA.** Grabás tu pantalla o a vos mismo y la IA ayuda a editar: corta silencios, genera subtítulos y elimina muletillas. Suele ser la opción que genera más cercanía con los estudiantes.

:::idea Cuándo conviene grabarse uno mismo
Si el video es para tus propios estudiantes, tu cara y tu voz generan un vínculo que ningún avatar reemplaza. El avatar conviene cuando el material se reutiliza mucho, se traduce a otro idioma o necesita actualizarse seguido.
:::

## El guion por escenas

Antes de abrir cualquier herramienta, escribí una tabla con dos columnas: **qué se dice** y **qué se ve**. Un video de 1 minuto y medio tiene entre 4 y 6 escenas.

| Escena | Qué se dice | Qué se ve |
|---|---|---|
| 1 | «¿Por qué flota un barco de acero?» | Un barco grande en el puerto |
| 2 | «Todo depende del agua que desplaza.» | Un objeto que entra al agua y el nivel que sube |

## Pedir un clip

Un buen pedido de video suma al pedido de imagen dos cosas: **la acción** (qué pasa) y **el movimiento de cámara** (fija, acercándose, recorriendo). «Un barco de carga entra lentamente al puerto al atardecer, cámara fija desde el muelle, estilo documental realista».

## Subtítulos y formato

Los subtítulos no son un adorno: muchos estudiantes miran videos sin sonido y algunos los necesitan para acceder al contenido. **CapCut** los genera solos, pero siempre hay que corregirlos: nombres propios, términos técnicos y números suelen salir mal.

:::atencion Personas reales y deepfakes
No generes videos que muestren a personas reales diciendo o haciendo cosas que no hicieron. Si usás un avatar, aclaralo en el video. Si creás un avatar con tu propia imagen, leé qué hace la herramienta con tus datos.
:::

:::pasos Un video corto con subtítulos, de punta a punta
1. Elegí el camino: avatar (HeyGen), clips generados (Kling o Veo en Gemini) o tu pantalla grabada.
2. Escribí el guion por escenas en una tabla: qué se dice y qué se ve.
3. Con avatar: en **HeyGen**, elegí un avatar y una voz en castellano, pegá el guion y generá el video.
4. Con clips: describí cada escena (lugar, acción y movimiento de cámara) en **Kling** o en **Gemini** (opción de video) y descargá cada clip.
5. En **CapCut**, creá un proyecto, sumá los clips en orden y la narración del módulo 2, generá los subtítulos automáticos y corregilos uno por uno.
6. Exportá en horizontal (aula virtual) o vertical (celular) y miralo una vez sin sonido para comprobar que se entiende.

Si no lo encontrás:
- [Guía oficial de HeyGen: video rápido con avatar](${HEYGEN_AYUDA}) (en inglés)
- [Guía oficial de Gemini: generar videos con Veo](${GEMINI_VIDEO})
- [Guía oficial de CapCut: subtítulos automáticos](${CAPCUT_SUBTITULOS}) (en inglés)
:::`,
        },
        {
          kind: "esquema",
          title: "Tres caminos para el video",
          intro: "Cada camino sirve para un propósito distinto.",
          diagram: {
            type: "capas",
            layers: [
              { title: "Avatar que explica", text: "Consignas, bienvenidas y materiales que se traducen o se actualizan seguido. HeyGen o Synthesia." },
              { title: "Clips generados", text: "Mostrar lo que no se puede filmar: lugares, épocas, fenómenos. Kling o Veo." },
              { title: "Pantalla o cámara propia", text: "Cercanía con tus estudiantes, editada con IA en CapCut o Descript." },
            ],
          },
        },
        {
          kind: "audiovisual",
          format: "video",
          title: "Video: del guion por escenas al video con subtítulos",
          minutes: 5,
          script: [
            "Apertura: qué dice la investigación sobre el video en la enseñanza y cuándo suma.",
            "Las herramientas de video y para qué sirve cada una: Veo, Kling, Runway, HeyGen, Synthesia, CapCut, Descript y Clipchamp.",
            "Los tres caminos: avatar, clips generados y pantalla o cámara propia. Cuándo conviene grabarse uno mismo.",
            "El guion por escenas: qué se dice y qué se ve.",
            "Cómo pedir un clip: escena, acción y movimiento de cámara.",
            "Subtítulos corregidos, formato horizontal o vertical y el cuidado con las personas reales.",
          ],
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Guías oficiales y una investigación sobre video en la enseñanza.",
          items: [
            {
              title: "Generar videos con Veo en Gemini",
              url: GEMINI_VIDEO,
              source: "Google",
              kind: "guía",
              note: "Cómo pedir un clip, sumarle sonido y partir de una foto.",
            },
            {
              title: "Guía de pedidos de texto a video",
              url: KLING_PEDIDOS,
              source: "Kling",
              kind: "guía",
              note: "Cómo describir el sujeto, el movimiento, la escena, la cámara y la luz.",
              lang: "en",
            },
            {
              title: "Video rápido con avatar",
              url: HEYGEN_AYUDA,
              source: "HeyGen",
              kind: "guía",
              note: "Elegir un avatar, pegar el guion y generar el video.",
              lang: "en",
            },
            {
              title: "El video mejora el aprendizaje en la educación superior",
              url: NOETEL,
              source: "Review of Educational Research",
              kind: "investigación",
              note: "Revisión de 105 estudios: el video suma más cuando complementa la clase y para enseñar habilidades.",
              lang: "en",
            },
          ],
        },
        {
          kind: "practica",
          title: "El video de tu clase",
          intro: "Tercera pieza del kit: un video corto de 1 a 2 minutos con subtítulos corregidos.",
          steps: [
            "Elegí el camino (avatar, clips o pantalla propia) según el propósito del video.",
            "Escribí el guion por escenas con la consigna de abajo y revisalo.",
            "Generá el avatar o los clips.",
            "Editá en CapCut con la narración y corregí los subtítulos.",
            "Miralo una vez sin sonido y otra desde el celular.",
          ],
          prompt: `Escribí el guion de un video de 90 segundos para estudiantes de [nivel] sobre [tema].
Armalo en una tabla con tres columnas: escena, qué se dice y qué se ve.
Entre 4 y 6 escenas. Frases cortas, voseo y una pregunta en la primera escena.
Para cada escena, sumá un pedido para generar el clip: lugar, acción y movimiento de cámara.`,
          checklist: [
            "El camino elegido responde al propósito del video.",
            "El guion tiene entre 4 y 6 escenas con qué se dice y qué se ve.",
            "Los subtítulos están corregidos: nombres, términos y números.",
            "Si hay avatar, está aclarado. No aparecen personas reales.",
          ],
          entrega: {
            title: "El video de tu clase",
            ask: "Contá para qué momento de la clase es el video, qué camino elegiste (avatar, clips o pantalla propia) y por qué. Pegá el guion por escenas, explicá qué herramientas usaste en cada paso y qué corregiste en los subtítulos. Agregá el enlace al video.",
            maxWords: 500,
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Cuáles son los tres caminos para un video con IA?", back: "Avatar que explica, clips generados y pantalla o cámara propia editada con IA." },
            { front: "¿Qué suma un pedido de video al de imagen?", back: "La acción (qué pasa) y el movimiento de cámara." },
            { front: "¿Por qué hay que corregir los subtítulos automáticos?", back: "Porque fallan con nombres, términos técnicos y números." },
            { front: "¿Cuándo conviene grabarse uno mismo?", back: "Cuando el video es para tus estudiantes y buscás cercanía." },
            { front: "¿Qué tiene el guion por escenas?", back: "Para cada escena, qué se dice y qué se ve." },
          ],
        },
      ],
      bibliografia: [
        `Noetel, M., Griffith, S., Delaney, O., Sanders, T., Parker, P., del Pozo Cruz, B., & Lonsdale, C. (2021). Video improves learning in higher education: A systematic review. *Review of Educational Research, 91*(2), 204–236. [${NOETEL}](${NOETEL})`,
        `Miao, F., & Holmes, W. (2023). *Guidance for generative AI in education and research*. UNESCO. [${UNESCO_IAG}](${UNESCO_IAG})`,
      ],
      quiz: [
        {
          prompt: "Querés mostrar el interior de una célula en movimiento. ¿Qué camino conviene?",
          options: ["Avatar que explica", "Clips generados", "Grabar el pizarrón", "Un audio sin imagen"],
          correct: 1,
          explanation: "Los clips generados muestran lo que no se puede filmar.",
        },
        {
          prompt: "Según la revisión de estudios citada en el módulo, ¿cuándo suma más el video?",
          options: [
            "Cuando reemplaza todas las clases",
            "Cuando complementa la enseñanza, sobre todo para habilidades",
            "Cuando dura más de una hora",
            "Cuando no tiene sonido",
          ],
          correct: 1,
          explanation: "El efecto fue mayor cuando el video se sumó a la enseñanza existente.",
        },
        {
          prompt: "¿Qué dos elementos suma un pedido de video al pedido de imagen?",
          options: ["Precio y duración", "La acción y el movimiento de cámara", "El nombre del autor y la fecha", "La tipografía y el logo"],
          correct: 1,
          explanation: "Además de la escena, el video necesita qué pasa y cómo se mueve la cámara.",
        },
        {
          prompt: "CapCut generó los subtítulos. ¿Qué hacés?",
          options: [
            "Publicarlos sin mirar",
            "Corregirlos, sobre todo nombres, términos y números",
            "Borrarlos porque nadie los usa",
            "Ponerlos en otro idioma",
          ],
          correct: 1,
          explanation: "Los subtítulos automáticos fallan seguido y son necesarios para la accesibilidad.",
        },
        {
          prompt: "¿Qué cuidado corresponde al usar un avatar?",
          options: [
            "Hacer que parezca un colega real",
            "Aclarar que es un avatar y no mostrar a personas reales",
            "Ocultar que es un video generado",
            "Usar la imagen de un estudiante",
          ],
          correct: 1,
          explanation: "Se aclara el uso del avatar y nunca se usan personas reales sin permiso.",
        },
      ],
    },

    // ───────────────────────── MÓDULO 4 ─────────────────────────
    {
      title: "Recursos interactivos",
      goal: "Crear una actividad interactiva sin programar, publicarla con un enlace y sumarla al aula virtual junto con el resto del kit, con criterios de accesibilidad.",
      steps: [
        {
          kind: "lectura",
          title: "Actividades que responden: crear sin programar",
          body: `Un recurso interactivo es el que **responde a lo que hace el estudiante**: le da una devolución cuando contesta, le muestra otra cosa según lo que elige, le cuenta los puntos. Hasta hace poco, crearlos requería plantillas rígidas o saber programar. Hoy alcanza con describir la actividad en castellano.

## Las mejores herramientas y para qué sirve cada una

| Herramienta | La mejor para | Plan gratuito |
|---|---|---|
| Claude (artefactos) | Cuestionarios con devolución, simuladores y juegos a medida, sin programar | Sí, con límite diario |
| Gemini (Canvas) | Lo mismo, dentro del ecosistema de Google | Sí |
| Genially | Imágenes y presentaciones interactivas, salas de escape con plantillas | Sí, con marca de agua |
| H5P (con Lumi o en Moodle) | Actividades que se integran al aula virtual y guardan la nota | Gratis |
| Wordwall y Educaplay | Juegos rápidos con plantillas: ruleta, unir, crucigrama | Sí, con límite de actividades |

**Cómo elegir:** si querés algo a medida (un simulador de tu materia, un cuestionario con devoluciones largas), Claude o Gemini. Si preferís una plantilla lista, Genially, Wordwall o Educaplay. Si necesitás que la actividad quede dentro del aula virtual y registre la nota, H5P.

## Qué es un artefacto

Cuando le pedís a Claude algo para usar y no solo para leer (un cuestionario, un juego, una calculadora), lo crea como un **artefacto**: una pequeña aplicación que aparece al costado de la conversación y que se puede probar en el momento. Lo corregís conversando y, cuando está listo, lo **publicás** para obtener un enlace que cualquiera puede abrir. Gemini tiene una función equivalente llamada **Canvas**.

## Cómo pedir una actividad

El pedido tiene cinco datos:

1. **Tema y nivel:** «Ecosistemas, para estudiantes de primer año».
2. **Tipo de actividad:** cuestionario, unir, ordenar, simulador, juego.
3. **Contenido:** cuántas preguntas o casos y si los escribís vos o los propone la IA.
4. **Devolución:** qué mostrar cuando acierta y cuando se equivoca. Esta es la parte que más enseña.
5. **Estilo:** colores, tamaño de letra, que funcione en el celular.

:::ejemplo Un pedido completo
«Creá un cuestionario interactivo sobre la Revolución de Mayo para estudiantes de 14 años: 8 preguntas de opción múltiple. Cuando la respuesta es incorrecta, explicá por qué en dos frases y dejá volver a intentar. Al final, mostrá el puntaje y un repaso de las preguntas falladas. Colores verdes, letra grande, que funcione bien en el celular.»
:::

## Probar como estudiante

Antes de compartir, **jugalo como si fueras un estudiante**: equivocate a propósito, apretá botones en otro orden, abrilo desde el celular. Anotá lo que falla y pedí los cambios de a uno: «que el botón Siguiente aparezca recién después de responder», «letra más grande en las opciones».

:::atencion Revisar el contenido
La IA puede escribir una pregunta con dos respuestas correctas o una devolución con un dato falso. Revisá cada pregunta y cada devolución antes de publicar. Si la IA propuso las preguntas, la responsabilidad del contenido sigue siendo tuya.
:::

## Integrar el kit en el aula virtual

Con las cuatro piezas listas (lámina, audio, video y actividad), armá la secuencia de la clase en tu aula virtual: una consigna breve que diga qué hacer con cada recurso y en qué orden. Por ejemplo: «Mirá la lámina, escuchá el audio, mirá el video y resolvé la actividad. Al final, contá en el foro qué te costó más».

## Accesibilidad

Un recurso accesible sirve mejor a todos. Las pautas internacionales de accesibilidad web (WCAG) y el Diseño Universal para el Aprendizaje coinciden en algunos puntos fáciles de cumplir:

- **Imágenes** con una descripción breve (texto alternativo).
- **Videos** con subtítulos corregidos y **audios** con su transcripción.
- **Contraste** suficiente entre texto y fondo. Letra de buen tamaño.
- **Actividades** que se puedan usar con el teclado y en el celular.
- **Más de un formato** para el mismo contenido: leer, escuchar o mirar.

:::pasos Una actividad interactiva publicada, de punta a punta
1. Elegí la actividad: cuestionario con devolución, juego de unir u ordenar, o un simulador simple.
2. En **Claude**, escribí el pedido con los cinco datos (tema y nivel, tipo, contenido, devolución y estilo).
3. Probá el artefacto como estudiante: equivocate a propósito y abrilo en el celular. Pedí los cambios de a uno.
4. Revisá cada pregunta y cada devolución. Cuando esté listo, usá la opción para **publicar** el artefacto y copiá el enlace.
5. En tu aula virtual, creá un recurso de tipo enlace o página con una consigna breve y pegá el enlace (o, si preferís, armá la misma actividad con una plantilla de Genially o H5P).
6. Abrí el aula como estudiante y recorré la secuencia completa de la clase con las cuatro piezas del kit.

Si no lo encontrás:
- [Guía oficial de Claude: qué son los artefactos y cómo usarlos](${CLAUDE_ARTEFACTOS}) (en inglés)
- [Guía oficial de Gemini: crear con Canvas](${GEMINI_CANVAS})
- [Lumi, la aplicación gratuita para crear actividades H5P](${LUMI}) (en inglés)
:::`,
        },
        {
          kind: "esquema",
          title: "Elegir la herramienta interactiva",
          intro: "Dos preguntas definen la herramienta: ¿a medida o con plantilla? ¿Fuera o dentro del aula virtual?",
          diagram: {
            type: "comparacion",
            left: { title: "A medida, sin programar", items: ["Claude (artefactos)", "Gemini (Canvas)", "Simuladores, juegos y cuestionarios con devoluciones largas", "Se comparten con un enlace"] },
            right: { title: "Con plantilla", items: ["Genially, Wordwall y Educaplay", "H5P si tiene que quedar en el aula virtual con nota", "Más rápido, menos flexible", "Se insertan o se comparten con un enlace"] },
          },
        },
        {
          kind: "audiovisual",
          format: "podcast",
          title: "Podcast: actividades que responden",
          minutes: 5,
          script: [
            "Apertura: qué es un recurso interactivo y por qué la devolución es lo que más enseña.",
            "Las herramientas y para qué sirve cada una: artefactos de Claude, Canvas de Gemini, Genially, H5P, Wordwall y Educaplay.",
            "Qué es un artefacto y cómo se pide una actividad con cinco datos.",
            "Probar como estudiante y revisar cada pregunta y cada devolución.",
            "Integrar las cuatro piezas del kit en el aula virtual con una consigna clara.",
            "Accesibilidad: texto alternativo, subtítulos, transcripciones, contraste y más de un formato.",
          ],
        },
        {
          kind: "infografia",
          title: "Mapa del módulo",
          intro: "Las piezas de una actividad interactiva lista para clase.",
          map: {
            center: "Actividad interactiva",
            branches: [
              { title: "Herramienta", items: ["Claude o Gemini a medida", "Genially, Wordwall o Educaplay con plantilla", "H5P dentro del aula virtual"] },
              { title: "Pedido", items: ["Tema y nivel", "Tipo y contenido", "Devolución y estilo"] },
              { title: "Antes de publicar", items: ["Probar como estudiante", "Revisar preguntas y devoluciones"] },
              { title: "En el aula", items: ["Consigna breve", "Secuencia con las cuatro piezas", "Criterios de accesibilidad"] },
            ],
          },
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Guías oficiales y referencias de accesibilidad.",
          items: [
            {
              title: "Qué son los artefactos y cómo usarlos",
              url: CLAUDE_ARTEFACTOS,
              source: "Anthropic",
              kind: "guía",
              note: "Cómo crear, corregir, publicar y compartir artefactos en Claude.",
              lang: "en",
            },
            {
              title: "Crear documentos y aplicaciones con Canvas",
              url: GEMINI_CANVAS,
              source: "Google",
              kind: "guía",
              note: "La función de Gemini para crear actividades y aplicaciones y compartirlas con un enlace.",
            },
            {
              title: "Plantillas de salas de escape",
              url: GENIALLY_ESCAPE,
              source: "Genially",
              kind: "plantilla",
              note: "Plantillas de salas de escape digitales listas para adaptar.",
              lang: "en",
            },
            {
              title: "Pautas de Accesibilidad para el Contenido Web (WCAG) 2.2",
              url: WCAG,
              source: "W3C",
              kind: "documentación",
              note: "El estándar internacional de accesibilidad web.",
              lang: "en",
            },
            {
              title: "Pautas del Diseño Universal para el Aprendizaje 3.0",
              url: UDL,
              source: "CAST",
              kind: "guía",
              note: "Principios para ofrecer más de una forma de acceder, participar y expresar lo aprendido.",
              lang: "en",
            },
          ],
        },
        {
          kind: "practica",
          title: "La actividad interactiva y el kit completo",
          intro: "Cuarta pieza del kit: una actividad interactiva publicada, integrada con las otras tres en el aula virtual.",
          steps: [
            "Elegí el tipo de actividad según lo que querés que practiquen.",
            "Pedila en Claude o Gemini con la consigna de abajo.",
            "Probala como estudiante, pedí cambios y revisá cada pregunta y devolución.",
            "Publicala y armá en el aula virtual la secuencia con las cuatro piezas.",
            "Revisá la accesibilidad de todo el kit con la lista de control.",
          ],
          prompt: `Creá una actividad interactiva sobre [tema] para estudiantes de [nivel].
Tipo: [cuestionario, unir, ordenar, simulador o juego].
Contenido: [cantidad de preguntas o casos. Pegá los tuyos o pedí que los proponga].
Devolución: si acierta, [qué mostrar]. Si se equivoca, explicá por qué en dos frases y dejá volver a intentar.
Al final, mostrá el puntaje y un repaso de lo fallado.
Estilo: colores [colores], letra grande, que funcione con el teclado y en el celular.`,
          checklist: [
            "La actividad tiene devolución en cada respuesta.",
            "Cada pregunta tiene una sola respuesta correcta y cada devolución es correcta.",
            "Funciona en el celular y con el teclado.",
            "El kit tiene texto alternativo, subtítulos y transcripción.",
          ],
          entrega: {
            title: "La actividad interactiva y el kit completo",
            ask: "Contá qué actividad creaste, con qué herramienta y qué cambios pediste después de probarla como estudiante. Pegá el enlace. Describí la secuencia de la clase en el aula virtual con las cuatro piezas del kit y qué hiciste para que cada una sea accesible.",
            maxWords: 500,
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Qué es un artefacto de Claude?", back: "Una pequeña aplicación que Claude crea al costado de la conversación, que se prueba, se corrige y se publica con un enlace." },
            { front: "¿Cuáles son los cinco datos del pedido de una actividad?", back: "Tema y nivel, tipo, contenido, devolución y estilo." },
            { front: "¿Qué herramienta conviene si la actividad tiene que guardar la nota en el aula virtual?", back: "H5P, en Moodle o creado con Lumi." },
            { front: "¿Qué hacés antes de publicar?", back: "Probarla como estudiante y revisar cada pregunta y cada devolución." },
            { front: "Nombrá tres criterios de accesibilidad del kit.", back: "Texto alternativo en imágenes, subtítulos en videos, transcripción de audios (también contraste y uso con teclado)." },
          ],
        },
      ],
      bibliografia: [
        `CAST. (2024). *Universal Design for Learning Guidelines version 3.0*. [${UDL}](${UDL})`,
        `World Wide Web Consortium. (2023). *Web Content Accessibility Guidelines (WCAG) 2.2*. [${WCAG}](${WCAG})`,
      ],
      quiz: [
        {
          prompt: "Querés un simulador a medida de tu materia y no sabés programar. ¿Qué conviene?",
          options: ["Wordwall", "Un artefacto de Claude o Canvas de Gemini", "Audacity", "Suno"],
          correct: 1,
          explanation: "Claude y Gemini crean actividades a medida a partir de una descripción en castellano.",
        },
        {
          prompt: "¿Qué parte del pedido es la que más enseña al estudiante?",
          options: ["Los colores", "La devolución ante cada respuesta", "El título", "La cantidad de botones"],
          correct: 1,
          explanation: "La devolución explica por qué una respuesta es correcta o incorrecta.",
        },
        {
          prompt: "La actividad tiene que quedar dentro del aula virtual y registrar la nota. ¿Qué herramienta conviene?",
          options: ["H5P", "Napkin", "HeyGen", "Kling"],
          correct: 0,
          explanation: "H5P se integra a plataformas como Moodle y puede registrar la calificación.",
        },
        {
          prompt: "La IA propuso las preguntas de la actividad. ¿Qué corresponde?",
          options: [
            "Publicarlas tal cual",
            "Revisar cada pregunta y cada devolución antes de publicar",
            "Pedirle a los estudiantes que las revisen",
            "Borrar las devoluciones",
          ],
          correct: 1,
          explanation: "El contenido sigue siendo responsabilidad del docente.",
        },
        {
          prompt: "¿Cuál de estas medidas mejora la accesibilidad del kit?",
          options: [
            "Videos sin subtítulos",
            "Audios con su transcripción",
            "Texto claro sobre fondo claro",
            "Actividades que solo funcionan con el mouse",
          ],
          correct: 1,
          explanation: "La transcripción permite acceder al contenido del audio leyendo.",
        },
      ],
    },
  ],
  deliverable: {
    title: "Kit de recursos para una clase, creado con IA",
    description: "Un kit de cuatro recursos para una clase tuya: una lámina o infografía, un audio narrado con música, un video corto con subtítulos y una actividad interactiva publicada, integrados en el aula virtual con la ficha de herramientas y licencias usadas.",
    steps: [
      "La lámina o infografía con su pedido y sus revisiones (módulo 1).",
      "El audio narrado con su guion para el oído y sus licencias (módulo 2).",
      "El video corto con su guion por escenas y subtítulos corregidos (módulo 3).",
      "La actividad interactiva publicada y la secuencia de la clase en el aula virtual (módulo 4).",
      "Un texto de integración con la ficha de herramientas, licencias y criterios de accesibilidad.",
    ],
    criteria: [
      "Cada recurso responde a un propósito de la clase y la herramienta elegida es adecuada.",
      "Los pedidos son completos y se corrigió el resultado conversando.",
      "El contenido de cada pieza fue revisado: datos, texto, pronunciación, subtítulos y devoluciones.",
      "Se respetan derechos y licencias: sin personas reales ni voces ajenas sin permiso y con aclaración de uso de IA.",
      "El kit cumple criterios básicos de accesibilidad.",
    ],
    integracion: {
      ask: "Presentá la ficha del kit: para cada recurso, la herramienta usada, si el plan era gratuito y qué licencia tiene el resultado. Explicá cómo se combinan las cuatro piezas en la secuencia de la clase, qué hiciste para que sean accesibles y qué herramienta vas a seguir usando y por qué.",
      maxWords: 300,
    },
  },
  final: [
    {
      prompt: "¿Cuál es el orden del método que se repite en todo el curso?",
      options: [
        "Generar, publicar, revisar y pensar el propósito",
        "Propósito, pedido, generar, corregir y revisar",
        "Elegir la herramienta más cara y aceptar el primer resultado",
        "Revisar, generar y olvidar el propósito",
      ],
      correct: 1,
      explanation: "Primero el propósito, después el pedido, la generación, la corrección y la revisión.",
    },
    {
      prompt: "Para una portada con título en castellano, ¿qué herramientas conviene probar primero?",
      options: ["Suno o Audacity", "ChatGPT o Ideogram", "HeyGen o Synthesia", "Lumi o H5P"],
      correct: 1,
      explanation: "ChatGPT e Ideogram son las que mejor manejan el texto dentro de la imagen, aunque igual hay que revisarlo.",
    },
    {
      prompt: "¿Qué herramienta genera un podcast de dos voces a partir de tus documentos?",
      options: ["NotebookLM", "Kling", "Napkin", "Wordwall"],
      correct: 0,
      explanation: "NotebookLM crea resúmenes en audio con forma de conversación.",
    },
    {
      prompt: "¿Qué rasgo NO corresponde a un guion para el oído?",
      options: ["Frases cortas", "Pregunta inicial", "Tablas y siglas sin explicar", "Repetir lo central al final"],
      correct: 2,
      explanation: "Las tablas y las siglas sin explicar no se entienden al escuchar.",
    },
    {
      prompt: "Querés vender un curso que usa música creada con el plan gratuito de Suno. ¿Qué pasa?",
      options: [
        "No hay problema",
        "El plan gratuito es para uso no comercial: hace falta otra música o un plan pago",
        "Basta con nombrar a Suno",
        "Solo hay que bajar el volumen",
      ],
      correct: 1,
      explanation: "La música del plan gratuito de Suno es para uso no comercial.",
    },
    {
      prompt: "¿Qué camino de video genera más cercanía con tus propios estudiantes?",
      options: ["Avatar", "Clips generados", "Tu pantalla o tu cámara, editadas con IA", "Un video sin sonido"],
      correct: 2,
      explanation: "Tu cara y tu voz generan un vínculo que un avatar no reemplaza.",
    },
    {
      prompt: "¿Qué tiene cada fila de un guion por escenas?",
      options: ["Qué se dice y qué se ve", "El precio y la herramienta", "Solo la música", "La nota del estudiante"],
      correct: 0,
      explanation: "Cada escena indica el texto y la imagen que lo acompaña.",
    },
    {
      prompt: "¿Qué es un artefacto de Claude?",
      options: [
        "Un archivo de audio",
        "Una pequeña aplicación que se prueba, se corrige conversando y se publica con un enlace",
        "Un tipo de avatar",
        "Una plantilla de Canva",
      ],
      correct: 1,
      explanation: "Los artefactos permiten crear cuestionarios, juegos y simuladores sin programar.",
    },
    {
      prompt: "¿Qué cuidado ético es común a imágenes, voces y videos generados con IA?",
      options: [
        "Usar personas reales para que sea más creíble",
        "No usar personas reales ni voces ajenas sin permiso y aclarar el uso de IA",
        "Ocultar que se usó IA",
        "Usar fotos de estudiantes",
      ],
      correct: 1,
      explanation: "Se cuida la imagen y la voz de las personas y se aclara el uso de IA.",
    },
    {
      prompt: "¿Cuál de estas acciones mejora la accesibilidad del kit?",
      options: [
        "Ofrecer el mismo contenido en más de un formato",
        "Usar letra chica para que entre todo",
        "Quitar los subtítulos",
        "Usar actividades que solo funcionan con el mouse",
      ],
      correct: 0,
      explanation: "Leer, escuchar o mirar: más de un formato sirve a más estudiantes.",
    },
  ],
};

export default curso;
