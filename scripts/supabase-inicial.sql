-- DIARIA: carga inicial para Supabase (SQL Editor → New query → pegar todo → Run).
-- Crea las tablas, activa la protección RLS y carga los 5 cursos con sus módulos.
-- Correr una sola vez, en un proyecto nuevo. Generado desde drizzle/ y content/courses.ts.
BEGIN;
CREATE TABLE "course_modules" (
	"id" serial PRIMARY KEY NOT NULL,
	"course_id" integer NOT NULL,
	"position" integer NOT NULL,
	"title" text NOT NULL,
	"summary" text NOT NULL,
	"body" text
);

CREATE TABLE "courses" (
	"id" serial PRIMARY KEY NOT NULL,
	"slug" text NOT NULL,
	"category" text NOT NULL,
	"title" text NOT NULL,
	"duration" text NOT NULL,
	"modality" text NOT NULL,
	"purpose" text NOT NULL,
	"deliverable" text NOT NULL,
	"rationale" text NOT NULL,
	"audience" text NOT NULL,
	"objective" text NOT NULL,
	"accreditation" text NOT NULL,
	"banner" text,
	"price_ars" integer NOT NULL,
	"price_usd" integer NOT NULL,
	"hidden" boolean DEFAULT false NOT NULL,
	"position" integer DEFAULT 0 NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "courses_slug_unique" UNIQUE("slug")
);

CREATE TABLE "promo_codes" (
	"code" text PRIMARY KEY NOT NULL,
	"rate" numeric(4, 3) NOT NULL,
	"active" boolean DEFAULT true NOT NULL
);

ALTER TABLE "course_modules" ADD CONSTRAINT "course_modules_course_id_courses_id_fk" FOREIGN KEY ("course_id") REFERENCES "public"."courses"("id") ON DELETE cascade ON UPDATE no action;;
ALTER TABLE "course_modules" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "courses" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "promo_codes" ENABLE ROW LEVEL SECURITY;;

-- Registro de migraciones aplicadas (para que drizzle-kit no las repita)
CREATE SCHEMA IF NOT EXISTS drizzle;
CREATE TABLE IF NOT EXISTS drizzle.__drizzle_migrations (id SERIAL PRIMARY KEY, hash text NOT NULL, created_at bigint);
INSERT INTO drizzle.__drizzle_migrations (hash, created_at) VALUES ('94a2ba9a6084d1b2a252db9f88d875dcff1cef1bca97b44315f2648a1d2d4bdd', 1796866709020);
INSERT INTO drizzle.__drizzle_migrations (hash, created_at) VALUES ('0cbd9a6e9c19e0f6edc1e5be5137f7685fe5c2c742ba326d9be80cceb893d917', 1796955881206);

-- Datos


