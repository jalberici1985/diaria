import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // La sección de cursos se llamaba "trayectos": las direcciones viejas siguen funcionando.
  async redirects() {
    return [
      { source: "/trayectos", destination: "/cursos", permanent: true },
      { source: "/trayectos/:slug", destination: "/cursos/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
