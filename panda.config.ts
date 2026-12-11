import { defineConfig } from "@pandacss/dev";
import kathleenPreset from "./src/style/kathleenPreset";

export default defineConfig({
  presets: [kathleenPreset],
  preflight: true,
  include: ["./src/**/*.{ts,tsx}"],
  jsxFramework: "react",
  globalCss: {
    ":root": {
      bg: "background.dark",
      maxWidth: "1440px",
      mx: "auto",
    },
  },
  outdir: "styled-system",
});
