import type { Catalog } from "./catalog.types";
import { catalogData } from "./catalog.data";

export async function fetchCatalog(): Promise<Catalog> {
  return catalogData;
}
