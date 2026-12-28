import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { ToolPage } from "@/components/tools/tool-page";
import { Button } from "@/components/ui/button";

import {
  RouteError,
  RouteNotFound,
} from "@/components/layout/route-states";

import {
  pageHead,
  toolLoader,
} from "@/lib/route-helpers";

import {
  criarAvaliacaoIAECAD,
  calcularIAECAD,
  INDICACOES_CLINICAS,
  CRITERIOS_ESPECIAIS,
  type AvaliacaoIAECAD,
  type IndicacaoClinica,
  type CriterioEspecial,
  type GrauDependencia,
} from "@/lib/clinical-tools/iaec-ad";

import {
  obterReferenciasIAECAD,
} from "@/lib/clinical-tools/references";

/* =====================================================
   CONFIGURAÇÃO DA ROTA
===================================================== */

export const Route = createFileRoute(
  "/ferramentas/elegibilidade-atencao-domiciliar"
)({
  loader: toolLoader("elegibilidade-atencao-domiciliar"),

  head: () =>
    pageHead(
      "Elegibilidade para Atenção Domiciliar",
      "Instrumento de Avaliação da Elegibilidade e Complexidade da Atenção Domiciliar (IAEC-AD)."
    ),

  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,

  component: IAECADPage,
});

/* =====================================================
   COMPONENTES AUXILIARES
===================================================== */

type Opcao<T extends string> = {
  valor: T;
  texto: string;
};

function CampoSelecao<T extends string>({
  titulo,
  valor,
  opcoes,
  onChange,
}: {
  titulo: string;
  valor: T | null;
  opcoes: Opcao<T>[];
  onChange: (valor: T) => void;
}) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium">
        {titulo}
      </label>

      <select
        value={valor ?? ""}
        onChange={(event) =>
          onChange(event.target.value as T)
        }
        className="w-full rounded-lg border border-input bg-background px-3 py-3 text-sm text-foreground"
      >
        <option value="">
          Selecione uma alternativa
        </option>

        {opcoes.map((opcao) => (
          <option
            key={opcao.valor}
            value={opcao.valor}
          >
            {opcao.texto}
          </option>
        ))}
      </select>
    </div>
  );
}

function CampoBinario({
  titulo,
  valor,
  onChange,
}: {
  titulo: string;
  valor: boolean | null;
  onChange: (valor: boolean) => void;
}) {
  return (
    <CampoSelecao
      titulo={titulo}
      valor={
        valor === null
          ? null
          : valor
            ? "sim"
            : "nao"
      }
      opcoes={[
        { valor: "sim", texto: "Sim" },
        { valor: "nao", texto: "Não" },
      ]}
      onChange={(resposta) =>
        onChange(resposta === "sim")
      }
    />
  );
}

function Secao({
  titulo,
  children,
}: {
  titulo: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-xl border border-border bg-card p-5 shadow-sm">
      <h2 className="mb-5 text-lg font-semibold text-brand">
        {titulo}
      </h2>

      <div className="space-y-5">
        {children}
      </div>
    </section>
  );
}

/* =====================================================
   COMPONENTE PRINCIPAL
===================================================== */

