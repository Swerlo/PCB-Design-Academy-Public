import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "./",
  // Do not publish source maps with production assets.
  build: { outDir: "dist", sourcemap: false },
});
