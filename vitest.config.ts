
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./src/test/setup.ts"],
    include: ["src/**/*.{test,spec}.{ts,tsx}"],
  },
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
  },
});


====================================================================================================
ARQUIVOS BINÁRIOS NÃO INCORPORADOS COMO TEXTO
====================================================================================================

Os arquivos abaixo não possuem conteúdo textual legível e, por isso, foram identificados nesta relação, mas não convertidos em texto:

- logomarcas/logo-estacio.png (7170 bytes)
- logomarcas/logo-residencia-mfc-caninde-600.png (190960 bytes)
- public/favicon.png (6016 bytes)
