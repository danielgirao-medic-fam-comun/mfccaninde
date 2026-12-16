
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { RouteError, RouteNotFound } from "@/components/layout/route-states";
import { ToolPage } from "@/components/tools/tool-page";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  formatDateBr,
  gestationalAgeByLmp,
  gestationalAgeByUltrasound,
  type GestationalAge,
  type GestationalError,
} from "@/lib/calculators/gestational";
import { pageHead, toolLoader } from "@/lib/route-helpers";

export const Route = createFileRoute("/ferramentas/prenatal")({
  loader: toolLoader("calculadora-gestacional"),
  head: () =>
    pageHead(
      "Calculadora gestacional",
      "Calcule a idade gestacional em semanas e dias e a data provável do parto pela DUM ou pela ultrassonografia.",
    ),
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
  component: PrenatalPage,
});

type Method = "dum" | "usg";

const METHOD_LABEL: Record<Method, string> = {
  dum: "Data da última menstruação (DUM)",
  usg: "Ultrassonografia",
};

const ERRORS: Record<GestationalError, string> = {
  invalid_date: "Informe uma data válida.",
  future_date: "A data não pode ser posterior a hoje.",
  invalid_age:
    "Informe a idade gestacional do exame: semanas de 0 a 42 e dias de 0 a 6, em números inteiros.",
  implausible:
    "Com estes dados a idade gestacional passaria de 44 semanas. Confira as datas informadas.",
};

function todayIso(): string {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

const inputClass = "h-12 bg-background text-lg focus-visible:ring-2 md:text-lg";

function PrenatalPage() {
  const [method, setMethod] = useState<Method>("dum");
  const [lmp, setLmp] = useState("");
  const [examDate, setExamDate] = useState("");
  const [weeks, setWeeks] = useState("");
  const [days, setDays] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{ age: GestationalAge; method: Method; today: string } | null>(
    null,
  );

  function clearResult() {
    setError(null);
    setResult(null);
  }

  function calculate() {
    const today = todayIso();
    const isWhole = (text: string) => /^\d{1,2}$/.test(text.trim());
    const outcome =
      method === "dum"
        ? gestationalAgeByLmp(lmp, today)
        : isWhole(weeks) && (days.trim() === "" || isWhole(days))
          ? gestationalAgeByUltrasound(examDate, Number(weeks), days.trim() === "" ? 0 : Number(days), today)
          : ({ ok: false, error: examDate ? "invalid_age" : "invalid_date" } as const);
    if (outcome.ok) {
      setError(null);
      setResult({ age: outcome.result, method, today });
    } else {
      setResult(null);
      setError(ERRORS[outcome.error]);
    }
  }

  return (
    <ToolPage
      slug="calculadora-gestacional"
      limitations={[
        "A datação definitiva da gestação depende da avaliação clínica e dos critérios obstétricos aplicáveis, incluindo a comparação entre DUM e ultrassonografia.",
        "O cálculo pela DUM pressupõe data confiável e ciclos regulares: a data provável do parto é a DUM somada a 280 dias (40 semanas).",
        "Pela ultrassonografia, soma-se à idade gestacional do exame o tempo decorrido desde a data do exame.",
        "A idade gestacional é calculada para a data de hoje, conforme o relógio deste dispositivo.",
      ]}
    >
      <div className="grid items-start gap-6 lg:grid-cols-2">
        <form
          noValidate
          className="rounded-xl border border-border bg-card p-6 shadow-card"
          onSubmit={(e) => {
            e.preventDefault();
            calculate();
          }}
        >
          <h2 className="text-xl font-semibold">Método de cálculo</h2>
          <Tabs
            value={method}
            onValueChange={(value) => {
              setMethod(value === "usg" ? "usg" : "dum");
              clearResult();
            }}
            className="mt-4"
          >
            <TabsList className="grid h-auto w-full grid-cols-2">
              <TabsTrigger value="dum" className="py-2">
                DUM
              </TabsTrigger>
              <TabsTrigger value="usg" className="py-2">
                Ultrassonografia
              </TabsTrigger>
            </TabsList>
            <TabsContent value="dum" className="mt-5 space-y-1.5">
              <Label htmlFor="dum">Data da última menstruação</Label>
              <Input
                id="dum"
                type="date"
                value={lmp}
                aria-describedby={error ? "gestacional-erro" : undefined}
                onChange={(e) => {
                  setLmp(e.target.value);
                  clearResult();
                }}
                className={inputClass}
              />
            </TabsContent>
            <TabsContent value="usg" className="mt-5 space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="usg-data">Data da ultrassonografia</Label>
                <Input
                  id="usg-data"
                  type="date"
                  value={examDate}
                  aria-describedby={error ? "gestacional-erro" : undefined}
                  onChange={(e) => {
                    setExamDate(e.target.value);
                    clearResult();
                  }}
                  className={inputClass}
                />
              </div>
              <fieldset>
                <legend className="text-sm font-medium">Idade gestacional informada no exame</legend>
                <div className="mt-1.5 grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label htmlFor="usg-semanas" className="font-normal text-muted-foreground">
                      Semanas
                    </Label>
                    <Input
                      id="usg-semanas"
                      inputMode="numeric"
                      value={weeks}
                      onChange={(e) => {
                        setWeeks(e.target.value);
                        clearResult();
                      }}
                      className={inputClass}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="usg-dias" className="font-normal text-muted-foreground">
                      Dias
                    </Label>
                    <Input
                      id="usg-dias"
                      inputMode="numeric"
                      value={days}
                      onChange={(e) => {
                        setDays(e.target.value);
                        clearResult();
                      }}
                      className={inputClass}
                    />
                  </div>
                </div>
              </fieldset>
            </TabsContent>
          </Tabs>

          {error && (
            <p id="gestacional-erro" role="alert" className="mt-4 text-sm font-medium text-destructive">
              {error}
            </p>
          )}

          <div className="mt-6 flex flex-wrap gap-2">
            <Button type="submit" size="lg">
              Calcular
            </Button>
            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={() => {
                setLmp("");
                setExamDate("");
                setWeeks("");
                setDays("");
                clearResult();
              }}
            >
              Limpar
            </Button>
          </div>
        </form>

        <div aria-live="polite" className="rounded-xl border border-teal/50 bg-accent p-6">
          <p className="text-sm font-semibold tracking-wide text-teal-strong uppercase">Resultado</p>
          {result ? (
            <dl className="mt-3 space-y-5">
              <div>
                <dt className="text-sm text-muted-foreground">
                  Idade gestacional em {formatDateBr(result.today)}
                </dt>
                <dd className="font-display text-4xl font-semibold text-brand">
                  {result.age.weeks} {result.age.weeks === 1 ? "semana" : "semanas"} e {result.age.days}{" "}
                  {result.age.days === 1 ? "dia" : "dias"}
                </dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">Data provável do parto</dt>
                <dd className="font-display text-4xl font-semibold text-brand">
                  {formatDateBr(result.age.dueDate)}
                </dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">Método utilizado</dt>
                <dd className="text-base font-medium text-foreground">{METHOD_LABEL[result.method]}</dd>
              </div>
            </dl>
          ) : (
            <p className="mt-2 text-sm text-muted-foreground">
              Escolha o método, informe os dados e selecione Calcular.
            </p>
          )}
        </div>
      </div>
    </ToolPage>
  );
}
