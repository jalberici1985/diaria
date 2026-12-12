# Revisión de contenidos como docente experto — 12 de diciembre de 2026

Leí completos los 5 cursos del campus (lecturas, esquemas, guiones de video y podcast, mapas, recursos, prácticas, entregas, tarjetas, evaluaciones y entregable final), además de las fichas del catálogo y los cursos «Próximamente».

Verifiqué en la web lo dudoso:
- el cambio de nombre de NotebookLM;
- el modo de aprendizaje de Claude;
- los cursos de Anthropic;
- la guía APA de 2025 sobre IA y la guía de UNESCO;
- las versiones de Zotero;
- las páginas de ayuda de Google;
- el comportamiento de una función de Power BI.

Commit con las correcciones: **2f245eb**.

## Mirada general

Los cursos están muy bien armados para 20 horas y para un curso pago.

**Fortalezas:**
- Cada módulo produce una pieza real que después se integra en el entregable final.
- Las prácticas tienen consignas listas para copiar, con límites claros («no inventes», «avisame si falta»).
- La bibliografía es real y está bien citada. Revisé los DOI de Black y Wiliam, Hattie y Timperley, Wisniewski y colegas, Dunlosky y colegas, Panadero y Jonsson, Jonsson y Svingby, Tinto, Merrill, Wickham y Walters y Wilder: autores, años, volúmenes y páginas coinciden.
- Los datos que se citan son exactos:
  - Black y Wiliam: unos 250 estudios;
  - Wisniewski y colegas: 435 estudios, d = 0,48;
  - Jonsson y Svingby: 75 estudios;
  - Walters y Wilder: 636 citas, 55% y 18% inventadas.
- Se respetan las reglas de CLAUDE.md: voseo, sin palabras prohibidas, pasos generales en vez de botones y recuadros «Para seguir aprendiendo» donde los cursos se tocan.
- El cuidado de los datos personales (Ley 25.326) aparece en todos los cursos, con ejemplos concretos.

## Curso por curso

### Claude para Docencia e Investigación

**Fortalezas:**
- Buena progresión: secuencia → material interactivo → rúbrica que calcula → tutor.
- El marco de las 4D está bien presentado y bien atribuido (Dakan y Feller, con Anthropic).
- Las cinco situaciones de prueba del tutor son muy buenas.

**Qué corregí:**
- **Modo de aprendizaje.** Decía que «se activa en los proyectos». Desde agosto de 2025 es un estilo de respuesta que elige cada persona. Lo aclaré y agregué la consecuencia práctica: para un tutor de la materia conviene escribir ese comportamiento en las instrucciones, porque no depende del docente que el estudiante active el estilo.
- **Bibliografía del curso AI Fluency.** Ahora figuran como autores Dakan, Feller y Anthropic, que es como lo firma el propio curso.
- **Explicación sobre la Ley 25.326.** Decía que los materiales «no deben» recolectar datos, y la ley no lo prohíbe. Ahora dice que no pedirlos es lo más simple y lo más seguro.
- **Opciones incorrectas.** Reemplacé cuatro que se descartaban sin pensar («Agregar por favor», «Los colores de la tabla», «Agregando muy», «Los imprimís») por errores que un docente podría cometer de verdad.

**Para decidir:**
- **Investigación.** El título del curso dice «Docencia e Investigación», pero la investigación ocupa un solo apartado del módulo 4. Dos opciones:
  - sumar una práctica corta de investigación (comparar dos papers en un proyecto);
  - o ajustar la promesa en la ficha del catálogo.

### Gemini Notebook en Educación Superior

**Fortalezas:**
- La rutina de verificación de citas («¿el autor sostiene la idea o la critica?») y la actividad del error plantado son lo mejor del curso, y muy transferibles al aula.
- El módulo de guías de estudio está bien apoyado en la investigación sobre técnicas de estudio.

**Qué corregí:**
- **Cambio de nombre.** El párrafo «Lo que cambió en 2026» tenía afirmaciones sin fuente («según distintas reseñas… cambió el modelo de base»). Lo reescribí con lo que Google anunció el 16 de julio de 2026:
  - es el mismo producto y los cuadernos y enlaces siguen funcionando;
  - se puede llegar desde la app de Gemini y la Búsqueda;
  - permite ejecutar código para analizar datos;
  - y los tutoriales que dicen «NotebookLM» hablan de la misma herramienta.
- **Bienvenida.** Ahora dice «hasta julio de 2026».
- **Fuentes que acepta.** Sumé los archivos de audio.
- **Guion del podcast 2.** Nombraba un tipo de pregunta («ordenar») que no está en la lectura. Ahora coincide con los cinco tipos que se enseñan.
- **Opciones incorrectas.** Reemplacé tres poco creíbles («Para confundir a los estudiantes», «Porque es más linda», «Usa más colores»).
- **Ficha del catálogo.** «Audio resumen» pasó a «resumen en audio».

**Para decidir:**
- **Público.** El curso dice «Educación Superior», pero casi todo sirve también para secundaria. Se podría mencionar en la ficha para ampliar el público, sin cambiar el contenido.
- **Datos para analizar.** Con la nueva función de ejecutar código, en el futuro se podría sumar un ejercicio de análisis de datos. Hoy no hace falta, y además se superpondría con Power BI.

### Evaluación y Seguimiento del Estudiante con IA

**Fortalezas:**
- Es el curso más sólido conceptualmente.
- Muy claro en pregunta bisagra, casos situados con «probalo con una IA primero», calibración de rúbricas y reglas de alerta definidas antes de mirar los datos.
- El cuidado con las etiquetas («describir situaciones, no rotular personas») es un detalle de mucha calidad.

