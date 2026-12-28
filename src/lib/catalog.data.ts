import type {
  Catalog,
  Category,
  Tool,
  ToolReference,
  ToolStatus,
} from "./catalog.types";

const categories: Category[] = [
  { id: "prontuario-consulta", slug: "prontuario-consulta", name: "Prontuário e Consulta", description: "Registro estruturado e organização das informações da consulta.", icon: "clipboard-list", color: "brown" },
  { id: "calculadoras-clinicas", slug: "calculadoras-clinicas", name: "Calculadoras Clínicas", description: "Cálculos e escores com fórmula, interpretação e referência.", icon: "calculator", color: "orange" },
  { id: "saude-da-mulher", slug: "saude-da-mulher", name: "Saúde da Mulher", description: "Apoio ao pré-natal e ao acompanhamento gestacional.", icon: "baby", color: "teal" },
  { id: "saude-da-crianca", slug: "saude-da-crianca", name: "Saúde da Criança", description: "Puericultura, desenvolvimento e acompanhamento do crescimento.", icon: "smile", color: "aqua" },
  { id: "saude-da-pessoa-idosa", slug: "saude-da-pessoa-idosa", name: "Saúde da Pessoa Idosa", description: "Avaliação multidimensional, funcional e de vulnerabilidade.", icon: "accessibility", color: "gold" },
  { id: "saude-mental", slug: "saude-mental", name: "Saúde Mental", description: "Organização do exame do estado mental e da avaliação clínica.", icon: "brain", color: "teal" },
  { id: "atencao-domiciliar", slug: "atencao-domiciliar", name: "Atenção Domiciliar", description: "Organização da visita e da avaliação no domicílio.", icon: "home", color: "orange" },
  { id: "planejamento-do-cuidado", slug: "planejamento-do-cuidado", name: "Planejamento do Cuidado", description: "Encaminhamentos, orientações e plano de cuidados.", icon: "route", color: "brown" },
  { id: "referencias-e-recursos", slug: "referencias-e-recursos", name: "Referências e Recursos", description: "Protocolos, diretrizes e materiais de apoio à preceptoria.", icon: "library", color: "gold" },
];

// Formato: slug, nome, descrição, categoria, ícone, palavras-chave, status, destaque
type ToolRow = [
  string, string, string, string, string, string[],
  ToolStatus, boolean
];

