
export interface MentalExamSection {
  id: string;
  title: string;
  findings: string[];
}

export interface MentalExamEntry {
  findings: string[];
  note: string;
}

export type MentalExamState = Record<string, MentalExamEntry>;

export const mentalExamSections: MentalExamSection[] = [
  { id: "aparencia", title: "Aparência", findings: ["cuidada", "descuidada", "vestes adequadas", "vestes inadequadas", "higiene preservada", "higiene prejudicada"] },
  { id: "atitude", title: "Atitude", findings: ["colaborativa", "pouco colaborativa", "hostil", "desconfiada", "indiferente"] },
  { id: "consciencia", title: "Consciência", findings: ["vígil", "sonolência", "obnubilação", "torpor"] },
  { id: "orientacao", title: "Orientação", findings: ["orientado no tempo", "desorientado no tempo", "orientado no espaço", "desorientado no espaço", "orientado quanto a si", "desorientado quanto a si"] },
  { id: "atencao", title: "Atenção", findings: ["preservada", "hipoprosexia", "hiperprosexia", "distraibilidade"] },
  { id: "memoria", title: "Memória", findings: ["preservada", "prejuízo da memória imediata", "prejuízo da memória recente", "prejuízo da memória remota"] },
  { id: "sensopercepcao", title: "Sensopercepção", findings: ["sem alterações", "ilusões", "alucinações auditivas", "alucinações visuais", "outras alucinações"] },
  { id: "pensamento", title: "Pensamento", findings: ["curso normal", "curso acelerado", "curso lentificado", "forma organizada", "forma desorganizada", "conteúdo sem alterações", "ideias delirantes", "ideias obsessivas", "ideias de culpa ou ruína", "ideação suicida"] },
  { id: "linguagem", title: "Linguagem", findings: ["sem alterações", "logorreia", "bradilalia", "discurso pobre", "mutismo"] },
  { id: "humor", title: "Humor", findings: ["eutímico", "deprimido", "ansioso", "irritável", "exaltado"] },
  { id: "afeto", title: "Afeto", findings: ["modulado", "congruente com o humor", "incongruente com o humor", "embotado", "lábil", "restrito"] },
  { id: "psicomotricidade", title: "Psicomotricidade", findings: ["sem alterações", "agitação", "inquietação", "lentificação"] },
  { id: "juizo", title: "Juízo crítico", findings: ["preservado", "parcialmente prejudicado", "prejudicado"] },
  { id: "insight", title: "Insight", findings: ["presente", "parcial", "ausente"] },
];

/** Only sections with a selected finding or a typed note appear; nothing is assumed normal. */
export function buildMentalExamText(state: MentalExamState): string {
  const lines: string[] = [];
  for (const section of mentalExamSections) {
    const entry = state[section.id];
    if (!entry) continue;
    // Keep the order of the option list, whatever order they were clicked in.
    const findings = section.findings.filter((f) => entry.findings.includes(f));
    const note = entry.note.trim();
    if (findings.length === 0 && note === "") continue;
    const parts = [findings.join(", "), note].filter(Boolean);
    lines.push(`${section.title}: ${parts.join(". ")}${/[.!?]$/.test(parts.join(". ")) ? "" : "."}`);
  }
  if (lines.length === 0) return "";
  return ["EXAME DO ESTADO MENTAL", ...lines].join("\n");
}
