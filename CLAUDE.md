# DIARIA — Capacitación docente

Academia de formación docente en línea (Argentina). El sitio es este proyecto Next.js (el prototipo HTML original se retiró porque tenía credenciales de prueba en el código).

## Stack
- Next.js 15 (App Router) + TypeScript + Tailwind 4.
- PostgreSQL con Drizzle (`lib/db/schema.ts`, migraciones en `drizzle/`). En producción: Supabase (región San Pablo). Hosting: Vercel.
- Dominio: diariacapacitacion.com.ar (registrado en NIC Argentina; renovación anual). Correo: contacto@diariacapacitacion.com.ar en Google Workspace (constante `EMAIL` en `lib/site.ts`).
- Publicado en Vercel (proyecto "diaria", https://diaria-six.vercel.app; plan Pro Trial: revisar antes de lanzar, el gratuito es no comercial). Base: Supabase proyecto en San Pablo (sa-east-1), Transaction pooler. Variables cargadas en Vercel: DATABASE_URL, NEXT_PUBLIC_SITE_URL, ADMIN_USER, ADMIN_PASSWORD, SESSION_SECRET. Campus funcionando. Cada push a `main` se publica solo. El proyecto viejo de Supabase en Oregon no se usa (se puede borrar).
- Pagos: Mercado Pago (ARS) con confirmación por webhook (hecho). Exterior (USD): pendiente, sin Stripe.
- Correos: Resend. Certificados: PDF generado en el servidor con código de verificación.
- Supabase: en cada publicación de Vercel corre `npm run vercel-build` → `scripts/preparar-base.ts` (aplica migraciones pendientes y sincroniza siempre el catálogo desde `content/courses.ts`, respetando cursos ocultos). Solo hace falta `DATABASE_URL` (Transaction pooler, puerto 6543). Alternativa manual: `scripts/supabase-inicial.sql` en el SQL Editor. Tablas con RLS activado sin políticas: la API pública de Supabase no las expone; el sitio se conecta como dueño. Cambios posteriores: migraciones de Drizzle (`npm run db:migrate`).
- Comandos: `npm run dev`, `npm test`, `npm run db:generate`, `npm run db:migrate`, `npm run db:seed`.

## Identidad
- Nombre: DIARIA. Slogan: "Capacitación docente" (debajo del nombre en el logo).
- Tipografía: Plus Jakarta Sans. Excepción: los nombres de los cursos y la frase inicial de la portada usan Source Serif 4 (`font-display`). Nada más usa esa tipografía.
- Nombres de los cursos: siempre dentro del recuadro verde #315242 (componente `CourseTitle`).
- Logo: componente `components/Logo.tsx` (isotipo de cuatro bloques con calendario, verdes de la marca). Archivos en `public/brand/`.
- Colores: verde bosque #1F3A2E, verde salvia profundo #3B5948, menta suave #E6EFEA, fondo #F5F6F5, bordes #E2E6E4.
- Tono institucional, sobrio y directo. Sin eslóganes comerciales ni textos de relleno.
- Dirección académica: Prof. Mg. Javier Alberici (UADE, sin negrita; sin mención a UBA; miembro de ATEDU, Asociación de Tecnólogos Educativos de Argentina).

## Reglas de contenido
- Redacción: voseo, sin coma antes de «y» (salvo que haga falta para entender) y sin punto y coma.
- Vocabulario prohibido: "clave" (usar "contraseña", "código de acceso", "central", "fundamental"), "cátedra" (usar "asignatura", "materia", "equipo docente"), "desgranamiento" (usar "abandono temprano" o "retención de matrícula"), "microcredenciales" y "pedagógicas".
- En el sitio se dice "cursos", no "trayectos" (la sección es `/cursos`; `/trayectos` redirige).
- Los cursos enseñan secuencias de pasos generales que llevan al entregable, no botones ni menús que cambian con cada actualización.
- Paso a paso en la herramienta (diciembre 2026): cada curso tiene «Primeros pasos» (`primerosPasos`, en «Antes de empezar») y cada lectura de módulo un recuadro `:::pasos Título` con pasos numerados (nombres generales de opciones que casi no cambian), un párrafo «Si no lo encontrás:» con la guía oficial (enlace verificado), el buscador de la herramienta o un pedido a la IA. La leyenda al pie es fija y sin fecha (`LEYENDA_PASOS` en `components/campus/Markdown.tsx`). `npm test` lo exige. learn.microsoft.com no se puede abrir desde la sesión: los enlaces se verifican con la búsqueda web.
- Los cursos no se superponen: cada uno muestra lo mejor de su herramienta; donde se tocan, un recuadro "Para seguir aprendiendo" recomienda el otro curso.
- Bibliografía: al menos una referencia por módulo, en APA 7, verificada y con enlace si está en la web. Nunca inventar direcciones.
- Imágenes: sin rostros visibles (única excepción: la portada), sin representación afrodescendiente, mesas únicas y computadoras de oficina comunes, estética sobria (nada de cerebros digitales ni neones). Banners: portada 21:9 y uno 16:9 por curso, en `public/banners/` (originales de Gemini retocados con `scripts/retoque/`).
- Los certificados NO conducen a título oficial (Leyes 26.206 y 24.521). Mantener el aviso legal.

## Cursos (8, todos con la misma estructura)
Tarjeta: imagen superior, título, duración y modalidad, propósito (unos 3 renglones), «Lo que vas a construir» (el entregable; no usar la palabra «Entregable» como rótulo para el público, parece tarea), enlace «Ver contenidos y programa completo», precio ARS + USD y botón "Agregar al carrito".
1. Claude para Docencia e Investigación
2. Gemini Notebook en Educación Superior (ex NotebookLM)
3. Indicadores Académicos y Tableros de Control con Power BI
4. IA para la Elaboración de Apuntes y la Gestión Bibliográfica
5. Evaluación y Seguimiento del Estudiante con IA
6. Diseño de Cursos Virtuales con IA (Educación Virtual: el curso como proyecto, plataformas, estrategias y recursos, evaluación en línea, accesibilidad; en el módulo 2 el alumno analiza el diseño del propio curso de DIARIA)
7. Escritura de Tesis y Trabajos Finales con IA (Investigación Académica: tipos de tesis, criterios FINER, la IA como copiloto)
8. Simulación Clínica en la Formación en Salud (Educación en Salud: módulo 1 teoría, estándares y referentes; módulos 2 a 4 las etapas: diseño, prebriefing y escenario, debriefing y evaluación)
Los cursos 6 a 8 se publicaron en diciembre 2026 (antes de abrir la inscripción). Falta producir sus videos y podcasts. Campo `borrador` en `content/courses.ts`: `true` carga el curso oculto al público (el administrador lo ve en el campus), `false` lo muestra. El catálogo solo muestra categorías con cursos visibles (`components/Catalog.tsx`). «Próximamente» en `content/proximos.ts`.
(Orden del catálogo = orden en `content/courses.ts`: de a pares con nombres de largo parecido, para que las tarjetas queden alineadas.)

## Comercio
- $25.000 ARS por curso; desde el exterior, precio fijo US$ 15 por curso (aprox. ARS 25.000 ÷ 1.630; no se actualiza solo con el tipo de cambio).
- 10% de descuento automático desde 3 cursos (`BULK_RATE` en `lib/pricing.ts`; carrito, carrusel y asistente lo leen de ahí); código promocional de prueba BIENVENIDA10. Los descuentos no se suman: se aplica el mayor.
- Reglas de precio solo en `lib/pricing.ts`; el servidor siempre recalcula el total.
- Mercado Pago (Checkout Pro) para ARS, hecho en diciembre 2026: en el carrito, nombre, correo y aceptación de términos → `app/carrito/acciones.ts` crea la orden (tabla `orders`, total calculado en el servidor, código COM-XXXX-XXXX) y la preferencia → Mercado Pago → regreso a `/pago?orden=…` y aviso automático en `/api/mercadopago/webhook` (firma verificada con `MP_WEBHOOK_SECRET`; el pago siempre se vuelve a consultar a Mercado Pago y debe estar aprobado, en pesos y por el total exacto). `lib/pagos/ordenes.ts` confirma de forma idempotente: marca pagada, crea el estudiante si no existe e inscribe (`source: "pago"`). El navegador que pagó (cookie `compra_<código>`) ve el botón «Crear mi contraseña»; si ya tenía cuenta, «Ir al campus». Ventas en `/campus/admin/ventas` (con «Nuevo enlace» para mandar el acceso a mano mientras no esté Resend). Variables en Vercel: `MP_ACCESS_TOKEN` y `MP_WEBHOOK_SECRET`; sin `MP_ACCESS_TOKEN` el carrito avisa que el pago se habilita pronto. Prueba local sin plata: servidor simulado con `MP_API_URL`.
- Pagos desde el exterior (USD): pendiente. Stripe no abre cuentas a negocios argentinos; evaluar PayPal, Hotmart o dLocal Go. Mientras tanto, el carrito invita a escribir por mail.

## Campus
Propio, dentro del mismo sitio (no Moodle): páginas internas. Roles: estudiante y administrador.
- Administrador: ingresa en `/campus` y ve todos los cursos (también los ocultos) sin comprarlos ni aprobar módulos. Usuario y contraseña solo en variables de entorno (`ADMIN_USER`, `ADMIN_PASSWORD_HASH` o `ADMIN_PASSWORD`, `SESSION_SECRET` de 32+ caracteres). En Vercel se usa `ADMIN_PASSWORD` (Vercel la guarda cifrada); `npm run admin:clave` genera la versión cifrada con scrypt. Código en `lib/auth/`.
- Estudiantes: el administrador los da de alta en `/campus/admin` (nombre, correo, cursos) y obtiene un enlace de activación (vence en 14 días, sirve una vez) para que creen su contraseña. Mientras no esté el envío por correo, el enlace se manda a mano.
- Contenido de cursada en `content/campus/<slug>.ts` (tipos en `types.ts`). Cada curso: 4 módulos con lectura, esquema, audiovisual (módulos 1 y 3: video; 2 y 4: podcast + mapa ilustrado), recursos, práctica con entrega, autoevaluación en fichas, bibliografía y evaluación del módulo (5 preguntas, se aprueba con 3 y se habilita el módulo siguiente; devolución inmediata en cada pregunta).
- Entregas (tabla `submissions`): cada módulo tiene una entrega con límite de palabras (borrador o enviada, mínimo 30 palabras para enviar). Las 4 entregas forman el entregable final, que se integra y envía en el cierre (módulo 0). Se pueden corregir hasta enviar el entregable final. Al enviar aparece un mensaje breve (parcial: queda guardada para retomarla en la consigna final; final: falta la evaluación final). El administrador las ve en `/campus/admin/entregas`.
- Cierre: entregable final enviado + evaluación final (10 preguntas, se aprueba con 6) → certificado PDF con firma del director (`lib/campus/firma.ts`, solo la firma, sin sello), código QR y código de verificación (`/certificados/<código>`; también se verifica desde la portada o `/certificados`). En el cierre, «Sumalo a tu perfil de LinkedIn»: agregar a Licencias y certificaciones o compartir en una publicación (`lib/campus/linkedin.ts`; la página de verificación tiene vista previa para redes). Si se crea la página de empresa de DIARIA en LinkedIn, pasar `organizationId` para que aparezca el logo.
- Videos y podcasts: desde diciembre 2026 los produce Claude (guion, voz de Gemini TTS, diapositivas DIARIA y armado con ffmpeg; ver «Producción de videos y podcasts»). Se guardan en `public/medios/` (`<slug>-m<N>.mp4` con su portada `.jpg`, o `.mp3`) y se cargan en `content/campus/medios.ts` como `/medios/...`: los archivos propios ganan siempre sobre los enlaces del campus. Los primeros de Claude se hicieron en NotebookLM: el administrador ve en cada paso audiovisual los dos textos para copiar (documento fuente e instrucciones, `lib/campus/notebook.ts`) y un campo para pegar el enlace (YouTube, Vimeo, Google Drive o archivo de audio; tabla `module_media`). Los estudiantes no ven el paso hasta que hay enlace. También se pueden cargar desde el código, en `content/campus/medios.ts` (cuando el director pasa el enlace por el chat); si hay uno cargado en el campus, gana el del campus. Los mapas ilustrados y los esquemas los dibuja el sitio y son interactivos (`components/campus/MindMap.tsx`, `Diagram.tsx`, lógica común en `Explorar.tsx`): las partes aparecen de a una, se abren o recorren al tocarlas, muestran «Exploraste N de M» y el paso se completa al ver todas.
- Banners del campus: 6 franjas 6:1 iguales para todos los cursos (`components/campus/BannerCampus.tsx`): Módulo 1 a 4 al abrir cada módulo, «Entrega final» y «Evaluación del módulo» / «Evaluación final». Foto desenfocada en `public/banners/campus/` (originales de Gemini en `assets/banners-campus-originales/`, se regeneran con `python3 scripts/retoque/campus.py`); el velo verde y el texto los pone la página.
- Presentación del curso en el campus (`app/campus/[slug]/page.tsx`), en una sola columna: bienvenida, presentación (`purpose`), objetivo y «Lo que vas a lograr» → «Antes de empezar» (🛠️ «Lo que vas a usar»: herramientas con enlace oficial, `herramientas` del contenido; ✅ «Cómo se aprueba el curso» en tres pasos; tu avance y botón) → «Los módulos» y cierre → franja optativa «📚 Lecturas sobre IA en educación» (`content/campus/recursos-generales.ts`). La guía PDF descargable se quitó (diciembre 2026) para que el material no circule fuera del curso.
- Navegación del campus: línea de ubicación «🏠 Mis cursos › Curso › Módulo N» (`components/campus/Migas.tsx`) en la página del curso, en cada módulo y en el cierre; en cada módulo además «← Volver al curso» arriba del índice y, al final, «← Módulo anterior», «🏠 Volver al curso» y el siguiente siempre visible («Módulo N →» o «Cierre del curso →»; con 🔒 y «Aprobá la evaluación» hasta aprobar). La evaluación del módulo, una vez aprobada, también muestra el botón al siguiente. En la página del curso, cada módulo habilitado lleva una flecha redonda a la derecha (se nota que se toca en el celular).
- Orden de cada módulo: banner (curso, Módulo N, título) → video (módulos 1 y 3) o podcast (módulos 2 y 4), como introducción → lectura → mini presentación (una sola por curso, en el módulo principal sobre el tema más significativo: Claude módulo 2, Gemini módulo 2, Power BI módulo 2, Apuntes módulo 4, Evaluación módulo 2, Diseño, Tesis y Simulación módulo 2; instructivo visual en diapositivas que se deslizan, `components/campus/Presentacion.tsx`, paso `presentacion` con `slides` de tipo portada, tarjetas, comparacion, pedido, pantalla, tabla, lista y cierre; las diapositivas tienen siempre el mismo alto (34rem en celular, 23rem desde sm): si algo no entra se ajusta el contenido, nunca el tamaño; probar en iPhone SE) → esquema → mapa → autoevaluación (fichas que se deslizan) → práctica y entrega (📤) → evaluación del módulo N → para profundizar (recursos) → bibliografía. Sin duraciones a la vista (el campo `minutes` queda solo en los audiovisuales, para pedirle la duración a NotebookLM). Los pasos se marcan como completados solos al llegar al final de cada sección (`components/campus/AutoDone.tsx`); la autoevaluación, al ver todas las respuestas; el esquema, el mapa y la presentación, al explorar todas sus partes; la práctica, al enviar la entrega.
- Bibliografía y recursos: solo fuentes de 2021 en adelante (cuanto más recientes, mejor), confiables (artículos con revisión, organismos oficiales, documentación de las herramientas). En el texto de los módulos no se nombran autores salvo organismos oficiales.
- Correo de bienvenida: `lib/email/bienvenida.ts` (asunto, texto y HTML, con enlace de activación, sin contraseña). Por ahora el administrador lo copia al dar de alta; con Resend se enviará solo.
- Términos y Condiciones en `/terminos`; preguntas frecuentes en la portada (`components/Faq.tsx`). Revisar los términos con un abogado antes de lanzar.
- Legales: `/privacidad` (Ley 25.326, con la leyenda de la AAIP) y `/arrepentimiento` (Res. SCI 424/2020: enlace visible en el pie de todas las páginas, sin cuenta; al enviar se muestra un código ARR-XXXX-XXXX; tabla `revocations`).
- Recuperar contraseña: `/campus/recuperar` registra el pedido (tabla `access_requests`, solo correos de estudiantes; misma respuesta siempre). El administrador lo ve en `/campus/admin/solicitudes` y genera el enlace (al generarlo, el pedido queda resuelto). Con Resend se enviará solo.
- Registro para el administrador: `/campus/admin/certificados` (búsqueda y planilla CSV para Excel) y planilla de estudiantes en `/campus/admin/estudiantes/planilla`. Formularios públicos en `app/acciones-publicas.ts`; consultas en `lib/campus/admin-data.ts`.
- Las respuestas correctas nunca llegan al navegador; las opciones se reordenan solas (`content/campus/index.ts`). `npm test` revisa vocabulario prohibido, cantidad de preguntas y respuestas válidas.
- Reglas de avance en `lib/campus/rules.ts`; certificado en `lib/campus/certificate-pdf.ts`.

## Producción de videos y podcasts
- Voces fijas: videos con Iapetus (voz D, masculina); podcasts con Sulafat (voz A, femenina), una sola voz. Modelo `gemini-3.8-flash-tts` (cupo gratis: 10 pedidos por día; la transcripción con `gemini-3.8-flash` también tiene cupo diario y es poco confiable con audios cortos).
- Duración: 4 a 5 minutos (unas 600 a 700 palabras de guion). Bienvenida breve al módulo y después contenido explicativo real. El video del módulo 1 suma la bienvenida al curso y menciona la portada (enlaces a herramientas, cómo se aprueba, módulos, lecturas optativas).
- La indicación de estilo puede leerse en voz alta (pasó en casi todos los audios del piloto). Separar indicaciones y texto con «### DIRECTOR'S NOTES» y «#### TRANSCRIPT», y siempre revisar el comienzo de cada audio: si la primera pausa larga cae a los 7–10 segundos, la voz leyó las indicaciones y hay que recortar.
- Un pedido de voz por pieza (todo el guion junto) para cuidar el cupo; el video se corta por diapositiva en las pausas más cercanas a los cortes previstos.
- Voseo en todo el guion. El director escucha cada pieza antes de cargarla.
- Cada video lleva subtítulos optativos (`<slug>-m<N>.vtt` junto al .mp4; se activan con el botón CC del reproductor, no aparecen fijos). Se generan con `python3 scripts/medios/subtitulos.py video.json carpeta salida.vtt` a partir del json de diapositivas y los audios por diapositiva (`--unir N` si el corte entre N y N+1 es dudoso). Cada podcast lleva su transcripción en `content/campus/transcripciones.ts` (se despliega con «📄 Leer la transcripción»). `npm test` exige ambos.
- Cortes por diapositiva: el reparto automático puede adelantar cortes varios segundos (pasó en Gemini m1 y m3, ya corregidos). Para cada video, una transcripción con tiempos del audio completo y cortar en la pausa más larga cerca del comienzo de la primera frase de cada diapositiva. Si `gemini-3.8-flash` da 503 o 429, probar con 3.7 o 3.6.

## Para instituciones
- `/instituciones` (en el menú, antes de «Sobre DIARIA», que es `/institucional`): cursos para todo un equipo, cursos a medida y propuestas en colaboración con instituciones, con botón «Pedí tu propuesta» (`PROPUESTA_HREF` en `lib/site.ts`, mail con asunto y datos a completar) y, como complemento, «💬 WhatsApp» (`WHATSAPP_INSTITUCIONES`, por ahora el celular del director; WhatsApp solo en esta sección). También se menciona en la portada (franja antes de las preguntas), en preguntas frecuentes, en contacto y en el asistente.
- Diferencial a mencionar: los cursos están pensados para hacerse completos desde el celular o la computadora (portada, preguntas frecuentes, página de cada curso y asistente).

## Acceso y vigencia
- Acceso al campus: 6 meses desde la inscripción (preguntas frecuentes, página de cada curso, términos y asistente). Todavía no se corta solo: falta implementarlo en el campus.
- Contenidos «vigentes, revisados y actualizados de forma periódica» (sin fecha): preguntas frecuentes, página de cada curso, Sobre DIARIA y asistente.

## Asistente de la página
- `components/Asistente.tsx`: globito abajo a la derecha con opciones cerradas (sin IA, costo cero): cursos, precios y descuentos, cursada, certificados, pagos y factura, cuenta y contraseña, enviar un mail. Precios y descuentos salen de `DEFAULTS` y `lib/pricing.ts`; la lista de cursos, de `/api/catalogo`. No aparece en `/campus`. Si cambia algo del funcionamiento (pagos, certificados, cuenta), actualizar sus respuestas.

## Dominio y correo (hecho, diciembre 2026)
- nic.ar delega en `ns1.vercel-dns.com` y `ns2.vercel-dns.com`; los registros DNS se administran en Vercel (Domains → diariacapacitacion.com.ar → DNS Records).
- Google Workspace verificado (TXT `google-site-verification`), Gmail activo (MX `smtp.google.com`, prioridad 1), DKIM (TXT `google._domainkey`) y SPF (TXT `v=spf1 include:_spf.google.com ~all`).
- El sitio ya responde con y sin www (probado en diciembre 2026). Revisar que `NEXT_PUBLIC_SITE_URL` en Vercel sea https://www.diariacapacitacion.com.ar.
- Pendiente (recordarlo cuando pregunte lo pendiente): DMARC en Vercel → Domains → diariacapacitacion.com.ar → DNS Records: Name `_dmarc`, Type `TXT`, Value `v=DMARC1; p=none; rua=mailto:contacto@diariacapacitacion.com.ar`.
- Clasificación del dominio en filtros web (hecho, diciembre 2026): Fortinet figuraba como «Gambling» (probable dueño anterior del dominio) → pedido de revisión a Education enviado; Palo Alto ya estaba en Educational-Institutions; Cisco Talos sin categoría → ticket a Education; Broadcom/Symantec sin calificar → pedido a Educación. Pendiente: confirmar la respuesta de Fortinet (revisar en fortiguard.com/webfilter); si sigue en Gambling a la semana, reenviar aclarando que el contenido de apuestas era de un dueño anterior.
- El certificado y el registro de certificados ya usan la dirección definitiva (`PUBLIC_URL` en `lib/site.ts`).

## Pendiente (en orden)
1. ~~Pasar el prototipo a un proyecto con servidor y base de datos.~~ Hecho: sitio público, catálogo en base de datos y carrito con cálculo en el servidor. Supabase y Vercel conectados; falta el dominio.
2. ~~Campus propio: usuarios, contraseña, cursos comprados, módulos, entregables y certificados.~~ Hecho (entregas por módulo, certificado con firma y QR).
3. ~~Integrar Mercado Pago con confirmación por webhook; inscripción automática al pagar.~~ Hecho (falta cargar las credenciales en Vercel y probar con una compra real). Sigue: pagos desde el exterior.
4. Panel de administración real (cursos, ocultar o mostrar, precios, alumnos). Ya hecho: acceso de administrador al campus con credenciales en variables de entorno; se quitó el acceso de prueba del prototipo.
5. Envío del acceso al campus por correo (Resend; plantilla lista), correos transaccionales y facturación. Hecho: términos y condiciones, privacidad y botón de arrepentimiento (revisión legal pendiente; completar titular y CUIT en privacidad).
8. Producir los 2 videos y 2 podcasts de cada curso (hechos y cargados: Claude, Gemini, Power BI y Apuntes completos; faltan Evaluación, Diseño, Tesis y Simulación).
6. ~~Incorporar los 6 banners y el logo definitivo.~~ Hecho. Banners retocados (sin rostros, pantallas en castellano, logos de Claude, Gemini Notebook y Power BI). La portada es la imagen completa, con rostros, y es la única excepción. Todo se regenera con `python3 scripts/retoque/build.py` (pantallas de Claude y Gemini realineadas al marco). El logo de la portada va sin recuadro blanco. Pendiente: revisión final en celular.
7. Antes de lanzar: verificar la marca DIARIA en el INPI (clase 41). Trámite guardado; al firmar dio error de CUIT de titulares (pendiente).
9. DMARC y confirmar la reclasificación de Fortinet (ver «Dominio y correo»).

## Regla de trabajo
Nunca poner credenciales en el código ni en el repositorio: usar variables de entorno.
