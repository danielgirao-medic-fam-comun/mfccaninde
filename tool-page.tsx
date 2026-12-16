
import { useSuspenseQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ExternalLink, ShieldAlert } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { catalogQueryOptions } from "@/lib/catalog-query";
import { formatDateBr } from "@/lib/calculators/gestational";
import type { ToolSlug } from "@/lib/tool-routes";

import { FavoriteButton } from "./favorite-button";
import { ToolIcon } from "./tool-icon";

export function PrivacyNotice() {
  return (
    <div
      role="note"
      className="flex gap-3 rounded-xl border border-gold/60 bg-secondary p-4 text-sm text-foreground"
    >
      <ShieldAlert className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden />
      <p>
        <strong className="font-semibold">Não registre dados que identifiquem a pessoa atendida</strong>{" "}
        (nome completo, CPF, CNS, endereço, telefone). Este ambiente não é homologado para
        prontuário. O que você digita fica somente nesta aba do navegador, não é enviado a
        nenhum servidor e é apagado ao fechar a aba.
      </p>
    </div>
  );
}

export function ToolPage({
  slug,
  limitations,
  showPrivacyNotice = false,
  children,
}: {
  slug: ToolSlug;
  limitations: string[];
  showPrivacyNotice?: boolean;
  children: ReactNode;
}) {
  const { data } = useSuspenseQuery(catalogQueryOptions);
  const tool = data.tools.find((t) => t.slug === slug);
  const category = data.categories.find((c) => c.id === tool?.categoryId);
  const references = data.references.filter((r) => r.toolId === tool?.id);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
        <Button asChild variant="outline" size="sm">
          <Link to="/">
            <ArrowLeft aria-hidden />
            Início
          </Link>
        </Button>
        {category && (
          <Link
            to="/ferramentas"
            search={{ categoria: category.slug }}
            className="font-medium text-teal-strong underline-offset-4 hover:underline"
          >
            {category.name}
          </Link>
        )}
      </div>

      <header className="mt-6 grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
        <div className="flex min-w-0 items-start gap-4">
          <ToolIcon
            icon={tool?.icon ?? "wrench"}
            color={category?.color ?? "teal"}
            className="hidden sm:inline-flex"
          />
          <div className="min-w-0">
            <h1 className="text-3xl font-semibold text-balance sm:text-4xl">{tool?.name}</h1>
            <p className="mt-2 max-w-2xl text-muted-foreground">{tool?.description}</p>
          </div>
        </div>
        {tool && <FavoriteButton slug={tool.slug} name={tool.name} />}
      </header>

      {showPrivacyNotice && (
        <div className="mt-6">
          <PrivacyNotice />
        </div>
      )}

      <div className="mt-8">{children}</div>

      <section
        aria-labelledby="referencias-limitacoes"
        className="mt-12 rounded-xl border border-border bg-secondary/60 p-6"
      >
        <h2 id="referencias-limitacoes" className="text-xl font-semibold">
          Referências e limitações
        </h2>
        <div className="mt-4 grid gap-8 md:grid-cols-2">
          <div>
            <h3 className="font-sans text-sm font-semibold tracking-wide text-brand uppercase">
              Limitações
            </h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-foreground">
              {limitations.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-sans text-sm font-semibold tracking-wide text-brand uppercase">
              Referências
            </h3>
            {references.length === 0 ? (
              <p className="mt-3 text-sm text-muted-foreground">
                Nenhuma referência cadastrada para esta ferramenta.
              </p>
            ) : (
              <ul className="mt-3 space-y-4 text-sm">
                {references.map((ref) => (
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
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
