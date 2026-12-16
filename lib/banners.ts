// Encuadre de los banners en franjas anchas (página del curso y campus).
// Con logos abajo a la izquierda: alineados abajo, así se ven los logos.
// Diseño: un poco más arriba (76 %) para que se vea más la pantalla; sus logos están algo más altos (scripts/retoque/diseno.py).
// Simulación: arriba, para que se vea la cara del simulador. Los demás, al centro.
export const posicionBanner = (banner: string) => {
  if (/diseno/.test(banner)) return "object-[50%_76%]";
  if (/simulacion/.test(banner)) return "object-[50%_8%]";
  if (/claude|gemini|power-bi/.test(banner)) return "object-bottom";
  return "object-center";
};
