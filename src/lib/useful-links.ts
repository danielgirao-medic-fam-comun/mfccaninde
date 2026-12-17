
export interface UsefulLink {
  name: string;
  description: string;
  /** Full address (https://...) for an outside site, or a path inside the app. */
  href: string;
}

/**
 * Links shown under "Links úteis" on the home page.
 * Empty on purpose: only add a link whose address was confirmed by the residency. Never invent one.
 */
export const USEFUL_LINKS: UsefulLink[] = [
  {
    name: "Ministério da Saúde",
    description: "Portal oficial com informações, políticas e publicações em saúde.",
    href: "https://www.gov.br/saude/pt-br",
  },
];

export function isExternalLink(href: string): boolean {
  return /^https?:\/\//i.test(href);
}
