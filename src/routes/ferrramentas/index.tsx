
import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { RouteError, RouteNotFound } from "@/components/layout/route-states";
import { ToolGrid, ToolGroups } from "@/components/tools/tool-card";
import { Input } from "@/components/ui/input";
import { catalogQueryOptions } from "@/lib/catalog-query";
import { catalogLoader, pageHead } from "@/lib/route-helpers";
import { searchTools } from "@/lib/search";
import { cn } from "@/lib/utils";

interface ToolsSearch {
  q?: string;
  categoria?: string;
}

export const Route = createFileRoute("/ferramentas/")({
  validateSearch: (search: Record<string, unknown>): ToolsSearch => {
    const q = search["q"];
    const categoria = search["categoria"];
    return {
      ...(typeof q === "string" && q !== "" ? { q } : {}),
      ...(typeof categoria === "string" && categoria !== "" ? { categoria } : {}),
    };
  },
  loader: catalogLoader,
  head: () =>
    pageHead(
      "Todas as ferramentas",
      "Busque e filtre por área de cuidado todas as ferramentas clínicas da Residência MFC Canindé.",
    ),
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
  component: FerramentasPage,
});

const chip =
  "inline-flex min-h-10 items-center rounded-full border border-input bg-background px-4 py-1.5 text-sm font-medium text-foreground transition-colors hover:border-teal";
const chipActive = "border-brand bg-brand text-brand-foreground hover:border-brand";

function FerramentasPage() {
  const { data } = useSuspenseQuery(catalogQueryOptions);
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [text, setText] = useState(search.q ?? "");
  const focused = useRef(false);

  // The header search also writes `q`: follow it unless the user is typing in this field.
  useEffect(() => {
    if (!focused.current) setText(search.q ?? "");
  }, [search.q]);

  const category = data.categories.find((c) => c.slug === search.categoria);
  const inCategory = category ? data.tools.filter((t) => t.categoryId === category.id) : data.tools;
  const query = search.q ?? "";
  const tools = query ? searchTools(inCategory, data.categories, query) : inCategory;

  function updateQuery(value: string) {
    setText(value);
    void navigate({
      to: ".",
      replace: true,
      search: (prev) => {
        const next: ToolsSearch = prev.categoria ? { categoria: prev.categoria } : {};
        return value.trim() === "" ? next : { ...next, q: value };
      },
    });
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-semibold sm:text-4xl">
        {category ? category.name : "Todas as ferramentas"}
      </h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        {category
          ? category.description
          : "Busque pelo nome, pela área de cuidado ou por uma palavra-chave."}
      </p>

      <div className="relative mt-6 max-w-xl">
        <label htmlFor="busca-ferramentas" className="sr-only">
          Buscar ferramenta
        </label>
        <Search
          className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted-foreground"
          aria-hidden
        />
        <Input
          id="busca-ferramentas"
          type="search"
          value={text}
          onChange={(e) => updateQuery(e.target.value)}
          onFocus={() => {
            focused.current = true;
          }}
          onBlur={() => {
            focused.current = false;
          }}
          placeholder="Qual ferramenta você procura?"
          autoComplete="off"
          className="h-12 bg-background pl-12 text-base focus-visible:ring-2 md:text-base"
        />
      </div>

      <nav aria-label="Filtrar por área de cuidado" className="mt-5 flex flex-wrap gap-2">
        <Link
          to="/ferramentas"
          search={query ? { q: query } : {}}
          className={cn(chip, !category && chipActive)}
          aria-current={!category ? "page" : undefined}
        >
          Todas
        </Link>
        {data.categories.map((c) => (
          <Link
            key={c.id}
            to="/ferramentas"
            search={query ? { q: query, categoria: c.slug } : { categoria: c.slug }}
            className={cn(chip, category?.id === c.id && chipActive)}
            aria-current={category?.id === c.id ? "page" : undefined}
          >
            {c.name}
          </Link>
        ))}
      </nav>

      <div className="mt-10" aria-live="polite">
        {tools.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border bg-secondary/60 p-10 text-center">
            <p className="font-display text-xl font-semibold text-brand">
              Nenhuma ferramenta encontrada
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Tente outro termo ou escolha outra área de cuidado.
            </p>
          </div>
        ) : query || category ? (
          <ToolGrid tools={tools} categories={data.categories} />
        ) : (
          <ToolGroups tools={tools} categories={data.categories} />
        )}
      </div>
    </div>
  );
}
