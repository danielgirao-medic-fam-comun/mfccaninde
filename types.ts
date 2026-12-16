
export interface CalcUnit {
  id: string;
  label: string;
  /** Converts a value typed in this unit to the field's base unit. */
  toBase: (value: number) => number;
}

export interface CalcField {
  key: string;
  label: string;
  units: [CalcUnit, ...CalcUnit[]];
  /** Accepted range, in the base unit (the first unit). */
  min: number;
  max: number;
}

export interface CalcResult {
  label: string;
  value: string;
  unit: string;
  interpretation?: string;
}

export interface CalculatorDefinition {
  slug: string;
  purpose: string;
  formula: string;
  fields: CalcField[];
  compute: (base: Record<string, number>) => CalcResult;
  limitations: string[];
}

export type RawInputs = Record<string, { value: string; unit: string }>;

export type CalcOutcome =
  | { ok: true; result: CalcResult }
  | { ok: false; errors: Record<string, string> };

/** Parses a number typed with a comma or a dot as the decimal separator. */
export function parseDecimal(text: string): number | null {
  const cleaned = text.trim().replace(",", ".");
  if (!/^\d+(\.\d+)?$/.test(cleaned)) return null;
  const value = Number(cleaned);
  return Number.isFinite(value) ? value : null;
}

export function formatDecimal(value: number, digits: number): string {
  return value.toLocaleString("pt-BR", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

/** Validates every field, converts to base units and only then runs the formula. */
export function runCalculator(def: CalculatorDefinition, raw: RawInputs): CalcOutcome {
  const errors: Record<string, string> = {};
  const base: Record<string, number> = {};
  for (const field of def.fields) {
    const input = raw[field.key];
    const text = input?.value.trim() ?? "";
    const unit = field.units.find((u) => u.id === input?.unit) ?? field.units[0];
    if (text === "") {
      errors[field.key] = `Informe ${field.label.toLowerCase()}.`;
      continue;
    }
    const parsed = parseDecimal(text);
    if (parsed === null) {
      errors[field.key] = "Digite apenas números (use vírgula ou ponto para decimais).";
      continue;
    }
    const value = unit.toBase(parsed);
    if (value < field.min || value > field.max) {
      const baseUnit = field.units[0].label;
      errors[field.key] =
        `Valor fora da faixa aceita (${formatDecimal(field.min, 0)} a ${formatDecimal(field.max, 0)} ${baseUnit}). Confira o valor e a unidade.`;
      continue;
    }
    base[field.key] = value;
  }
  if (Object.keys(errors).length > 0) return { ok: false, errors };
  return { ok: true, result: def.compute(base) };
}
