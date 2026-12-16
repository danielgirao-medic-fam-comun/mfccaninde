
import { createFileRoute } from "@tanstack/react-router";

import { RouteError, RouteNotFound } from "@/components/layout/route-states";
import { StructuredTextTool } from "@/components/tools/structured-text-tool";
import { ToolPage } from "@/components/tools/tool-page";
import { referralDocument } from "@/lib/clinical-text/referral";
import { pageHead, toolLoader } from "@/lib/route-helpers";

export const Route = createFileRoute("/ferramentas/encaminhamentos")({
  loader: toolLoader("encaminhamentos"),
  head: () =>
    pageHead(
      "Gerador de encaminhamentos",
      "Organize o texto de encaminhamento com motivo, história clínica, achados, exames e justificativa.",
    ),
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
  component: EncaminhamentosPage,
});

function EncaminhamentosPage() {
  return (
    <ToolPage
      slug="encaminhamentos"
      showPrivacyNotice
      limitations={[
        "O texto reúne apenas as informações digitadas, sem acrescentar dados.",
        "A ferramenta não define prioridade clínica nem classificação de risco.",
        "Siga os protocolos de regulação e os fluxos de encaminhamento do município.",
      ]}
    >
      <StructuredTextTool
        storageKey="mfc-encaminhamento"
        document={referralDocument}
        outputTitle="Texto do encaminhamento"
        filename="encaminhamento.txt"
      />
    </ToolPage>
  );
}
