
import { Link } from "@tanstack/react-router";

import type { Tool } from "@/lib/catalog.types";
import { getToolRoute } from "@/lib/tool-routes";
import { isExternalLink, type UsefulLink } from "@/lib/useful-links";

/** Home page cards: name and short description only, no icons. */
const card = "relative flex h-full flex-col rounded-lg border p-4";
const cardLink = `${card} border-border bg-card transition-colors hover:border-teal hover:bg-secondary/50`;
const title = "font-sans text-base leading-snug font-semibold";
const titleLink = "rounded-sm after:absolute after:inset-0 after:rounded-lg";
const description = "mt-1.5 line-clamp-3 text-sm";
const available = { title: "text-brand", description: "text-muted-foreground" };

/** Status label of a tool that is not available yet (soft gold, no hover, no link). */
export const pendingBadge =
  "inline-block rounded-full bg-pending-badge px-2.5 py-1 text-xs font-medium text-pending-foreground";

export const compactGrid = "grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4";

export function CompactToolCard({ tool }: { tool: Tool }) {
  const route = getToolRoute(tool);

  if (!route) {
    return (
      <article className={`${card} border-pending-border bg-pending`}>
        <h3 className={`${title} text-pending-foreground`}>{tool.name}</h3>
        <p className={`${description} text-pending-muted`}>{tool.description}</p>
        <p className="mt-auto pt-3">
          <span className={pendingBadge}>Em desenvolvimento</span>
        </p>
      </article>
    );
  }

  return (
    <article className={cardLink}>
      <h3 className={`${title} ${available.title}`}>
        <Link to={route} className={titleLink}>
          {tool.name}
        </Link>
      </h3>
      <p className={`${description} ${available.description}`}>{tool.description}</p>
    </article>
  );
}

export function CompactLinkCard({ link }: { link: UsefulLink }) {
  const external = isExternalLink(link.href);
  return (
    <article className={cardLink}>
      <h3 className={`${title} ${available.title}`}>
        <a
          href={link.href}
          className={titleLink}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {link.name}
          {external && <span className="sr-only"> (abre em nova aba)</span>}
        </a>
      </h3>
      <p className={`${description} ${available.description}`}>{link.description}</p>
    </article>
  );
}
