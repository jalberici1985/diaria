// Carpeta institucional en PDF (se arma fuera del repositorio, en entregas/carpeta). Va en «Sobre DIARIA» y en «Para instituciones».
export default function DescargaCarpeta() {
  return (
    <a
      href="/descargas/carpeta-institucional-diaria.pdf"
      download
      className="inline-flex items-center gap-2 rounded-xl border border-line bg-white px-5 py-2.5 text-sm font-bold text-brand hover:border-brand"
    >
      📄 Carpeta institucional
    </a>
  );
}
