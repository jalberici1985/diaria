import { describe, expect, it } from "vitest";
import { leerGrupo } from "./grupo";

describe("leerGrupo", () => {
  it("lee nombre y correo con coma, punto y coma o tabulación, en cualquier orden", () => {
    const r = leerGrupo("Nombre\tCorreo\nAna Pérez, ana@ejemplo.com\nluis@ejemplo.com; Luis Gómez\nMaría Díaz\tMARIA@ejemplo.com\n\n");
    expect(r.errores).toEqual([]);
    expect(r.filas).toEqual([
      { name: "Ana Pérez", email: "ana@ejemplo.com" },
      { name: "Luis Gómez", email: "luis@ejemplo.com" },
      { name: "María Díaz", email: "maria@ejemplo.com" },
    ]);
  });
  it("avisa renglones sin correo o sin nombre e ignora repetidos", () => {
    const r = leerGrupo("Ana Pérez\nbeto@ejemplo.com\nCarla Ruiz, carla@ejemplo.com\nCarla R., carla@ejemplo.com");
    expect(r.filas).toHaveLength(1);
    expect(r.errores).toHaveLength(2);
  });
});
