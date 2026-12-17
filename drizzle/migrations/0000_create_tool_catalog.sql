
CREATE TABLE public.categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  name text NOT NULL,
  description text NOT NULL DEFAULT '',
  icon text NOT NULL DEFAULT 'folder',
  color text NOT NULL DEFAULT 'teal',
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE public.tools (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  name text NOT NULL,
  description text NOT NULL DEFAULT '',
  category_id uuid NOT NULL REFERENCES public.categories(id) ON DELETE RESTRICT,
  route text,
  icon text NOT NULL DEFAULT 'wrench',
  keywords text[] NOT NULL DEFAULT '{}',
  status text NOT NULL DEFAULT 'in_development' CHECK (status IN ('active', 'in_development', 'inactive')),
  is_featured boolean NOT NULL DEFAULT false,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX tools_category_id_idx ON public.tools (category_id, sort_order);

CREATE TABLE public.tool_references (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tool_id uuid NOT NULL REFERENCES public.tools(id) ON DELETE CASCADE,
  title text NOT NULL,
  source text NOT NULL DEFAULT '',
  url text,
  version text,
  reviewed_at date,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX tool_references_tool_id_idx ON public.tool_references (tool_id, sort_order);

GRANT SELECT ON public.categories, public.tools, public.tool_references TO anon, authenticated;
GRANT ALL ON public.categories, public.tools, public.tool_references TO service_role;

ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tools ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tool_references ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read categories" ON public.categories FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Anyone can read visible tools" ON public.tools FOR SELECT TO anon, authenticated USING (status <> 'inactive');
CREATE POLICY "Anyone can read references" ON public.tool_references FOR SELECT TO anon, authenticated USING (true);

INSERT INTO public.categories (slug, name, description, icon, color, sort_order) VALUES
  ('prontuario-consulta', 'Prontuário e Consulta', 'Registro estruturado e organização das informações da consulta.', 'clipboard-list', 'brown', 1),
  ('calculadoras-clinicas', 'Calculadoras Clínicas', 'Cálculos e escores com fórmula, interpretação e referência.', 'calculator', 'orange', 2),
  ('saude-da-mulher', 'Saúde da Mulher', 'Apoio ao pré-natal e ao acompanhamento gestacional.', 'baby', 'teal', 3),
  ('saude-da-crianca', 'Saúde da Criança', 'Puericultura, desenvolvimento e acompanhamento do crescimento.', 'smile', 'aqua', 4),
  ('saude-da-pessoa-idosa', 'Saúde da Pessoa Idosa', 'Avaliação multidimensional, funcional e de vulnerabilidade.', 'accessibility', 'gold', 5),
  ('saude-mental', 'Saúde Mental', 'Organização do exame do estado mental e da avaliação clínica.', 'brain', 'teal', 6),
  ('atencao-domiciliar', 'Atenção Domiciliar', 'Organização da visita e da avaliação no domicílio.', 'home', 'orange', 7),
  ('planejamento-do-cuidado', 'Planejamento do Cuidado', 'Encaminhamentos, orientações e plano de cuidados.', 'route', 'brown', 8),
  ('referencias-e-recursos', 'Referências e Recursos', 'Protocolos, diretrizes e materiais de apoio à preceptoria.', 'library', 'gold', 9);

INSERT INTO public.tools (slug, name, description, category_id, route, icon, keywords, status, is_featured, sort_order)
SELECT v.slug, v.name, v.description, c.id, v.route, v.icon, v.keywords, v.status, v.is_featured, v.sort_order
FROM (VALUES
  ('bloco-notas-soap', 'Bloco de notas clínico (SOAP)', 'Evolução estruturada em Subjetivo, Objetivo, Avaliação e Plano, pronta para copiar.', 'prontuario-consulta', '/ferramentas/prontuario', 'notebook-pen', ARRAY['soap','evolução','prontuário','registro','anamnese','consulta'], 'active', true, 1),
  ('organizador-informacoes-clinicas', 'Organizador de informações clínicas', 'Organização de textos e dados clínicos soltos em um registro ordenado.', 'prontuario-consulta', NULL, 'list-tree', ARRAY['arrumador','organizar','texto'], 'in_development', false, 2),
  ('cronometro-consulta', 'Cronômetro de consulta', 'Acompanhamento do tempo de atendimento.', 'prontuario-consulta', NULL, 'timer', ARRAY['tempo','relógio','duração'], 'in_development', false, 3),
  ('gerador-textos-clinicos', 'Gerador de textos clínicos', 'Modelos de texto para registros frequentes da consulta.', 'prontuario-consulta', NULL, 'file-text', ARRAY['modelo','texto','atestado','declaração'], 'in_development', false, 4),

  ('imc', 'Índice de Massa Corporal (IMC)', 'Calcula o IMC em kg/m² e a classificação para adultos.', 'calculadoras-clinicas', '/ferramentas/calculadoras/imc', 'scale', ARRAY['imc','peso','altura','obesidade','sobrepeso','estado nutricional'], 'active', true, 1),
  ('superficie-corporal', 'Superfície corporal', 'Calcula a área de superfície corporal em m² pela fórmula de Mosteller.', 'calculadoras-clinicas', '/ferramentas/calculadoras/superficie-corporal', 'ruler', ARRAY['asc','bsa','mosteller','área corporal','dose'], 'active', false, 2),
  ('funcao-renal', 'Função renal (CKD-EPI)', 'Estimativa da taxa de filtração glomerular. Aguarda validação da equação.', 'calculadoras-clinicas', NULL, 'droplets', ARRAY['tfg','creatinina','ckd-epi','clearance','rim'], 'in_development', false, 3),
  ('risco-cardiovascular', 'Risco cardiovascular', 'Estratificação de risco cardiovascular. Aguarda definição do escore.', 'calculadoras-clinicas', NULL, 'heart-pulse', ARRAY['risco','framingham','cardiovascular','escore'], 'in_development', false, 4),
  ('phq-9', 'PHQ-9', 'Questionário de sintomas depressivos. Aguarda verificação da versão validada.', 'calculadoras-clinicas', NULL, 'list-checks', ARRAY['depressão','rastreio','saúde mental','questionário'], 'in_development', false, 5),
  ('gad-7', 'GAD-7', 'Questionário de sintomas de ansiedade. Aguarda verificação da versão validada.', 'calculadoras-clinicas', NULL, 'list-checks', ARRAY['ansiedade','rastreio','saúde mental','questionário'], 'in_development', false, 6),
  ('audit', 'AUDIT', 'Rastreio do uso de álcool. Aguarda verificação da versão validada.', 'calculadoras-clinicas', NULL, 'list-checks', ARRAY['álcool','rastreio','saúde mental','questionário'], 'in_development', false, 7),
  ('ipss', 'IPSS', 'Escore internacional de sintomas prostáticos. Aguarda verificação da versão validada.', 'calculadoras-clinicas', NULL, 'list-checks', ARRAY['próstata','sintomas urinários','hpb','questionário'], 'in_development', false, 8),

  ('calculadora-gestacional', 'Calculadora gestacional', 'Idade gestacional em semanas e dias e data provável do parto, por DUM ou ultrassonografia.', 'saude-da-mulher', '/ferramentas/prenatal', 'calendar-heart', ARRAY['idade gestacional','dpp','dum','pré-natal','gestação','ultrassom','parto'], 'active', true, 1),
  ('organizacao-pre-natal', 'Organização do pré-natal', 'Roteiro de consultas e exames do pré-natal.', 'saude-da-mulher', NULL, 'calendar-check', ARRAY['pré-natal','consultas','exames','gestante'], 'in_development', false, 2),
  ('checklist-gestacional', 'Checklist de acompanhamento gestacional', 'Lista de verificação do acompanhamento da gestação.', 'saude-da-mulher', NULL, 'list-checks', ARRAY['checklist','gestante','pré-natal'], 'in_development', false, 3),

  ('puericultura', 'Puericultura', 'Apoio à consulta de acompanhamento da criança.', 'saude-da-crianca', NULL, 'baby', ARRAY['criança','consulta','crescimento'], 'in_development', false, 1),
  ('organizacao-consultas-crianca', 'Organização de consultas', 'Calendário de consultas de acompanhamento da criança.', 'saude-da-crianca', NULL, 'calendar-check', ARRAY['criança','calendário','consultas'], 'in_development', false, 2),
  ('marcos-desenvolvimento', 'Marcos do desenvolvimento', 'Acompanhamento dos marcos do desenvolvimento infantil.', 'saude-da-crianca', NULL, 'footprints', ARRAY['desenvolvimento','marcos','criança'], 'in_development', false, 3),
  ('m-chat-r', 'M-CHAT-R', 'Rastreio de sinais de autismo. Aguarda verificação das condições de uso.', 'saude-da-crianca', NULL, 'list-checks', ARRAY['autismo','tea','rastreio','criança'], 'in_development', false, 4),
  ('antropometria-crianca', 'Acompanhamento antropométrico', 'Registro de peso, estatura e perímetro cefálico.', 'saude-da-crianca', NULL, 'line-chart', ARRAY['curvas','crescimento','peso','estatura','criança'], 'in_development', false, 5),

  ('avaliacao-multidimensional-idoso', 'Avaliação multidimensional', 'Organização da avaliação multidimensional da pessoa idosa.', 'saude-da-pessoa-idosa', NULL, 'layout-grid', ARRAY['idoso','geriatria','avaliação'], 'in_development', false, 1),
  ('avaliacao-funcional-idoso', 'Avaliação funcional', 'Avaliação das atividades de vida diária.', 'saude-da-pessoa-idosa', NULL, 'activity', ARRAY['idoso','funcionalidade','avd'], 'in_development', false, 2),
  ('rastreios-geriatricos', 'Rastreios geriátricos', 'Instrumentos de rastreio para a pessoa idosa.', 'saude-da-pessoa-idosa', NULL, 'search-check', ARRAY['idoso','rastreio','geriatria'], 'in_development', false, 3),
  ('organizacao-informacoes-idoso', 'Organização de informações', 'Registro organizado das informações da pessoa idosa.', 'saude-da-pessoa-idosa', NULL, 'list-tree', ARRAY['idoso','registro'], 'in_development', false, 4),
  ('vulnerabilidade-idoso', 'Avaliação de vulnerabilidade', 'Avaliação de vulnerabilidade clínico-funcional.', 'saude-da-pessoa-idosa', NULL, 'shield-alert', ARRAY['idoso','vulnerabilidade','fragilidade'], 'in_development', false, 5),

  ('exame-estado-mental', 'Exame do estado mental', 'Organiza os achados do exame psíquico e gera o texto para registro.', 'saude-mental', '/ferramentas/saude-mental', 'brain', ARRAY['exame psíquico','psiquiatria','humor','afeto','pensamento','súmula'], 'active', true, 1),
  ('organizacao-avaliacao-mental', 'Organização da avaliação clínica', 'Roteiro da avaliação clínica em saúde mental.', 'saude-mental', NULL, 'list-tree', ARRAY['saúde mental','avaliação','roteiro'], 'in_development', false, 2),

  ('visita-domiciliar', 'Organização da visita domiciliar', 'Registro da avaliação no domicílio com resumo estruturado da visita.', 'atencao-domiciliar', '/ferramentas/atencao-domiciliar', 'home', ARRAY['visita','domicílio','cuidador','acamado','vd'], 'active', true, 1),
  ('elegibilidade-atencao-domiciliar', 'Avaliação de elegibilidade', 'Apoio à avaliação de elegibilidade. Aguarda critérios normativos verificados.', 'atencao-domiciliar', NULL, 'clipboard-check', ARRAY['elegibilidade','atenção domiciliar','modalidade'], 'in_development', false, 2),
  ('funcionalidade-atencao-domiciliar', 'Avaliação de funcionalidade', 'Instrumentos validados de avaliação funcional.', 'atencao-domiciliar', NULL, 'activity', ARRAY['funcionalidade','avd'], 'in_development', false, 3),
  ('suporte-familiar', 'Avaliação do suporte familiar', 'Avaliação da rede de apoio e do cuidador.', 'atencao-domiciliar', NULL, 'users', ARRAY['família','cuidador','rede de apoio'], 'in_development', false, 4),
  ('vulnerabilidade-atencao-domiciliar', 'Avaliação de vulnerabilidade', 'Avaliação de vulnerabilidade no contexto domiciliar.', 'atencao-domiciliar', NULL, 'shield-alert', ARRAY['vulnerabilidade','risco'], 'in_development', false, 5),
  ('escalas-atencao-domiciliar', 'Escalas clínicas', 'Escalas clínicas pertinentes à atenção domiciliar.', 'atencao-domiciliar', NULL, 'list-checks', ARRAY['escalas','instrumentos'], 'in_development', false, 6),

  ('encaminhamentos', 'Gerador de encaminhamentos', 'Organiza o texto de encaminhamento de forma clara e objetiva.', 'planejamento-do-cuidado', '/ferramentas/encaminhamentos', 'send', ARRAY['encaminhar','referência','especialidade','regulação'], 'active', true, 1),
  ('orientacoes', 'Orientações', 'Orientações para entregar à pessoa atendida.', 'planejamento-do-cuidado', NULL, 'message-square-text', ARRAY['orientações','educação em saúde'], 'in_development', false, 2),
  ('impressos', 'Impressos', 'Modelos de impressos para a consulta.', 'planejamento-do-cuidado', NULL, 'printer', ARRAY['impressos','modelos'], 'in_development', false, 3),
  ('organizacao-exames', 'Organização de exames', 'Registro organizado de resultados de exames.', 'planejamento-do-cuidado', NULL, 'flask-conical', ARRAY['exames','laboratório','resultados'], 'in_development', false, 4),
  ('agenda', 'Agenda', 'Planejamento de retornos e seguimento.', 'planejamento-do-cuidado', NULL, 'calendar-days', ARRAY['agenda','retorno'], 'in_development', false, 5),
  ('regulacao', 'Regulação', 'Apoio à solicitação para a regulação.', 'planejamento-do-cuidado', NULL, 'git-pull-request', ARRAY['regulação','solicitação'], 'in_development', false, 6),
  ('plano-de-cuidados', 'Plano de cuidados', 'Construção do plano de cuidados compartilhado.', 'planejamento-do-cuidado', NULL, 'heart-handshake', ARRAY['plano','cuidado','projeto terapêutico'], 'in_development', false, 7),

  ('protocolos', 'Protocolos', 'Protocolos de referência para a Atenção Primária.', 'referencias-e-recursos', NULL, 'file-check', ARRAY['protocolos'], 'in_development', false, 1),
  ('diretrizes', 'Diretrizes', 'Diretrizes clínicas de referência.', 'referencias-e-recursos', NULL, 'book-open', ARRAY['diretrizes','guidelines'], 'in_development', false, 2),
  ('links-uteis', 'Links úteis', 'Seleção de recursos externos de apoio.', 'referencias-e-recursos', NULL, 'link', ARRAY['links','sites'], 'in_development', false, 3),
  ('materiais-educacionais', 'Materiais educacionais', 'Materiais de estudo para residentes.', 'referencias-e-recursos', NULL, 'graduation-cap', ARRAY['ensino','estudo','residência'], 'in_development', false, 4),
  ('apoio-preceptoria', 'Recursos de apoio à preceptoria', 'Materiais de apoio ao ensino em serviço.', 'referencias-e-recursos', NULL, 'presentation', ARRAY['preceptoria','ensino'], 'in_development', false, 5)
) AS v(slug, name, description, category_slug, route, icon, keywords, status, is_featured, sort_order)
JOIN public.categories c ON c.slug = v.category_slug;

INSERT INTO public.tool_references (tool_id, title, source, url, version, reviewed_at, sort_order)
SELECT t.id, v.title, v.source, v.url, v.version, DATE '2026-12-15', v.sort_order
FROM (VALUES
  ('imc', 'Obesity: preventing and managing the global epidemic. Report of a WHO consultation', 'Organização Mundial da Saúde. WHO Technical Report Series, n. 894. Genebra: OMS.', NULL, '2000', 1),
  ('superficie-corporal', 'Simplified calculation of body-surface area', 'Mosteller RD. N Engl J Med. 1987;317(17):1098.', 'https://doi.org/10.1056/NEJM198710223171717', '1987', 1),
  ('calculadora-gestacional', 'Atenção ao pré-natal de baixo risco', 'Brasil. Ministério da Saúde. Cadernos de Atenção Básica, n. 32. Brasília: Ministério da Saúde.', NULL, '1ª edição revista, 2013', 1),
  ('exame-estado-mental', 'Psicopatologia e semiologia dos transtornos mentais', 'Dalgalarrondo P. Porto Alegre: Artmed.', NULL, '3ª edição, 2019', 1),
  ('visita-domiciliar', 'Caderno de Atenção Domiciliar, volume 1', 'Brasil. Ministério da Saúde. Brasília: Ministério da Saúde.', NULL, '2012', 1),
  ('visita-domiciliar', 'Portaria GM/MS nº 825, de 25 de abril de 2016', 'Brasil. Ministério da Saúde. Redefine a Atenção Domiciliar no âmbito do SUS.', NULL, '2016', 2),
  ('bloco-notas-soap', 'Medical records that guide and teach', 'Weed LL. N Engl J Med. 1968;278(11):593-600.', NULL, '1968', 1),
  ('bloco-notas-soap', 'Tratado de Medicina de Família e Comunidade: princípios, formação e prática', 'Gusso G, Lopes JMC, Dias LC (org.). Porto Alegre: Artmed.', NULL, '2ª edição, 2019', 2)
) AS v(tool_slug, title, source, url, version, sort_order)
JOIN public.tools t ON t.slug = v.tool_slug;
