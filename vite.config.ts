import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { staticPages } from "./scripts/static-pages.ts";

export default defineConfig({
  plugins: [react(), staticPages()],
  server: {
    allowedHosts: ["vim.localhost.com"],
  },
  preview: {
    allowedHosts: ["vim.localhost.com"],
  },
});
