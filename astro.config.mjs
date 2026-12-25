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
    sitemap({
      i18n: { defaultLocale: "zh", locales: { zh: "zh-CN", en: "en" } },
      serialize(item) {
        const zh = item.links?.find((link) => link.lang === "zh-CN");
        return zh ? { ...item, links: [...item.links, { lang: "x-default", url: zh.url }] } : item;
      },
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
