
import type { StructuredDocument } from "./structured";

export const referralDocument: StructuredDocument = {
  title: "Encaminhamento",
  sections: [
    {
      id: "destino",
      title: "Destino",
      fields: [
        { key: "servico", label: "Especialidade ou serviço", type: "text" },
        { key: "motivo", label: "Motivo do encaminhamento", type: "textarea" },
      ],
    },
    {
      id: "clinica",
      title: "Informações clínicas",
      fields: [
        { key: "historia", label: "História clínica relevante", type: "textarea" },
        { key: "achados", label: "Achados", type: "textarea" },
        { key: "exames", label: "Exames", type: "textarea" },
        { key: "tratamentos", label: "Tratamentos realizados", type: "textarea" },
      ],
    },
    {
      id: "justificativa",
      title: "Justificativa",
      fields: [
        { key: "justificativa", label: "Justificativa", type: "textarea" },
        { key: "adicionais", label: "Informações adicionais", type: "textarea" },
      ],
    },
  ],
};
