
import { formatDecimal, type CalculatorDefinition } from "./types";

/** IMC = peso (kg) / altura (m)². */
export function calculateBmi(weightKg: number, heightCm: number): number {
  const heightM = heightCm / 100;
  return weightKg / (heightM * heightM);
}

/** WHO classification for adults, applied to the IMC rounded to one decimal place. */
export function classifyBmi(bmi: number): string {
  const rounded = Math.round(bmi * 10) / 10;
  if (rounded < 18.5) return "Baixo peso";
  if (rounded < 25) return "Peso adequado (eutrofia)";
  if (rounded < 30) return "Sobrepeso";
  if (rounded < 35) return "Obesidade grau I";
  if (rounded < 40) return "Obesidade grau II";
  return "Obesidade grau III";
}

export const imcCalculator: CalculatorDefinition = {
  slug: "imc",
  purpose:
    "Calcular o Índice de Massa Corporal a partir do peso e da altura e apresentar a classificação da OMS para adultos.",
  formula: "IMC = peso (kg) ÷ altura (m)²",
  fields: [
    {
      key: "weight",
      label: "Peso",
      units: [{ id: "kg", label: "kg", toBase: (v) => v }],
      min: 10,
      max: 400,
    },
    {
      key: "height",
      label: "Altura",
      units: [
        { id: "cm", label: "cm", toBase: (v) => v },
        { id: "m", label: "m", toBase: (v) => v * 100 },
      ],
      min: 100,
      max: 250,
    },
  ],
  compute: (base) => {
    const bmi = calculateBmi(base["weight"] ?? NaN, base["height"] ?? NaN);
    return {
      label: "IMC",
      value: formatDecimal(bmi, 1),
      unit: "kg/m²",
      interpretation: `${classifyBmi(bmi)} — classificação da OMS para adultos.`,
    };
  },
  limitations: [
    "A classificação apresentada vale para adultos. Crianças, adolescentes, gestantes e pessoas idosas têm critérios próprios de avaliação do estado nutricional.",
    "O IMC não distingue massa magra de massa gorda nem a distribuição da gordura corporal.",
    "O resultado apoia, mas não substitui, a avaliação clínica.",
  ],
};
