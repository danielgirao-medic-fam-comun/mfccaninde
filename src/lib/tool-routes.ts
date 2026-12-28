/**
 * Páginas disponíveis na plataforma.
 *
 * Uma ferramenta somente fica acessível quando:
 * 1. Está ativa no catálogo.
 * 2. Possui uma rota registrada.
 */

export const TOOL_ROUTES = {
  "bloco-notas-soap": "/ferramentas/prontuario",

  imc: "/ferramentas/calculadoras/imc",

  "superficie-corporal":
    "/ferramentas/calculadoras/superficie-corporal",

  "calculadora-gestacional": "/ferramentas/prenatal",

  "exame-estado-mental": "/ferramentas/saude-mental",

  "visita-domiciliar": "/ferramentas/atencao-domiciliar",

  encaminhamentos: "/ferramentas/encaminhamentos",

  "elegibilidade-atencao-domiciliar":
    "/ferramentas/elegibilidade-atencao-domiciliar",
} as const;

export type ToolSlug = keyof typeof TOOL_ROUTES;

export type ToolRoute =
  (typeof TOOL_ROUTES)[ToolSlug];

export function getToolRoute(tool: {
  slug: string;
  status: string;
}): ToolRoute | null {
  if (tool.status !== "active") return null;

  return Object.hasOwn(TOOL_ROUTES, tool.slug)
    ? TOOL_ROUTES[tool.slug as ToolSlug]
    : null;
}
