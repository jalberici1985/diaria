// Carpeta institucional en PDF (se arma fuera del repositorio, en entregas/carpeta). Va en «Sobre DIARIA» y en «Para instituciones».
export default function DescargaCarpeta() {
  return (
    <a
      href="/descargas/carpeta-institucional-diaria.pdf"
      download
      className="flex items-center gap-3 rounded-2xl border border-sage bg-mint px-4 py-3 text-sm text-navy transition hover:bg-white"
    >
      <span aria-hidden className="text-2xl">📄</span>
      <span className="min-w-0 grow">
        <span className="block font-bold">Carpeta institucional de DIARIA</span>
        <span className="block text-slate-600">Propósito, cursos, Biblioteca, propuestas para instituciones y contactos (PDF)</span>
      </span>
      <span className="whitespace-nowrap rounded-xl bg-navy px-3 py-1.5 text-xs font-bold text-white">Descargar</span>
    </a>
  );
}
