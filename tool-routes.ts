
/**
 * Pages that exist in the app, by tool slug. A tool only becomes clickable when it is
 * active in the catalog AND has a page here, so the catalog can never link to a missing page.
 */
export const TOOL_ROUTES = {
  "bloco-notas-soap": "/ferramentas/prontuario",
  imc: "/ferramentas/calculadoras/imc",
  "superficie-corporal": "/ferramentas/calculadoras/superficie-corporal",
  "calculadora-gestacional": "/ferramentas/prenatal",
  "exame-estado-mental": "/ferramentas/saude-mental",
  "visita-domiciliar": "/ferramentas/atencao-domiciliar",
  encaminhamentos: "/ferramentas/encaminhamentos",
} as const;

export type ToolSlug = keyof typeof TOOL_ROUTES;
export type ToolRoute = (typeof TOOL_ROUTES)[ToolSlug];

export function getToolRoute(tool: { slug: string; status: string }): ToolRoute | null {
  if (tool.status !== "active") return null;
  return Object.hasOwn(TOOL_ROUTES, tool.slug) ? TOOL_ROUTES[tool.slug as ToolSlug] : null;
}
