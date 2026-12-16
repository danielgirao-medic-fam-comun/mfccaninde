
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import logoResidencia from "@/assets/logo-residencia-600.png.asset.json";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

function readString(value: unknown): string {
  return typeof value === "string" ? value : "";
}

/**
 * Site-wide search: it only writes `q` on /ferramentas, where the existing
 * search (src/lib/search.ts) shows the results. No second search logic lives here.
 */
function useHeaderSearch() {
  const navigate = useNavigate();
  const location = useRouterState({ select: (s) => s.location });
  const onTools = location.pathname.replace(/\/$/, "") === "/ferramentas";
  const params = location.search as Record<string, unknown>;
  const urlQuery = onTools ? readString(params["q"]) : "";
  const categoria = onTools ? readString(params["categoria"]) : "";

  const [text, setText] = useState(urlQuery);
  const focused = useRef(false);

  // Follow the address (menu clicks, the field on the tools page) unless the user is typing here.
  useEffect(() => {
    if (!focused.current) setText(urlQuery);
  }, [urlQuery]);

  function update(value: string) {
    setText(value);
    const empty = value.trim() === "";
    if (empty && !onTools) return;
    void navigate({
      to: "/ferramentas",
      replace: onTools,
      search: { ...(categoria ? { categoria } : {}), ...(empty ? {} : { q: value }) },
    });
  }

  return { text, update, focused };
}

function SearchField({
  id,
  search,
  className,
}: {
  id: string;
  search: ReturnType<typeof useHeaderSearch>;
  className?: string;
}) {
  return (
    <form role="search" className={cn("relative", className)} onSubmit={(e) => e.preventDefault()}>
      <label htmlFor={id} className="sr-only">
        Buscar ferramenta
      </label>
      <Search
        className="pointer-events-none absolute top-1/2 left-3.5 size-4.5 -translate-y-1/2 text-muted-foreground"
        aria-hidden
      />
      <Input
        id={id}
        type="search"
        value={search.text}
        onChange={(e) => search.update(e.target.value)}
        onFocus={() => {
          search.focused.current = true;
        }}
        onBlur={() => {
          search.focused.current = false;
        }}
        placeholder="Buscar ferramenta..."
        autoComplete="off"
        className="h-11 rounded-lg bg-background pl-10 text-base focus-visible:ring-2 md:text-base"
      />
    </form>
  );
}

export function SiteHeader() {
  const search = useHeaderSearch();
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        {/* The logo and the name are the way back to the home page. */}
        <Link to="/" className="flex min-w-0 items-center gap-3 rounded-lg lg:shrink-0">
          <img
            src={logoResidencia.url}
            alt="Logomarca da Residência MFC Canindé"
            width={554}
            height={600}
            fetchPriority="high"
            className="h-14 w-auto shrink-0"
          />
          <span className="min-w-0 truncate font-display text-lg font-semibold text-brand">
            Residência MFC Canindé
          </span>
        </Link>

        <SearchField
          id="busca-cabecalho"
          search={search}
          className="mx-auto hidden max-w-md min-w-0 flex-1 lg:block"
        />

        <nav aria-label="Navegação principal" className="shrink-0">
          <Link
            to="/sobre"
            className="rounded-lg px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary hover:text-brand"
            activeProps={{ className: "bg-secondary text-brand", "aria-current": "page" }}
          >
            Sobre
          </Link>
        </nav>
      </div>

      {/* Phones and tablets: the search sits right below the main bar, full width. */}
      <div className="mx-auto max-w-6xl px-4 pb-3 sm:px-6 lg:hidden">
        <SearchField id="busca-cabecalho-movel" search={search} />
      </div>
    </header>
  );
}
