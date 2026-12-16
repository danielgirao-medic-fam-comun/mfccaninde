
import { createServerFn } from "@tanstack/react-start";

import { fetchCatalog } from "./catalog.server";

/** Public, read-only catalog of categories, tools and references. No patient data. */
export const getCatalog = createServerFn({ method: "GET" }).handler(async () => fetchCatalog());
