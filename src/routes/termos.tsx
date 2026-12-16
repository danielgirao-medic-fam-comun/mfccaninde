
import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/route-helpers";

export const Route = createFileRoute("/termos")({
  head: () =>
    pageHead(
      "Termos de uso",
      "Condições de uso das ferramentas clínicas de apoio da Residência MFC Canindé.",
    ),
  component: TermosPage,
});

function TermosPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-semibold sm:text-4xl">Termos de uso</h1>
      <p className="mt-4 rounded-xl border border-gold/60 bg-secondary p-4 text-sm">
        Texto preliminar, sujeito a revisão institucional e jurídica antes da publicação.
      </p>
      <ul className="mt-8 list-disc space-y-3 pl-5">
        <li>
          As ferramentas são de apoio à prática clínica e destinam-se a profissionais de saúde e a
          pessoas em formação.
        </li>
        <li>
          Não substituem a avaliação profissional, o julgamento clínico ou os protocolos
          institucionais aplicáveis.
        </li>
        <li>
          Os resultados dependem dos dados informados. Confira valores, unidades e as limitações
          descritas em cada ferramenta antes de usá-los.
        </li>
        <li>
          A responsabilidade pelas decisões clínicas e pelo registro em prontuário é do
          profissional que realiza o atendimento.
        </li>
        <li>Não insira dados que identifiquem pessoas atendidas.</li>
      </ul>
    </div>
  );
}
