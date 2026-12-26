import { describe, expect, it } from "vitest";
import { firmaCorta, firmaPublica, leerResena, promedioTexto, resumenResenas } from "./resenas";

const form = (o: Record<string, string>) => (k: string) => o[k];

describe("reseñas", () => {
  it("firma con nombre e inicial del apellido", () => {
    expect(firmaCorta("maría   gómez pérez")).toBe("María P.");
    expect(firmaCorta("Lucía")).toBe("Lucía");
    expect(firmaCorta("  ")).toBe("Estudiante de DIARIA");
  });

  it("valida estrellas, rol y largo", () => {
    expect(leerResena(form({ estrellas: "0" }))).toBeNull();
    expect(leerResena(form({ estrellas: "6" }))).toBeNull();
    expect(leerResena(form({ estrellas: "4.5" }))).toBeNull();
    const r = leerResena(form({ estrellas: "5", comentario: "  Muy <b>útil</b>  ", rol: "Inventado", lugar: "Córdoba", anonima: "si" }))!;
    expect(r).toEqual({ rating: 5, comment: "Muy bútil/b", role: "", place: "Córdoba", anonima: true });
    expect(leerResena(form({ estrellas: "3", comentario: "x".repeat(2000) }))!.comment).toHaveLength(800);
    expect(leerResena(form({ estrellas: "3", rol: "Docente de nivel superior" }))!.role).toBe("Docente de nivel superior");
  });

  it("muestra las estrellas recién con 3 reseñas", () => {
    expect(resumenResenas([5, 4])).toEqual({ n: 2, promedio: 4.5, visible: false });
    expect(resumenResenas([5, 4, 4])).toEqual({ n: 3, promedio: 4.3, visible: true });
    expect(resumenResenas([])).toEqual({ n: 0, promedio: 0, visible: false });
    expect(promedioTexto(4.8)).toBe("4,8");
  });

  it("arma la firma pública sin campos vacíos", () => {
    expect(firmaPublica({ displayName: "Ana R.", role: "", place: "Salta" })).toBe("Ana R. · Salta");
  });
});
