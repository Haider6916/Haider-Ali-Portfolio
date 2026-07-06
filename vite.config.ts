import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const repoName = "ClientPorfolio";

export default defineConfig({
  plugins: [react()],
  base: process.env.GITHUB_PAGES === "true" ? `/${repoName}/` : "/",
});
