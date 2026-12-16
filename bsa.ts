
import { formatDecimal, type CalculatorDefinition } from "./types";

/** Mosteller (1987): ASC (m²) = √( altura (cm) × peso (kg) ÷ 3600 ). */
export function calculateBsaMosteller(weightKg: number, heightCm: number): number {
  return Math.sqrt((heightCm * weightKg) / 3600);
}

export const bsaCalculator: CalculatorDefinition = {
  slug: "superficie-corporal",
  purpose: "Estimar a área de superfície corporal a partir do peso e da altura.",
  formula: "Fórmula de Mosteller: ASC (m²) = √( altura (cm) × peso (kg) ÷ 3600 )",
  fields: [
    {
      key: "weight",
      label: "Peso",
      units: [{ id: "kg", label: "kg", toBase: (v) => v }],
      min: 1,
      max: 400,
    },
    {
      key: "height",
      label: "Altura",
      units: [
        { id: "cm", label: "cm", toBase: (v) => v },
        { id: "m", label: "m", toBase: (v) => v * 100 },
      ],
      min: 30,
      max: 250,
    },
  ],
  compute: (base) => ({
    label: "Superfície corporal",
    value: formatDecimal(calculateBsaMosteller(base["weight"] ?? NaN, base["height"] ?? NaN), 2),
    unit: "m²",
    interpretation: "Calculada pela fórmula de Mosteller.",
  }),
  limitations: [
    "A superfície corporal é uma estimativa. Outras fórmulas (como a de Du Bois) podem dar valores ligeiramente diferentes.",
    "A estimativa é menos precisa nos extremos de peso e de altura.",
    "Ao calcular doses, siga o protocolo ou a bula do medicamento, que podem indicar outra fórmula.",
  ],
};
