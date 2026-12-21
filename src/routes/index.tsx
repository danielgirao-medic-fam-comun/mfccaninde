import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";

import { RouteError, RouteNotFound } from "@/components/layout/route-states";
import {
  CompactLinkCard,
  CompactToolCard,
  compactGrid,
} from "@/components/tools/compact-card";
import { catalogQueryOptions } from "@/lib/catalog-query";
import { catalogLoader, pageHead } from "@/lib/route-helpers";
import { USEFUL_LINKS } from "@/lib/useful-links";

// Página inicial do MFC Canindé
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

  // Ferramentas disponíveis
  const activeTools = data.tools.filter(
    (tool) => tool.status === "active"
  );

  // Ferramentas em desenvolvimento
  const developmentTools = data.tools.filter(
    (tool) => tool.status === "in_development"
  );

  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-8 sm:px-6">
      <h1 className="sr-only">
        Ferramentas Clínicas para a Atenção Primária
      </h1>

      {/* 1. FERRAMENTAS DISPONÍVEIS */}
      <section aria-labelledby="ferramentas">
        <h2 id="ferramentas" className="text-2xl font-semibold">
          Ferramentas
        </h2>

        <ul className={`mt-5 ${compactGrid}`}>
          {activeTools.map((tool) => (
            <li key={tool.id}>
              <CompactToolCard tool={tool} />
            </li>
          ))}
        </ul>
      </section>

      {/* 2. LINKS ÚTEIS */}
      <section aria-labelledby="links-uteis">
        <h2 id="links-uteis" className="text-2xl font-semibold">
          Links úteis
        </h2>

        {USEFUL_LINKS.length === 0 ? (
          <p className="mt-3 text-sm text-muted-foreground">
            Nenhum link útil cadastrado ainda.
          </p>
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

      {/* 3. FERRAMENTAS EM DESENVOLVIMENTO */}
      {developmentTools.length > 0 && (
        <section aria-label="Ferramentas em desenvolvimento">
          <details className="rounded-xl border border-border">
            <summary className="cursor-pointer p-4 text-base font-semibold text-foreground">
              Ferramentas em desenvolvimento ({developmentTools.length})
            </summary>

            <div className="border-t border-border p-4">
              <p className="mb-5 text-sm text-muted-foreground">
                Estas ferramentas ainda estão em desenvolvimento
                e aguardam validação clínica antes de serem
                disponibilizadas para uso.
              </p>

              <ul className={compactGrid}>
                {developmentTools.map((tool) => (
                  <li key={tool.id}>
                    <CompactToolCard tool={tool} />
                  </li>
                ))}
              </ul>
            </div>
          </details>
        </section>
      )}
    </div>
  );
}
