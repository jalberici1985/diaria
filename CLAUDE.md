# DIARIA — Capacitación docente

Academia de formación docente en línea (Argentina). El sitio es este proyecto Next.js (el prototipo HTML original se retiró porque tenía credenciales de prueba en el código).

## Stack
- Next.js 15 (App Router) + TypeScript + Tailwind 4.
- PostgreSQL con Drizzle (`lib/db/schema.ts`, migraciones en `drizzle/`). En producción: Supabase (región San Pablo). Hosting: Vercel.
- Dominio: diariacapacitacion.com.ar (registrado en NIC Argentina; renovación anual). Correo: contacto@diariacapacitacion.com.ar en Google Workspace (constante `EMAIL` en `lib/site.ts`).
- Publicado en Vercel (proyecto "diaria", https://diaria-six.vercel.app; plan Pro Trial: revisar antes de lanzar, el gratuito es no comercial). Base: Supabase proyecto en San Pablo (sa-east-1), Transaction pooler. Variables cargadas en Vercel: DATABASE_URL, NEXT_PUBLIC_SITE_URL, ADMIN_USER, ADMIN_PASSWORD, SESSION_SECRET. Campus funcionando. Cada push a `main` se publica solo. El proyecto viejo de Supabase en Oregon no se usa (se puede borrar).
- Pagos: Mercado Pago (ARS) y Stripe (USD), con confirmación por webhook.
- Correos: Resend. Certificados: PDF generado en el servidor con código de verificación.
- Supabase: en cada publicación de Vercel corre `npm run vercel-build` → `scripts/preparar-base.ts` (aplica migraciones pendientes y, si no hay cursos, los carga). Solo hace falta `DATABASE_URL` (Transaction pooler, puerto 6543). Alternativa manual: `scripts/supabase-inicial.sql` en el SQL Editor. Tablas con RLS activado sin políticas: la API pública de Supabase no las expone; el sitio se conecta como dueño. Cambios posteriores: migraciones de Drizzle (`npm run db:migrate`).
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
- Vocabulario prohibido: "clave" (usar "contraseña", "código de acceso", "central", "fundamental"), "cátedra" (usar "asignatura", "materia", "equipo docente"), "desgranamiento" (usar "abandono temprano" o "retención de matrícula"), "microcredenciales" y "pedagógicas" (usar "trayectos").
- Imágenes: sin rostros visibles (única excepción: la portada), sin representación afrodescendiente, mesas únicas y computadoras de oficina comunes, estética sobria (nada de cerebros digitales ni neones). 6 banners: portada 21:9 y uno 16:9 por curso, en `public/banners/`.
- Los certificados NO conducen a título oficial (Leyes 26.206 y 24.521). Mantener el aviso legal.

## Cursos (5, todos con la misma estructura)
Imagen superior, título, duración y modalidad, propósito, 4 contenidos, entregable, precio ARS + USD y botón "Agregar al carrito".
1. Claude para Docencia e Investigación
2. Gemini Notebook en Educación Superior (ex NotebookLM)
3. Evaluación y Seguimiento del Estudiante con IA
4. Indicadores Académicos y Tableros de Control con Power BI
5. Elaboración de Apuntes y Gestión Bibliográfica con IA

## Comercio
- $25.000 ARS por curso; desde el exterior, precio fijo US$ 25 por curso (no se convierte con tipo de cambio).
- 15% de descuento automático desde 3 cursos; código promocional de prueba BIENVENIDA10. Los descuentos no se suman: se aplica el mayor.
- Reglas de precio solo en `lib/pricing.ts`; el servidor siempre recalcula el total.
- Mercado Pago para ARS; Stripe para USD. Pago todavía no habilitado.

## Campus
Propio, dentro del mismo sitio (no Moodle): páginas internas. Roles: estudiante y administrador.
- Administrador: ingresa en `/campus` y ve todos los cursos (también los ocultos) sin comprarlos ni aprobar módulos. Usuario y contraseña solo en variables de entorno (`ADMIN_USER`, `ADMIN_PASSWORD_HASH` o `ADMIN_PASSWORD`, `SESSION_SECRET` de 32+ caracteres). En Vercel se usa `ADMIN_PASSWORD` (Vercel la guarda cifrada); `npm run admin:clave` genera la versión cifrada con scrypt. Código en `lib/auth/`.
- Estudiantes: el administrador los da de alta en `/campus/admin` (nombre, correo, cursos) y obtiene un enlace de activación (vence en 14 días, sirve una vez) para que creen su contraseña. Mientras no esté el envío por correo, el enlace se manda a mano.
- Contenido de cursada en `content/campus/<slug>.ts` (tipos en `types.ts`). Cada curso: 4 módulos con lectura, esquema, microclase en video, recursos, práctica guiada, tarjetas de repaso y tarjetas de evaluación (5 preguntas, se aprueba con 4 y se habilita el módulo siguiente). Cierre: entregable (autodeclarado con lista de control) + evaluación final (10 preguntas, se aprueba con 7) → certificado PDF descargable con código de verificación (`/certificados/<código>`).
- Videos: cada microclase tiene su guion; los estudiantes no ven el paso hasta que se carga la dirección de YouTube o Vimeo en el campo `url`.
- Las respuestas correctas nunca llegan al navegador; las opciones se reordenan solas (`content/campus/index.ts`). `npm test` revisa vocabulario prohibido, cantidad de preguntas y respuestas válidas.
- Reglas de avance en `lib/campus/rules.ts`; certificado en `lib/campus/certificate-pdf.ts`.

## Próximo paso (retomar acá)
Conectar el dominio a Vercel SIN cortar el correo de Google Workspace:
1. En Vercel ya están agregados `diariacapacitacion.com.ar` (redirige 308 a www) y `www.diariacapacitacion.com.ar` (Production); falta que NIC delegue.
2. Pedir captura de las delegaciones actuales en nic.ar (Mis dominios) para saber dónde están hoy los registros DNS de Google (verificación TXT, MX, SPF, DKIM `google._domainkey`). No cambiar nada todavía.
3. Copiar esos registros en Vercel DNS (MX `smtp.google.com` prioridad 1; TXT `v=spf1 include:_spf.google.com ~all`; verificación de Google y DKIM tal como estén).
4. Recién después, en nic.ar delegar a `ns1.vercel-dns.com` y `ns2.vercel-dns.com` (quitar las anteriores). Esperar propagación y verificar correo y sitio.

## Pendiente (en orden)
1. ~~Pasar el prototipo a un proyecto con servidor y base de datos.~~ Hecho: sitio público, catálogo en base de datos y carrito con cálculo en el servidor. Supabase y Vercel conectados; falta el dominio.
2. ~~Campus propio: usuarios, contraseña, cursos comprados, módulos, entregables y certificados.~~ Hecho. Falta grabar las microclases (guiones listos).
3. Integrar Mercado Pago con confirmación por webhook; inscripción automática al pagar (links de pago y descuento).
4. Panel de administración real (cursos, ocultar o mostrar, precios, alumnos). Ya hecho: acceso de administrador al campus con credenciales en variables de entorno; se quitó el acceso de prueba del prototipo.
5. Envío del acceso al campus por correo (Resend), correos transaccionales, facturación, términos y condiciones, privacidad y botón de arrepentimiento.
6. ~~Incorporar los 6 banners y el logo definitivo.~~ Hecho. Banners retocados (sin rostros, pantallas en castellano, logos de Claude, Gemini Notebook y Power BI). La portada es la imagen completa, con rostros, y es la única excepción. Todo se regenera con `python3 scripts/retoque/build.py`. Pendiente: revisión final en celular.
7. Antes de lanzar: verificar la marca DIARIA en el INPI (clase 41).

## Regla de trabajo
Nunca poner credenciales en el código ni en el repositorio: usar variables de entorno.
