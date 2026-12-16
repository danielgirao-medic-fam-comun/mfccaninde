
import { useId, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  runCalculator,
  type CalcResult,
  type CalculatorDefinition,
  type RawInputs,
} from "@/lib/calculators/types";

export function ResultCard({ result }: { result: CalcResult | null }) {
  return (
    <div
      aria-live="polite"
      className="rounded-xl border border-teal/50 bg-accent p-6"
    >
      <p className="text-sm font-semibold tracking-wide text-teal-strong uppercase">Resultado</p>
      {result ? (
        <>
          <p className="mt-2 text-sm text-muted-foreground">{result.label}</p>
          <p className="font-display text-5xl font-semibold text-brand">
            {result.value} <span className="text-2xl font-medium">{result.unit}</span>
          </p>
          {result.interpretation && (
            <p className="mt-3 text-base font-medium text-foreground">{result.interpretation}</p>
          )}
        </>
      ) : (
        <p className="mt-2 text-sm text-muted-foreground">
          Preencha os campos e selecione Calcular para ver o resultado.
        </p>
      )}
    </div>
  );
}

function initialInputs(def: CalculatorDefinition): RawInputs {
  return Object.fromEntries(def.fields.map((f) => [f.key, { value: "", unit: f.units[0].id }]));
}

/** Generic calculator screen: the formula lives in the definition, never in this component. */
export function CalculatorTool({ definition }: { definition: CalculatorDefinition }) {
  const formId = useId();
  const [inputs, setInputs] = useState<RawInputs>(() => initialInputs(definition));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<CalcResult | null>(null);

  function update(key: string, patch: Partial<{ value: string; unit: string }>) {
    setInputs((prev) => ({ ...prev, [key]: { value: "", unit: "", ...prev[key], ...patch } }));
    setResult(null);
  }

  return (
    <div className="grid items-start gap-6 lg:grid-cols-2">
      <form
        noValidate
        className="space-y-5 rounded-xl border border-border bg-card p-6 shadow-card"
        onSubmit={(e) => {
          e.preventDefault();
          const outcome = runCalculator(definition, inputs);
          if (outcome.ok) {
            setErrors({});
            setResult(outcome.result);
          } else {
            setErrors(outcome.errors);
            setResult(null);
          }
        }}
      >
        <div>
          <h2 className="text-xl font-semibold">Finalidade</h2>
          <p className="mt-1 text-sm text-muted-foreground">{definition.purpose}</p>
          <p className="mt-2 text-sm text-foreground">
            <span className="font-semibold">Fórmula:</span> {definition.formula}
          </p>
        </div>

        {definition.fields.map((field) => {
          const id = `${formId}-${field.key}`;
          const error = errors[field.key];
          const input = inputs[field.key];
          return (
            <div key={field.key} className="space-y-1.5">
              <Label htmlFor={id} className="text-sm font-medium text-foreground">
                {field.label}
                {field.units.length === 1 && (
                  <span className="font-normal text-muted-foreground"> ({field.units[0].label})</span>
                )}
              </Label>
              <div className="flex gap-2">
                <Input
                  id={id}
                  inputMode="decimal"
                  autoComplete="off"
                  value={input?.value ?? ""}
                  aria-invalid={error ? true : undefined}
                  aria-describedby={error ? `${id}-erro` : undefined}
                  onChange={(e) => update(field.key, { value: e.target.value })}
                  className="h-12 bg-background text-lg focus-visible:ring-2 md:text-lg"
                />
                {field.units.length > 1 && (
                  <select
                    aria-label={`Unidade de ${field.label.toLowerCase()}`}
                    value={input?.unit ?? field.units[0].id}
                    onChange={(e) => update(field.key, { unit: e.target.value })}
                    className="h-12 rounded-md border border-input bg-background px-3 text-base"
                  >
                    {field.units.map((unit) => (
                      <option key={unit.id} value={unit.id}>
                        {unit.label}
                      </option>
                    ))}
                  </select>
                )}
              </div>
              {error && (
                <p id={`${id}-erro`} role="alert" className="text-sm font-medium text-destructive">
                  {error}
                </p>
              )}
            </div>
          );
        })}

        <div className="flex flex-wrap gap-2 pt-1">
          <Button type="submit" size="lg">
            Calcular
          </Button>
          <Button
            type="button"
            variant="outline"
            size="lg"
            onClick={() => {
              setInputs(initialInputs(definition));
              setErrors({});
              setResult(null);
            }}
          >
            Limpar
          </Button>
        </div>
      </form>

      <ResultCard result={result} />
    </div>
  );
}
