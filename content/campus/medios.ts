// Enlaces de los videos y podcasts cargados desde el código (los pasa el director por el chat).
// Por curso y por número de módulo. Si el administrador carga otro enlace desde el campus, gana el del campus.
// Cada enlace tiene que ser de YouTube, Vimeo, Google Drive, un archivo de audio o un archivo propio en public/medios (lo revisa npm test).
export const MEDIOS: Record<string, Record<number, string>> = {
  "claude-docencia-investigacion": {
    1: "/medios/claude-docencia-investigacion-m1.mp4",
    2: "https://drive.google.com/file/d/1z8xNixWQCcZdIv1OxKHJxmSnCijhIW6q/view?usp=sharing",
    3: "https://drive.google.com/file/d/1NdTzxeCQpvZil-fvWNnyVPZrInZssthL/view?usp=sharing",
    4: "https://drive.google.com/file/d/1slcBl9O0NWm8NIbbPT02stWHnTR7_XuL/view?usp=sharing",
  },
};
