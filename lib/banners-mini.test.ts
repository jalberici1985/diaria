import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { SEED_COURSES as COURSES } from "../content/courses";
import { miniBanner } from "./banners";

describe("miniaturas de los cursos", () => {
  it("cada curso con banner tiene su miniatura cuadrada en public/banners/mini/", () => {
    for (const c of COURSES) if (c.banner) expect(existsSync(path.join(process.cwd(), "public", miniBanner(c.banner))), c.slug).toBe(true);
  });
});
