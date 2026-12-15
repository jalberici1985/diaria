import type { CourseContent } from "./types";

const curso: CourseContent = {
  slug: "indicadores-power-bi",
  welcome:
    "Las instituciones educativas tienen muchos datos y pocos tableros que ayuden a decidir. En este curso vas a definir indicadores académicos con sentido, ordenar planillas con Power Query, construir tarjetas y gráficos con DAX y armar el prototipo de un tablero de seguimiento. No hace falta experiencia previa en Power BI: empezamos desde cero y usamos la IA como asistente para fórmulas y diseño.",
  outcomes: [
    "Definir indicadores académicos con fórmula, fuente, frecuencia y responsable.",
    "Limpiar y combinar planillas institucionales con Power Query, sin tocar los originales.",
    "Crear medidas DAX para tarjetas y gráficos de retención, aprobación y asistencia.",
    "Diseñar un tablero claro, que responda preguntas concretas de gestión.",
    "Trabajar con datos de estudiantes respetando la Ley 25.326.",
  ],
  herramientas: [
    { name: "Power BI Desktop (descarga)", url: "https://www.microsoft.com/es-es/download/details.aspx?id=58494", note: "Instalador oficial y gratuito para Windows 10 u 11. También está en Microsoft Store." },
    { name: "Cómo obtener Power BI Desktop", url: "https://learn.microsoft.com/es-es/power-bi/fundamentals/desktop-get-the-desktop", note: "Guía oficial de Microsoft con los requisitos y las dos formas de instalarlo." },
    { name: "Microsoft Copilot", url: "https://copilot.microsoft.com", note: "Asistente de IA que vas a usar como ayuda para escribir fórmulas DAX." },
  ],
  primerosPasos: `:::pasos Instalar Power BI Desktop y dejarlo listo
1. Abrí **Microsoft Store** en tu computadora con Windows, buscá **Power BI Desktop** y elegí **Obtener** (o descargá el instalador desde el enlace de «Lo que vas a usar»). Es gratuito.
2. Abrilo. Para trabajar en tu computadora no hace falta iniciar sesión: si aparece la ventana de inicio de sesión, podés cerrarla.
3. Si la aplicación no está en castellano, entrá en **Archivo** › **Opciones y configuración** › **Opciones** › **Configuración regional** y elegí el idioma de la aplicación. Se aplica al volver a abrirla.
4. Descargá la **planilla de ejemplo** del módulo 2 (o preparate una copia de una planilla propia, sin datos personales) para practicar desde el primer módulo.
5. Guardá tu trabajo como archivo **.pbix** en una carpeta del curso. Ese archivo es tu tablero: lo vas a ir completando módulo a módulo.

Si no lo encontrás:
- [Guía oficial: obtener Power BI Desktop](https://learn.microsoft.com/es-es/power-bi/fundamentals/desktop-get-the-desktop)
- [Guía oficial: introducción a Power BI Desktop](https://learn.microsoft.com/es-es/power-bi/fundamentals/desktop-getting-started)
- Power BI Desktop funciona solo en Windows. Si usás Mac, necesitás una computadora con Windows (por ejemplo, la de tu institución).
:::`,
  modules: [
    // ───────────────────────── MÓDULO 1 ─────────────────────────
    {
      title: "Indicadores de gestión educativa",
      goal: "Definir un conjunto breve de indicadores académicos, cada uno con su ficha técnica, a partir de preguntas reales de gestión.",
      steps: [
        {
          kind: "lectura",
          title: "Primero la pregunta, después el gráfico",
          body: `Un **indicador** es un dato que resume algo importante y se sigue en el tiempo para tomar decisiones. El error más común al armar tableros es empezar por los datos disponibles («tenemos esta planilla, hagamos gráficos») en lugar de empezar por las **preguntas** que la institución necesita responder.

:::idea De la pregunta al indicador
«¿Estamos perdiendo estudiantes en primer año?» → **Tasa de retención de primer a segundo año**.
«¿Qué materias traban el avance?» → **Tasa de aprobación por materia**.
«¿Detectamos a tiempo el abandono?» → **Porcentaje de estudiantes con alerta de asistencia en las primeras 6 semanas**.
:::

## Indicadores académicos frecuentes

| Indicador | Fórmula | Pregunta que responde |
|---|---|---|
| Retención por cohorte | Estudiantes de la cohorte que se reinscriben al año siguiente ÷ estudiantes iniciales de la cohorte | ¿Cuántos siguen? |
| Abandono temprano | Estudiantes sin actividad académica en el primer año ÷ ingresantes | ¿Cuántos dejan al principio? |
| Aprobación por materia | Aprobados ÷ inscriptos que rindieron (o ÷ inscriptos, aclarándolo) | ¿Dónde se traba el avance? |
| Asistencia media | Asistencias ÷ clases dictadas | ¿Cómo es la participación? |
| Avance en la carrera | Materias aprobadas ÷ materias esperadas para el año | ¿Van al ritmo del plan? |
| Graduación en término | Graduados en la duración teórica ÷ cohorte inicial | ¿Cuántos terminan a tiempo? |

## La cohorte como unidad

Para retención y graduación, la unidad de análisis es la **cohorte**: el grupo que ingresó el mismo año. Comparar cohortes muestra si las intervenciones funcionan. Las revisiones recientes sobre abandono muestran que pesan factores personales, académicos e institucionales y que las primeras señales aparecen durante la cursada: por eso, además de notas, conviene mirar **asistencia, participación y entregas**.

## La ficha técnica

Cada indicador necesita una **ficha técnica** acordada por el equipo, para que todos lo calculen igual:

- **Nombre y definición** en una oración.
- **Fórmula** exacta (numerador y denominador).
- **Fuente** de los datos (sistema de gestión, planilla, aula virtual).
- **Frecuencia** de actualización.
- **Responsable** de la carga.
- **Meta o referencia** para interpretarlo.

:::atencion El denominador importa
La aprobación «sobre inscriptos» y «sobre los que rindieron» pueden diferir mucho. Si el tablero no lo aclara, dos personas leerán cosas distintas en el mismo número.
:::

## Menos es más

Un tablero de gestión con **5 a 7 indicadores** bien definidos sirve más que uno con 30. Cada indicador tiene que tener alguien que lo mire y una decisión posible asociada.

:::pasos Abrir tu planilla en Power BI por primera vez
Antes de armar las fichas, mirá qué datos tenés de verdad para cada indicador.
1. En la pestaña **Inicio**, elegí **Obtener datos** › **Libro de Excel** y abrí tu planilla.
2. En la ventana **Navegador**, marcá la hoja o tabla que querés ver. A la derecha aparece una vista previa.
3. Elegí **Cargar**. Más adelante vas a usar **Transformar datos** para ordenarla (módulo 2).
4. Abrí la **Vista de tabla** (el ícono de tabla en la barra de la izquierda) y recorré las columnas: ¿está el dato que pide el numerador y el denominador de cada indicador?
5. Anotá en cada ficha técnica la columna de origen. Si un dato no existe, la ficha lo dice: ese indicador todavía no se puede calcular.

Si no lo encontrás:
- [Guía oficial: conectarse a datos en Power BI Desktop](https://learn.microsoft.com/es-es/power-bi/connect-data/desktop-quickstart-connect-to-data)
- Escribí el nombre de la opción (por ejemplo, «Obtener datos») en el cuadro **Buscar** de la parte superior de Power BI Desktop.
- Pedile a Copilot u otra IA: «¿Dónde está la opción Obtener datos en la versión actual de Power BI Desktop?». Si la respuesta no coincide con lo que ves, la guía oficial manda.
:::

:::idea Para seguir aprendiendo
Este curso mira los indicadores desde la gestión institucional. Si te interesa el seguimiento cotidiano dentro de una materia (alertas tempranas, intervenciones y mensajes de contacto), lo trabajamos en el curso **Evaluación y Seguimiento del Estudiante con IA**.
:::`,
        },
        {
          kind: "esquema",
          title: "De la pregunta a la decisión",
          intro: "Un indicador vale si cierra este recorrido.",
          diagram: {
            type: "proceso",
            steps: [
              { title: "Pregunta", text: "Qué necesita saber la gestión." },
              { title: "Indicador", text: "Fórmula exacta, con numerador y denominador." },
              { title: "Fuente", text: "De dónde salen los datos y quién los carga." },
              { title: "Decisión", text: "Qué se hace si el indicador sube o baja." },
            ],
          },
        },
        {
          kind: "audiovisual",
            format: "video",
            title: "Video: cinco indicadores para un instituto",
            minutes: 6,
            script: [
              "Apertura: un tablero empieza con preguntas de gestión, no con gráficos.",
              "Tres preguntas reales y el indicador que responde cada una.",
              "Por qué el denominador cambia todo: la tasa de aprobación calculada de dos maneras.",
              "La ficha técnica: nombre, fórmula, fuente, frecuencia, responsable y decisión asociada.",
              "Menos es más: de cinco a siete indicadores bien definidos.",
              "Cierre: cómo puede ayudar la IA a redactar fichas que después revisa el equipo."
            ]
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Datos e investigación reciente sobre graduación y abandono y la ruta oficial de aprendizaje de Power BI.",
          items: [
            {
              title: "Panorama de la educación 2025: indicadores de la OCDE",
              url: "https://doi.org/10.1787/1c0d9c79-en",
              source: "OCDE",
              kind: "investigación",
              note: "Edición dedicada a la educación superior: acceso, graduación y finalización de los estudios. Incluye a la Argentina.",
              lang: "en",
            },
            {
              title: "Abandono en la educación superior en línea: revisión sistemática (2024)",
              url: "https://doi.org/10.1186/s41239-024-00450-9",
              source: "International Journal of Educational Technology in Higher Education",
              kind: "investigación",
              note: "Revisa 110 estudios sobre los factores que aumentan el riesgo de abandono en carreras y cursos en línea. De acceso abierto.",
              lang: "en",
            },
            {
              title: "Get started with Power BI (ruta de aprendizaje)",
              url: "https://learn.microsoft.com/en-us/training/paths/get-started-power-bi/",
              source: "Microsoft Learn",
              kind: "curso",
              note: "Ruta gratuita y oficial para conocer Power BI Desktop y el servicio. Se puede ver en castellano cambiando el idioma de la página.",
              lang: "en",
            },
          ],
        },
        {
          kind: "practica",
          title: "Las fichas técnicas de tus indicadores",
          intro: "Primera pieza del entregable: cinco indicadores con su ficha técnica.",
          steps: [
            "Escribí tres preguntas de gestión de tu institución o tu carrera.",
            "Usá la consigna de abajo para proponer indicadores y fichas técnicas.",
            "Revisá cada fórmula: ¿el denominador es claro? ¿tenés esa fuente de datos?",
            "Quedate con 5 indicadores y completá responsable y frecuencia reales.",
          ],
          prompt: `Trabajo en la gestión de [tipo de institución]. Estas son nuestras preguntas:
1. [pregunta]
2. [pregunta]
3. [pregunta]
Proponé hasta 7 indicadores que las respondan. Para cada uno, armá una ficha técnica en tabla: nombre, definición en una oración, fórmula con numerador y denominador, fuente probable de los datos, frecuencia sugerida y qué decisión podría tomarse si empeora.
Señalá los indicadores cuyo denominador puede interpretarse de más de una manera.`,
          checklist: [
            "Cada indicador responde una pregunta concreta.",
            "Las fórmulas tienen numerador y denominador explícitos.",
            "La fuente de datos existe en tu institución.",
            "Hay un responsable y una frecuencia por indicador.",
            "No son más de 7.",
          ],
          entrega: {
            title: "Las fichas técnicas de tus indicadores",
            ask: "Escribí tus tres preguntas de gestión y las fichas de tus cinco indicadores: nombre, fórmula (con numerador y denominador explícitos), fuente de datos, frecuencia, responsable y qué decisión puede tomarse con cada uno.",
            maxWords: 650
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Por dónde conviene empezar un tablero?", back: "Por las preguntas de gestión, no por los datos disponibles." },
            { front: "¿Qué es una cohorte?", back: "El grupo de estudiantes que ingresó el mismo año. Es la unidad para retención y graduación." },
            { front: "Nombrá cinco elementos de la ficha técnica.", back: "Definición, fórmula, fuente, frecuencia, responsable (y meta o referencia)." },
            { front: "¿Por qué importa el denominador de la tasa de aprobación?", back: "Porque «sobre inscriptos» y «sobre los que rindieron» dan números muy distintos." },
            { front: "¿Cuántos indicadores conviene tener en un tablero de gestión?", back: "Entre 5 y 7 bien definidos." },
          ],
        },
      ],
      bibliografia: [
        "Microsoft. (s. f.). *Get started with Microsoft Power BI* [Ruta de aprendizaje]. Microsoft Learn. [https://learn.microsoft.com/en-us/training/paths/get-started-power-bi/](https://learn.microsoft.com/en-us/training/paths/get-started-power-bi/)",
        "OECD. (2025). *Education at a glance 2025: OECD indicators*. OECD Publishing. [https://doi.org/10.1787/1c0d9c79-en](https://doi.org/10.1787/1c0d9c79-en)",
        "Rahmani, A. M., Groot, W., & Rahmani, H. (2024). Dropout in online higher education: A systematic literature review. *International Journal of Educational Technology in Higher Education, 21*, 19. [https://doi.org/10.1186/s41239-024-00450-9](https://doi.org/10.1186/s41239-024-00450-9)",
      ],
      quiz: [
        {
          prompt: "¿Cuál es el mejor punto de partida para un tablero?",
          options: ["La planilla más completa que tenga la institución", "Las preguntas que necesita responder la gestión", "Los gráficos que más se usan en otros tableros", "El tablero que ya armó otra institución parecida"],
          correct: 1,
          explanation: "Las preguntas guían qué indicadores construir.",
        },
        {
          prompt: "¿Cómo se calcula la retención por cohorte?",
          options: ["Estudiantes que aprueban todas las materias ÷ inscriptos del año", "Reinscriptos de la cohorte al año siguiente ÷ estudiantes iniciales", "Estudiantes con asistencia regular ÷ clases dictadas en el año", "Graduados de la cohorte ÷ ingresantes de todas las cohortes"],
          correct: 1,
          explanation: "Se sigue a un mismo grupo en el tiempo.",
        },
        {
          prompt: "Dos informes muestran aprobación del 45% y del 70% para la misma materia. ¿Qué es lo más probable?",
          options: ["Que uno de los dos tenga datos mal cargados", "Usan denominadores distintos", "Que Power BI redondee distinto según la versión", "Que se hayan tomado dos exámenes distintos"],
          correct: 1,
          explanation: "Sobre inscriptos o sobre quienes rindieron: hay que aclararlo en la ficha.",
        },
        {
          prompt: "¿Qué no puede faltar en una ficha técnica?",
          options: ["El tipo de gráfico que se va a usar", "La fórmula, con numerador y denominador", "El nombre del archivo de origen", "La fecha de creación del tablero"],
          correct: 1,
          explanation: "Sin fórmula acordada, cada uno calcula distinto.",
        },
        {
          prompt: "Además de las notas, ¿qué conviene mirar para anticipar el abandono?",
          options: ["Solo el promedio general de la carrera", "La asistencia, la participación y las entregas", "La cantidad de materias del plan de estudios", "El día de la semana en que se inscribió"],
          correct: 1,
          explanation: "Son señales tempranas que se registran durante la cursada y permiten intervenir a tiempo.",
        },
      ],
    },

    // ───────────────────────── MÓDULO 2 ─────────────────────────
    {
      title: "Ordenamiento de planillas",
      goal: "Importar, limpiar y combinar planillas institucionales con Power Query, con pasos que se repiten solos en cada actualización.",
      steps: [
        {
          kind: "lectura",
          title: "Datos ordenados, tableros confiables",
          body: `La mayor parte del trabajo de un tablero no está en los gráficos, sino en **ordenar los datos**. Las planillas institucionales suelen tener celdas combinadas, encabezados en varias filas, totales mezclados con datos, nombres escritos de distintas maneras y una hoja por mes.

**Power Query** es la herramienta de Power BI (también presente en Excel) para importar y transformar datos. Su gran ventaja: cada transformación queda registrada como un **paso aplicado**. Cuando llega la planilla del mes siguiente, actualizás y todos los pasos se repiten solos. Y nunca modifica el archivo original.

## La forma correcta: datos «ordenados»

Para analizar, los datos tienen que tener forma de **tabla ordenada**:

- Una fila por observación (por ejemplo, un estudiante en una materia).
- Una columna por variable (cohorte, materia, nota, asistencia).
- Un valor por celda.
- Sin totales, subtotales ni filas vacías.

:::ejemplo Antes y después
**Antes**: una hoja por materia, con los nombres de los estudiantes en filas y una columna por fecha de clase con P o A.
**Después**: una sola tabla con las columnas Estudiante, Materia, Fecha y Asistencia. A esta operación se la llama **anular dinamización** de columnas.
:::

## Transformaciones frecuentes en Power Query

| Problema | Transformación |
|---|---|
| Encabezados en la segunda fila | Quitar filas superiores y usar la primera fila como encabezado |
| Columnas de fechas una al lado de otra | Anular dinamización de columnas |
| Una hoja o archivo por mes | Anexar consultas o combinar archivos de una carpeta |
| «Matemática I» y «Matematica 1» | Reemplazar valores o una tabla de equivalencias |
| Números guardados como texto | Cambiar tipo de dato |
| Datos de dos sistemas | Combinar consultas por un identificador común |

## Un modelo simple

Conviene separar los datos en **tablas de hechos** (lo que pasa: inscripciones, notas, asistencias) y **tablas de dimensiones** (quién, qué y cuándo: estudiantes, materias, calendario), relacionadas por identificadores. Esto se llama **modelo en estrella** y hace que las medidas DAX del próximo módulo sean simples.

:::atencion Datos personales desde el primer paso
Quitá en Power Query las columnas que el tablero no necesita: documento, domicilio, teléfono, correo. Reemplazá el nombre por un **código** de estudiante. Un tablero de gestión trabaja con datos agregados. Los datos personales completos quedan en el sistema de origen. La Ley 25.326 exige que los datos se usen para la finalidad para la que fueron recolectados y con medidas de seguridad.
:::

:::pasos Ordenar la planilla en Power Query
1. **Inicio** › **Obtener datos** › **Libro de Excel**. En el **Navegador**, elegí la hoja y tocá **Transformar datos** (no Cargar). Se abre el **Editor de Power Query**.
2. Si los encabezados no están en la primera fila: **Quitar filas** › **Quitar filas superiores** y después **Usar la primera fila como encabezado**.
3. Seleccioná las columnas que **no** son fechas (código, materia), hacé clic derecho y elegí **Anulación de dinamización de otras columnas** (en algunas versiones figura como «Despivotar otras columnas»). Renombrá las dos columnas nuevas como Fecha y Presente.
4. Para unificar nombres, clic derecho en la columna › **Reemplazar valores** («Matematica 1» por «Matemática I»).
5. Revisá el **tipo de dato** de cada columna con el ícono que está a la izquierda del encabezado (fecha, número entero, texto).
6. Quitá las columnas con datos personales: clic derecho › **Quitar**.
7. Si tenés una hoja por mes, repetí con cada una y unilas con **Anexar consultas**.
8. Mirá el panel **Pasos aplicados** a la derecha: ahí queda todo registrado. Terminá con **Cerrar y aplicar**.

Si no lo encontrás:
- [Guía oficial: despivotar (anular la dinamización de) columnas](https://learn.microsoft.com/es-es/power-query/unpivot-column)
- [Guía oficial: reemplazar valores](https://learn.microsoft.com/es-es/power-query/replace-values)
- Escribí el nombre de la transformación en el cuadro **Buscar** de la parte superior, o pedile a Copilot u otra IA: «¿Dónde está Anular dinamización de columnas en la versión actual de Power Query?».
:::

:::pasos Armar el modelo en estrella
1. Cargá cada tabla por separado (hechos, estudiantes, materias), ya ordenada con Power Query.
2. Creá la tabla calendario: pestaña **Modelado** › **Nueva tabla** y escribí, por ejemplo, Calendario = CALENDAR(DATE(2023,1,1), DATE(2026,12,31)). Agregá columnas de año y mes si las necesitás.
3. Marcala como tabla de fechas: clic derecho sobre la tabla en el panel **Datos** › **Marcar como tabla de fechas** y elegí la columna de fecha.
4. Abrí la **Vista de modelo** (el ícono de diagrama en la barra de la izquierda).
5. Arrastrá el identificador de una dimensión (por ejemplo, CodigoMateria de Materias) hasta la misma columna de la tabla de hechos. Se crea la relación: «uno» del lado de la dimensión y «varios» del lado de los hechos.
6. Para revisar o corregir, doble clic sobre la línea de la relación, o **Modelado** › **Administrar relaciones**.

Si no lo encontrás:
- [Guía oficial: crear y administrar relaciones](https://learn.microsoft.com/es-es/power-bi/transform-model/desktop-create-and-manage-relationships)
- [Guía oficial: tablas de fechas](https://learn.microsoft.com/es-es/power-bi/transform-model/desktop-date-tables)
- Buscá «Administrar relaciones» en el cuadro **Buscar** de la parte superior, o pedile a una IA que te indique dónde está en la versión actual.
:::

## Dónde ayuda la IA

Copilot en Power BI y otros asistentes pueden explicarte un error, sugerir transformaciones o escribir código M (el lenguaje detrás de Power Query) a partir de una descripción. Funciona bien si describís **la estructura** de la planilla (nombres de columnas y una fila de ejemplo con datos inventados), sin pegar datos reales.`,
        },
        {
          kind: "presentacion",
          title: "Ordenar una planilla con Power Query, paso a paso",
          intro: "Un recorrido visual por lo que leíste: de una planilla institucional desordenada a una tabla lista para el tablero.",
          slides: [
            {
              tipo: "portada",
              titulo: "Ordenar una planilla con Power Query",
              bajada: "Módulo 2 · Ordenamiento de planillas",
            },
            {
              tipo: "tarjetas",
              titulo: "Los problemas típicos de una planilla institucional",
              tarjetas: [
                {
                  icono: "🔗",
                  titulo: "Celdas combinadas",
                  texto: "Y encabezados repartidos en varias filas",
                },
                {
                  icono: "➕",
                  titulo: "Totales mezclados",
                  texto: "Subtotales y filas vacías entre los datos",
                },
                {
                  icono: "✏️",
                  titulo: "Nombres distintos",
                  texto: "«Matemática I» y «Matematica 1»",
                },
                {
                  icono: "🗂️",
                  titulo: "Una hoja por mes",
                  texto: "Los datos repartidos en muchos archivos",
                },
              ],
            },
            {
              tipo: "tabla",
              titulo: "Antes: una columna por fecha",
              columnas: [
                "ID",
                "Materia",
                "04/03",
                "11/03",
              ],
              filas: [
                [
                  "E01",
                  "Matemática I",
                  "P",
                  "A",
                ],
                [
                  "E02",
                  "Matematica 1",
                  "P",
                  "P",
                ],
                [
                  "E03",
                  "Matemática I",
                  "A",
                  "P",
                ],
              ],
              nota: "Así no se puede analizar: las fechas son columnas y la materia está escrita de dos maneras.",
            },
            {
              tipo: "tabla",
              titulo: "Después: una fila por observación",
              columnas: [
                "ID",
                "Materia",
                "Fecha",
                "Presente",
              ],
              filas: [
                [
                  "E01",
                  "Matemática I",
                  "04/03",
                  "Sí",
                ],
                [
                  "E01",
                  "Matemática I",
                  "11/03",
                  "No",
                ],
                [
                  "E02",
                  "Matemática I",
                  "04/03",
                  "Sí",
                ],
              ],
              nota: "Esta operación se llama anular dinamización de columnas.",
            },
            {
              tipo: "lista",
              titulo: "Los pasos en Power Query",
              items: [
                "Quitar las filas superiores y usar la primera como encabezado",
                "Anular la dinamización de las columnas de fechas",
                "Reemplazar valores para unificar los nombres",
                "Cambiar el tipo de dato de la fecha",
              ],
              nota: "Cada paso queda registrado y se repite solo en la próxima actualización.",
            },
            {
              tipo: "tarjetas",
              titulo: "Un modelo en estrella",
              tarjetas: [
                {
                  icono: "⭐",
                  titulo: "Hechos",
                  texto: "Lo que pasa: inscripciones, notas y asistencias",
                },
                {
                  icono: "👤",
                  titulo: "Estudiantes",
                  texto: "Código, cohorte y carrera",
                },
                {
                  icono: "📚",
                  titulo: "Materias",
                  texto: "Código y nombre normalizado",
                },
                {
                  icono: "📅",
                  titulo: "Calendario",
                  texto: "Fecha, mes, cuatrimestre y año lectivo",
                },
              ],
              nota: "Las tablas se relacionan por identificadores.",
            },
            {
              tipo: "lista",
              titulo: "Datos personales desde el primer paso",
              items: [
                "Quitá documento, domicilio, teléfono y correo",
                "Reemplazá el nombre por un código de estudiante",
                "Trabajá con datos agregados en el tablero",
              ],
              nota: "Ley 25.326: los datos se usan solo para la finalidad con la que se recolectaron.",
            },
            {
              tipo: "cierre",
              frase: "Ordená una vez, actualizá siempre.",
              bajada: "Seguí con el esquema: el modelo en estrella, parte por parte.",
            },
          ],
        },
        {
          kind: "esquema",
          title: "El modelo en estrella",
          intro: "Una tabla de hechos en el centro, rodeada de dimensiones.",
          diagram: {
            type: "ciclo",
            center: "Hechos: inscripciones y notas",
            steps: [
              { title: "Estudiantes", text: "Código, cohorte, carrera (sin datos personales innecesarios)." },
              { title: "Materias", text: "Código, nombre normalizado, año del plan." },
              { title: "Calendario", text: "Fecha, mes, cuatrimestre, año lectivo." },
              { title: "Asistencias", text: "Otra tabla de hechos que comparte dimensiones." },
            ],
          },
          caption: "Cada dimensión se relaciona con los hechos por un identificador.",
        },
        {
          kind: "audiovisual",
            format: "podcast",
            title: "Podcast: de la planilla desordenada a la tabla ordenada",
            minutes: 8,
            script: [
              "Apertura: por qué las planillas institucionales casi nunca están listas para analizar.",
              "Qué es una tabla ordenada: una fila por observación, una columna por variable, un valor por celda.",
              "La ventaja de Power Query: cada paso queda registrado y se repite solo al actualizar.",
              "Transformaciones frecuentes contadas con ejemplos: encabezados sobrantes, fechas en columnas, nombres sin normalizar.",
              "El modelo en estrella: hechos en el centro y dimensiones alrededor.",
              "Datos personales desde el primer paso y cómo describirle la estructura a la IA sin pegar datos reales."
            ]
        },
        {
          kind: "infografia",
            title: "Mapa del módulo",
            intro: "El ordenamiento de planillas y el modelo de datos, de un vistazo.",
            map: {
              center: "Datos ordenados para un tablero",
              branches: [
                {
                  title: "Tabla ordenada",
                  items: [
                    "Una fila por observación",
                    "Una columna por variable",
                    "Un valor por celda"
                  ]
                },
                {
                  title: "Power Query",
                  items: [
                    "Pasos registrados",
                    "Se repiten al actualizar",
                    "El archivo original no se toca"
                  ]
                },
                {
                  title: "Modelo en estrella",
                  items: [
                    "Hechos: inscripciones, notas, asistencias",
                    "Dimensiones: estudiantes, materias, calendario",
                    "Relacionadas por códigos"
                  ]
                },
                {
                  title: "Datos personales",
                  items: [
                    "Quitar lo que el tablero no usa",
                    "Nombre reemplazado por código",
                    "A la IA, solo la estructura"
                  ]
                }
              ]
            }
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Una planilla para practicar y la documentación oficial de Power Query.",
          items: [
            {
              title: "Planilla de ejemplo para practicar",
              url: "/recursos/planilla-ejemplo-power-bi.xlsx",
              source: "DIARIA",
              kind: "plantilla",
              note: "Datos ficticios de 30 estudiantes, 3 materias y 2 cohortes: una hoja de asistencia desordenada para limpiar con Power Query y las tablas de hechos, estudiantes y materias para armar el modelo. Sirve también para las medidas del módulo 3.",
            },
            {
              title: "Esquema en estrella en Power BI",
              url: "https://learn.microsoft.com/es-es/power-bi/guidance/star-schema",
              source: "Microsoft Learn",
              kind: "documentación",
              note: "Guía oficial para organizar los datos en tablas de hechos y de dimensiones, la base de un modelo claro y rápido.",
            },
            {
              title: "Documentación de Power Query",
              url: "https://learn.microsoft.com/en-us/power-query/",
              source: "Microsoft Learn",
              kind: "documentación",
              note: "Guías de cada transformación, con ejemplos. Disponible en castellano cambiando el idioma.",
              lang: "en",
            },
            {
              title: "Documentación de Power BI",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              source: "Microsoft Learn",
              kind: "documentación",
              note: "Guías oficiales de modelado, relaciones entre tablas y modelo en estrella.",
              lang: "en",
            },
          ],
        },
        {
          kind: "practica",
          title: "Tu modelo de datos",
          intro: "Segunda pieza del entregable: un modelo de datos ordenado, con datos ficticios o anonimizados.",
          steps: [
            "Abrí Power BI Desktop o Power Query en Excel (las dos opciones sirven para esta práctica).",
            "Si no tenés una base propia, descargá la planilla de ejemplo de DIARIA (en «Para profundizar»): trae 30 estudiantes ficticios, 3 materias y 2 cohortes. Si preferís, armá una con la misma estructura.",
            "Importala y aplicá al menos tres transformaciones de la tabla de la lectura.",
            "Separá una tabla de estudiantes y otra de materias. Después relacionalas con la tabla de hechos.",
            "Si te trabás, describí la estructura a la IA con la consigna de abajo.",
          ],
          prompt: `Tengo una planilla con esta estructura (datos ficticios):
Fila 1: título «Asistencia 1er cuatrimestre». Fila 2: vacía. Fila 3: encabezados Código | Materia | 04/03 | 11/03 | 18/03 ...
Cada celda de fecha tiene P o A.
Quiero en Power Query una tabla con las columnas Código, Materia, Fecha (tipo fecha) y Presente (verdadero o falso).
Explicame los pasos en la interfaz de Power Query, uno por uno. Al final, agregá el código M equivalente.`,
          checklist: [
            "La tabla final tiene una fila por observación.",
            "No hay columnas con datos personales innecesarios.",
            "Los nombres de materias están normalizados.",
            "Al actualizar con un archivo nuevo, los pasos se repiten sin errores.",
            "Las tablas están relacionadas en la vista de modelo.",
          ],
          entrega: {
            title: "Tu modelo de datos",
            ask: "Describí tu modelo: qué tablas armaste (hechos y dimensiones) con sus columnas, cómo se relacionan, qué tres transformaciones aplicaste y qué columnas con datos personales quitaste o reemplazaste por un código.",
            maxWords: 450
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Qué ventaja tiene Power Query frente a ordenar a mano?", back: "Cada paso queda registrado y se repite solo al actualizar, sin tocar el original." },
            { front: "¿Qué es una tabla ordenada?", back: "Una fila por observación, una columna por variable, un valor por celda." },
            { front: "¿Qué hace «anular dinamización de columnas»?", back: "Convierte columnas como fechas en filas, con una columna de atributo y otra de valor." },
            { front: "¿Qué es un modelo en estrella?", back: "Una tabla de hechos relacionada con tablas de dimensiones." },
            { front: "¿Qué datos personales conviene quitar en Power Query?", back: "Los que el tablero no necesita: documento, domicilio, teléfono y correo. El nombre se reemplaza por un código." },
          ],
        },
      ],
      bibliografia: [
        "Ley 25.326 de Protección de los Datos Personales. (2000). Boletín Oficial de la República Argentina. [https://servicios.infoleg.gob.ar/infolegInternet/anexos/60000-64999/64790/texact.htm](https://servicios.infoleg.gob.ar/infolegInternet/anexos/60000-64999/64790/texact.htm)",
        "Microsoft. (s. f.). *Power Query documentation*. Microsoft Learn. [https://learn.microsoft.com/en-us/power-query/](https://learn.microsoft.com/en-us/power-query/)",
        "Microsoft. (s. f.). *Understand star schema and the importance for Power BI*. Microsoft Learn. [https://learn.microsoft.com/en-us/power-bi/guidance/star-schema](https://learn.microsoft.com/en-us/power-bi/guidance/star-schema)",
      ],
      quiz: [
        {
          prompt: "Recibís cada mes una planilla con el mismo formato. ¿Qué te ahorra Power Query?",
          options: ["Nada: cada mes hay que volver a armar la consulta", "Repetir la limpieza: los pasos se aplican solos al actualizar", "Hacer los gráficos, que se diseñan solos a partir de los datos", "Tener que guardar copias del archivo original de cada mes"],
          correct: 1,
          explanation: "Los pasos aplicados se repiten en cada actualización.",
        },
        {
          prompt: "Tenés una columna por cada fecha de clase. ¿Qué transformación usás?",
          options: ["Dinamizar columnas", "Anular dinamización de columnas", "Combinar consultas por fecha", "Cambiar tipo de dato a fecha"],
          correct: 1,
          explanation: "Lleva las fechas a filas para analizarlas.",
        },
        {
          prompt: "¿Qué tabla es de dimensiones?",
          options: ["Inscripciones", "Notas", "Materias", "Asistencias"],
          correct: 2,
          explanation: "Las materias describen el «qué» y los hechos registran lo que pasa.",
        },
        {
          prompt: "¿Qué le pasás a la IA para que te ayude con Power Query?",
          options: ["La planilla real completa, para que vea todos los casos", "La estructura y una fila de ejemplo con datos inventados", "El acceso al sistema de gestión para que lea los datos", "Nada: Power Query no admite ayuda externa"],
          correct: 1,
          explanation: "La estructura alcanza y protege los datos.",
        },
        {
          prompt: "¿Qué hacer con la columna de documento de identidad en un tablero de gestión?",
          options: ["Mostrarla en la portada para identificar rápido a cada estudiante", "Quitarla en Power Query y usar un código", "Ocultarla en el gráfico, pero dejarla visible en la tabla", "Dejarla y pedir a quienes acceden que no la compartan"],
          correct: 1,
          explanation: "Minimizar datos personales es parte del diseño.",
        },
      ],
    },

    // ───────────────────────── MÓDULO 3 ─────────────────────────
    {
      title: "Tarjetas y gráficos",
      goal: "Crear medidas DAX para los indicadores y elegir la visualización adecuada para cada pregunta.",
      steps: [
        {
          kind: "lectura",
          title: "Medidas que responden y gráficos que se entienden",
          body: `En Power BI, los indicadores se calculan con **medidas** escritas en **DAX** (Data Analysis Expressions), un lenguaje de fórmulas parecido al de Excel. La diferencia central: una medida se recalcula según el **contexto** (los filtros que aplica el usuario). La misma medida «Tasa de aprobación» muestra el total, el valor de una materia o el de una cohorte según lo que se elija.

## Medidas básicas para indicadores académicos

:::prompt Fórmulas DAX para copiar
Inscriptos = DISTINCTCOUNT(Hechos[CodigoEstudiante])
Aprobados = CALCULATE([Inscriptos], Hechos[Condicion] = "Aprobado")
Tasa de aprobación = DIVIDE([Aprobados], [Inscriptos])
Asistencia media = DIVIDE(CALCULATE(COUNTROWS(Asistencias), Asistencias[Presente] = TRUE()), COUNTROWS(Asistencias))
:::

Tres funciones para empezar:

- **DIVIDE** divide y evita errores cuando el denominador es cero.
- **CALCULATE** cambia el contexto: «contá los inscriptos, pero solo los aprobados».
- **DISTINCTCOUNT** cuenta valores únicos (un estudiante inscripto en dos comisiones cuenta una vez).

Leé estas tasas **por materia** (en una tabla o un gráfico con la materia como categoría): en el total general, «Aprobados» cuenta a quienes aprobaron al menos una materia, que es otra pregunta. Y ojo con **AVERAGE** sobre una columna de verdadero o falso: DAX ignora esos valores y devuelve vacío. Por eso la asistencia se calcula contando filas.

:::atencion Medida o columna calculada
Las tasas y los porcentajes van como **medidas**, no como columnas calculadas. Una columna calculada guarda un valor por fila y no se ajusta bien a los filtros.
:::

## Qué gráfico para qué pregunta

| Pregunta | Visualización | Evitar |
|---|---|---|
| ¿Cuánto es hoy? | Tarjeta con el número y la referencia | Velocímetros decorativos |
| ¿Cómo evolucionó? | Líneas por período o cohorte | Barras apiladas con muchos colores |
| ¿Cuál es mayor? | Barras horizontales ordenadas | Gráficos circulares con muchas porciones |
| ¿Cómo se compone? | Barras apiladas al 100% (pocas categorías) | Gráficos en 3D |
| ¿Quién necesita atención? | Tabla con formato condicional | Mapas sin sentido geográfico |

## Principios de diseño

- **Un mensaje por gráfico**, con un título que lo diga: «La aprobación de Matemática I bajó 12 puntos» en lugar de «Aprobación por materia».
- **Colores con significado**: un color neutro para todo y uno de acento para lo que importa.
- **Contexto en cada número**: comparalo con el año anterior, la meta o el promedio.
- **Orden**: barras de mayor a menor, salvo que el orden sea temporal.

:::pasos Crear una medida y mostrarla en un gráfico
1. En el panel **Datos** (a la derecha), clic derecho sobre la tabla de hechos › **Nueva medida**. También está en la pestaña **Inicio** como **Nueva medida**.
2. En la barra de fórmulas, arriba del lienzo, reemplazá «Medida =» por la fórmula completa (por ejemplo, la de Tasa de aprobación) y confirmá con Enter. La medida aparece en la lista con un ícono de calculadora.
3. Con la medida seleccionada, en la cinta de herramientas que aparece arriba, elegí el formato **Porcentaje** y la cantidad de decimales.
4. Hacé clic en un espacio vacío del lienzo y elegí una visualización en el panel **Visualizaciones** (tarjeta, gráfico de líneas, gráfico de barras, tabla).
5. Arrastrá los campos a los casilleros del panel: la medida en **Valores** (o **Eje Y**) y la materia o el período en **Eje X** o **Categoría**.
6. Con la visualización seleccionada, entrá en **Formato** (el ícono de pincel) › **General** › **Título** y escribí el título que dice el mensaje.
7. Para ordenar las barras: menú **Más opciones** (los tres puntos de la visualización) › **Ordenar eje**.
8. Para marcar alertas en una tabla: en el panel Visualizaciones, desplegá la flecha junto a la medida › **Formato condicional** › **Color de fondo** o **Iconos**.

Si no lo encontrás:
- [Guía oficial: crear medidas propias (tutorial)](https://learn.microsoft.com/es-es/power-bi/transform-model/desktop-tutorial-create-measures)
- [Guía oficial: formato condicional en tablas](https://learn.microsoft.com/es-es/power-bi/create-reports/desktop-conditional-table-formatting)
- Buscá «Nueva medida» en el cuadro **Buscar** de la parte superior, o pedile a Copilot u otra IA: «¿Dónde creo una medida en la versión actual de Power BI Desktop?».
:::

## Dónde ayuda la IA

Copilot en Power BI (según la licencia) y otros asistentes pueden **escribir y explicar medidas DAX** a partir de una descripción en castellano y sugerir visualizaciones. Es una gran ayuda para aprender, pero **verificá siempre el resultado** con un cálculo manual sobre un subconjunto pequeño: una medida que «funciona» puede calcular otra cosa.`,
        },
        {
          kind: "esquema",
          title: "Elegir la visualización",
          intro: "La pregunta define el gráfico.",
          diagram: {
            type: "matriz",
            xLabel: "Comparar categorías",
            yLabel: "Ver el tiempo",
            cells: [
              { title: "Líneas", text: "Evolución de un indicador por período o cohorte." },
              { title: "Líneas por grupo", text: "Pocas series comparadas en el tiempo." },
              { title: "Tarjeta", text: "Un valor actual con su referencia." },
              { title: "Barras ordenadas", text: "Comparar materias, carreras o sedes." },
            ],
          },
        },
        {
          kind: "audiovisual",
            format: "video",
            title: "Video: la tasa de aprobación, de la fórmula al gráfico",
            minutes: 7,
            script: [
              "Apertura: qué es una medida y por qué conviene escribirla en lugar de calcular a mano.",
              "Tres medidas encadenadas: inscriptos, aprobados y tasa de aprobación.",
              "Verificar cada medida con un cálculo manual sobre una materia.",
              "Cómo responde la medida cuando se filtra por cohorte o por carrera.",
              "Elegir la visualización según la pregunta: comparar, ver evolución o ver composición.",
              "Títulos que dicen el mensaje. La IA como ayuda para escribir y explicar fórmulas."
            ]
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Referencias oficiales de DAX y ruta de aprendizaje.",
          items: [
            {
              title: "Referencia de DAX",
              url: "https://learn.microsoft.com/en-us/dax/",
              source: "Microsoft Learn",
              kind: "documentación",
              note: "Todas las funciones con sintaxis y ejemplos. Disponible en castellano cambiando el idioma.",
              lang: "en",
            },
            {
              title: "Get started with Power BI (ruta de aprendizaje)",
              url: "https://learn.microsoft.com/en-us/training/paths/get-started-power-bi/",
              source: "Microsoft Learn",
              kind: "curso",
              note: "Incluye la creación de visualizaciones e informes.",
              lang: "en",
            },
          ],
        },
        {
          kind: "practica",
          title: "Tus medidas y visualizaciones",
          intro: "Tercera pieza del entregable: las medidas de tus indicadores y una visualización por pregunta.",
          steps: [
            "Sobre el modelo del módulo 2, creá las medidas de al menos tres de tus indicadores.",
            "Verificá cada medida con un cálculo manual sobre una materia o cohorte.",
            "Elegí la visualización de cada indicador según la tabla de la lectura.",
            "Escribí títulos que digan el mensaje.",
            "Si una medida no te sale, usá la consigna de abajo.",
          ],
          prompt: `Tengo en Power BI una tabla Hechos con las columnas CodigoEstudiante, CodigoMateria, Cohorte y Condicion (Aprobado, Desaprobado, Ausente, Libre).
Necesito estas medidas DAX:
1. Inscriptos (estudiantes únicos).
2. Tasa de aprobación sobre inscriptos.
3. Tasa de aprobación sobre los que rindieron (sin Ausente ni Libre).
Escribí cada medida, explicá qué hace cada función y decime cómo verificar el resultado a mano.`,
          checklist: [
            "Las tasas son medidas, no columnas calculadas.",
            "Usás DIVIDE para las divisiones.",
            "Verificaste cada medida con un cálculo manual.",
            "Cada gráfico responde una pregunta y su título lo dice.",
          ],
          entrega: {
            title: "Tus medidas y visualizaciones",
            ask: "Pegá las fórmulas de tus medidas (al menos tres indicadores), el resultado de la verificación manual de cada una y, para cada pregunta de gestión, qué visualización elegiste, por qué y el título que dice el mensaje.",
            maxWords: 500
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Qué es una medida en Power BI?", back: "Un cálculo en DAX que se recalcula según los filtros del contexto." },
            { front: "¿Para qué sirve CALCULATE?", back: "Para cambiar el contexto de un cálculo, por ejemplo, filtrar solo aprobados." },
            { front: "¿Por qué usar DIVIDE en lugar de «/»?", back: "Porque evita errores cuando el denominador es cero." },
            { front: "¿Qué gráfico usar para la evolución en el tiempo?", back: "Líneas por período o cohorte." },
            { front: "¿Qué tiene que decir el título de un gráfico?", back: "El mensaje principal, no solo qué se mide." },
          ],
        },
      ],
      bibliografia: [
        "Microsoft. (s. f.). *DAX reference*. Microsoft Learn. [https://learn.microsoft.com/en-us/dax/](https://learn.microsoft.com/en-us/dax/)",
        "Microsoft. (s. f.). *Power BI documentation*. Microsoft Learn. [https://learn.microsoft.com/en-us/power-bi/](https://learn.microsoft.com/en-us/power-bi/)"
      ],
      quiz: [
        {
          prompt: "¿Dónde conviene calcular una tasa de aprobación?",
          options: ["En una columna calculada", "En una medida DAX", "A mano en Excel, antes de importar", "En el título del gráfico"],
          correct: 1,
          explanation: "Las medidas se ajustan a los filtros del usuario.",
        },
        {
          prompt: "Un estudiante está inscripto en dos comisiones de la misma materia. ¿Qué función lo cuenta una sola vez?",
          options: ["COUNTROWS", "CALCULATE", "DISTINCTCOUNT", "COUNTBLANK"],
          correct: 2,
          explanation: "Cuenta valores únicos.",
        },
        {
          prompt: "Querés comparar la aprobación de 12 materias. ¿Qué visualización elegís?",
          options: ["Gráfico circular con una porción por materia", "Barras horizontales ordenadas", "Un velocímetro por cada materia", "Líneas con una serie por materia"],
          correct: 1,
          explanation: "Las barras ordenadas permiten comparar muchas categorías.",
        },
        {
          prompt: "¿Qué título es mejor?",
          options: ["«Gráfico 1: aprobación por materia, primer cuatrimestre»", "«Tasa de aprobación por materia y por cohorte 2025»", "«La aprobación de Matemática I bajó 12 puntos desde 2025»", "«Datos académicos: indicadores generales de la carrera»"],
          correct: 2,
          explanation: "Dice el mensaje que el gráfico muestra.",
        },
        {
          prompt: "La IA te escribe una medida DAX que no da error. ¿Qué hacés?",
          options: ["La publicás, porque si no da error está bien escrita", "La verificás con un cálculo manual sobre una materia", "La borrás y la escribís de nuevo sin ayuda", "Le pedís a otra IA que confirme que está bien"],
          correct: 1,
          explanation: "Que funcione no garantiza que calcule lo correcto.",
        },
      ],
    },

    // ───────────────────────── MÓDULO 4 ─────────────────────────
    {
      title: "Prototipo de tablero",
      goal: "Diseñar y construir el prototipo de un tablero de seguimiento académico, probarlo con usuarios y planificar su publicación segura.",
      steps: [
        {
          kind: "lectura",
          title: "Un tablero para decidir",
          body: `Un **tablero de control** reúne los indicadores en una o pocas páginas, organizadas para que una persona entienda la situación en segundos y pueda profundizar si lo necesita.

## Estructura de una página

La vista recorre la pantalla en forma de **Z**: de arriba a la izquierda hacia abajo a la derecha. Aprovechalo:

1. **Arriba**: título, período y filtros principales (cohorte, carrera, cuatrimestre).
2. **Primera fila**: 3 a 5 tarjetas con los indicadores centrales y su comparación.
3. **Centro**: la evolución en el tiempo y la comparación por materia o carrera.
4. **Abajo**: el detalle accionable, por ejemplo una tabla de materias o comisiones con alerta.

:::idea Una página, una audiencia
El equipo directivo necesita una vista general. La coordinación de carrera, el detalle por materia. El equipo de orientación, las alertas por cohorte. Mejor varias páginas simples que una sobrecargada.
:::

## Interacción

- **Segmentaciones** (filtros) para cohorte, carrera y período.
- **Detalle a demanda**: hacer clic en una materia y ver sus comisiones, o pasar a una página de detalle.
- **Información sobre herramientas**: el detalle aparece al pasar el cursor.

## Probar con usuarios

Antes de publicar, mostralo a dos o tres personas que lo van a usar y pediles que respondan **tres preguntas** solo con el tablero (por ejemplo: «¿Qué materia de primer año tiene la aprobación más baja?»). Mirá dónde dudan: ahí hay que ajustar.

## Publicar con seguridad

:::atencion Datos de estudiantes
- Publicá en el área de trabajo institucional, nunca con la opción **Publicar en la Web**, que deja el informe accesible para cualquier persona con el enlace.
- Compartí solo con quienes lo necesitan, con sus cuentas institucionales.
- Si distintas personas deben ver distintos datos (por ejemplo, cada coordinación su carrera), usá **seguridad de nivel de fila**.
- Mostrá datos agregados. Si un grupo es muy pequeño, un porcentaje puede identificar a una persona.
:::

:::pasos Armar la página y compartir el tablero
1. Agregá una **Segmentación** desde el panel **Visualizaciones** y arrastrale el campo de cohorte, carrera o período. Repetí para cada filtro principal.
2. Ubicá las piezas en Z: filtros y título arriba, tarjetas en la primera fila, tendencias al centro y la tabla de detalle abajo.
3. Para decidir qué filtra a qué: seleccioná una visualización y elegí **Formato** › **Editar interacciones**. Sobre las demás aparecen íconos para filtrar o no filtrar.
4. Para el detalle al pasar el cursor: en **Formato** de la visualización, activá **Información sobre herramientas** y sumá campos en su casillero.
5. Probá el tablero con dos o tres personas antes de compartirlo.
6. Para publicar con cuenta institucional: **Inicio** › **Publicar** y elegí el **área de trabajo** de la institución. Hace falta una licencia que la institución administra.
7. Si distintas personas deben ver distintos datos: **Modelado** › **Administrar roles** para definir los filtros. Los usuarios se asignan después, en el servicio web de Power BI.
8. Sin licencia para publicar: compartí el archivo .pbix con quien tenga Power BI Desktop, o exportalo con **Archivo** › **Exportar** › **Exportar a PDF**.

Si no lo encontrás:
- [Guía oficial: segmentaciones](https://learn.microsoft.com/es-es/power-bi/visuals/power-bi-visualization-slicers)
- [Guía oficial: cambiar cómo interactúan las visualizaciones](https://learn.microsoft.com/es-es/power-bi/create-reports/service-reports-visual-interactions)
- [Guía oficial: seguridad de nivel de fila](https://learn.microsoft.com/es-es/fabric/security/service-admin-row-level-security)
- [Guía oficial: exportar a PDF](https://learn.microsoft.com/es-es/power-bi/collaborate-share/end-user-pdf)
- Buscá la opción en el cuadro **Buscar** de la parte superior, o pedile a una IA que te indique dónde está en la versión actual.
:::

## La IA como asistente de diseño

Podés describirle a una IA tu audiencia y tus indicadores y pedirle una propuesta de estructura de página, revisar la claridad de los títulos o generar un texto breve que explique cada indicador para quienes lo consultan. Algunas versiones de Power BI incluyen Copilot, que puede sugerir páginas de informe a partir del modelo. En todos los casos, la estructura final la decide quien conoce las preguntas de la institución.

## Plantillas como punto de partida

Existen plantillas de tableros de retención para educación superior que muestran cómo otras instituciones organizan cohortes y tasas. Sirven como inspiración, pero cada institución tiene que adaptar las definiciones a sus propias fichas técnicas.`,
        },
        {
          kind: "esquema",
          title: "La página en Z",
          intro: "Cuatro franjas, de lo general a lo accionable.",
          diagram: {
            type: "capas",
            layers: [
              { title: "Encabezado", text: "Título, período y filtros principales." },
              { title: "Tarjetas", text: "3 a 5 indicadores centrales con su comparación." },
              { title: "Tendencias", text: "Evolución en el tiempo y comparación por grupo." },
              { title: "Detalle accionable", text: "Tabla de materias o comisiones con alerta." },
            ],
          },
        },
        {
          kind: "audiovisual",
            format: "podcast",
            title: "Podcast: un tablero que se entiende en un minuto",
            minutes: 8,
            script: [
              "Apertura: un tablero sirve si alguien responde sus preguntas sin ayuda.",
              "La estructura de una página: lectura en Z, tarjetas arriba, evolución y comparación en el medio, detalle abajo.",
              "Interacción con criterio: filtros y detalle a demanda.",
              "Probar con usuarios reales: tres preguntas y observar dónde dudan.",
              "Publicar con seguridad: acceso limitado, seguridad de nivel de fila y por qué no publicar en la web con datos de estudiantes.",
              "La IA como asistente de diseño y las plantillas como punto de partida."
            ]
        },
        {
          kind: "infografia",
            title: "Mapa del módulo",
            intro: "El prototipo de tablero, del diseño a la publicación segura.",
            map: {
              center: "Un tablero que se entiende en un minuto",
              branches: [
                {
                  title: "Estructura",
                  items: [
                    "Lectura en Z",
                    "Tarjetas con los indicadores centrales",
                    "Evolución, comparación y detalle"
                  ]
                },
                {
                  title: "Interacción",
                  items: [
                    "Pocos filtros, bien elegidos",
                    "Detalle al hacer foco en una materia"
                  ]
                },
                {
                  title: "Prueba con usuarios",
                  items: [
                    "Tres preguntas reales",
                    "Observar dónde dudan",
                    "Ajustar y volver a probar"
                  ]
                },
                {
                  title: "Publicación segura",
                  items: [
                    "Acceso solo a quien corresponde",
                    "Seguridad de nivel de fila",
                    "Nunca publicación abierta con datos de estudiantes"
                  ]
                }
              ]
            }
        },
        {
          kind: "recursos",
          title: "Para profundizar",
          intro: "Formación oficial y documentación de seguridad.",
          items: [
            {
              title: "Publicar en la Web desde Power BI: riesgos y alcance",
              url: "https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-publish-to-web",
              source: "Microsoft Learn",
              kind: "documentación",
              note: "Explica por qué esta opción hace público el informe y no debe usarse con datos confidenciales.",
              lang: "en",
            },
            {
              title: "Ley 25.326 de Protección de los Datos Personales",
              url: "https://servicios.infoleg.gob.ar/infolegInternet/anexos/60000-64999/64790/texact.htm",
              source: "InfoLEG, Ministerio de Justicia",
              kind: "documentación",
              note: "Principios de finalidad, seguridad y confidencialidad que aplican a los tableros con datos de estudiantes.",
            },
          ],
        },
        {
          kind: "practica",
          title: "Tu prototipo de tablero",
          intro: "Cuarta pieza del entregable: el prototipo de una página de tablero, probado con un usuario.",
          steps: [
            "Definí la audiencia de la página y las tres preguntas que tiene que responder.",
            "Usá la consigna de abajo para obtener una propuesta de estructura.",
            "Armá la página en Power BI con tus medidas del módulo 3.",
            "Pedile a una persona que responda las tres preguntas solo con el tablero y anotá dónde duda.",
            "Ajustá y sacá una captura de pantalla de la versión final.",
          ],
          prompt: `Estoy diseñando una página de tablero en Power BI para [audiencia] de [institución].
Tiene que responder estas preguntas: [pregunta 1], [pregunta 2], [pregunta 3].
Tengo estas medidas: [lista de medidas].
Proponé la estructura de la página en Z: qué va en el encabezado, qué tarjetas, qué gráficos (con tipo y ejes) y qué tabla de detalle.
Para cada gráfico, sugerí un título que diga el mensaje.`,
          checklist: [
            "La página tiene una audiencia definida.",
            "Responde las tres preguntas en menos de un minuto.",
            "Cada número tiene contexto (comparación o meta).",
            "Una persona usuaria la probó y se hicieron ajustes.",
            "El plan de publicación no usa Publicar en la Web y limita el acceso.",
          ],
          entrega: {
            title: "Tu prototipo de tablero",
            ask: "Describí la página de tu tablero: audiencia, las tres preguntas que responde, qué hay en cada zona y qué cambiaste después de la prueba con un usuario. Agregá tu plan de publicación (quién accede, cómo y con qué datos). Si podés, pegá el enlace a la captura final.",
            maxWords: 550
          },
        },
        {
          kind: "repaso",
          title: "Fichas para repasar lo central",
          cards: [
            { front: "¿Cómo se recorre visualmente una página de tablero?", back: "En forma de Z: de arriba a la izquierda hacia abajo a la derecha." },
            { front: "¿Qué va en la primera fila?", back: "3 a 5 tarjetas con los indicadores centrales y su comparación." },
            { front: "¿Cómo se prueba un tablero antes de publicarlo?", back: "Pidiendo a usuarios reales que respondan preguntas solo con el tablero y observando dónde dudan." },
            { front: "¿Por qué no usar «Publicar en la Web» con datos de estudiantes?", back: "Porque deja el informe accesible para cualquiera con el enlace." },
            { front: "¿Para qué sirve la seguridad de nivel de fila?", back: "Para que cada persona vea solo los datos que le corresponden." },
          ],
        },
      ],
      bibliografia: [
        "Microsoft. (s. f.). *Publish to web from Power BI*. Microsoft Learn. [https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-publish-to-web](https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-publish-to-web)",
        "Ley 25.326 de Protección de los Datos Personales. (2000). Boletín Oficial de la República Argentina. [https://servicios.infoleg.gob.ar/infolegInternet/anexos/60000-64999/64790/texact.htm](https://servicios.infoleg.gob.ar/infolegInternet/anexos/60000-64999/64790/texact.htm)"
      ],
      quiz: [
        {
          prompt: "¿Qué va en la parte inferior de la página?",
          options: ["El logo y los datos de la institución", "El detalle accionable, como una tabla con alertas", "Los filtros principales de cohorte y carrera", "Las tarjetas con los indicadores centrales"],
          correct: 1,
          explanation: "Lo general arriba, lo accionable abajo.",
        },
        {
          prompt: "El equipo directivo y la coordinación de carrera necesitan cosas distintas. ¿Qué hacés?",
          options: ["Una sola página con todos los indicadores juntos", "Páginas distintas, una por audiencia", "Dos tableros sin relación, con datos distintos", "Nada: el mismo tablero sirve para todos"],
          correct: 1,
          explanation: "Una página, una audiencia.",
        },
        {
          prompt: "¿Cuál es la forma segura de compartir un tablero con datos de estudiantes?",
          options: ["Publicar en la Web con un enlace que no se difunda", "Área de trabajo institucional con acceso por cuenta", "Enviar el archivo por mensajería solo al equipo", "Subirlo a una carpeta compartida con enlace público"],
          correct: 1,
          explanation: "Acceso limitado a quienes lo necesitan.",
        },
        {
          prompt: "Una comisión tiene 3 estudiantes. ¿Qué riesgo tiene mostrar su porcentaje de aprobación?",
          options: ["Ninguno, si no se muestran los nombres", "Que se pueda identificar a personas", "Que el porcentaje sea poco preciso", "Que Power BI no calcule grupos tan chicos"],
          correct: 1,
          explanation: "En grupos chicos, los agregados pueden revelar datos individuales.",
        },
        {
          prompt: "¿Cómo detectás problemas de diseño antes de publicar?",
          options: ["Preguntándole a la IA si está bien", "Probándolo con usuarios que respondan preguntas concretas", "Agregando más gráficos para cubrir todas las preguntas", "Revisando que los colores sigan la identidad institucional"],
          correct: 1,
          explanation: "Las dudas reales muestran qué ajustar.",
        },
      ],
    },
  ],
  deliverable: {
    title: "Prototipo de tablero de seguimiento académico",
    description: "Un tablero de seguimiento con indicadores definidos, datos ordenados y una página probada con usuarios.",
    steps: [
      "Fichas técnicas de 5 indicadores (módulo 1).",
      "Modelo de datos ordenado con Power Query, con datos ficticios o anonimizados (módulo 2).",
      "Medidas DAX verificadas y una visualización por pregunta (módulo 3).",
      "Página del tablero probada con un usuario, con captura final (módulo 4).",
      "Plan breve de publicación: quién accede, cómo y con qué datos.",
    ],
    criteria: [
      "Los indicadores responden preguntas reales de gestión.",
      "Las fórmulas son explícitas y fueron verificadas.",
      "El tablero se entiende en menos de un minuto.",
      "Los datos personales fueron minimizados desde Power Query.",
      "El plan de publicación limita el acceso y no usa Publicar en la Web.",
    ],
    integracion: {
      ask: "Contá cómo se conectan las piezas en tu institución: qué preguntas responde el tablero, quién lo va a mirar y con qué frecuencia, qué decisiones podría habilitar y qué pasos faltan para pasar del prototipo a un tablero en uso.",
      maxWords: 300
    },
  },
  final: [
    {
      prompt: "¿Por dónde se empieza a diseñar un tablero de gestión?",
      options: ["Por los gráficos que mejor muestran los datos disponibles", "Por las preguntas que necesita responder la institución", "Por la planilla con más datos de la institución", "Por la licencia de Power BI que tiene cada área"],
      correct: 1,
      explanation: "Las preguntas definen los indicadores.",
    },
    {
      prompt: "¿Qué unidad de análisis se usa para medir la retención?",
      options: ["La materia", "La cohorte", "El docente", "El aula"],
      correct: 1,
      explanation: "Se sigue al grupo que ingresó el mismo año.",
    },
    {
      prompt: "¿Qué elemento de la ficha técnica evita que dos áreas calculen distinto el mismo indicador?",
      options: ["El color asignado a cada indicador en el tablero", "La fórmula con numerador y denominador", "El nombre del archivo de origen de los datos", "El responsable de actualizar los datos cada mes"],
      correct: 1,
      explanation: "La fórmula exacta es la base del acuerdo.",
    },
    {
      prompt: "¿Qué característica de Power Query permite actualizar sin repetir trabajo?",
      options: ["Los pasos aplicados", "Los gráficos vinculados", "Las medidas DAX guardadas", "Los temas de color"],
      correct: 0,
      explanation: "Los pasos se repiten solos en cada actualización.",
    },
    {
      prompt: "¿Cuál es la forma de una tabla ordenada?",
      options: ["Una hoja por mes, con el mismo formato en todas", "Una fila por observación y una columna por variable", "Totales al final de cada bloque para controlar las sumas", "Encabezados en dos filas, con las celdas combinadas"],
      correct: 1,
      explanation: "Es la forma que permite analizar.",
    },
    {
      prompt: "¿Qué función DAX evita errores al dividir por cero?",
      options: ["SUMX", "DIVIDE", "IFERROR", "FILTER"],
      correct: 1,
      explanation: "DIVIDE devuelve un valor alternativo si el denominador es cero.",
    },
    {
      prompt: "¿Qué visualización evitarías para comparar 12 materias?",
      options: ["Barras horizontales", "Gráfico circular", "Tabla con formato condicional", "Barras verticales"],
      correct: 1,
      explanation: "Con muchas porciones, el gráfico circular no se lee.",
    },
    {
      prompt: "¿Dónde se ubican las tarjetas con los indicadores centrales?",
      options: ["Al final de la página, como resumen", "En la primera fila, arriba", "En una página aparte", "En un panel lateral que se despliega"],
      correct: 1,
      explanation: "Arriba, donde empieza la lectura en Z.",
    },
    {
      prompt: "¿Qué opción no se usa con datos de estudiantes?",
      options: ["Compartir solo con cuentas institucionales del equipo", "Seguridad de nivel de fila para cada área", "Publicar en la Web, aunque sea con un enlace poco difundido", "Área de trabajo institucional con permisos"],
      correct: 2,
      explanation: "Publicar en la Web expone el informe a cualquiera.",
    },
    {
      prompt: "Una medida generada por IA no da error. ¿Qué falta?",
      options: ["Nada: si no da error, el resultado es correcto", "Verificarla con un cálculo manual", "Cambiarle el formato a porcentaje con dos decimales", "Pedirle a la IA que la explique"],
      correct: 1,
      explanation: "Sin verificar, podría calcular otra cosa.",
    },
  ],
};

export default curso;
