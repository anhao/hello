import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://anhao.app",
  output: "static",
  trailingSlash: "always",
  integrations: [
    mdx(),
    sitemap({ i18n: { defaultLocale: "zh", locales: { zh: "zh-CN", en: "en" } } }),
  ],
  vite: { plugins: [tailwindcss()] },
});
