import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Los PDF de las guías no están en public: se suman al paquete de la ruta que los descarga con la licencia impresa.
  outputFileTracingIncludes: { "/campus/guias/[slug]/descargar": ["./contenido/guias/**"], "/campus/guias/[slug]/kit": ["./contenido/kits/**"] },
  // La sección de cursos se llamaba "trayectos": las direcciones viejas siguen funcionando.
  async redirects() {
    return [
      { source: "/trayectos", destination: "/cursos", permanent: true },
      { source: "/trayectos/:slug", destination: "/cursos/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
