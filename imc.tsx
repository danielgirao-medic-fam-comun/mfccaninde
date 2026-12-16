
import { createFileRoute } from "@tanstack/react-router";

import { RouteError, RouteNotFound } from "@/components/layout/route-states";
import { CalculatorTool } from "@/components/tools/calculator-tool";
import { ToolPage } from "@/components/tools/tool-page";
import { imcCalculator } from "@/lib/calculators/imc";
import { pageHead, toolLoader } from "@/lib/route-helpers";

export const Route = createFileRoute("/ferramentas/calculadoras/imc")({
  loader: toolLoader("imc"),
  head: () =>
    pageHead(
      "Calculadora de IMC",
      "Calcule o Índice de Massa Corporal em kg/m² com a classificação da OMS para adultos.",
    ),
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
  component: ImcPage,
});

function ImcPage() {
  return (
    <ToolPage slug="imc" limitations={imcCalculator.limitations}>
      <CalculatorTool definition={imcCalculator} />
    </ToolPage>
  );
}
