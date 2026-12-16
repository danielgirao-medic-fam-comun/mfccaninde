
import { calculateBmi } from "@/lib/calculators/imc";
import { formatDecimal, parseDecimal } from "@/lib/calculators/types";

import type { FormValues, StructuredDocument } from "./structured";

/** IMC shown in the note only when weight and height are valid adult-range numbers. */
export function soapBmi(values: FormValues): string | null {
  const weight = parseDecimal(values["peso"] ?? "");
  const height = parseDecimal(values["altura"] ?? "");
  if (weight === null || height === null) return null;
  if (weight < 10 || weight > 400 || height < 100 || height > 250) return null;
  return `${formatDecimal(calculateBmi(weight, height), 1)} kg/m²`;
}

export const soapDocument: StructuredDocument = {
  title: "Evolução clínica (SOAP)",
  sections: [
    {
      id: "dados",
      title: "Dados gerais",
      fields: [
        { key: "identificacao", label: "Identificação", type: "text", placeholder: "Use apenas iniciais" },
        { key: "idade", label: "Idade", type: "text", placeholder: "Ex.: 54 anos" },
        { key: "sexo", label: "Sexo", type: "text" },
        { key: "antecedentes_pessoais", label: "Antecedentes pessoais", type: "textarea" },
        { key: "antecedentes_familiares", label: "Antecedentes familiares", type: "textarea" },
        { key: "medicamentos", label: "Medicamentos em uso", type: "list", placeholder: "Adicionar medicamento" },
        { key: "alergias", label: "Alergias", type: "text" },
        { key: "habitos", label: "Hábitos de vida", type: "textarea" },
        { key: "problemas", label: "Lista de problemas", type: "list", placeholder: "Adicionar problema" },
      ],
    },
    {
      id: "s",
      title: "S — Subjetivo",
      fields: [
        { key: "queixa", label: "Queixa principal", type: "text" },
        { key: "hda", label: "História da doença atual", type: "textarea" },
        { key: "sintomas", label: "Sintomas", type: "textarea" },
        { key: "relatos", label: "Informações relatadas", type: "textarea" },
        { key: "s_outros", label: "Outras observações", type: "textarea" },
      ],
    },
    {
      id: "o",
      title: "O — Objetivo",
      fields: [
        { key: "pa", label: "Pressão arterial", type: "text", unit: "mmHg", placeholder: "Ex.: 120/80" },
        { key: "fc", label: "Frequência cardíaca", type: "text", unit: "bpm", inputMode: "numeric" },
        { key: "fr", label: "Frequência respiratória", type: "text", unit: "irpm", inputMode: "numeric" },
        { key: "temperatura", label: "Temperatura", type: "text", unit: "°C", inputMode: "decimal" },
        { key: "saturacao", label: "Saturação", type: "text", unit: "%", inputMode: "numeric" },
        { key: "peso", label: "Peso", type: "text", unit: "kg", inputMode: "decimal" },
        { key: "altura", label: "Altura", type: "text", unit: "cm", inputMode: "decimal" },
        { key: "exame_fisico", label: "Exame físico", type: "textarea" },
        { key: "exames", label: "Exames complementares", type: "textarea" },
      ],
    },
    {
      id: "a",
      title: "A — Avaliação",
      fields: [{ key: "avaliacao", label: "Avaliação clínica", type: "textarea" }],
    },
    {
      id: "p",
      title: "P — Plano",
      fields: [
        { key: "condutas", label: "Condutas", type: "textarea" },
        { key: "p_exames", label: "Exames solicitados", type: "textarea" },
        { key: "tratamentos", label: "Tratamentos", type: "textarea" },
        { key: "orientacoes", label: "Orientações", type: "textarea" },
        { key: "encaminhamentos", label: "Encaminhamentos", type: "textarea" },
        { key: "seguimento", label: "Seguimento", type: "text" },
      ],
    },
  ],
  derived: [{ sectionId: "o", label: "IMC", compute: soapBmi }],
};
