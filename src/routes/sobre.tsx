
import { createFileRoute, Link } from "@tanstack/react-router";

import { pageHead } from "@/lib/route-helpers";

export const Route = createFileRoute("/sobre")({
  head: () =>
    pageHead(
      "Sobre a Residência MFC Canindé",
      "Página institucional do Programa de Residência Médica em Medicina de Família e Comunidade de Canindé, Ceará.",
    ),
  component: SobrePage,
});

/**
 * Institutional sections, in page order. To publish a section, put its paragraphs in `text`;
 * while `text` is empty the page shows the "Texto provisório" box with `guide`.
 * Only content supplied by the programme goes here: never write institutional facts on its behalf.
 */
const SECTIONS: { id: string; title: string; guide: string; text: string[] }[] = [
  {
    id: "apresentacao",
    title: "Apresentação do programa",
    guide: "Espaço reservado para a apresentação do programa.",
    text: [],
  },
  {
    id: "objetivos",
    title: "Objetivos da formação",
    guide: "Espaço reservado para os objetivos da formação.",
    text: [],
  },
  {
    id: "organizacao",
    title: "Organização das atividades",
    guide: "Espaço reservado para a organização das atividades.",
    text: [],
  },
  {
    id: "cenarios",
    title: "Cenários de prática",
    guide: "Espaço reservado para os cenários de prática.",
    text: [],
  },
  {
    id: "instituicoes",
    title: "Instituições envolvidas",
    guide: "Espaço reservado para as instituições envolvidas.",
    text: [],
  },
];

function SobrePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-semibold sm:text-4xl">Sobre a Residência MFC Canindé</h1>
      <p className="mt-3 text-base text-muted-foreground">
        Programa de Residência Médica em Medicina de Família e Comunidade de Canindé, Ceará.
      </p>

      <div className="mt-10 space-y-10">
        {SECTIONS.map((section, index) => (
          <section key={section.id} aria-labelledby={section.id} className="scroll-mt-40">
            <h2 id={section.id} className="text-2xl font-semibold">
              {index + 1}. {section.title}
            </h2>
            {section.text.length > 0 ? (
              <div className="mt-4 space-y-4 text-base text-foreground">
                {section.text.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            ) : (
              <div className="mt-4 rounded-lg border border-dashed border-pending-border bg-pending px-4 py-3">
                <p className="text-xs font-semibold tracking-wide text-pending-foreground uppercase">
                  Texto provisório
                </p>
                <p className="mt-1 text-base text-pending-muted">
                  {section.guide} Conteúdo a ser definido pela coordenação do programa.
                </p>
              </div>
            )}
          </section>
        ))}
      </div>

      <section aria-labelledby="plataforma" className="mt-12 border-t border-border pt-10">
        <h2 id="plataforma" className="text-2xl font-semibold">
          Sobre esta plataforma
        </h2>
        <div className="mt-4 space-y-4 text-base text-foreground">
          <p>
            Esta plataforma reúne ferramentas clínicas, calculadoras e recursos de organização do
            atendimento para o Programa de Residência Médica em Medicina de Família e Comunidade de
            Canindé, Ceará.
          </p>
          <p>
            Foi pensada para uso durante a consulta por residentes, preceptores, médicos de família e
            comunidade, profissionais da Atenção Primária à Saúde e docentes envolvidos na formação
            médica.
          </p>
        </div>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-base text-foreground">
          <li>Cada calculadora informa a fórmula adotada, a referência e as limitações de uso.</li>
          <li>
            Ferramentas que ainda aguardam validação clínica aparecem como “Em desenvolvimento” e não
            ficam disponíveis para uso.
          </li>
          <li>
            Os textos clínicos são montados apenas com o que foi digitado, sem sugerir diagnósticos.
          </li>
          <li>
            Nenhum dado de paciente é armazenado: veja a página de{" "}
            <Link
              to="/privacidade"
              className="font-medium text-teal-strong underline underline-offset-4"
            >
              privacidade
            </Link>
            .
          </li>
        </ul>
      </section>

      <section
        id="contato"
        className="mt-10 scroll-mt-40 rounded-xl border border-border bg-secondary/60 p-6"
      >
        <h2 className="text-2xl font-semibold">Contato institucional</h2>
        <dl className="mt-4 space-y-3 text-base">
          <div>
            <dt className="text-sm text-muted-foreground">E-mail</dt>
            <dd>[e-mail institucional a definir]</dd>
          </div>
          <div>
            <dt className="text-sm text-muted-foreground">Telefone</dt>
            <dd>[telefone a definir]</dd>
          </div>
          <div>
            <dt className="text-sm text-muted-foreground">Endereço</dt>
            <dd>[endereço a definir]</dd>
          </div>
        </dl>
      </section>
    </div>
  );
}
