import type { Catalog } from "./catalog.types";
import { catalogData } from "./catalog.data";

export async function fetchCatalog(): Promise<Catalog> {
  const sortedTools = [...catalogData.tools].sort((a, b) => {
    const order = {
      active: 0,
      in_development: 1,
    };

    return order[a.status] - order[b.status];
  });

  return {
    ...catalogData,
    tools: sortedTools,
  };
}
