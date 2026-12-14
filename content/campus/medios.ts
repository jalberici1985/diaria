// Enlaces de los videos y podcasts cargados desde el código (los pasa el director por el chat).
// Por curso y por número de módulo. Si el administrador carga otro enlace desde el campus, gana el del campus.
// Cada enlace tiene que ser de YouTube, Vimeo, Google Drive o un archivo de audio (lo revisa npm test).
export const MEDIOS: Record<string, Record<number, string>> = {};
