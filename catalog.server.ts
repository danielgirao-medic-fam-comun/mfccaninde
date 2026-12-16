
import { createClient } from "@supabase/supabase-js";

import type { Database } from "@/integrations/supabase/types";

import type { Catalog } from "./catalog.types";

function createPublicClient() {
  const url = process.env["SUPABASE_URL"];
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) throw new Error("Backend não configurado.");
  return createClient<Database>(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      // Opaque sb_ keys are not JWTs: send them as apikey only.
      fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) {
          headers.delete("Authorization");
        }
        headers.set("apikey", key);
        return fetch(input, { ...init, headers });
      },
    },
  });
}

export async function fetchCatalog(): Promise<Catalog> {
  const db = createPublicClient();
  const [categories, tools, references] = await Promise.all([
    db
      .from("categories")
      .select("id, slug, name, description, icon, color")
      .order("sort_order")
      .order("id"),
    db
      .from("tools")
      .select("id, slug, name, description, category_id, icon, keywords, status, is_featured")
      .neq("status", "inactive")
      .order("sort_order")
      .order("id"),
    db
      .from("tool_references")
      .select("id, tool_id, title, source, url, version, reviewed_at")
      .order("sort_order")
      .order("id"),
  ]);
  if (categories.error || tools.error || references.error) {
    console.error("catalog load failed", categories.error ?? tools.error ?? references.error);
    throw new Error("Não foi possível carregar o catálogo de ferramentas.");
  }
  return {
    categories: categories.data,
    tools: tools.data.map((t) => ({
      id: t.id,
      slug: t.slug,
      name: t.name,
      description: t.description,
      categoryId: t.category_id,
      icon: t.icon,
      keywords: t.keywords,
      status: t.status === "active" ? "active" : "in_development",
      isFeatured: t.is_featured,
    })),
    references: references.data.map((r) => ({
      id: r.id,
      toolId: r.tool_id,
      title: r.title,
      source: r.source,
      url: r.url,
      version: r.version,
      reviewedAt: r.reviewed_at,
    })),
  };
}
