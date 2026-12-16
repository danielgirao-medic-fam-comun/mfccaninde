
import { createFileRoute } from "@tanstack/react-router";

import { RouteError, RouteNotFound } from "@/components/layout/route-states";
import { StructuredTextTool } from "@/components/tools/structured-text-tool";
import { ToolPage } from "@/components/tools/tool-page";
import { homeVisitDocument } from "@/lib/clinical-text/home-visit";
import { pageHead, toolLoader } from "@/lib/route-helpers";

export const Route = createFileRoute("/ferramentas/atencao-domiciliar")({
  loader: toolLoader("visita-domiciliar"),
  head: () =>
    pageHead(
      "Organização da visita domiciliar",
      "Registre a avaliação no domicílio e gere um resumo estruturado da visita.",
    ),
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
  component: AtencaoDomiciliarPage,
});

function AtencaoDomiciliarPage() {
  return (
    <ToolPage
      slug="visita-domiciliar"
      showPrivacyNotice
      limitations={[
        "A ferramenta organiza o registro descritivo da visita e não calcula escores.",
        "Não define elegibilidade nem modalidade de atenção domiciliar: essa decisão segue os critérios normativos e institucionais.",
        "Instrumentos validados de funcionalidade, sobrecarga do cuidador e vulnerabilidade ainda não estão integrados.",
      ]}
    >
      <StructuredTextTool
        storageKey="mfc-visita-domiciliar"
        document={homeVisitDocument}
        outputTitle="Resumo da visita"
        filename="visita-domiciliar.txt"
      />
    </ToolPage>
  );
}
