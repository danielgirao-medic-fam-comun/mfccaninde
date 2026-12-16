
import { createFileRoute } from "@tanstack/react-router";
import { useMemo } from "react";

import { RouteError, RouteNotFound } from "@/components/layout/route-states";
import { OutputPanel } from "@/components/tools/output-panel";
import { ToolPage } from "@/components/tools/tool-page";
import { Input } from "@/components/ui/input";
import { useSessionState } from "@/hooks/use-session-state";
import {
  buildMentalExamText,
  mentalExamSections,
  type MentalExamState,
} from "@/lib/clinical-text/mental-exam";
import { pageHead, toolLoader } from "@/lib/route-helpers";

export const Route = createFileRoute("/ferramentas/saude-mental")({
  loader: toolLoader("exame-estado-mental"),
  head: () =>
    pageHead(
      "Exame do estado mental",
      "Selecione os achados do exame psíquico por função e gere o texto organizado para o registro clínico.",
    ),
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
  component: SaudeMentalPage,
});

const EMPTY: MentalExamState = {};

function SaudeMentalPage() {
  const [state, setState, reset] = useSessionState<MentalExamState>("mfc-exame-mental", EMPTY);
  const text = useMemo(() => buildMentalExamText(state), [state]);

  function toggle(sectionId: string, finding: string) {
    setState((prev) => {
      const entry = prev[sectionId] ?? { findings: [], note: "" };
      const findings = entry.findings.includes(finding)
        ? entry.findings.filter((f) => f !== finding)
        : [...entry.findings, finding];
      return { ...prev, [sectionId]: { ...entry, findings } };
    });
  }

  function setNote(sectionId: string, note: string) {
    setState((prev) => ({
      ...prev,
      [sectionId]: { findings: prev[sectionId]?.findings ?? [], note },
    }));
  }

  return (
    <ToolPage
      slug="exame-estado-mental"
      showPrivacyNotice
      limitations={[
        "Só entram no texto as funções com achado selecionado ou descrição digitada. Nada é preenchido como normal automaticamente.",
        "As opções são descritores gerais de apoio ao registro e não esgotam a semiologia psiquiátrica.",
        "A ferramenta não gera hipóteses diagnósticas nem avalia risco.",
      ]}
    >
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          {mentalExamSections.map((section) => {
            const entry = state[section.id];
            return (
              <fieldset
                key={section.id}
                className="rounded-xl border border-border bg-card p-5 shadow-card"
              >
                <legend className="float-left mb-3 w-full font-display text-lg font-semibold text-brand">
                  {section.title}
                </legend>
                <div className="clear-both flex flex-wrap gap-2">
                  {section.findings.map((finding) => (
                    <label
                      key={finding}
                      className="inline-flex min-h-10 cursor-pointer items-center rounded-full border border-input bg-background px-3.5 py-1.5 text-sm text-foreground transition-colors select-none hover:border-teal has-checked:border-teal-strong has-checked:bg-accent has-checked:font-semibold has-checked:text-teal-strong has-focus-visible:ring-2 has-focus-visible:ring-ring"
                    >
                      <input
                        type="checkbox"
                        className="sr-only"
                        checked={entry?.findings.includes(finding) ?? false}
                        onChange={() => toggle(section.id, finding)}
                      />
                      {finding}
                    </label>
                  ))}
                </div>
                <Input
                  aria-label={`${section.title}: descrição livre`}
                  placeholder="Descrição livre (opcional)"
                  value={entry?.note ?? ""}
                  onChange={(e) => setNote(section.id, e.target.value)}
                  className="mt-3 h-11 bg-background text-base focus-visible:ring-2 md:text-base"
                />
              </fieldset>
            );
          })}
        </form>

        <OutputPanel
          title="Texto do exame"
          text={text}
          filename="exame-estado-mental.txt"
          hasContent={Object.values(state).some((e) => e.findings.length > 0 || e.note.trim() !== "")}
          onClear={reset}
        />
      </div>
    </ToolPage>
  );
}
