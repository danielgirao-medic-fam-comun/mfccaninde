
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
    name: "Notepad Modelos",
    description: "Modelos textuais prontos para a prática da MFC",
    href: "https://www.protectedtext.com/rmfcsaof",
  },
  {
    name: "Linhas de Cuidado",
    description: "Materiais do MS de seguimento de cuidado em saúde.",
    href: "https://linhasdecuidado.saude.gov.br/portal/",
  },
];

export function isExternalLink(href: string): boolean {
  return /^https?:\/\//i.test(href);
}
