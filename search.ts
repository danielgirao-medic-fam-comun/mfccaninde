
import type { Category, Tool } from "./catalog.types";

export function normalizeText(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

/** Finds tools whose name, category, description or keywords contain every search word. */
export function searchTools(tools: Tool[], categories: Category[], query: string): Tool[] {
  const words = normalizeText(query).split(/\s+/).filter(Boolean);
  if (words.length === 0) return tools;
  const categoryNames = new Map(categories.map((c) => [c.id, c.name]));
  const scored: { tool: Tool; score: number }[] = [];
  for (const tool of tools) {
    const name = normalizeText(tool.name);
    const rest = normalizeText(
      [categoryNames.get(tool.categoryId) ?? "", tool.description, ...tool.keywords].join(" "),
    );
    if (!words.every((w) => name.includes(w) || rest.includes(w))) continue;
    scored.push({ tool, score: words.filter((w) => name.includes(w)).length });
  }
  return scored.sort((a, b) => b.score - a.score).map((s) => s.tool);
}
