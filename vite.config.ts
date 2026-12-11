import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import webfontDownload from "vite-plugin-webfont-dl";
import path from "path";

export default defineConfig({
  plugins: [react(), webfontDownload()],
  resolve: {
    alias: {
      "@styled-system": path.resolve(__dirname, "./styled-system"),
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
