
import { queryOptions } from "@tanstack/react-query";

import { getCatalog } from "./catalog.functions";

export const catalogQueryOptions = queryOptions({
  queryKey: ["catalog"],
  queryFn: () => getCatalog(),
  staleTime: 5 * 60_000,
});