const rows: ToolRow[] = [
  ["bloco-notas-soap", "Bloco de notas clínico (SOAP)", "Evolução estruturada em Subjetivo, Objetivo, Avaliação e Plano, pronta para copiar.", "prontuario-consulta", "notebook-pen", ["soap", "evolução", "prontuário", "registro", "anamnese", "consulta"], "in_development", false],
  ["organizador-informacoes-clinicas", "Organizador de informações clínicas", "Organização de textos e dados clínicos soltos em um registro ordenado.", "prontuario-consulta", "list-tree", ["arrumador", "organizar", "texto"], "in_development", false],
  ["cronometro-consulta", "Cronômetro de consulta", "Acompanhamento do tempo de atendimento.", "prontuario-consulta", "timer", ["tempo", "relógio", "duração"], "in_development", false],
  ["gerador-textos-clinicos", "Gerador de textos clínicos", "Modelos de texto para registros frequentes da consulta.", "prontuario-consulta", "file-text", ["modelo", "texto", "atestado", "declaração"], "in_development", false],

  ["imc", "Índice de Massa Corporal (IMC)", "Calcula o IMC em kg/m² e a classificação para adultos.", "calculadoras-clinicas", "scale", ["imc", "peso", "altura", "obesidade", "sobrepeso", "estado nutricional"], "active", true],
  ["superficie-corporal", "Superfície corporal", "Calcula a área de superfície corporal em m² pela fórmula de Mosteller.", "calculadoras-clinicas", "ruler", ["asc", "bsa", "mosteller", "área corporal", "dose"], "active", false],
  ["funcao-renal", "Função renal (CKD-EPI)", "Estimativa da taxa de filtração glomerular. Aguarda validação da equação.", "calculadoras-clinicas", "droplets", ["tfg", "creatinina", "ckd-epi", "clearance", "rim"], "in_development", false],
  ["risco-cardiovascular", "Risco cardiovascular", "Estratificação de risco cardiovascular. Aguarda definição do escore.", "calculadoras-clinicas", "heart-pulse", ["risco", "framingham", "cardiovascular", "escore"], "in_development", false],
  ["phq-9", "PHQ-9", "Questionário de sintomas depressivos. Aguarda verificação da versão validada.", "calculadoras-clinicas", "list-checks", ["depressão", "rastreio", "saúde mental", "questionário"], "in_development", false],
  ["gad-7", "GAD-7", "Questionário de sintomas de ansiedade. Aguarda verificação da versão validada.", "calculadoras-clinicas", "list-checks", ["ansiedade", "rastreio", "saúde mental", "questionário"], "in_development", false],
  ["audit", "AUDIT", "Rastreio do uso de álcool. Aguarda verificação da versão validada.", "calculadoras-clinicas", "list-checks", ["álcool", "rastreio", "saúde mental", "questionário"], "in_development", false],
  ["ipss", "IPSS", "Escore internacional de sintomas prostáticos. Aguarda verificação da versão validada.", "calculadoras-clinicas", "list-checks", ["próstata", "sintomas urinários", "hpb", "questionário"], "in_development", false],

  ["calculadora-gestacional", "Calculadora gestacional", "Idade gestacional em semanas e dias e data provável do parto, por DUM ou ultrassonografia.", "saude-da-mulher", "calendar-heart", ["idade gestacional", "dpp", "dum", "pré-natal", "gestação", "ultrassom", "parto"], "active", true],
  ["organizacao-pre-natal", "Organização do pré-natal", "Roteiro de consultas e exames do pré-natal.", "saude-da-mulher", "calendar-check", ["pré-natal", "consultas", "exames", "gestante"], "in_development", false],
  ["checklist-gestacional", "Checklist de acompanhamento gestacional", "Lista de verificação do acompanhamento da gestação.", "saude-da-mulher", "list-checks", ["checklist", "gestante", "pré-natal"], "in_development", false],

  ["puericultura", "Puericultura", "Apoio à consulta de acompanhamento da criança.", "saude-da-crianca", "baby", ["criança", "consulta", "crescimento"], "in_development", false],
  ["organizacao-consultas-crianca", "Organização de consultas", "Calendário de consultas de acompanhamento da criança.", "saude-da-crianca", "calendar-check", ["criança", "calendário", "consultas"], "in_development", false],
  ["marcos-desenvolvimento", "Marcos do desenvolvimento", "Acompanhamento dos marcos do desenvolvimento infantil.", "saude-da-crianca", "footprints", ["desenvolvimento", "marcos", "criança"], "in_development", false],
  ["m-chat-r", "M-CHAT-R", "Rastreio de sinais de autismo. Aguarda verificação das condições de uso.", "saude-da-crianca", "list-checks", ["autismo", "tea", "rastreio", "criança"], "in_development", false],
  ["antropometria-crianca", "Acompanhamento antropométrico", "Registro de peso, estatura e perímetro cefálico.", "saude-da-crianca", "line-chart", ["curvas", "crescimento", "peso", "estatura", "criança"], "in_development", false],

  ["avaliacao-multidimensional-idoso", "Avaliação multidimensional", "Organização da avaliação multidimensional da pessoa idosa.", "saude-da-pessoa-idosa", "layout-grid", ["idoso", "geriatria", "avaliação"], "in_development", false],
  ["avaliacao-funcional-idoso", "Avaliação funcional", "Avaliação das atividades de vida diária.", "saude-da-pessoa-idosa", "activity", ["idoso", "funcionalidade", "avd"], "in_development", false],
  ["rastreios-geriatricos", "Rastreios geriátricos", "Instrumentos de rastreio para a pessoa idosa.", "saude-da-pessoa-idosa", "search-check", ["idoso", "rastreio", "geriatria"], "in_development", false],
  ["organizacao-informacoes-idoso", "Organização de informações", "Registro organizado das informações da pessoa idosa.", "saude-da-pessoa-idosa", "list-tree", ["idoso", "registro"], "in_development", false],
  ["vulnerabilidade-idoso", "Avaliação de vulnerabilidade", "Avaliação de vulnerabilidade clínico-funcional.", "saude-da-pessoa-idosa", "shield-alert", ["idoso", "vulnerabilidade", "fragilidade"], "in_development", false],

  ["exame-estado-mental", "Exame do estado mental", "Organiza os achados do exame psíquico e gera o texto para registro.", "saude-mental", "brain", ["exame psíquico", "psiquiatria", "humor", "afeto", "pensamento", "súmula"], "active", true],
  ["organizacao-avaliacao-mental", "Organização da avaliação clínica", "Roteiro da avaliação clínica em saúde mental.", "saude-mental", "list-tree", ["saúde mental", "avaliação", "roteiro"], "in_development", false],

  ["visita-domiciliar", "Organização da visita domiciliar", "Registro da avaliação no domicílio com resumo estruturado da visita.", "atencao-domiciliar", "home", ["visita", "domicílio", "cuidador", "acamado", "vd"], "active", true],
  ["elegibilidade-atencao-domiciliar", "Avaliação de elegibilidade", "Ferramenta online para avaliação da elegibilidade e classificação da complexidade assistencial na Atenção Domiciliar, conforme o IAEC-AD.", "atencao-domiciliar", "clipboard-check", ["elegibilidade", "atenção domiciliar", "modalidade"], "active", false],
  ["funcionalidade-atencao-domiciliar", "Avaliação de funcionalidade", "Instrumentos validados de avaliação funcional.", "atencao-domiciliar", "activity", ["funcionalidade", "avd"], "in_development", false],
  ["suporte-familiar", "Avaliação do suporte familiar", "Avaliação da rede de apoio e do cuidador.", "atencao-domiciliar", "users", ["família", "cuidador", "rede de apoio"], "in_development", false],
  ["vulnerabilidade-atencao-domiciliar", "Avaliação de vulnerabilidade", "Avaliação de vulnerabilidade no contexto domiciliar.", "atencao-domiciliar", "shield-alert", ["vulnerabilidade", "risco"], "in_development", false],
  ["escalas-atencao-domiciliar", "Escalas clínicas", "Escalas clínicas pertinentes à atenção domiciliar.", "atencao-domiciliar", "list-checks", ["escalas", "instrumentos"], "in_development", false],

  ["encaminhamentos", "Gerador de encaminhamentos", "Organiza o texto de encaminhamento de forma clara e objetiva.", "planejamento-do-cuidado", "send", ["encaminhar", "referência", "especialidade", "regulação"], "active", true],
  ["orientacoes", "Orientações", "Orientações para entregar à pessoa atendida.", "planejamento-do-cuidado", "message-square-text", ["orientações", "educação em saúde"], "in_development", false],
  ["impressos", "Impressos", "Modelos de impressos para a consulta.", "planejamento-do-cuidado", "printer", ["impressos", "modelos"], "in_development", false],
  ["organizacao-exames", "Organização de exames", "Registro organizado de resultados de exames.", "planejamento-do-cuidado", "flask-conical", ["exames", "laboratório", "resultados"], "in_development", false],
  ["agenda", "Agenda", "Planejamento de retornos e seguimento.", "planejamento-do-cuidado", "calendar-days", ["agenda", "retorno"], "in_development", false],
  ["regulacao", "Regulação", "Apoio à solicitação para a regulação.", "planejamento-do-cuidado", "git-pull-request", ["regulação", "solicitação"], "in_development", false],
  ["plano-de-cuidados", "Plano de cuidados", "Construção do plano de cuidados compartilhado.", "planejamento-do-cuidado", "heart-handshake", ["plano", "cuidado", "projeto terapêutico"], "in_development", false],

  ["protocolos", "Protocolos", "Protocolos de referência para a Atenção Primária.", "referencias-e-recursos", "file-check", ["protocolos"], "in_development", false],
  ["diretrizes", "Diretrizes", "Diretrizes clínicas de referência.", "referencias-e-recursos", "book-open", ["diretrizes", "guidelines"], "in_development", false],
  ["materiais-educacionais", "Materiais educacionais", "Materiais de estudo para residentes.", "referencias-e-recursos", "graduation-cap", ["ensino", "estudo", "residência"], "in_development", false],
  ["apoio-preceptoria", "Recursos de apoio à preceptoria", "Materiais de apoio ao ensino em serviço.", "referencias-e-recursos", "presentation", ["preceptoria", "ensino"], "in_development", false],
];

