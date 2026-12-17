
export type ToolStatus = "active" | "in_development";

export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
  icon: string;
  color: string;
}

export interface Tool {
  id: string;
  slug: string;
  name: string;
  description: string;
  categoryId: string;
  icon: string;
  keywords: string[];
  status: ToolStatus;
  isFeatured: boolean;
}

export interface ToolReference {
  id: string;
  toolId: string;
  title: string;
  source: string;
  url: string | null;
  version: string | null;
  reviewedAt: string | null;
}

export interface Catalog {
  categories: Category[];
  tools: Tool[];
  references: ToolReference[];
}
