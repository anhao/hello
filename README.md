# 安好 anhao

面向 anhao.app 的中文、英文静态站点。Astro 6、Tailwind CSS 4、Markdown / MDX、Cloudflare Workers Static Assets。

使用 Node 24 和 pnpm 11.25.0。运行 `pnpm install --frozen-lockfile` 安装依赖，`pnpm dev` 启动开发。提交前运行 `pnpm check` 和 `pnpm build`，用 `pnpm preview` 检查 dist。

## 编辑内容

- 复制 src/content/products 中的 JSON，提供中英文、产品链接、截图和封面背景色。截图放在 public，order 越小越靠前，featured 为 true 才进入首页。url 和 image 可使用单个字符串，也可按 zh 和 en 分别设置。demo 和 repository 分别为可选的体验和源码链接。建议在 imageAlt 中用中英文描述截图内容。
- 在 src/content/blog/zh 和 en 写 Markdown 或 MDX。同名文件互为译文。frontmatter 包含 title、description、published 和 order，文章按 order 降序排列。published 使用首次发布时间，需带时区，如 `"2026-12-25T07:03:58Z"`。可选的 product 填产品 JSON 的文件名（不含扩展名），如 `clip`。关联后文章会用产品图作分享预览，产品卡片会链接到排序最靠前的相关教程。缺译时语言切换跳转对应语言的博客列表。现有两篇是基于公开产品说明写的示例稿，请在发布前审阅。构建会包含这里的全部文章和两种语言的 RSS。
- src/duo.png 是参考头像生成的透明双角色图，左半为人物，右半为猫。src/components/Hero.astro 包含手写签名和首屏文案，src/styles/site.css 管理主题、动效和响应式布局。src/interactions.ts 管理交互。
- 产品封面取自 [角色卡预览](https://github.com/anhao/ai-pose-gallery-zh/blob/main/docs/characters.jpg) 和 [剪说工作台](https://clipsay.anhao.app/clipsay-workspace.webp)。

## 搜索和分享

在 `src/components/Seo.astro` 编辑中英文页面标题、摘要和结构化数据。文章的标题和摘要直接使用正文文件中的字段，需为每篇文章单独撰写。默认中文，只有存在对应译文时才会添加语言替代链接。站点地图由 Astro 构建生成，可在搜索引擎站长平台提交 [sitemap-index.xml](https://anhao.app/sitemap-index.xml)。

## Cloudflare

Cloudflare Workers Builds 已配置生产触发器 `anhao.app production`，监听 [anhao/hello](https://github.com/anhao/hello) 的 `main` 分支。在仓库根目录执行 `pnpm build`，然后执行 `pnpm exec wrangler deploy`。Worker `anhao-app` 通过 `wrangler.jsonc` 将 `dist/` 发布到 [anhao.app](https://anhao.app/)，不绑定其他子域名。

推送前可在构建后运行 `pnpm exec wrangler deploy --dry-run` 检查配置。推送后在 Cloudflare 控制台打开 `anhao-app` 的构建记录，核对提交哈希和部署结果，再检查[中文首页](https://anhao.app/)和[英文首页](https://anhao.app/en/)。如果没有新记录，请检查 Cloudflare 的 GitHub 应用是否有权访问此仓库，以及生产分支是否仍为 `main`。
