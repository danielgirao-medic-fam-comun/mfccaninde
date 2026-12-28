import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import {
  criarAvaliacaoIAECAD,
  calcularIAECAD,
  INDICACOES_CLINICAS,
  CRITERIOS_ESPECIAIS,
  type AvaliacaoIAECAD,
  type IndicacaoClinica,
  type CriterioEspecial,
  type GrauDependencia,
} from "../../lib/clinical-tools/iaec-ad";

import {
  obterReferenciasIAECAD,
} from "../../lib/clinical-tools/references";

export const Route = createFileRoute(
  "/ferramentas/elegibilidade-atencao-domiciliar"
)({
  component: IAECADPage,
});

const estilos = {
  pagina: {
    maxWidth: 920,
    margin: "0 auto",
    padding: "24px 16px",
    fontFamily: "inherit",
  } as React.CSSProperties,

  secao: {
    border: "1px solid #dce3e8",
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    background: "#ffffff",
  } as React.CSSProperties,

  titulo: {
    fontSize: 28,
    fontWeight: 700,
    marginBottom: 12,
  } as React.CSSProperties,

  subtitulo: {
    fontSize: 19,
    fontWeight: 600,
    marginBottom: 18,
  } as React.CSSProperties,

  pergunta: {
    marginBottom: 20,
  } as React.CSSProperties,

  rotulo: {
    display: "block",
    fontWeight: 600,
    marginBottom: 8,
  } as React.CSSProperties,

  opcao: {
    display: "flex",
    alignItems: "flex-start",
    gap: 8,
    marginBottom: 9,
    cursor: "pointer",
  } as React.CSSProperties,

  botao: {
    padding: "12px 18px",
    borderRadius: 8,
    border: "none",
    background: "#176b58",
    color: "#ffffff",
    fontWeight: 600,
    cursor: "pointer",
  } as React.CSSProperties,
};

type Opcao<T extends string> = {
  valor: T;
  texto: string;
};

function PerguntaSelecao<T extends string>({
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
    <div style={estilos.pergunta}>
      <label style={estilos.rotulo}>{titulo}</label>

      <select
        value={valor ?? ""}
        onChange={(event) => onChange(event.target.value as T)}
        style={{
          width: "100%",
          padding: 11,
          border: "1px solid #cbd5e1",
          borderRadius: 8,
          background: "#fff",
          color: "#17212b",
        }}
      >
        <option value="">Selecione uma alternativa</option>

        {opcoes.map((opcao) => (
          <option key={opcao.valor} value={opcao.valor}>
            {opcao.texto}
          </option>
        ))}
      </select>
    </div>
  );
}

function PerguntaBinaria({
  titulo,
  valor,
  onChange,
}: {
  titulo: string;
  valor: boolean | null;
  onChange: (valor: boolean) => void;
}) {
  return (
    <PerguntaSelecao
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
      onChange={(resposta) => onChange(resposta === "sim")}
    />
  );
}

