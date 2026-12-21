import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.js"],
    // Sobe o servidor de produção (`next start`) antes dos testes e o
    // desliga no final. O build é feito pelo script `npm test`.
    globalSetup: ["tests/global-setup.js"],
  },
});