INSERT INTO public.courses (id, slug, category, title, duration, modality, purpose, deliverable, rationale, audience, objective, accreditation, banner, price_ars, price_usd, hidden, "position", updated_at) VALUES (1, 'claude-docencia-investigacion', 'IA en Docencia y Contenidos', 'Claude para Docencia e Investigación', '20 horas reloj', 'Autogestionado · En línea', 'Diseño de secuencias didácticas, consignas de evaluación, rúbricas analíticas y asistentes de tutoría estructurada, siempre bajo criterio docente.', 'Kit completo de planificación y rúbricas listo para implementar en una asignatura.', 'Las conversaciones aisladas con asistentes de IA producen resultados dispersos. Este trayecto organiza el trabajo en torno a la planificación, la evaluación y la tutoría de una asignatura concreta.', 'Docentes de distintos niveles, investigadores y equipos de gestión académica.', 'Diseñar secuencias, consignas y rúbricas con apoyo de IA y configurar un asistente de tutoría acotado al programa de la materia.', 'Certificado digital de aprobación emitido por DIARIA tras la entrega del producto final. Trayecto de capacitación no conducente a título oficial (Leyes N° 26.206 y N° 24.521).', '/banners/claude-docencia-investigacion.jpg', 25000, 25, false, 0, '2026-12-11 01:42:19.562+00');
INSERT INTO public.courses (id, slug, category, title, duration, modality, purpose, deliverable, rationale, audience, objective, accreditation, banner, price_ars, price_usd, hidden, "position", updated_at) VALUES (2, 'gemini-notebook-educacion-superior', 'IA en Docencia y Contenidos', 'Gemini Notebook en Educación Superior', '20 horas reloj', 'Autogestionado · En línea', 'Curaduría de fuentes propias (bibliografía, reglamentos, programas), síntesis cruzada de documentos y resúmenes en audio a partir de material cerrado de la materia.', 'Cuaderno de estudio curado y guía de lectura con audio resumen de una unidad temática.', 'Gemini Notebook (ex NotebookLM) limita sus respuestas a las fuentes cargadas por el docente, lo que facilita el control de citas y la producción de material de estudio.', 'Docentes de nivel superior, coordinadores académicos y equipos de tutoría.', 'Armar cuadernos acotados a bibliografía validada y producir guías de estudio y resúmenes en audio.', 'Certificado digital de aprobación emitido por DIARIA tras la entrega del producto final. Trayecto de capacitación no conducente a título oficial (Leyes N° 26.206 y N° 24.521).', '/banners/gemini-notebook-educacion-superior.jpg', 25000, 25, false, 1, '2026-12-11 01:42:19.609+00');
INSERT INTO public.courses (id, slug, category, title, duration, modality, purpose, deliverable, rationale, audience, objective, accreditation, banner, price_ars, price_usd, hidden, "position", updated_at) VALUES (4, 'indicadores-power-bi', 'Gestión y Analítica', 'Indicadores Académicos y Tableros de Control con Power BI', '20 horas reloj', 'Autogestionado · En línea', 'Organización de planillas de cursada en un tablero visual con indicadores de retención, aprobación y abandono temprano.', 'Prototipo de tablero en Power BI con indicadores centrales para el seguimiento de cursadas.', 'Los registros académicos suelen dispersarse en planillas individuales. Power BI permite estructurar tableros para una lectura de conjunto.', 'Directores de carrera, coordinadores académicos y docentes con funciones de gestión.', 'Definir indicadores de seguimiento académico y construir un prototipo de tablero interactivo.', 'Certificado digital de aprobación emitido por DIARIA tras la entrega del producto final. Trayecto de capacitación no conducente a título oficial (Leyes N° 26.206 y N° 24.521).', '/banners/indicadores-power-bi.jpg', 25000, 25, false, 3, '2026-12-11 01:42:19.618+00');
INSERT INTO public.courses (id, slug, category, title, duration, modality, purpose, deliverable, rationale, audience, objective, accreditation, banner, price_ars, price_usd, hidden, "position", updated_at) VALUES (5, 'redaccion-academica-ia', 'Investigación Académica', 'Elaboración de Apuntes y Gestión Bibliográfica con IA', '20 horas reloj', 'Autogestionado · En línea', 'Elaboración de apuntes de clase, fichas de lectura y material didáctico propio para el dictado, con búsqueda y sistematización bibliográfica rigurosa.', 'Juego de apuntes y fichas de lectura de una unidad, con bibliografía sistematizada y verificada.', 'Preparar clases exige material propio y fuentes controladas. Este trayecto ordena la búsqueda bibliográfica y la redacción de apuntes.', 'Docentes universitarios, tesistas y autores de materiales didácticos.', 'Sistematizar bibliografía y elaborar apuntes, fichas y material didáctico para el dictado de clases.', 'Certificado digital de aprobación emitido por DIARIA tras la entrega del producto final. Trayecto de capacitación no conducente a título oficial (Leyes N° 26.206 y N° 24.521).', '/banners/redaccion-academica-ia.jpg', 25000, 25, false, 4, '2026-12-11 01:42:19.622+00');
INSERT INTO public.courses (id, slug, category, title, duration, modality, purpose, deliverable, rationale, audience, objective, accreditation, banner, price_ars, price_usd, hidden, "position", updated_at) VALUES (3, 'evaluacion-seguimiento-ia', 'Evaluación y Seguimiento', 'Evaluación y Seguimiento del Estudiante con IA', '20 horas reloj', 'Autogestionado · En línea', 'Diseño de evaluaciones formativas y sumativas, rúbricas y seguimiento del avance estudiantil, manteniendo el criterio docente.', 'Instrumento de evaluación con rúbrica completa y esquema de seguimiento del estudiante.', 'La evaluación requiere consignas situadas y criterios explícitos frente a las herramientas digitales disponibles.', 'Docentes de todos los niveles, coordinadores de carrera y equipos docentes.', 'Diseñar instrumentos de evaluación formativa y sumativa con matrices de rúbrica y seguimiento del desempeño.', 'Certificado digital de aprobación emitido por DIARIA tras la entrega del producto final. Trayecto de capacitación no conducente a título oficial (Leyes N° 26.206 y N° 24.521).', '/banners/evaluacion-seguimiento-ia.jpg', 25000, 25, false, 2, '2026-12-11 01:42:19.613+00');

