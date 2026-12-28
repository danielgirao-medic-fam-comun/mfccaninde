/**
 * IAEC-AD
 * Instrumento de Avaliação da Elegibilidade e
 * Complexidade da Atenção Domiciliar.
 *
 * Referência principal:
 * BRASIL. Ministério da Saúde. Nota Técnica nº 10/2023,
 * de 4 de outubro de 2023.
 *
 * Este módulo contém exclusivamente regras clínicas,
 * tipos, validações e cálculo.
 *
 * Não armazena dados pessoais e não realiza chamadas
 * de rede.
 */

export type ModalidadeAD = "AD1" | "AD2" | "AD3";

export type RespostaBinaria = "sim" | "nao";

export type IndicacaoClinica =
  | "doenca_cronica_agudizada"
  | "lesao_cutanea_complexa"
  | "reabilitacao_multiprofissional"
  | "medicacao_parenteral"
  | "prematuro_baixo_peso";

export type CriterioEspecial =
  | "curativo_complexo_diario"
  | "medicacao_parenteral_ad2"
  | "transfusao"
  | "paracentese"
  | "nutricao_parenteral"
  | "cuidados_paliativos_complexos"
  | "ventilacao_mecanica_invasiva";

export type Internacoes =
  | "nenhuma"
  | "uma"
  | "duas_ou_mais"
  | "uti";

export type Urgencias =
  | "nenhuma"
  | "uma"
  | "duas"
  | "tres_ou_quatro"
  | "cinco_ou_mais";

export type TempoInternacao =
  | "nenhuma"
  | "menos_de_7_dias"
  | "exatamente_7_dias"
  | "mais_de_7_ate_30_dias"
  | "mais_de_30_dias";

export type RelacaoMoradoresComodos =
  | "menor_que_1"
  | "igual_a_1"
  | "maior_que_1";

export type GrauDependencia =
  | "independente"
  | "dependencia_parcial"
  | "dependencia_total";

export interface AvaliacaoIAECAD {
  indicacoesClinicas: IndicacaoClinica[];
  criteriosEspeciais: CriterioEspecial[];

  internacoes: Internacoes | null;
  urgencias: Urgencias | null;
  tempoInternacao: TempoInternacao | null;

  relacaoMoradoresComodos: RelacaoMoradoresComodos | null;
  suporteFamiliarAdequado: boolean | null;

  idadeAnos: number | null;

  desenvolvimentoNeuropsicomotorAdequado: boolean | null;

  banho: GrauDependencia | null;
  alimentacao: GrauDependencia | null;
  mobilidade: GrauDependencia | null;

  polifarmacia: boolean | null;
}

export interface ItemPontuacao {
  criterio: string;
  resposta: string;
  pontos: number;
}

export interface ResultadoIAECAD {
  valido: boolean;
  pontuacaoTotal: number | null;
  modalidadeSugerida: ModalidadeAD | null;
  modalidadePorPontuacao: ModalidadeAD | null;
  criterioEspecialAplicado: boolean;
  criteriosEspeciaisIdentificados: string[];
  itensPontuacao: ItemPontuacao[];
  justificativa: string;
  pendencias: string[];
  alertas: string[];
}

export const INDICACOES_CLINICAS: Record<
  IndicacaoClinica,
  string
> = {
  doenca_cronica_agudizada:
    "Doença crônica agudizada com necessidade de cuidado multiprofissional domiciliar, incluindo controle de sintomas e cuidados paliativos.",

  lesao_cutanea_complexa:
    "Lesão cutânea de difícil manejo com necessidade de acompanhamento frequente.",

  reabilitacao_multiprofissional:
    "Necessidade de reabilitação multiprofissional após cirurgia de grande porte, evento agudo, fratura ou internação prolongada.",

  medicacao_parenteral:
    "Necessidade de antibioticoterapia ou medicamentos parenterais seriados, com estabilidade clínica.",

  prematuro_baixo_peso:
    "Recém-nascido prematuro ou de baixo peso com necessidade de acompanhamento para ganho ponderal.",
};

export const CRITERIOS_ESPECIAIS: Record<
  CriterioEspecial,
  {
    descricao: string;
    modalidade: ModalidadeAD;
    pontos: number;
  }
> = {
  curativo_complexo_diario: {
    descricao: "Curativos complexos diários.",
    modalidade: "AD2",
    pontos: 5,
  },

  medicacao_parenteral_ad2: {
    descricao:
      "Administração de medicamentos por via intramuscular, endovenosa ou subcutânea, exceto insulina.",
    modalidade: "AD2",
    pontos: 5,
  },

  transfusao: {
    descricao: "Transfusão em domicílio.",
    modalidade: "AD3",
    pontos: 5,
  },

  paracentese: {
    descricao: "Paracentese em domicílio.",
    modalidade: "AD3",
    pontos: 5,
  },

  nutricao_parenteral: {
    descricao: "Nutrição parenteral em domicílio.",
    modalidade: "AD3",
    pontos: 5,
  },

  cuidados_paliativos_complexos: {
    descricao:
      "Manejo sequencial de sintomas complexos em cuidados paliativos.",
    modalidade: "AD3",
    pontos: 5,
  },

  ventilacao_mecanica_invasiva: {
    descricao: "Ventilação mecânica invasiva em domicílio.",
    modalidade: "AD3",
    pontos: 5,
  },
};

