# 安好 anhao

面向 anhao.app 的中文、英文静态站点。Astro 6、Tailwind CSS 4、Markdown / MDX、Cloudflare Workers Static Assets。

使用 Node 24 和 pnpm 11.25.0。运行 `pnpm install --frozen-lockfile` 安装依赖，`pnpm dev` 启动开发。提交前运行 `pnpm check` 和 `pnpm build`，用 `pnpm preview` 检查 dist。

## 编辑内容

- 复制 src/content/products 中的 JSON，提供中英文、产品链接、截图和封面背景色。截图放在 public，order 越小越靠前，featured 为 true 才进入首页。demo 是可选的额外链接。
- 在 src/content/blog/zh 和 en 写 Markdown 或 MDX。同名文件互为译文。frontmatter 包含 title、description 和 order，文章按 order 降序排列。缺译时语言切换跳转对应语言的博客列表。现有两篇是基于公开产品说明写的示例稿，请在发布前审阅。构建会包含这里的全部文章和两种语言的 RSS。
- src/duo.png 是参考头像生成的透明双角色图，左半为人物，右半为猫。src/components/Hero.astro 包含手写签名和首屏文案，src/styles/site.css 管理主题、动效和响应式布局。src/interactions.ts 管理交互。
- 产品封面取自 [角色卡预览](https://github.com/anhao/ai-pose-gallery-zh/blob/main/docs/characters.jpg) 和 [剪说工作台](https://clipsay.anhao.app/clipsay-workspace.webp)。

## Cloudflare

在 Workers Builds 中连接此仓库，项目名 anhao-app，生产分支 main。构建命令 `pnpm build`，部署命令 `pnpm exec wrangler deploy`。用 `pnpm exec wrangler deploy --dry-run` 本地检查配置。wrangler.jsonc 将 anhao.app 根域名设为自定义域名。实际发布前应确认对应 Cloudflare 账户有该域名权限，核对根域现有 DNS 记录。无需服务端渲染，未绑定其他子域名。