INSERT INTO public.course_modules (id, course_id, "position", title, summary, body) VALUES (21, 1, 0, 'Diseño de secuencias didácticas', 'Objetivos, actividades y tiempos de una unidad.', NULL);
INSERT INTO public.course_modules (id, course_id, "position", title, summary, body) VALUES (22, 1, 1, 'Consignas de evaluación', 'Actividades y casos con criterios explícitos.', NULL);
INSERT INTO public.course_modules (id, course_id, "position", title, summary, body) VALUES (23, 1, 2, 'Rúbricas analíticas', 'Criterios y descriptores por nivel de logro.', NULL);
INSERT INTO public.course_modules (id, course_id, "position", title, summary, body) VALUES (24, 1, 3, 'Asistentes de tutoría estructurada', 'Instrucciones, fuentes y límites del asistente.', NULL);
INSERT INTO public.course_modules (id, course_id, "position", title, summary, body) VALUES (25, 2, 0, 'Curaduría de fuentes propias', 'Selección y organización de documentos por unidad.', NULL);
INSERT INTO public.course_modules (id, course_id, "position", title, summary, body) VALUES (26, 2, 1, 'Síntesis cruzada de documentos', 'Consultas con verificación de citas.', NULL);
INSERT INTO public.course_modules (id, course_id, "position", title, summary, body) VALUES (27, 2, 2, 'Guías de estudio', 'Esquemas de lectura y cuestionarios orientadores.', NULL);
INSERT INTO public.course_modules (id, course_id, "position", title, summary, body) VALUES (28, 2, 3, 'Resúmenes en audio', 'Audio Overviews de una unidad temática.', NULL);
INSERT INTO public.course_modules (id, course_id, "position", title, summary, body) VALUES (29, 3, 0, 'Evaluación formativa', 'Chequeos breves y detección temprana de dificultades.', NULL);
INSERT INTO public.course_modules (id, course_id, "position", title, summary, body) VALUES (30, 3, 1, 'Consignas sumativas basadas en casos', 'Situaciones problema con fundamentación propia.', NULL);
INSERT INTO public.course_modules (id, course_id, "position", title, summary, body) VALUES (31, 3, 2, 'Matrices de rúbricas', 'Criterios observables por nivel de logro.', NULL);
INSERT INTO public.course_modules (id, course_id, "position", title, summary, body) VALUES (32, 3, 3, 'Seguimiento del avance', 'Esquema de registro y retroalimentación.', NULL);
INSERT INTO public.course_modules (id, course_id, "position", title, summary, body) VALUES (33, 4, 0, 'Indicadores de gestión educativa', 'Retención, aprobación, abandono temprano y rendimiento.', NULL);
INSERT INTO public.course_modules (id, course_id, "position", title, summary, body) VALUES (34, 4, 1, 'Ordenamiento de planillas', 'Limpieza de registros con Power Query.', NULL);
INSERT INTO public.course_modules (id, course_id, "position", title, summary, body) VALUES (35, 4, 2, 'Tarjetas y gráficos', 'Indicadores, gráficos de torta y de anillo, filtros.', NULL);
INSERT INTO public.course_modules (id, course_id, "position", title, summary, body) VALUES (36, 4, 3, 'Prototipo de tablero', 'Integración y presentación del tablero.', NULL);
INSERT INTO public.course_modules (id, course_id, "position", title, summary, body) VALUES (37, 5, 0, 'Búsqueda y sistematización bibliográfica', 'Rastreo y organización de antecedentes.', NULL);
INSERT INTO public.course_modules (id, course_id, "position", title, summary, body) VALUES (38, 5, 1, 'Fichas de lectura', 'Registro analítico de textos y citas.', NULL);
INSERT INTO public.course_modules (id, course_id, "position", title, summary, body) VALUES (39, 5, 2, 'Apuntes y material didáctico', 'Redacción de materiales para el dictado.', NULL);
INSERT INTO public.course_modules (id, course_id, "position", title, summary, body) VALUES (40, 5, 3, 'Revisión y verificación de fuentes', 'Control de referencias y autoría.', NULL);

INSERT INTO public.promo_codes (code, rate, active) VALUES ('BIENVENIDA10', 0.100, true);

SELECT pg_catalog.setval('public.course_modules_id_seq', 40, true);

SELECT pg_catalog.setval('public.courses_id_seq', 10, true);


SELECT setval(pg_get_serial_sequence('courses','id'), (SELECT max(id) FROM courses));
SELECT setval(pg_get_serial_sequence('course_modules','id'), (SELECT max(id) FROM course_modules));
COMMIT;
