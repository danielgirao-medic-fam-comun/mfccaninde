
import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link, useHydrated } from "@tanstack/react-router";
import { Star } from "lucide-react";

import { RouteError, RouteNotFound } from "@/components/layout/route-states";
import { ToolGrid } from "@/components/tools/tool-card";
import { Button } from "@/components/ui/button";
import { useFavorites } from "@/hooks/use-favorites";
import { catalogQueryOptions } from "@/lib/catalog-query";
import { catalogLoader, pageHead } from "@/lib/route-helpers";

export const Route = createFileRoute("/favoritos")({
  loader: catalogLoader,
  head: () =>
    pageHead("Favoritos", "Acesse rapidamente as ferramentas clínicas que você marcou como favoritas."),
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
  component: FavoritosPage,
});

function FavoritosPage() {
  const { data } = useSuspenseQuery(catalogQueryOptions);
  const { favorites } = useFavorites();
  const hydrated = useHydrated();
  const tools = data.tools.filter((t) => favorites.includes(t.slug) && t.status === "active");

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-semibold sm:text-4xl">Favoritos</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        Os favoritos ficam salvos neste navegador. Em outro aparelho ou navegador a lista começa
        vazia.
      </p>
      <div className="mt-8">
        {!hydrated ? null : tools.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border bg-secondary/60 p-10 text-center">
            <Star className="mx-auto size-8 text-gold" strokeWidth={1.5} aria-hidden />
            <p className="mt-3 font-display text-xl font-semibold text-brand">
              Você ainda não tem favoritos
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Toque na estrela de uma ferramenta para deixá-la sempre à mão.
            </p>
            <Button asChild className="mt-5">
              <Link to="/ferramentas">Ver ferramentas</Link>
            </Button>
          </div>
        ) : (
          <ToolGrid tools={tools} categories={data.categories} />
        )}
      </div>
    </div>
  );
}
