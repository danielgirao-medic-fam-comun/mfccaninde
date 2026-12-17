
import type { StructuredDocument } from "./structured";

export const homeVisitDocument: StructuredDocument = {
  title: "Visita domiciliar",
  sections: [
    {
      id: "contexto",
      title: "Contexto da visita",
      fields: [
        { key: "motivo", label: "Motivo da visita", type: "textarea" },
        { key: "condicao", label: "Condição clínica", type: "textarea" },
        { key: "multimorbidade", label: "Multimorbidade", type: "list", placeholder: "Adicionar condição" },
      ],
    },
    {
      id: "avaliacao",
      title: "Avaliação da pessoa",
      fields: [
        { key: "funcionalidade", label: "Funcionalidade", type: "textarea" },
        { key: "mobilidade", label: "Mobilidade", type: "textarea" },
        { key: "cognicao", label: "Cognição", type: "textarea" },
      ],
    },
    {
      id: "apoio",
      title: "Família e cuidador",
      fields: [
        { key: "suporte", label: "Suporte familiar", type: "textarea" },
        { key: "cuidador", label: "Cuidador", type: "text", placeholder: "Vínculo, sem nome completo" },
        { key: "sobrecarga", label: "Sobrecarga do cuidador", type: "textarea" },
      ],
    },
    {
      id: "domicilio",
      title: "Domicílio e plano",
      fields: [
        { key: "domicilio", label: "Condições do domicílio", type: "textarea" },
        { key: "necessidades", label: "Necessidades de cuidado", type: "list", placeholder: "Adicionar necessidade" },
        { key: "plano", label: "Plano de acompanhamento", type: "textarea" },
      ],
    },
  ],
};