export const PONTUACAO_INTERNACOES: Record<
  Internacoes,
  number
> = {
  nenhuma: 0,
  uma: 1,
  duas_ou_mais: 2,
  uti: 4,
};

export const PONTUACAO_URGENCIAS: Record<
  Exclude<Urgencias, "uma">,
  number
> = {
  nenhuma: 0,
  duas: 1,
  tres_ou_quatro: 2,
  cinco_ou_mais: 3,
};

export const PONTUACAO_TEMPO_INTERNACAO: Record<
  Exclude<TempoInternacao, "exatamente_7_dias">,
  number
> = {
  nenhuma: 0,
  menos_de_7_dias: 1,
  mais_de_7_ate_30_dias: 2,
  mais_de_30_dias: 3,
};

export const PONTUACAO_MORADIA: Record<
  RelacaoMoradoresComodos,
  number
> = {
  menor_que_1: 0,
  igual_a_1: 1,
  maior_que_1: 2,
};

export const PONTUACAO_DEPENDENCIA: Record<
  GrauDependencia,
  number
> = {
  independente: 0,
  dependencia_parcial: 1,
  dependencia_total: 2,
};

export function criarAvaliacaoIAECAD(): AvaliacaoIAECAD {
  return {
    indicacoesClinicas: [],
    criteriosEspeciais: [],

    internacoes: null,
    urgencias: null,
    tempoInternacao: null,

    relacaoMoradoresComodos: null,
    suporteFamiliarAdequado: null,

    idadeAnos: null,

    desenvolvimentoNeuropsicomotorAdequado: null,

    banho: null,
    alimentacao: null,
    mobilidade: null,

    polifarmacia: null,
  };
}

export function classificarPorPontuacao(
  pontos: number
): ModalidadeAD {
  if (pontos >= 16) return "AD3";
  if (pontos >= 10) return "AD2";
  return "AD1";
}

export function validarIAECAD(
  avaliacao: AvaliacaoIAECAD
): string[] {
  const pendencias: string[] = [];

  if (avaliacao.internacoes === null) {
    pendencias.push("Informe as internações hospitalares.");
  }

  if (avaliacao.urgencias === null) {
    pendencias.push("Informe os atendimentos de urgência.");
  }

  if (avaliacao.tempoInternacao === null) {
    pendencias.push("Informe o tempo de internação.");
  }

  if (avaliacao.relacaoMoradoresComodos === null) {
    pendencias.push("Informe a relação moradores/cômodos.");
  }

  if (avaliacao.suporteFamiliarAdequado === null) {
    pendencias.push("Informe a adequação do suporte familiar.");
  }

  if (
    avaliacao.idadeAnos === null ||
    !Number.isFinite(avaliacao.idadeAnos) ||
    avaliacao.idadeAnos < 0
  ) {
    pendencias.push("Informe uma idade válida.");
  } else if (avaliacao.idadeAnos <= 7) {
    if (
      avaliacao.desenvolvimentoNeuropsicomotorAdequado === null
    ) {
      pendencias.push(
        "Informe a avaliação do desenvolvimento neuropsicomotor."
      );
    }
  } else {
    if (avaliacao.banho === null) {
      pendencias.push("Informe a dependência para banho.");
    }

    if (avaliacao.alimentacao === null) {
      pendencias.push(
        "Informe a dependência para alimentação."
      );
    }

    if (avaliacao.mobilidade === null) {
      pendencias.push(
        "Informe a dependência para mobilidade."
      );
    }
  }

  if (avaliacao.polifarmacia === null) {
    pendencias.push("Informe a presença de polifarmácia.");
  }

  if (avaliacao.urgencias === "uma") {
    pendencias.push(
      "A pontuação para exatamente uma visita à emergência não está explicitada no instrumento de referência."
    );
  }

  if (avaliacao.tempoInternacao === "exatamente_7_dias") {
    pendencias.push(
      "A classificação de exatamente sete dias de internação exige esclarecimento da sobreposição entre as faixas do instrumento."
    );
  }

  return pendencias;
}

