
import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ExternalLink } from "lucide-react";

import { RouteError, RouteNotFound } from "@/components/layout/route-states";
import { formatDateBr } from "@/lib/calculators/gestational";
import { catalogQueryOptions } from "@/lib/catalog-query";
import { catalogLoader, pageHead } from "@/lib/route-helpers";
import { getToolRoute } from "@/lib/tool-routes";

export const Route = createFileRoute("/referencias")({
  loader: catalogLoader,
  head: () =>
    pageHead(
      "Referências",
      "Referências científicas, versões e datas de revisão de cada ferramenta clínica da plataforma.",
    ),
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
  component: ReferenciasPage,
});

function ReferenciasPage() {
  const { data } = useSuspenseQuery(catalogQueryOptions);
  const tools = data.tools.filter((t) => data.references.some((r) => r.toolId === t.id));

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-semibold sm:text-4xl">Referências</h1>
      <p className="mt-2 text-muted-foreground">
        Fontes utilizadas em cada ferramenta, com a versão consultada e a data da última revisão.
      </p>
      <div className="mt-10 space-y-10">
        {tools.map((tool) => {
          const route = getToolRoute(tool);
          return (
            <section key={tool.id} aria-labelledby={`ref-${tool.slug}`}>
              <h2 id={`ref-${tool.slug}`} className="text-xl font-semibold">
                {route ? (
                  <Link to={route} className="underline-offset-4 hover:underline">
                    {tool.name}
                  </Link>
                ) : (
                  tool.name
                )}
              </h2>
              <ul className="mt-3 space-y-4 border-l-2 border-gold pl-4 text-sm">
                {data.references
                  .filter((r) => r.toolId === tool.id)
                  .map((ref) => (
                    <li key={ref.id}>
                      <p className="font-medium text-foreground">{ref.title}</p>
                      <p className="text-muted-foreground">{ref.source}</p>
                      <p className="text-muted-foreground">
                        {[
                          ref.version && `Versão: ${ref.version}`,
                          ref.reviewedAt && `Revisado em ${formatDateBr(ref.reviewedAt)}`,
                        ]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                      {ref.url && (
                        <a
                          href={ref.url}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-1 inline-flex items-center gap-1 font-medium text-teal-strong underline-offset-4 hover:underline"
                        >
                          Abrir fonte
                          <ExternalLink className="size-3.5" aria-hidden />
                        </a>
                      )}
                    </li>
                  ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
