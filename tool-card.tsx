
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import type { Category, Tool } from "@/lib/catalog.types";
import { getToolRoute } from "@/lib/tool-routes";

import { pendingBadge } from "./compact-card";
import { FavoriteButton } from "./favorite-button";
import { ToolIcon } from "./tool-icon";

export function ToolCard({ tool, category }: { tool: Tool; category: Category | undefined }) {
  const route = getToolRoute(tool);
  const color = category?.color ?? "teal";

  if (!route) {
    return (
      <article className="flex h-full flex-col rounded-xl border border-pending-border bg-pending p-5">
        <div className="flex items-start justify-between gap-3">
          <ToolIcon icon={tool.icon} color={color} className="opacity-70" />
          <span className={pendingBadge}>Em desenvolvimento</span>
        </div>
        <h3 className="mt-4 font-sans text-base font-semibold text-pending-foreground">
          {tool.name}
        </h3>
        <p className="mt-1 text-sm text-pending-muted">{tool.description}</p>
      </article>
    );
  }

  return (
    <article className="group relative flex h-full flex-col rounded-xl border border-border bg-card p-5 shadow-card transition-colors hover:border-teal">
      <div className="flex items-start justify-between gap-3">
        <ToolIcon icon={tool.icon} color={color} />
        <FavoriteButton slug={tool.slug} name={tool.name} className="relative z-10 -mr-2 -mt-2" />
      </div>
      <h3 className="mt-4 font-sans text-base font-semibold text-foreground">
        <Link to={route} className="after:absolute after:inset-0 after:rounded-xl">
          {tool.name}
        </Link>
      </h3>
      <p className="mt-1 flex-1 text-sm text-muted-foreground">{tool.description}</p>
      <p className="mt-4 flex items-center justify-between gap-2 text-sm">
        <span className="min-w-0 truncate text-muted-foreground">{category?.name}</span>
        <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-teal-strong">
          Abrir
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
        </span>
      </p>
    </article>
  );
}

export function ToolGrid({ tools, categories }: { tools: Tool[]; categories: Category[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {tools.map((tool) => (
        <li key={tool.id}>
          <ToolCard tool={tool} category={categories.find((c) => c.id === tool.categoryId)} />
        </li>
      ))}
    </ul>
  );
}

/** Tools grouped under their category heading, in catalog order. */
export function ToolGroups({ tools, categories }: { tools: Tool[]; categories: Category[] }) {
  return (
    <div className="space-y-12">
      {categories.map((category) => {
        const items = tools.filter((t) => t.categoryId === category.id);
        if (items.length === 0) return null;
        return (
          <section key={category.id} aria-labelledby={`cat-${category.slug}`}>
            <div className="mb-4 flex items-center gap-3">
              <ToolIcon icon={category.icon} color={category.color} className="size-9" />
              <div className="min-w-0">
                <h3 id={`cat-${category.slug}`} className="text-xl font-semibold">
                  {category.name}
                </h3>
                <p className="text-sm text-muted-foreground">{category.description}</p>
              </div>
            </div>
            <ToolGrid tools={items} categories={categories} />
          </section>
        );
      })}
    </div>
  );
}
