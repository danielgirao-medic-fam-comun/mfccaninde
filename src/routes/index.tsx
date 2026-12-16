
import { createFileRoute, redirect } from "@tanstack/react-router";

// The calculators list is the tools page filtered by this category.
export const Route = createFileRoute("/ferramentas/calculadoras/")({
  beforeLoad: () => {
    throw redirect({ to: "/ferramentas", search: { categoria: "calculadoras-clinicas" } });
  },
});
