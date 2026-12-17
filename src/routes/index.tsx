
import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";

import { RouteError, RouteNotFound } from "@/components/layout/route-states";
import { CompactLinkCard, CompactToolCard, compactGrid } from "@/components/tools/compact-card";
import { catalogQueryOptions } from "@/lib/catalog-query";
import { catalogLoader, pageHead } from "@/lib/route-helpers";
import { USEFUL_LINKS } from "@/lib/useful-links";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  loader: catalogLoader,
  head: () =>
    pageHead(
      "Ferramentas Clínicas para a Atenção Primária",
      "Calculadoras, registro SOAP, pré-natal, saúde mental, visita domiciliar e encaminhamentos para apoiar a consulta na Medicina de Família e Comunidade.",
    ),
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
  component: Index,
});

function Index() {
  const { data } = useSuspenseQuery(catalogQueryOptions);
  // One flat list, in catalog order (area order, then tool order), with no area headings.
  const tools = [...data.tools].sort((a, b) => {
  if (a.status === "active" && b.status !== "active") return -1;
  if (a.status !== "active" && b.status === "active") return 1;
  return 0;
});

  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-8 sm:px-6">
      <h1 className="sr-only">Ferramentas Clínicas para a Atenção Primária</h1>

      <section aria-labelledby="ferramentas">
        <h2 id="ferramentas" className="text-2xl font-semibold">
          Ferramentas
        </h2>
        <ul className={`mt-5 ${compactGrid}`}>
          {tools.map((tool) => (
            <li key={tool.id}>
              <CompactToolCard tool={tool} />
            </li>
          ))}
        </ul>
        <p className="mt-5 text-sm text-muted-foreground">
          Ferramentas marcadas como “Em desenvolvimento” ainda aguardam validação clínica e não
          estão disponíveis para uso.
        </p>
      </section>

      <section aria-labelledby="links-uteis">
        <h2 id="links-uteis" className="text-2xl font-semibold">
          Links úteis
        </h2>
        {USEFUL_LINKS.length === 0 ? (
          <p className="mt-3 text-sm text-muted-foreground">Nenhum link útil cadastrado ainda.</p>
        ) : (
          <ul className={`mt-5 ${compactGrid}`}>
            {USEFUL_LINKS.map((link) => (
              <li key={link.href}>
                <CompactLinkCard link={link} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
