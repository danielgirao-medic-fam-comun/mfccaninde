
import { describe, expect, it } from "vitest";

import { bsaCalculator, calculateBsaMosteller } from "@/lib/calculators/bsa";
import {
  formatDateBr,
  gestationalAgeByLmp,
  gestationalAgeByUltrasound,
  parseIsoDate,
} from "@/lib/calculators/gestational";
import { calculateBmi, classifyBmi, imcCalculator } from "@/lib/calculators/imc";
import { parseDecimal, runCalculator } from "@/lib/calculators/types";

const input = (weight: string, height: string, unit = "cm") => ({
  weight: { value: weight, unit: "kg" },
  height: { value: height, unit },
});

describe("IMC = peso (kg) / altura (m)²", () => {
  it("calculates 70 kg and 175 cm as 22.86", () => {
    expect(calculateBmi(70, 175)).toBeCloseTo(22.857, 3);
  });

  it("classifies by the WHO adult cut-offs", () => {
    expect(classifyBmi(18.4)).toBe("Baixo peso");
    expect(classifyBmi(18.5)).toBe("Peso adequado (eutrofia)");
    expect(classifyBmi(24.9)).toBe("Peso adequado (eutrofia)");
    expect(classifyBmi(25)).toBe("Sobrepeso");
    expect(classifyBmi(29.9)).toBe("Sobrepeso");
    expect(classifyBmi(30)).toBe("Obesidade grau I");
    expect(classifyBmi(35)).toBe("Obesidade grau II");
    expect(classifyBmi(40)).toBe("Obesidade grau III");
  });

  it("classifies the displayed (rounded) value: 24.96 shows as 25,0 and is Sobrepeso", () => {
    expect(classifyBmi(24.96)).toBe("Sobrepeso");
  });

  it("gives the same result for height in cm and in metres, with comma decimals", () => {
    const cm = runCalculator(imcCalculator, input("70", "175"));
    const m = runCalculator(imcCalculator, input("70", "1,75", "m"));
    expect(cm).toEqual(m);
    expect(cm.ok && cm.result.value).toBe("22,9");
    expect(cm.ok && cm.result.unit).toBe("kg/m²");
  });

  it("rejects empty, non-numeric and out-of-range values without computing", () => {
    const empty = runCalculator(imcCalculator, input("", ""));
    expect(empty.ok).toBe(false);
    expect(!empty.ok && Object.keys(empty.errors)).toEqual(["weight", "height"]);
    expect(runCalculator(imcCalculator, input("abc", "175")).ok).toBe(false);
    expect(runCalculator(imcCalculator, input("-70", "175")).ok).toBe(false);
    expect(runCalculator(imcCalculator, input("0", "175")).ok).toBe(false);
    // 1.75 typed with the unit left in cm is caught instead of producing an absurd IMC
    expect(runCalculator(imcCalculator, input("70", "1.75")).ok).toBe(false);
    expect(runCalculator(imcCalculator, input("70", "175", "m")).ok).toBe(false);
    expect(runCalculator(imcCalculator, input("401", "175")).ok).toBe(false);
  });
});

describe("Superfície corporal (Mosteller) = √(altura cm × peso kg / 3600)", () => {
  it("calculates 70 kg and 175 cm as 1.84 m²", () => {
    expect(calculateBsaMosteller(70, 175)).toBeCloseTo(1.8447, 3);
  });

  it("calculates 3.6 kg and 50 cm as 0.22 m²", () => {
    expect(calculateBsaMosteller(3.6, 50)).toBeCloseTo(0.2236, 3);
  });

  it("formats the result with two decimals in m²", () => {
    const outcome = runCalculator(bsaCalculator, input("70", "175"));
    expect(outcome.ok && outcome.result.value).toBe("1,84");
    expect(outcome.ok && outcome.result.unit).toBe("m²");
  });

  it("rejects missing and extreme values", () => {
    expect(runCalculator(bsaCalculator, input("70", "")).ok).toBe(false);
    expect(runCalculator(bsaCalculator, input("70", "300")).ok).toBe(false);
    expect(runCalculator(bsaCalculator, input("0,5", "50")).ok).toBe(false);
  });
});