function IAECADPage() {
  const [avaliacao, setAvaliacao] =
    useState<AvaliacaoIAECAD>(
      criarAvaliacaoIAECAD
    );

  const [mostrarResultado, setMostrarResultado] =
    useState(false);

  const resultado = calcularIAECAD(avaliacao);

  const referencias = obterReferenciasIAECAD();

  function atualizar<K extends keyof AvaliacaoIAECAD>(
    campo: K,
    valor: AvaliacaoIAECAD[K]
  ) {
    setAvaliacao((anterior) => ({
      ...anterior,
      [campo]: valor,
    }));

    setMostrarResultado(false);
  }

  function alternarIndicacao(
    indicacao: IndicacaoClinica
  ) {
    const atuais = avaliacao.indicacoesClinicas;

    atualizar(
      "indicacoesClinicas",
      atuais.includes(indicacao)
        ? atuais.filter((item) => item !== indicacao)
        : [...atuais, indicacao]
    );
  }

  function alternarCriterio(
    criterio: CriterioEspecial
  ) {
    const atuais = avaliacao.criteriosEspeciais;

    atualizar(
      "criteriosEspeciais",
      atuais.includes(criterio)
        ? atuais.filter((item) => item !== criterio)
        : [...atuais, criterio]
    );
  }

  function limpar() {
    setAvaliacao(criarAvaliacaoIAECAD());
    setMostrarResultado(false);
  }

  function calcular() {
    setMostrarResultado(true);
  }

  function exportarPDF() {
    if (!resultado.valido) return;

    window.print();
  }

  const dependenciaOpcoes: Opcao<GrauDependencia>[] = [
    {
      valor: "independente",
      texto: "Independente (0 ponto)",
    },
    {
      valor: "dependencia_parcial",
      texto: "Dependência parcial (1 ponto)",
    },
    {
      valor: "dependencia_total",
      texto: "Dependência total (2 pontos)",
    },
  ];

  return (
    <ToolPage
      slug="elegibilidade-atencao-domiciliar"
      showPrivacyNotice
      limitations={[
        "O IAEC-AD é um instrumento de apoio à avaliação clínica.",
        "A modalidade sugerida não substitui a avaliação da equipe responsável.",
        "A indicação da atenção domiciliar depende das condições clínicas, funcionais e familiares.",
        "As ambiguidades do instrumento original devem ser esclarecidas antes da utilização assistencial.",
        "A ferramenta não constitui prontuário eletrônico.",
      ]}
    >
      <style>
        {`
          @media print {
            @page {
              size: A4;
              margin: 15mm;
            }

            body {
              background: white !important;
            }

            body * {
              visibility: hidden !important;
            }

            #relatorio-iaec-ad,
            #relatorio-iaec-ad * {
              visibility: visible !important;
            }

            #relatorio-iaec-ad {
              position: absolute !important;
              left: 0 !important;
              top: 0 !important;
              width: 100% !important;
              background: white !important;
              color: black !important;
              border: none !important;
              box-shadow: none !important;
            }

            #relatorio-iaec-ad * {
              color: black !important;
            }

            .nao-imprimir {
              display: none !important;
            }

            tr {
              break-inside: avoid;
            }
          }
        `}
      </style>

      <div className="space-y-6">

        <p className="text-sm text-muted-foreground">
          Preencha os critérios clínicos, funcionais e
          sociais para calcular a pontuação e obter
          a modalidade de atenção domiciliar sugerida.
        </p>

        {/* INDICAÇÕES CLÍNICAS */}

        <Secao titulo="1. Indicações clínicas">
          <p className="text-sm text-muted-foreground">
            Selecione as condições presentes.
          </p>

          {(
            Object.entries(INDICACOES_CLINICAS) as [
              IndicacaoClinica,
              string
            ][]
          ).map(([chave, descricao]) => (
            <label
              key={chave}
              className="flex items-start gap-3 text-sm"
            >
              <input
                type="checkbox"
                checked={avaliacao.indicacoesClinicas.includes(
                  chave
                )}
                onChange={() =>
                  alternarIndicacao(chave)
                }
                className="mt-1"
              />

              <span>{descricao}</span>
            </label>
          ))}
        </Secao>

        {/* CRITÉRIOS ESPECIAIS */}

        <Secao titulo="2. Critérios especiais AD2 e AD3">
          <p className="text-sm text-muted-foreground">
            Os critérios especiais podem determinar
            a modalidade independentemente da pontuação.
          </p>

          {(
            Object.entries(CRITERIOS_ESPECIAIS) as [
              CriterioEspecial,
              (typeof CRITERIOS_ESPECIAIS)[CriterioEspecial]
            ][]
          ).map(([chave, criterio]) => (
            <label
              key={chave}
              className="flex items-start gap-3 text-sm"
            >
              <input
                type="checkbox"
                checked={avaliacao.criteriosEspeciais.includes(
                  chave
                )}
                onChange={() =>
                  alternarCriterio(chave)
                }
                className="mt-1"
              />

              <span>
                {criterio.descricao}
                {" "}
                <strong>
                  ({criterio.modalidade})
                </strong>
              </span>
            </label>
          ))}
        </Secao>

        {/* HISTÓRICO ASSISTENCIAL */}

        <Secao titulo="3. Histórico assistencial">

          <CampoSelecao
            titulo="Internações nos últimos três meses"
            valor={avaliacao.internacoes}
            opcoes={[
              {
                valor: "nenhuma",
                texto: "Nenhuma (0)",
              },
              {
                valor: "uma",
                texto: "Uma (1)",
              },
              {
                valor: "duas_ou_mais",
                texto: "Duas ou mais (2)",
              },
              {
                valor: "uti",
                texto: "Pelo menos uma internação em UTI (4)",
              },
            ]}
            onChange={(valor) =>
              atualizar("internacoes", valor)
            }
          />

          <CampoSelecao
            titulo="Atendimentos de urgência nos últimos três meses"
            valor={avaliacao.urgencias}
            opcoes={[
              {
                valor: "nenhuma",
                texto: "Nenhum (0)",
              },
              {
                valor: "uma",
                texto: "Um atendimento (pontuação a revisar)",
              },
              {
                valor: "duas",
                texto: "Dois (1)",
              },
              {
                valor: "tres_ou_quatro",
                texto: "Três ou quatro (2)",
              },
              {
                valor: "cinco_ou_mais",
                texto: "Cinco ou mais (3)",
              },
            ]}
            onChange={(valor) =>
              atualizar("urgencias", valor)
            }
          />

          <CampoSelecao
            titulo="Maior tempo de internação nos últimos três meses"
            valor={avaliacao.tempoInternacao}
            opcoes={[
              {
                valor: "nenhuma",
                texto: "Nenhuma (0)",
              },
              {
                valor: "menos_de_7_dias",
                texto: "Menos de sete dias (1)",
              },
              {
                valor: "exatamente_7_dias",
                texto: "Exatamente sete dias (a revisar)",
              },
              {
                valor: "mais_de_7_ate_30_dias",
                texto: "Mais de sete até 30 dias (2)",
              },
              {
                valor: "mais_de_30_dias",
                texto: "Mais de 30 dias (3)",
              },
            ]}
            onChange={(valor) =>
              atualizar("tempoInternacao", valor)
            }
          />

        </Secao>

        {/* VULNERABILIDADE SOCIAL */}

        <Secao titulo="4. Vulnerabilidade social">

          <CampoSelecao
            titulo="Relação moradores/cômodos"
            valor={avaliacao.relacaoMoradoresComodos}
            opcoes={[
              {
                valor: "menor_que_1",
                texto: "Menor que 1 (0)",
              },
              {
                valor: "igual_a_1",
                texto: "Igual a 1 (1)",
              },
              {
                valor: "maior_que_1",
                texto: "Maior que 1 (2)",
              },
            ]}
            onChange={(valor) =>
              atualizar(
                "relacaoMoradoresComodos",
                valor
              )
            }
          />

          <CampoBinario
            titulo="O suporte familiar ou do cuidador é adequado?"
            valor={avaliacao.suporteFamiliarAdequado}
            onChange={(valor) =>
              atualizar(
                "suporteFamiliarAdequado",
                valor
              )
            }
          />

        </Secao>

        {/* FUNCIONALIDADE */}

        <Secao titulo="5. Capacidade funcional">

          <div className="space-y-2">
            <label className="block text-sm font-medium">
              Idade em anos
            </label>

            <input
              type="number"
              min={0}
              max={120}
              value={avaliacao.idadeAnos ?? ""}
              onChange={(event) =>
                atualizar(
                  "idadeAnos",
                  event.target.value === ""
                    ? null
                    : Number(event.target.value)
                )
              }
              className="w-full rounded-lg border border-input bg-background px-3 py-3 text-sm"
            />
          </div>

          {avaliacao.idadeAnos !== null &&
            avaliacao.idadeAnos <= 7 && (
              <CampoBinario
                titulo="O desenvolvimento neuropsicomotor está adequado?"
                valor={
                  avaliacao.desenvolvimentoNeuropsicomotorAdequado
                }
                onChange={(valor) =>
                  atualizar(
                    "desenvolvimentoNeuropsicomotorAdequado",
                    valor
                  )
                }
              />
            )}

          {avaliacao.idadeAnos !== null &&
            avaliacao.idadeAnos > 7 && (
              <>
                <CampoSelecao
                  titulo="Dependência para banho"
                  valor={avaliacao.banho}
                  opcoes={dependenciaOpcoes}
                  onChange={(valor) =>
                    atualizar("banho", valor)
                  }
                />

                <CampoSelecao
                  titulo="Dependência para alimentação"
                  valor={avaliacao.alimentacao}
                  opcoes={dependenciaOpcoes}
                  onChange={(valor) =>
                    atualizar("alimentacao", valor)
                  }
                />

                <CampoSelecao
                  titulo="Dependência para mobilidade"
                  valor={avaliacao.mobilidade}
                  opcoes={dependenciaOpcoes}
                  onChange={(valor) =>
                    atualizar("mobilidade", valor)
                  }
                />
              </>
            )}

        </Secao>

        {/* POLIFARMÁCIA */}

        <Secao titulo="6. Polifarmácia">

          <CampoBinario
            titulo="Utiliza cinco ou mais medicamentos contínuos diariamente?"
            valor={avaliacao.polifarmacia}
            onChange={(valor) =>
              atualizar("polifarmacia", valor)
            }
          />

        </Secao>

        {/* BOTÕES */}

        <div className="nao-imprimir flex flex-wrap gap-3">

          <Button
            type="button"
            size="lg"
            onClick={calcular}
          >
            Calcular resultado
          </Button>

          <Button
            type="button"
            size="lg"
            variant="outline"
            onClick={limpar}
          >
            Limpar formulário
          </Button>

        </div>

        {/* RESULTADO */}

        {mostrarResultado && (
          <section
            id="relatorio-iaec-ad"
            className="rounded-xl border border-border bg-card p-6"
          >
            <header className="mb-6 border-b pb-4">

              <p className="text-sm font-semibold">
                Residência de Medicina de Família
                e Comunidade de Canindé
              </p>

              <h2 className="mt-3 text-xl font-bold">
                Instrumento de Avaliação da Elegibilidade
                e Complexidade da Atenção Domiciliar
              </h2>

              <p className="mt-2 text-sm">
                IAEC-AD
              </p>

              <p className="mt-2 text-sm">
                Data da avaliação:{" "}
                {new Date().toLocaleDateString("pt-BR")}
              </p>

            </header>

            {!resultado.valido ? (
              <div className="space-y-3">

                <h3 className="font-semibold text-destructive">
                  Avaliação incompleta
                </h3>

                <p className="text-sm">
                  Revise os itens abaixo:
                </p>

                <ul className="list-disc space-y-2 pl-5 text-sm">
                  {resultado.pendencias.map(
                    (pendencia) => (
                      <li key={pendencia}>
                        {pendencia}
                      </li>
                    )
                  )}
                </ul>

              </div>
            ) : (
              <div className="space-y-6">

                <div className="rounded-lg bg-secondary p-5">

                  <p className="text-sm">
                    Pontuação total
                  </p>

                  <p className="text-3xl font-bold text-brand">
                    {resultado.pontuacaoTotal}
                    {" "}pontos
                  </p>

                  <p className="mt-3 text-sm">
                    Modalidade sugerida
                  </p>

                  <p className="text-2xl font-bold text-teal-strong">
                    {resultado.modalidadeSugerida}
                  </p>

                </div>

                <div>
                  <h3 className="font-semibold">
                    Interpretação
                  </h3>

                  <p className="mt-2 text-sm">
                    {resultado.justificativa}
                  </p>
                </div>

                {resultado.criteriosEspeciaisIdentificados
                  .length > 0 && (
                  <div>

                    <h3 className="font-semibold">
                      Critérios especiais identificados
                    </h3>

                    <ul className="mt-2 list-disc space-y-2 pl-5 text-sm">
                      {resultado.criteriosEspeciaisIdentificados.map(
                        (criterio) => (
                          <li key={criterio}>
                            {criterio}
                          </li>
                        )
                      )}
                    </ul>

                  </div>
                )}

                <div>
                  <h3 className="mb-3 font-semibold">
                    Detalhamento da pontuação
                  </h3>

                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-sm">

                      <thead>
                        <tr className="border-b">
                          <th className="p-2 text-left">
                            Critério
                          </th>

                          <th className="p-2 text-left">
                            Resposta
                          </th>

                          <th className="p-2 text-right">
                            Pontos
                          </th>
                        </tr>
                      </thead>

                      <tbody>
                        {resultado.itensPontuacao.map(
                          (item, indice) => (
                            <tr
                              key={indice}
                              className="border-b"
                            >
                              <td className="p-2">
                                {item.criterio}
                              </td>

                              <td className="p-2">
                                {item.resposta}
                              </td>

                              <td className="p-2 text-right">
                                {item.pontos}
                              </td>
                            </tr>
                          )
                        )}
                      </tbody>

                    </table>
                  </div>
                </div>

                {resultado.alertas.length > 0 && (
                  <div>
                    <h3 className="font-semibold">
                      Observações
                    </h3>

                    <ul className="mt-2 list-disc pl-5 text-sm">
                      {resultado.alertas.map(
                        (alerta) => (
                          <li key={alerta}>
                            {alerta}
                          </li>
                        )
                      )}
                    </ul>
                  </div>
                )}

                <div className="border-t pt-4 text-xs">

                  <p>
                    Este instrumento constitui recurso
                    de apoio à avaliação clínica e à
                    organização da atenção domiciliar,
                    não substituindo o julgamento
                    profissional.
                  </p>

                  <h3 className="mt-5 font-semibold">
                    Referências
                  </h3>

                  <ol className="mt-2 list-decimal space-y-2 pl-5">
                    {referencias.map((referencia) => (
                      <li key={referencia}>
                        {referencia}
                      </li>
                    ))}
                  </ol>

                </div>

                <div className="nao-imprimir">
                  <Button
                    type="button"
                    onClick={exportarPDF}
                  >
                    Exportar resultado em PDF
                  </Button>
                </div>

              </div>
            )}
          </section>
        )}

      </div>
    </ToolPage>
  );
}