const tools: Tool[] = rows.map((row) => ({
  id: row[0],
  slug: row[0],
  name: row[1],
  description: row[2],
  categoryId: row[3],
  icon: row[4],
  keywords: row[5],
  status: row[6],
  isFeatured: row[7],
}));

const references: ToolReference[] = [
  {
    id: "ref-imc",
    toolId: "imc",
    title: "Obesity: preventing and managing the global epidemic. Report of a WHO consultation",
    source: "Organização Mundial da Saúde. WHO Technical Report Series, n. 894. Genebra: OMS.",
    url: null,
    version: "2000",
    reviewedAt: "2026-12-15",
  },
  {
    id: "ref-superficie",
    toolId: "superficie-corporal",
    title: "Simplified calculation of body-surface area",
    source: "Mosteller RD. N Engl J Med. 1987;317(17):1098.",
    url: "https://doi.org/10.1056/NEJM198710223171717",
    version: "1987",
    reviewedAt: "2026-12-15",
  },
  {
    id: "ref-gestacional",
    toolId: "calculadora-gestacional",
    title: "Atenção ao pré-natal de baixo risco",
    source: "Brasil. Ministério da Saúde. Cadernos de Atenção Básica, n. 32. Brasília: Ministério da Saúde.",
    url: null,
    version: "1ª edição revista, 2013",
    reviewedAt: "2026-12-15",
  },
  {
    id: "ref-mental",
    toolId: "exame-estado-mental",
    title: "Psicopatologia e semiologia dos transtornos mentais",
    source: "Dalgalarrondo P. Porto Alegre: Artmed.",
    url: null,
    version: "3ª edição, 2019",
    reviewedAt: "2026-12-15",
  },
  {
    id: "ref-domiciliar-1",
    toolId: "visita-domiciliar",
    title: "Caderno de Atenção Domiciliar, volume 1",
    source: "Brasil. Ministério da Saúde. Brasília: Ministério da Saúde.",
    url: null,
    version: "2012",
    reviewedAt: "2026-12-15",
  },
  {
    id: "ref-domiciliar-2",
    toolId: "visita-domiciliar",
    title: "Portaria GM/MS nº 825, de 25 de abril de 2016",
    source: "Brasil. Ministério da Saúde. Redefine a Atenção Domiciliar no âmbito do SUS.",
    url: null,
    version: "2016",
    reviewedAt: "2026-12-15",
  },
    {
    id: "iaec-ad-portaria-825-2016",
    toolId: "elegibilidade-atencao-domiciliar",
    title: "Portaria nº 825, de 25 de abril de 2016",
    citation:
      "BRASIL. Ministério da Saúde. Portaria nº 825, de 25 de abril de 2016.",
  },
  {
    id: "iaec-ad-nota-tecnica-10-2023",
    toolId: "elegibilidade-atencao-domiciliar",
    title:
      "Nota Técnica nº 10/2023 – Instrumento de Avaliação da Elegibilidade e Complexidade da Atenção Domiciliar (IAEC-AD)",
    citation:
      "BRASIL. Ministério da Saúde. Nota Técnica nº 10/2023. Instrumento de Avaliação da Elegibilidade e Complexidade da Atenção Domiciliar (IAEC-AD). 2023.",
  },
  {
    id: "ref-soap-1",
    toolId: "bloco-notas-soap",
    title: "Medical records that guide and teach",
    source: "Weed LL. N Engl J Med. 1968;278(11):593-600.",
    url: null,
    version: "1968",
    reviewedAt: "2026-12-15",
  },
  {
    id: "ref-soap-2",
    toolId: "bloco-notas-soap",
    title: "Tratado de Medicina de Família e Comunidade: princípios, formação e prática",
    source: "Gusso G, Lopes JMC, Dias LC (org.). Porto Alegre: Artmed.",
    url: null,
    version: "2ª edição, 2019",
    reviewedAt: "2026-12-15",
  },
];

export const catalogData: Catalog = {
  categories,
  tools,
  references,
};
