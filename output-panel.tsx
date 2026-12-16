
import { useHydrated } from "@tanstack/react-router";
import { Copy, Download, Eraser, Pencil, Printer, RotateCcw } from "lucide-react";
import { useState } from "react";
import { createPortal } from "react-dom";
import { toast } from "sonner";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

/**
 * Shows the text generated from a form, with copy, edit, print, export and clear.
 * Editing works on a copy, so typing in the form never silently discards manual changes.
 */
export function OutputPanel({
  title,
  text,
  filename,
  hasContent,
  onClear,
}: {
  title: string;
  text: string;
  filename: string;
  /** True when the form holds anything that clearing would erase. */
  hasContent: boolean;
  onClear: () => void;
}) {
  const [edited, setEdited] = useState<string | null>(null);
  const hydrated = useHydrated();
  const current = edited ?? text;
  const empty = current.trim() === "";

  async function copy() {
    try {
      await navigator.clipboard.writeText(current);
      toast.success("Texto copiado");
    } catch {
      toast.error("Não foi possível copiar. Selecione o texto e copie manualmente.");
    }
  }

  function exportText() {
    const url = URL.createObjectURL(new Blob([current], { type: "text/plain;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
    toast.success("Arquivo de texto exportado");
  }

  return (
    <section
      aria-labelledby="texto-gerado"
      className="rounded-xl border border-border bg-card p-5 shadow-card lg:sticky lg:top-24"
    >
      <div className="flex items-center justify-between gap-3">
        <h2 id="texto-gerado" className="text-xl font-semibold">
          {title}
        </h2>
        {edited !== null && (
          <span className="rounded-full bg-accent px-2.5 py-1 text-xs font-medium text-teal-strong">
            Editado manualmente
          </span>
        )}
      </div>

      {edited !== null ? (
        <Textarea
          aria-label="Editar texto gerado"
          value={edited}
          onChange={(e) => setEdited(e.target.value)}
          className="mt-4 min-h-80 font-mono text-sm focus-visible:ring-2"
        />
      ) : empty ? (
        <p className="mt-4 rounded-lg border border-dashed border-border bg-secondary/60 p-6 text-sm text-muted-foreground">
          O texto aparece aqui conforme você preenche os campos. Campos vazios não entram no texto.
        </p>
      ) : (
        <pre
          tabIndex={0}
          aria-label="Texto gerado"
          className="mt-4 max-h-[60vh] overflow-auto rounded-lg bg-secondary p-4 font-mono text-sm whitespace-pre-wrap text-foreground"
        >
          {current}
        </pre>
      )}

      <div className="mt-4 flex flex-wrap gap-2">
        <Button onClick={() => void copy()} disabled={empty}>
          <Copy aria-hidden />
          Copiar
        </Button>
        {edited === null ? (
          <Button variant="outline" onClick={() => setEdited(text)} disabled={empty}>
            <Pencil aria-hidden />
            Editar texto
          </Button>
        ) : (
          <Button variant="outline" onClick={() => setEdited(null)}>
            <RotateCcw aria-hidden />
            Voltar ao texto gerado
          </Button>
        )}
        <Button variant="outline" onClick={() => window.print()} disabled={empty}>
          <Printer aria-hidden />
          Imprimir
        </Button>
        <Button variant="outline" onClick={exportText} disabled={empty}>
          <Download aria-hidden />
          Exportar .txt
        </Button>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="ghost" disabled={!hasContent && edited === null}>
              <Eraser aria-hidden />
              Limpar
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Limpar todo o formulário?</AlertDialogTitle>
              <AlertDialogDescription>
                Todos os campos e o texto gerado serão apagados. Esta ação não pode ser desfeita.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancelar</AlertDialogCancel>
              <AlertDialogAction
                onClick={() => {
                  onClear();
                  setEdited(null);
                  toast.success("Formulário limpo");
                }}
              >
                Limpar tudo
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>

      {/* The page layout is hidden when printing; only this copy of the text is printed. */}
      {hydrated &&
        createPortal(
          <pre className="hidden p-8 font-mono text-sm whitespace-pre-wrap text-black print:block">
            {current}
          </pre>,
          document.body,
        )}
    </section>
  );
}
