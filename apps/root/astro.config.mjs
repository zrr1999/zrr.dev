import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  trailingSlash: "always",
  build: { inlineStylesheets: "always" },
  site: "https://zrr.dev",
  i18n: {
    locales: ["en", "zh-cn"],
    defaultLocale: "zh-cn",
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
