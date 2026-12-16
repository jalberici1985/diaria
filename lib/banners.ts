// Encuadre de los banners en franjas anchas (página del curso y campus).
// Claude, Gemini y Power BI: abajo, así se ve el logo de la herramienta.
// Diseño: sin los logos de Moodle y Classroom (están en el tercio inferior), con la pantalla a la vista.
//   El porcentaje cambia con el ancho porque en celular la franja es más alta.
// Simulación: arriba, para que se vea la cara del simulador. Los demás, al centro.
export const posicionBanner = (banner: string) => {
  if (/diseno/.test(banner)) return "object-[50%_20%] md:object-[50%_45%]";
  if (/simulacion/.test(banner)) return "object-[50%_8%]";
  if (/claude|gemini|power-bi/.test(banner)) return "object-bottom";
  return "object-center";
};
