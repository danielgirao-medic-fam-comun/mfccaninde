
import type { QueryClient } from "@tanstack/react-query";
import { notFound } from "@tanstack/react-router";

import { catalogQueryOptions } from "./catalog-query";
import type { ToolSlug } from "./tool-routes";

export const SITE_NAME = "Residência MFC Canindé";

export function pageHead(title: string, description: string) {
  const full = `${title} | ${SITE_NAME}`;
  return {
    meta: [
      { title: full },
      { name: "description", content: description },
      { property: "og:title", content: full },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  };
}

type LoaderArgs = { context: { queryClient: QueryClient } };

export async function catalogLoader({ context }: LoaderArgs) {
  await context.queryClient.ensureQueryData(catalogQueryOptions);
}

/** Loads the catalog and answers 404 when the tool was deactivated there. */
export function toolLoader(slug: ToolSlug) {
  return async ({ context }: LoaderArgs) => {
    const catalog = await context.queryClient.ensureQueryData(catalogQueryOptions);
    if (!catalog.tools.some((t) => t.slug === slug && t.status === "active")) throw notFound();
  };
}