**Qué corregí:**
- **Opciones incorrectas.** Reemplacé tres que eran chistes o absurdas («Si no me cae bien», «Para confundir sin motivo», «Que tenga muchos colores»). Ahora son errores verosímiles, como «Cuando el equipo lo considere necesario» o «Para que la IA no pueda resolverlo».

**Para decidir:**
- **Superposición con el curso próximo «Corrección y Devoluciones Personalizadas con IA».** El módulo 1 (devolución, las tres preguntas) se pisa con ese curso. Cuando lo armes, conviene que este curso se quede con la evaluación formativa y que el nuevo profundice en la corrección de muchos trabajos y en los bancos de comentarios. Ya lo habíamos anotado.
- **Ejemplos de secundaria.** Los ejemplos son mayormente de nivel superior (abandono en primer año, cohortes). Para docentes de secundaria se podría sumar un ejemplo escolar en los módulos 2 y 4.

### Indicadores Académicos y Tableros de Control con Power BI

**Fortalezas:**
- Empezar por las preguntas de gestión y la ficha técnica de cada indicador es exactamente lo que falta en las instituciones.
- Muy buena la advertencia sobre el denominador de la tasa de aprobación.
- Bien explicadas la publicación segura (nada de «Publicar en la Web», seguridad de nivel de fila) y la protección de grupos chicos.

**Qué corregí (error técnico real):**
- **Fórmula de «Asistencia media».** Era `AVERAGE(Asistencias[Presente])`, pero en el módulo 2 la columna Presente se arma como verdadero o falso. La documentación de Microsoft dice que AVERAGE ignora esos valores, así que la fórmula daba **vacío**. Un alumno que la copiara se iba a trabar.
  - Ahora cuenta filas con DIVIDE y CALCULATE, las mismas funciones que enseña el módulo.
  - Agregué una línea que explica por qué.
- **Lectura de las tasas.** Agregué que se leen por materia: en el total general, «Aprobados» cuenta a quien aprobó al menos una materia, que es otra pregunta.
- **Nombre de una interacción.** «Obtención de detalles» mezclaba dos funciones distintas de Power BI. Ahora dice «detalle a demanda», que es general y no depende del menú.
- **Opciones incorrectas.** Reemplacé dos («Que el gráfico sea feo», «Un logo / Una foto»).

**Para decidir:**
- **Asistente para ejercitar.** Una planilla de ejemplo descargable con datos ficticios (30 estudiantes, 3 materias, 2 cohortes) le ahorraría a cada alumno armarla y aseguraría que las fórmulas funcionen igual para todos. Es un archivo nuevo; si te parece, lo preparo.

### Elaboración de Apuntes y Gestión Bibliográfica con IA

**Fortalezas:**
- La regla «ninguna referencia sin verificar» atraviesa todo el curso y está bien fundamentada con Walters y Wilder.
- Las «tres voces» de la ficha y el protocolo de verificación en cuatro pasos son muy claros.
- La consigna de auditoría («señalá problemas sin corregir por tu cuenta») es excelente.

**Qué corregí:**
- **Zotero desactualizado.** El curso presentaba Zotero 7, pero en enero de 2026 salió Zotero 8 y desde entonces hay versiones nuevas cada pocas semanas. Actualicé:
  - el texto;
  - el recurso (ahora el anuncio oficial de Zotero 8);
  - la bibliografía del módulo 1.
- **Guía APA 2025.** El módulo 4 decía solo «en 2025 APA actualizó sus orientaciones». Agregué lo central, verificado:
  - el autor de la referencia es la empresa;
  - si la IA solo se usó para revisar la propia escritura, puede alcanzar una referencia general.
- **Autora de la guía APA.** Corregí su inicial en las tres bibliografías donde aparece (S. Denneny).

**Para decidir:**
- **Superposición con el curso próximo «Escritura de Tesis y Trabajos Finales con IA».** Búsqueda bibliográfica, Zotero y verificación se van a superponer. Cuando lo armes, conviene que el de tesis remita a este curso para la gestión bibliográfica y se concentre en problema, objetivos, estado del arte y metodología.
- **Nombre interno.** El slug del curso sigue siendo `redaccion-academica-ia` aunque el nombre es «Elaboración de Apuntes…». No afecta a los alumnos; cambiarlo implicaría redirecciones. Lo dejaría así.

## Catálogo y «Próximamente»

- **Fichas del catálogo.** Coherentes con los campus.
- **Entregable de Evaluación en el catálogo.** Dice «Instrumento de evaluación con rúbrica completa y esquema de seguimiento» y en el campus se llama «Plan de evaluación y seguimiento de una unidad». No es un error, pero se puede unificar.
- **«Próximamente».** Bien. Los cinco cursos no se superponen entre sí. Sí tocan a los actuales, como ya dije: Corrección con Evaluación, y Tesis con Apuntes.

## Algo que vale para todos los cursos (propuesta)

En muchas preguntas de evaluación, la respuesta correcta es la **más larga y detallada**, y eso es una pista para quien responde sin estudiar. Ya corregí las opciones incorrectas más absurdas, pero equilibrar las ~225 preguntas (largo parecido entre opciones) es un trabajo grande. Te propongo hacerlo en una sesión aparte, curso por curso.

## Prioridades

1. **Hecho:** la fórmula de asistencia de Power BI (era el único error que trababa a un alumno).
2. **Hecho:** datos actualizados de Gemini Notebook, Claude, Zotero y APA.
3. **A decidir:** equilibrar el largo de las opciones de las evaluaciones en los 5 cursos.
4. **A decidir:** planilla de ejemplo descargable para Power BI.
5. **A decidir:** más presencia de investigación en el curso de Claude, o ajustar su ficha.
6. **Cuando armes los cursos próximos:** definir los límites con Evaluación (Corrección) y con Apuntes (Tesis).
