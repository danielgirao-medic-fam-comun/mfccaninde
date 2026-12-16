
import { Plus, X } from "lucide-react";
import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useSessionState } from "@/hooks/use-session-state";
import {
  buildStructuredText,
  type FieldDef,
  type FormValues,
  type StructuredDocument,
} from "@/lib/clinical-text/structured";

import { OutputPanel } from "./output-panel";

const EMPTY: FormValues = {};
const fieldClass = "h-11 bg-background text-base focus-visible:ring-2 md:text-base";

function ListField({
  id,
  field,
  value,
  onChange,
}: {
  id: string;
  field: FieldDef;
  value: string;
  onChange: (value: string) => void;
}) {
  const [draft, setDraft] = useState("");
  const items = value === "" ? [] : value.split("\n");

  function add() {
    const item = draft.trim();
    if (!item) return;
    onChange([...items, item].join("\n"));
    setDraft("");
  }

  return (
    <div className="space-y-2">
      {items.length > 0 && (
        <ul className="space-y-2">
          {items.map((item, index) => (
            <li key={index} className="flex items-center gap-2">
              <Input
                aria-label={`${field.label}, item ${index + 1}`}
                value={item}
                onChange={(e) =>
                  onChange(items.map((v, i) => (i === index ? e.target.value : v)).join("\n"))
                }
                onBlur={() => onChange(items.filter((v) => v.trim() !== "").join("\n"))}
                className={fieldClass}
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="size-11 shrink-0"
                aria-label={`Remover item ${index + 1} de ${field.label}`}
                onClick={() => onChange(items.filter((_, i) => i !== index).join("\n"))}
              >
                <X />
              </Button>
            </li>
          ))}
        </ul>
      )}
      <div className="flex gap-2">
        <Input
          id={id}
          value={draft}
          placeholder={field.placeholder}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              add();
            }
          }}
          className={fieldClass}
        />
        <Button type="button" variant="outline" className="h-11 shrink-0" onClick={add}>
          <Plus aria-hidden />
          Adicionar
        </Button>
      </div>
    </div>
  );
}

export function StructuredTextTool({
  storageKey,
  document: doc,
  outputTitle,
  filename,
}: {
  storageKey: string;
  document: StructuredDocument;
  outputTitle: string;
  filename: string;
}) {
  const [values, setValues, reset] = useSessionState<FormValues>(storageKey, EMPTY);
  const text = useMemo(() => buildStructuredText(doc, values), [doc, values]);
  const hasContent = Object.values(values).some((v) => v.trim() !== "");
  const set = (key: string, value: string) => setValues((prev) => ({ ...prev, [key]: value }));

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
      <form className="space-y-6" onSubmit={(e) => e.preventDefault()} noValidate>
        {doc.sections.map((section) => (
          <fieldset key={section.id} className="rounded-xl border border-border bg-card p-5 shadow-card">
            <legend className="float-left mb-4 w-full font-display text-xl font-semibold text-brand">
              {section.title}
            </legend>
            <div className="clear-both grid gap-4 sm:grid-cols-2">
              {section.fields.map((field) => {
                const id = `${storageKey}-${field.key}`;
                const value = values[field.key] ?? "";
                return (
                  <div
                    key={field.key}
                    className={field.type === "text" ? "space-y-1.5" : "space-y-1.5 sm:col-span-2"}
                  >
                    <Label htmlFor={id} className="text-sm font-medium text-foreground">
                      {field.label}
                      {field.unit && (
                        <span className="font-normal text-muted-foreground"> ({field.unit})</span>
                      )}
                    </Label>
                    {field.type === "textarea" ? (
                      <Textarea
                        id={id}
                        value={value}
                        placeholder={field.placeholder}
                        onChange={(e) => set(field.key, e.target.value)}
                        className="min-h-24 bg-background text-base focus-visible:ring-2 md:text-base"
                      />
                    ) : field.type === "list" ? (
                      <ListField id={id} field={field} value={value} onChange={(v) => set(field.key, v)} />
                    ) : (
                      <Input
                        id={id}
                        value={value}
                        placeholder={field.placeholder}
                        inputMode={field.inputMode}
                        autoComplete="off"
                        onChange={(e) => set(field.key, e.target.value)}
                        className={fieldClass}
                      />
                    )}
                  </div>
                );
              })}
              {(doc.derived ?? [])
                .filter((d) => d.sectionId === section.id)
                .map((derived) => {
                  const result = derived.compute(values);
                  return (
                    <p
                      key={derived.label}
                      aria-live="polite"
                      className="rounded-lg bg-accent px-3 py-2.5 text-sm text-foreground sm:col-span-2"
                    >
                      <span className="font-semibold">{derived.label}:</span>{" "}
                      {result ?? "calculado automaticamente ao informar peso e altura válidos"}
                    </p>
                  );
                })}
            </div>
          </fieldset>
        ))}
      </form>

      <OutputPanel
        title={outputTitle}
        text={text}
        filename={filename}
        hasContent={hasContent}
        onClear={reset}
      />
    </div>
  );
}
