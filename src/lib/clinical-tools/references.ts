/**
 * Referências bibliográficas das ferramentas clínicas
 * Residência MFC Canindé
 */

export interface ReferenciaBibliografica {
  id: string;
  autor: string;
  ano: string;
  titulo: string;
  citacao: string;
}

export const REFERENCIAS_IAEC_AD: ReferenciaBibliografica[] = [
  {
    id: "ms-2016b",
    autor: "BRASIL. Ministério da Saúde",
    ano: "2016b",
    titulo: "Portaria nº 825, de 25 de abril de 2016.",
    citacao:
      "BRASIL. MINISTÉRIO DA SAÚDE, 2016b.",
  },
  {
    id: "ms-2023",
    autor: "BRASIL. Ministério da Saúde",
    ano: "2023",
    titulo:
      "Nota Técnica nº 10/2023 – Instrumento de Avaliação da Elegibilidade e Complexidade da Atenção Domiciliar (IAEC-AD).",
    citacao:
      "BRASIL. MINISTÉRIO DA SAÚDE, 2023.",
  },
];

/**
 * Retorna as referências formatadas para
 * apresentação na interface ou exportação em PDF.
 */
export function obterReferenciasIAECAD(): string[] {
  return REFERENCIAS_IAEC_AD.map(
    (referencia) =>
      `${referencia.autor.toUpperCase()}, ${referencia.ano}. ${referencia.titulo}`
  );
}
