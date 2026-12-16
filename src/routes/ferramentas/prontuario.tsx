
import { createFileRoute } from "@tanstack/react-router";

import { RouteError, RouteNotFound } from "@/components/layout/route-states";
import { StructuredTextTool } from "@/components/tools/structured-text-tool";
import { ToolPage } from "@/components/tools/tool-page";
import { soapDocument } from "@/lib/clinical-text/soap";
import { pageHead, toolLoader } from "@/lib/route-helpers";

export const Route = createFileRoute("/ferramentas/prontuario")({
  loader: toolLoader("bloco-notas-soap"),
  head: () =>
    pageHead(
      "Bloco de notas clínico (SOAP)",
      "Monte a evolução clínica em Subjetivo, Objetivo, Avaliação e Plano e copie o texto estruturado.",
    ),
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
  component: ProntuarioPage,
});

function ProntuarioPage() {
  return (
    <ToolPage
      slug="bloco-notas-soap"
      showPrivacyNotice
      limitations={[
        "A evolução é montada apenas com o que foi digitado. A ferramenta não sugere diagnósticos nem condutas.",
        "Campos vazios não aparecem no texto gerado.",
        "O IMC é calculado apenas com peso e altura válidos de adultos e segue as limitações da calculadora de IMC.",
        "O texto não é salvo em prontuário: copie-o para o sistema oficial de registro.",
      ]}
    >
      <StructuredTextTool
        storageKey="mfc-soap"
        document={soapDocument}
        outputTitle="Evolução gerada"
        filename="evolucao-soap.txt"
      />
    </ToolPage>
  );
}
