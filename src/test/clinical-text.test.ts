
import { describe, expect, it } from "vitest";

import { buildMentalExamText } from "@/lib/clinical-text/mental-exam";
import { soapDocument } from "@/lib/clinical-text/soap";
import { buildStructuredText } from "@/lib/clinical-text/structured";
import { searchTools } from "@/lib/search";

describe("Texto clínico estruturado", () => {
  it("returns nothing when no field is filled", () => {
    expect(buildStructuredText(soapDocument, {})).toBe("");
    expect(buildStructuredText(soapDocument, { queixa: "   ", problemas: "\n \n" })).toBe("");
  });

  it("includes only filled fields and omits empty sections", () => {
    const text = buildStructuredText(soapDocument, {
      queixa: "Tosse há 5 dias",
      pa: "120/80",
      problemas: "HAS\nDM2",
    });
    expect(text).toBe(
      [
        "EVOLUÇÃO CLÍNICA (SOAP)",
        "",
        "DADOS GERAIS",
        "Lista de problemas:",
        "- HAS",
        "- DM2",
        "",
        "S — SUBJETIVO",
        "Queixa principal: Tosse há 5 dias",
        "",
        "O — OBJETIVO",
        "Pressão arterial: 120/80 mmHg",
      ].join("\n"),
    );
    expect(text).not.toContain("AVALIAÇÃO");
    expect(text).not.toContain("PLANO");
  });

  it("adds the IMC only when weight and height are valid", () => {
    expect(buildStructuredText(soapDocument, { peso: "70", altura: "175" })).toContain(
      "IMC: 22,9 kg/m²",
    );
    expect(buildStructuredText(soapDocument, { peso: "70" })).not.toContain("IMC");
    expect(buildStructuredText(soapDocument, { peso: "70", altura: "1,75" })).not.toContain("IMC");
  });
});

describe("Exame do estado mental", () => {
  it("lists only evaluated functions, never assuming normal findings", () => {
    expect(buildMentalExamText({})).toBe("");
    const text = buildMentalExamText({
      humor: { findings: ["ansioso"], note: "" },
      aparencia: { findings: ["vestes adequadas", "cuidada"], note: "Contato visual preservado" },
      memoria: { findings: [], note: "  " },
    });
    expect(text).toBe(
      [
        "EXAME DO ESTADO MENTAL",
        "Aparência: cuidada, vestes adequadas. Contato visual preservado.",
        "Humor: ansioso.",
      ].join("\n"),
    );
  });
});

describe("Busca de ferramentas", () => {
  const categories = [
    { id: "c1", slug: "calc", name: "Calculadoras Clínicas", description: "", icon: "", color: "" },
    { id: "c2", slug: "mulher", name: "Saúde da Mulher", description: "", icon: "", color: "" },
  ];
  const tool = (slug: string, name: string, categoryId: string, keywords: string[]) => ({
    id: slug,
    slug,
    name,
    description: "",
    categoryId,
    icon: "",
    keywords,
    status: "active" as const,
    isFeatured: false,
  });
  const tools = [
    tool("imc", "Índice de Massa Corporal (IMC)", "c1", ["obesidade"]),
    tool("gest", "Calculadora gestacional", "c2", ["pré-natal", "dpp"]),
  ];
  const slugs = (query: string) => searchTools(tools, categories, query).map((t) => t.slug);

  it("finds by name, category and keyword, ignoring accents and case", () => {
    expect(slugs("indice")).toEqual(["imc"]);
    expect(slugs("SAUDE da mulher")).toEqual(["gest"]);
    expect(slugs("pre-natal")).toEqual(["gest"]);
    expect(slugs("obesidade")).toEqual(["imc"]);
  });

  it("ranks name matches first and returns nothing for unknown terms", () => {
    expect(slugs("calculadora")).toEqual(["gest", "imc"]);
    expect(slugs("xyz")).toEqual([]);
    expect(slugs("  ")).toEqual(["imc", "gest"]);
  });
});