export function calcularIAECAD(
  avaliacao: AvaliacaoIAECAD
): ResultadoIAECAD {
  const pendencias = validarIAECAD(avaliacao);

  const itensPontuacao: ItemPontuacao[] = [];
  const alertas: string[] = [];

  let total = 0;

  function adicionar(
    criterio: string,
    resposta: string,
    pontos: number
  ): void {
    itensPontuacao.push({
      criterio,
      resposta,
      pontos,
    });

    total += pontos;
  }

  if (avaliacao.internacoes !== null) {
    adicionar(
      "Internações hospitalares",
      avaliacao.internacoes,
      PONTUACAO_INTERNACOES[avaliacao.internacoes]
    );
  }

  if (
    avaliacao.urgencias !== null &&
    avaliacao.urgencias !== "uma"
  ) {
    adicionar(
      "Atendimentos de urgência",
      avaliacao.urgencias,
      PONTUACAO_URGENCIAS[avaliacao.urgencias]
    );
  }

  if (
    avaliacao.tempoInternacao !== null &&
    avaliacao.tempoInternacao !== "exatamente_7_dias"
  ) {
    adicionar(
      "Tempo de internação",
      avaliacao.tempoInternacao,
      PONTUACAO_TEMPO_INTERNACAO[avaliacao.tempoInternacao]
    );
  }

  if (avaliacao.relacaoMoradoresComodos !== null) {
    adicionar(
      "Relação moradores/cômodos",
      avaliacao.relacaoMoradoresComodos,
      PONTUACAO_MORADIA[avaliacao.relacaoMoradoresComodos]
    );
  }

  if (avaliacao.suporteFamiliarAdequado !== null) {
    adicionar(
      "Suporte familiar/cuidador",
      avaliacao.suporteFamiliarAdequado
        ? "Adequado"
        : "Inadequado",
      avaliacao.suporteFamiliarAdequado ? 0 : 1
    );
  }

  if (avaliacao.idadeAnos !== null) {
    if (avaliacao.idadeAnos <= 7) {
      if (
        avaliacao.desenvolvimentoNeuropsicomotorAdequado !==
        null
      ) {
        adicionar(
          "Desenvolvimento neuropsicomotor",
          avaliacao.desenvolvimentoNeuropsicomotorAdequado
            ? "Adequado"
            : "Inadequado",
          avaliacao.desenvolvimentoNeuropsicomotorAdequado
            ? 0
            : 6
        );
      }
    } else {
      const atividades: Array<
        [string, GrauDependencia | null]
      > = [
        ["Banho", avaliacao.banho],
        ["Alimentação", avaliacao.alimentacao],
        ["Mobilidade", avaliacao.mobilidade],
      ];

      for (const [atividade, resposta] of atividades) {
        if (resposta !== null) {
          adicionar(
            `Capacidade funcional: ${atividade}`,
            resposta,
            PONTUACAO_DEPENDENCIA[resposta]
          );
        }
      }
    }
  }

  if (avaliacao.polifarmacia !== null) {
    adicionar(
      "Polifarmácia (cinco ou mais medicamentos contínuos)",
      avaliacao.polifarmacia ? "Sim" : "Não",
      avaliacao.polifarmacia ? 1 : 0
    );
  }

  const especiais = avaliacao.criteriosEspeciais.map(
    (criterio) => CRITERIOS_ESPECIAIS[criterio]
  );

  const possuiAD3 = especiais.some(
    (criterio) => criterio.modalidade === "AD3"
  );

  const possuiAD2 = especiais.some(
    (criterio) => criterio.modalidade === "AD2"
  );

  const modalidadeEspecial: ModalidadeAD | null = possuiAD3
    ? "AD3"
    : possuiAD2
      ? "AD2"
      : null;

  if (especiais.length > 0) {
    alertas.push(
      "Foram identificados critérios especiais que determinam a modalidade independentemente da pontuação."
    );
  }

  if (possuiAD2 && possuiAD3) {
    alertas.push(
      "Há critérios especiais de AD2 e AD3 simultaneamente. Foi priorizada a modalidade AD3."
    );
  }

  const valido = pendencias.length === 0;

  if (!valido) {
    return {
      valido: false,
      pontuacaoTotal: null,
      modalidadeSugerida: null,
      modalidadePorPontuacao: null,
      criterioEspecialAplicado: especiais.length > 0,
      criteriosEspeciaisIdentificados: especiais.map(
        (criterio) => criterio.descricao
      ),
      itensPontuacao,
      justificativa:
        "A avaliação apresenta pendências e ainda não permite uma classificação válida.",
      pendencias,
      alertas,
    };
  }

  const modalidadePorPontuacao =
    classificarPorPontuacao(total);

  const modalidadeSugerida =
    modalidadeEspecial ?? modalidadePorPontuacao;

  const justificativa = modalidadeEspecial
    ? `A modalidade ${modalidadeSugerida} foi sugerida pela presença de critérios especiais do IAEC-AD. A pontuação dos demais domínios foi de ${total} pontos.`
    : `A modalidade ${modalidadeSugerida} foi sugerida pela pontuação total de ${total} pontos, conforme os intervalos de classificação do IAEC-AD.`;

  return {
    valido: true,
    pontuacaoTotal: total,
    modalidadeSugerida,
    modalidadePorPontuacao,
    criterioEspecialAplicado: modalidadeEspecial !== null,
    criteriosEspeciaisIdentificados: especiais.map(
      (criterio) => criterio.descricao
    ),
    itensPontuacao,
    justificativa,
    pendencias: [],
    alertas,
  };
}

export const AVISO_CLINICO_IAEC_AD =
  "Este instrumento constitui recurso de apoio à avaliação clínica e à organização da atenção domiciliar, não substituindo o julgamento profissional nem os critérios assistenciais vigentes.";
