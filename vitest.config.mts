import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

// Unit and integration tests only; browser flows live in tests/e2e and run with Playwright.
export default defineConfig({
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  test: { include: ["tests/unit/**/*.test.ts"], environment: "node" },
});
