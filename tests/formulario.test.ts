import { describe, expect, it } from "vitest";
import {
  credencialesSchema,
  equipoSchema,
  formularioEquipoSchema,
  leerFormulario,
  misionSchema,
} from "../apps/web/lib/formulario";

describe("leerFormulario", () => {
  it("recorta el nombre y convierte los IDs de FormData a números", () => {
    const f = new FormData();
    f.set("nombre", "  Equipo norte  ");
    f.append("integrantes", "2");
    f.append("integrantes", "9");
    const r = leerFormulario(f);
    expect(r.success).toBe(true);
    expect(r.data).toEqual({ nombre: "Equipo norte", integrantes: [2, 9] });
  });

  it("un ID que no es número falla", () => {
    const f = new FormData();
    f.set("nombre", "Equipo norte");
    f.append("integrantes", "letra");
    f.append("integrantes", "2");
    expect(leerFormulario(f).success).toBe(false);
  });
});

describe("equipoSchema", () => {
  it.each([
    ["nombre corto", { nombre: "ab", integrantes: [1, 2] }],
    ["nombre largo", { nombre: "x".repeat(61), integrantes: [1, 2] }],
    ["un integrante", { nombre: "Alba", integrantes: [1] }],
    ["cinco integrantes", { nombre: "Alba", integrantes: [1, 2, 3, 4, 5] }],
    ["IDs repetidos", { nombre: "Alba", integrantes: [1, 1] }],
    ["ID cero", { nombre: "Alba", integrantes: [0, 2] }],
    ["ID decimal", { nombre: "Alba", integrantes: [1.5, 2] }],
  ])("rechaza %s", (_, datos) => {
    expect(equipoSchema.safeParse(datos).success).toBe(false);
  });

  it("los IDs repetidos dan un mensaje claro", () => {
    const r = equipoSchema.safeParse({ nombre: "Alba", integrantes: [3, 3] });
    expect(r.error?.issues[0]?.message).toBe("No repitas integrantes");
  });
});

describe("formularioEquipoSchema (React Hook Form)", () => {
  it("acepta integrantes como objetos { id } y aplica las mismas reglas", () => {
    expect(
      formularioEquipoSchema.safeParse({ nombre: "Alba", integrantes: [{ id: 1 }, { id: 2 }] })
        .success,
    ).toBe(true);
    const r = formularioEquipoSchema.safeParse({
      nombre: "Alba",
      integrantes: [{ id: 0 }, { id: 2 }],
    });
    expect(r.error?.issues[0]?.path).toEqual(["integrantes", 0, "id"]);
  });
});

describe("credencialesSchema y misionSchema", () => {
  it("valida alias y clave como la API", () => {
    expect(credencialesSchema.safeParse({ usuario: "mi_alias", clave: "0123456789" }).success).toBe(
      true,
    );
    expect(credencialesSchema.safeParse({ usuario: "Mi Alias", clave: "0123456789" }).success).toBe(
      false,
    );
    expect(credencialesSchema.safeParse({ usuario: "mi_alias", clave: "corta" }).success).toBe(
      false,
    );
  });

  it("valida límites y roles sin repetir de la misión", () => {
    const valida = {
      nombre: "Rescate",
      lugarId: 1,
      presupuesto: 100,
      objetivo: 50,
      rolesRequeridos: ["Control"],
    };
    expect(misionSchema.safeParse(valida).success).toBe(true);
    expect(misionSchema.safeParse({ ...valida, presupuesto: 1001 }).success).toBe(false);
    expect(misionSchema.safeParse({ ...valida, objetivo: 0 }).success).toBe(false);
    expect(misionSchema.safeParse({ ...valida, rolesRequeridos: [] }).success).toBe(false);
    expect(
      misionSchema.safeParse({ ...valida, rolesRequeridos: ["Control", "Control"] }).success,
    ).toBe(false);
  });
});