describe("parseDecimal", () => {
  it("accepts comma or dot and rejects anything else", () => {
    expect(parseDecimal("70,5")).toBe(70.5);
    expect(parseDecimal(" 70.5 ")).toBe(70.5);
    expect(parseDecimal("")).toBeNull();
    expect(parseDecimal("1.234,5")).toBeNull();
    expect(parseDecimal("70kg")).toBeNull();
    expect(parseDecimal("-1")).toBeNull();
  });
});

describe("Calculadora gestacional", () => {
  it("by DUM: due date is DUM + 280 days", () => {
    const outcome = gestationalAgeByLmp("2026-01-01", "2026-03-12");
    expect(outcome).toEqual({
      ok: true,
      result: { totalDays: 70, weeks: 10, days: 0, dueDate: "2026-10-08" },
    });
  });

  it("by DUM: counts weeks and days across a leap day", () => {
    const outcome = gestationalAgeByLmp("2024-02-01", "2024-03-10");
    expect(outcome.ok && [outcome.result.weeks, outcome.result.days]).toEqual([5, 3]);
    expect(outcome.ok && outcome.result.dueDate).toBe("2024-11-07");
  });

  it("by DUM on the same day is 0 weeks and 0 days", () => {
    const outcome = gestationalAgeByLmp("2026-05-10", "2026-05-10");
    expect(outcome.ok && outcome.result.totalDays).toBe(0);
  });

  it("by ultrasound: adds the days since the exam to the age at the exam", () => {
    // 12w3d on 1 March; 14 days later is 14w3d; due date is exam + (280 − 87) days
    const outcome = gestationalAgeByUltrasound("2026-03-01", 12, 3, "2026-03-15");
    expect(outcome).toEqual({
      ok: true,
      result: { totalDays: 101, weeks: 14, days: 3, dueDate: "2026-09-10" },
    });
  });

  it("both methods agree when the ultrasound matches the DUM", () => {
    const lmp = gestationalAgeByLmp("2026-01-01", "2026-06-01");
    const usg = gestationalAgeByUltrasound("2026-03-12", 10, 0, "2026-06-01");
    expect(usg).toEqual(lmp);
  });

  it("rejects invalid, future and implausible dates", () => {
    expect(gestationalAgeByLmp("", "2026-03-12")).toEqual({ ok: false, error: "invalid_date" });
    expect(gestationalAgeByLmp("2026-02-30", "2026-03-12")).toEqual({ ok: false, error: "invalid_date" });
    expect(gestationalAgeByLmp("2026-03-13", "2026-03-12")).toEqual({ ok: false, error: "future_date" });
    expect(gestationalAgeByLmp("2025-01-01", "2026-03-12")).toEqual({ ok: false, error: "implausible" });
    expect(gestationalAgeByLmp("2025-05-08", "2026-03-12").ok).toBe(true); // exactly 44 weeks
    expect(gestationalAgeByLmp("2025-05-07", "2026-03-12").ok).toBe(false);
  });

  it("rejects an invalid gestational age at the exam", () => {
    const run = (w: number, d: number) => gestationalAgeByUltrasound("2026-03-01", w, d, "2026-03-15");
    expect(run(12, 7)).toEqual({ ok: false, error: "invalid_age" });
    expect(run(43, 0)).toEqual({ ok: false, error: "invalid_age" });
    expect(run(-1, 0)).toEqual({ ok: false, error: "invalid_age" });
    expect(run(12.5, 0)).toEqual({ ok: false, error: "invalid_age" });
    expect(run(0, 0)).toEqual({ ok: false, error: "invalid_age" });
    expect(gestationalAgeByUltrasound("2026-03-16", 12, 0, "2026-03-15")).toEqual({
      ok: false,
      error: "future_date",
    });
  });

  it("parses and formats calendar dates", () => {
    expect(parseIsoDate("2026-13-01")).toBeNull();
    expect(parseIsoDate("01/02/2026")).toBeNull();
    expect(formatDateBr("2026-10-08")).toBe("08/10/2026");
  });
});
