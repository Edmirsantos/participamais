import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

const sourceDirectory = fileURLToPath(new URL("./src", import.meta.url));

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: true,
    include: ["src/tests/**/*.test.{ts,tsx}"],
    setupFiles: ["./src/tests/setup.ts"],
    coverage: {
      provider: "v8",
      reporter: ["text", "html"],
      include: ["src/features/**/validators.ts", "src/utils/**/*.ts"],
      thresholds: { lines: 80, functions: 80, branches: 80, statements: 80 },
      exclude: ["src/app/**", "src/**/*.d.ts", "src/lib/demo-data.ts"]
    }
  },
  resolve: {
    alias: { "@": sourceDirectory }
  }
});
