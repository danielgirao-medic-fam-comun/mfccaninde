
import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/route-helpers";

export const Route = createFileRoute("/privacidade")({
  head: () =>
    pageHead(
      "Privacidade",
      "Como a plataforma trata as informações digitadas nas ferramentas clínicas e o que fica salvo no navegador.",
    ),
  component: PrivacidadePage,
});

function PrivacidadePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-semibold sm:text-4xl">Privacidade</h1>
      <p className="mt-4 rounded-xl border border-gold/60 bg-secondary p-4 text-sm">
        Texto preliminar, sujeito a revisão institucional e jurídica antes da publicação.
      </p>

      <h2 className="mt-10 text-2xl font-semibold">O que a plataforma não faz</h2>
      <ul className="mt-4 list-disc space-y-2 pl-5">
        <li>Não possui cadastro de pacientes nem prontuário.</li>
        <li>Não envia os textos clínicos digitados a nenhum servidor nem a serviços de inteligência artificial.</li>
        <li>Não registra informações clínicas em registros de acesso nem em endereços de página.</li>
      </ul>

      <h2 className="mt-10 text-2xl font-semibold">O que fica no seu navegador</h2>
      <ul className="mt-4 list-disc space-y-2 pl-5">
        <li>
          Os formulários de texto clínico (SOAP, exame do estado mental, visita domiciliar e
          encaminhamentos) ficam guardados apenas na aba aberta e são apagados ao fechá-la.
        </li>
        <li>A lista de ferramentas favoritas fica salva neste navegador.</li>
        <li>Os valores digitados nas calculadoras não são guardados.</li>
      </ul>

      <h2 className="mt-10 text-2xl font-semibold">Sua responsabilidade</h2>
      <p className="mt-4">
        Este ambiente não é homologado para dados de saúde identificáveis. Não digite nome completo,
        CPF, CNS, endereço, telefone ou outro dado que permita identificar a pessoa atendida. O uso
        da plataforma não garante, por si só, conformidade com a Lei Geral de Proteção de Dados
        (LGPD).
      </p>
    </div>
  );
}
