# DIARIA — Capacitación docente

## Poner en marcha (local)

1. `npm install`
2. Copiar `.env.example` a `.env.local` y completar `DATABASE_URL`.
3. `npm run db:migrate` (crea las tablas) y `npm run db:seed` (carga los 5 cursos y el código BIENVENIDA10).
4. `npm run dev` y abrir http://localhost:3000

Pruebas de las reglas de precio: `npm test`.

Ver `CLAUDE.md` para identidad, reglas de contenido y fases pendientes.
