import { describe, expect, it } from "vitest";
import { redireccionDominio } from "./dominio";

describe("dominio propio", () => {
  it("lleva la dirección vieja de Vercel al dominio propio con la misma ruta", () => {
    expect(redireccionDominio("diaria-six.vercel.app", "/cursos", "?x=1")).toBe("https://www.diariacapacitacion.com.ar/cursos?x=1");
    expect(redireccionDominio("Diaria-Six.vercel.app:443", "/", "")).toBe("https://www.diariacapacitacion.com.ar/");
  });
  it("no toca el dominio propio ni las vistas previas", () => {
    expect(redireccionDominio("www.diariacapacitacion.com.ar", "/", "")).toBeNull();
    expect(redireccionDominio("diaria-git-rama-equipo.vercel.app", "/", "")).toBeNull();
    expect(redireccionDominio(null, "/", "")).toBeNull();
  });
});
