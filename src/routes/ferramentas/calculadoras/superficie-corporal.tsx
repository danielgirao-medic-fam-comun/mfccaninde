
import { createFileRoute } from "@tanstack/react-router";

import { RouteError, RouteNotFound } from "@/components/layout/route-states";
import { CalculatorTool } from "@/components/tools/calculator-tool";
import { ToolPage } from "@/components/tools/tool-page";
import { bsaCalculator } from "@/lib/calculators/bsa";
import { pageHead, toolLoader } from "@/lib/route-helpers";

export const Route = createFileRoute("/ferramentas/calculadoras/superficie-corporal")({
  loader: toolLoader("superficie-corporal"),
  head: () =>
    pageHead(
      "Calculadora de superfície corporal",
      "Calcule a área de superfície corporal em m² pela fórmula de Mosteller.",
    ),
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
  component: SuperficieCorporalPage,
});

function SuperficieCorporalPage() {
  return (
    <ToolPage slug="superficie-corporal" limitations={bsaCalculator.limitations}>
      <CalculatorTool definition={bsaCalculator} />
    </ToolPage>
  );
}
