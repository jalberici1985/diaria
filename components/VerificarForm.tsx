/** Formulario de verificación de certificados: envía el código a /certificados. */
export default function VerificarForm() {
  return (
    <form action="/certificados" method="get" className="flex flex-col gap-2 sm:flex-row">
      <label htmlFor="codigo" className="sr-only">Código de verificación</label>
      <input
        id="codigo"
        name="codigo"
        required
        placeholder="DIA-XXXX-XXXX"
        autoComplete="off"
        className="flex-1 rounded-xl border border-line bg-white px-3 py-2 text-sm uppercase tracking-wide text-navy placeholder:normal-case placeholder:tracking-normal"
      />
      <button className="rounded-xl bg-brand px-4 py-2 text-sm font-bold text-white">Verificar</button>
    </form>
  );
}
