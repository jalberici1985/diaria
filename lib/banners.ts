// Encuadre de los banners en franjas anchas (página del curso y campus).
// Claude, Gemini y Power BI: abajo, así se ve el logo de la herramienta.
// Diseño: sin los logos de Moodle y Classroom (están en el tercio inferior), con la pantalla a la vista.
//   El porcentaje cambia con el ancho porque en celular la franja es más alta.
// IA desde Cero y Tutores (40 %): apenas arriba del centro, para que la barra y la burbuja no toquen el borde.
// Simulación: arriba, para que se vea la cara del simulador. Pacientes virtuales (15 %) y Herramientas (30 %):
//   arriba del centro, para que entren el visor y el corazón, y el micrófono.
// Brecha digital (10 %): casi arriba, para que entre la escuela. DUA: arriba del todo, para que el banderín entre completo.
// Educación para la Salud (85 %): abajo, para que el folleto entre entero (pedido del director, 31/12/2026).
// Ética: abajo, con más escritorio y menos pizarrón (pedido del director, 28/12/2026). Los demás, al centro.
export const posicionBanner = (banner: string) => {
  if (/diseno/.test(banner)) return "object-[50%_20%] md:object-[50%_45%]";
  if (/simulacion/.test(banner)) return "object-[50%_8%]";
  if (/pacientes-virtuales/.test(banner)) return "object-[50%_15%]";
  if (/herramientas-ia/.test(banner)) return "object-[50%_30%]";
  if (/dua-diseno/.test(banner)) return "object-top";
  if (/brecha-digital/.test(banner)) return "object-[50%_10%]";
  // Del Trabajo Final al Artículo (arriba): se ven los títulos de los pósteres y no asoma el cuaderno de abajo (pedido del director, 1/1/2027).
  if (/articulo-cientifico/.test(banner)) return "object-top";
  if (/educacion-salud-materiales/.test(banner)) return "object-[50%_85%]";
  if (/etica-ia/.test(banner)) return "object-[50%_88%] md:object-[50%_80%]";
  if (/ia-desde-cero|tutores-socraticos/.test(banner)) return "object-[50%_40%]";
  if (/claude|gemini|power-bi/.test(banner)) return "object-bottom";
  return "object-center";
};

// Miniatura cuadrada de «Explorá por área» (recorte a mano para que no queden logos ni objetos cortados).
export const miniBanner = (banner: string) => banner.replace("/banners/", "/banners/mini/");
