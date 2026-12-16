
export type FieldType = "text" | "textarea" | "list";

export interface FieldDef {
  key: string;
  label: string;
  type: FieldType;
  placeholder?: string;
  unit?: string;
  inputMode?: "decimal" | "numeric";
}

export interface SectionDef {
  id: string;
  title: string;
  fields: FieldDef[];
}

export type FormValues = Record<string, string>;

/** A read-only line computed from other fields, shown at the end of its section. */
export interface DerivedLine {
  sectionId: string;
  label: string;
  compute: (values: FormValues) => string | null;
}

export interface StructuredDocument {
  title: string;
  sections: SectionDef[];
  derived?: DerivedLine[];
}

export function listItems(value: string | undefined): string[] {
  return (value ?? "")
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
}

/**
 * Builds the clinical text only from what was typed: empty fields and empty sections are
 * left out, and nothing is inferred. Returns "" when nothing was filled in.
 */
export function buildStructuredText(doc: StructuredDocument, values: FormValues): string {
  const blocks: string[] = [];
  for (const section of doc.sections) {
    const lines: string[] = [];
    for (const field of section.fields) {
      if (field.type === "list") {
        const items = listItems(values[field.key]);
        if (items.length > 0) lines.push(`${field.label}:`, ...items.map((item) => `- ${item}`));
        continue;
      }
      const value = (values[field.key] ?? "").trim();
      if (value === "") continue;
      lines.push(`${field.label}: ${value}${field.unit ? ` ${field.unit}` : ""}`);
    }
    for (const derived of doc.derived ?? []) {
      if (derived.sectionId !== section.id) continue;
      const value = derived.compute(values);
      if (value) lines.push(`${derived.label}: ${value}`);
    }
    if (lines.length > 0) blocks.push([section.title.toUpperCase(), ...lines].join("\n"));
  }
  if (blocks.length === 0) return "";
  return [doc.title.toUpperCase(), ...blocks].join("\n\n");
}
