// Enlaces de los videos y podcasts cargados desde el código (los pasa el director por el chat).
// Por curso y por número de módulo. Si el administrador carga otro enlace desde el campus, gana el del campus.
// Cada enlace tiene que ser de YouTube, Vimeo, Google Drive o un archivo de audio (lo revisa npm test).
export const MEDIOS: Record<string, Record<number, string>> = {
  "claude-docencia-investigacion": {
    1: "https://drive.google.com/file/d/1a2GXIt1tNY4Bn0__gmNTc2GibHZXaDuG/view?usp=sharing",
    2: "https://drive.google.com/file/d/1z8xNixWQCcZdIv1OxKHJxmSnCijhIW6q/view?usp=sharing",
    3: "https://drive.google.com/file/d/1NdTzxeCQpvZil-fvWNnyVPZrInZssthL/view?usp=sharing",
    4: "https://drive.google.com/file/d/1slcBl9O0NWm8NIbbPT02stWHnTR7_XuL/view?usp=sharing",
  },
};