function IAECADPage() {
  const [avaliacao, setAvaliacao] =
    useState<AvaliacaoIAECAD>(criarAvaliacaoIAECAD);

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

  function alternarIndicacao(indicacao: IndicacaoClinica) {
    const atuais = avaliacao.indicacoesClinicas;

    atualizar(
      "indicacoesClinicas",
      atuais.includes(indicacao)
        ? atuais.filter((item) => item !== indicacao)
        : [...atuais, indicacao]
    );
  }

  function alternarCriterio(criterio: CriterioEspecial) {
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

  function gerarResultado() {
    setMostrarResultado(true);

    window.setTimeout(() => {
      document
        .getElementById("resultado-iaec-ad")
        ?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
    }, 100);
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
    <main style={estilos.pagina}>
      <style>
        {`
          @media print {
            body {
              background: #ffffff !important;
            }

            .iaec-formulario,
            .iaec-acoes,
            .iaec-nao-imprimir {
              display: none !important;
            }

            .iaec-resultado {
              display: block !important;
              border: none !important;
              box-shadow: none !important;
              padding: 0 !important;
            }

            .iaec-resultado * {
              color: #000000 !important;
            }

            @page {
              size: A4;
              margin: 15mm;
            }
          }
        `}
      </style>

      <div className="iaec-nao-imprimir">
        <h1 style={estilos.titulo}>
          Elegibilidade para Atenção Domiciliar
        </h1>

        <p>
          Instrumento de Avaliação da Elegibilidade e
          Complexidade da Atenção Domiciliar (IAEC-AD).
        </p>

        <p>
          Preencha os critérios abaixo para obter a
          pontuação e a modalidade de atenção domiciliar
          sugerida.
        </p>
      </div>

      <div className="iaec-formulario">
        {/* SEÇÃO 1 */}

        <section style={estilos.secao}>
          <h2 style={estilos.subtitulo}>
            1. Indicações clínicas
          </h2>

          <p>
            Selecione as condições clínicas identificadas.
          </p>

          {(
            Object.entries(INDICACOES_CLINICAS) as [
              IndicacaoClinica,
              string,
            ][]
          ).map(([chave, descricao]) => (
            <label key={chave} style={estilos.opcao}>
              <input
                type="checkbox"
                checked={avaliacao.indicacoesClinicas.includes(
                  chave
                )}
                onChange={() => alternarIndicacao(chave)}
              />

              <span>{descricao}</span>
            </label>
          ))}
        </section>

        {/* SEÇÃO 2 */}

        <section style={estilos.secao}>
          <h2 style={estilos.subtitulo}>
            2. Critérios especiais AD2 e AD3
          </h2>

          <p>
            Selecione os critérios presentes.
          </p>

          {(
            Object.entries(CRITERIOS_ESPECIAIS) as [
              CriterioEspecial,
              (typeof CRITERIOS_ESPECIAIS)[CriterioEspecial],
            ][]
          ).map(([chave, criterio]) => (
            <label key={chave} style={estilos.opcao}>
              <input
                type="checkbox"
                checked={avaliacao.criteriosEspeciais.includes(
                  chave
                )}
                onChange={() => alternarCriterio(chave)}
              />

              <span>
                {criterio.descricao} ({criterio.modalidade})
              </span>
            </label>
          ))}
        </section>

        {/* SEÇÃO 3 */}

        <section style={estilos.secao}>
          <h2 style={estilos.subtitulo}>
            3. Histórico de utilização dos serviços
          </h2>

          <PerguntaSelecao
            titulo="Internações hospitalares nos últimos três meses"
            valor={avaliacao.internacoes}
            opcoes={[
              { valor: "nenhuma", texto: "Nenhuma (0)" },
              { valor: "uma", texto: "Uma (1)" },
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

          <PerguntaSelecao
            titulo="Atendimentos de urgência nos últimos três meses"
            valor={avaliacao.urgencias}
            opcoes={[
              { valor: "nenhuma", texto: "Nenhum (0)" },
              {
                valor: "uma",
                texto: "Um atendimento (pontuação a revisar)",
              },
              { valor: "duas", texto: "Dois (1)" },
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

          <PerguntaSelecao
            titulo="Maior tempo de internação nos últimos três meses"
            valor={avaliacao.tempoInternacao}
            opcoes={[
              { valor: "nenhuma", texto: "Nenhuma (0)" },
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
        </section>

        {/* SEÇÃO 4 */}

        <section style={estilos.secao}>
          <h2 style={estilos.subtitulo}>
            4. Vulnerabilidade social
          </h2>

          <PerguntaSelecao
            titulo="Relação entre moradores e cômodos"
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
              atualizar("relacaoMoradoresComodos", valor)
            }
          />

          <PerguntaBinaria
            titulo="O suporte familiar ou do cuidador é adequado?"
            valor={avaliacao.suporteFamiliarAdequado}
            onChange={(valor) =>
              atualizar("suporteFamiliarAdequado", valor)
            }
          />
        </section>

        {/* SEÇÃO 5 */}

        <section style={estilos.secao}>
          <h2 style={estilos.subtitulo}>
            5. Capacidade funcional
          </h2>

          <div style={estilos.pergunta}>
            <label style={estilos.rotulo}>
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
              style={{
                width: "100%",
                padding: 11,
                border: "1px solid #cbd5e1",
                borderRadius: 8,
              }}
            />
          </div>

          {avaliacao.idadeAnos !== null &&
            avaliacao.idadeAnos <= 7 && (
              <PerguntaBinaria
                titulo="O desenvolvimento neuropsicomotor está adequado para a idade?"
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
                <PerguntaSelecao
                  titulo="Dependência para banho"
                  valor={avaliacao.banho}
                  opcoes={dependenciaOpcoes}
                  onChange={(valor) =>
                    atualizar("banho", valor)
                  }
                />

                <PerguntaSelecao
                  titulo="Dependência para alimentação"
                  valor={avaliacao.alimentacao}
                  opcoes={dependenciaOpcoes}
                  onChange={(valor) =>
                    atualizar("alimentacao", valor)
                  }
                />

                <PerguntaSelecao
                  titulo="Dependência para mobilidade"
                  valor={avaliacao.mobilidade}
                  opcoes={dependenciaOpcoes}
                  onChange={(valor) =>
                    atualizar("mobilidade", valor)
                  }
                />
              </>
            )}
        </section>

        {/* SEÇÃO 6 */}

        <section style={estilos.secao}>
          <h2 style={estilos.subtitulo}>
            6. Polifarmácia
          </h2>

          <PerguntaBinaria
            titulo="Utiliza cinco ou mais medicamentos contínuos diariamente?"
            valor={avaliacao.polifarmacia}
            onChange={(valor) =>
              atualizar("polifarmacia", valor)
            }
          />
        </section>
      </div>

      {/* AÇÕES */}

      <div
        className="iaec-acoes"
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 12,
          marginBottom: 24,
        }}
      >
        <button
          type="button"
          onClick={gerarResultado}
          style={estilos.botao}
        >
          Calcular resultado
        </button>

        <button
          type="button"
          onClick={limpar}
          style={{
            ...estilos.botao,
            background: "#64748b",
          }}
        >
          Limpar formulário
        </button>
      </div>

      {/* RESULTADO */}

      {mostrarResultado && (
        <section
          id="resultado-iaec-ad"
          className="iaec-resultado"
          style={estilos.secao}
        >
          <h2 style={estilos.subtitulo}>
            Resultado da avaliação
          </h2>

          {!resultado.valido ? (
            <>
              <p>
                Não foi possível concluir a avaliação.
                Revise os itens abaixo:
              </p>

              <ul>
                {resultado.pendencias.map((pendencia) => (
                  <li key={pendencia}>{pendencia}</li>
                ))}
              </ul>
            </>
          ) : (
            <>
              <p>
                <strong>Pontuação total:</strong>{" "}
                {resultado.pontuacaoTotal} pontos
              </p>

              <p>
                <strong>Modalidade sugerida:</strong>{" "}
                {resultado.modalidadeSugerida}
              </p>

              <p>
                <strong>Interpretação:</strong>{" "}
                {resultado.justificativa}
              </p>

              {resultado.criteriosEspeciaisIdentificados
                .length > 0 && (
                <>
                  <h3>Critérios especiais identificados</h3>

                  <ul>
                    {resultado.criteriosEspeciaisIdentificados.map(
                      (criterio) => (
                        <li key={criterio}>{criterio}</li>
                      )
                    )}
                  </ul>
                </>
              )}

              <h3>Detalhamento da pontuação</h3>

              <div style={{ overflowX: "auto" }}>
                <table
                  style={{
                    width: "100%",
                    borderCollapse: "collapse",
                  }}
                >
                  <thead>
                    <tr>
                      <th style={{ textAlign: "left" }}>
                        Critério
                      </th>

                      <th style={{ textAlign: "left" }}>
                        Resposta
                      </th>

                      <th style={{ textAlign: "right" }}>
                        Pontos
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {resultado.itensPontuacao.map(
                      (item, indice) => (
                        <tr key={indice}>
                          <td style={{ padding: 8 }}>
                            {item.criterio}
                          </td>

                          <td style={{ padding: 8 }}>
                            {item.resposta}
                          </td>

                          <td
                            style={{
                              padding: 8,
                              textAlign: "right",
                            }}
                          >
                            {item.pontos}
                          </td>
                        </tr>
                      )
                    )}
                  </tbody>
                </table>
              </div>

              {resultado.alertas.length > 0 && (
                <>
                  <h3>Observações</h3>

                  <ul>
                    {resultado.alertas.map((alerta) => (
                      <li key={alerta}>{alerta}</li>
                    ))}
                  </ul>
                </>
              )}

              <p
                style={{
                  marginTop: 24,
                  fontSize: 13,
                }}
              >
                Este instrumento constitui recurso de
                apoio à avaliação clínica e à organização
                da atenção domiciliar, não substituindo
                o julgamento profissional nem os
                critérios assistenciais vigentes.
              </p>

              <h3>Referências</h3>

              <ol style={{ fontSize: 12 }}>
                {referencias.map((referencia) => (
                  <li
                    key={referencia}
                    style={{ marginBottom: 8 }}
                  >
                    {referencia}
                  </li>
                ))}
              </ol>

              <div
                className="iaec-acoes"
                style={{ marginTop: 24 }}
              >
                <button
                  type="button"
                  onClick={exportarPDF}
                  style={estilos.botao}
                >
                  Exportar resultado em PDF
                </button>
              </div>
            </>
          )}
        </section>
      )}
    </main>
  );
}
