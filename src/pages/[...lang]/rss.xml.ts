import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getCollection } from "astro:content";
export const getStaticPaths = () => [undefined, "en"].map((lang) => ({ params: { lang } }));
export async function GET({ params, site }: APIContext) {
  const lang = params.lang || "zh";
  const posts = (await getCollection("blog"))
    .filter((p) => p.id.startsWith(lang + "/"))
    .sort((a, b) => b.data.order - a.data.order);
  return rss({
    title: "安好 anhao",
    description: lang === "en" ? "Notes by anhao" : "安好的文章",
    site: new URL(lang === "en" ? "/en/blog/" : "/blog/", site),
    customData: `<language>${lang === "en" ? "en" : "zh-CN"}</language>`,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: new Date(p.data.published),
      link: new URL((lang === "en" ? "/en/" : "/") + "blog/" + p.id.slice(3) + "/", site).href,
    })),
  });
}
