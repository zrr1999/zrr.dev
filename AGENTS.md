# AGENTS.md

面向 AI 代理的仓库约定。概览与部署见 [README](./README.md)。

## 结构

| 路径                        | 说明                                                                                              |
| :-------------------------- | :------------------------------------------------------------------------------------------------ |
| `apps/root/`                | 主页 `zrr.dev`（`sixbones.dev` → 308）                                                            |
| `apps/blog/`                | 博客 `blog.zrr.dev`；`public/images` → `hosting/images/`                                          |
| `apps/slides/`              | 幻灯片 `slides.zrr.dev`；源在 `hosting/slides/<slug>/`                                            |
| `packages/site-meta/`       | 站点身份：作者、版权文案、共用字体 URL                                                            |
| `packages/site-theme/`      | blog/slides 共用主题 CSS；`brand.css` 供 root 对齐品牌色                                          |
| `packages/project-catalog/` | 项目登记：Lab、文档入口、官网地址与 `zrr.dev` 跳转。规范见 [docs/platform.md](./docs/platform.md) |
| `hosting/`                  | 静态资源子模块（[zrr1999/hosting](https://github.com/zrr1999/hosting)）                           |

## 网站展示

- 网站统一使用“六个骨头”作为展示名，通过 `packages/site-meta` 的 `SITE_AUTHOR` 复用；中文介绍不使用简历姓名；页脚版权署名使用 `Zhan Rongrui`，通过共享的 `copyrightText()` 生成。
- 首页以三个项目问题和配套插图为主。页头和友链沿用「像素新芽」头像 `/avatar.png`，页脚署名只用文字。带有 Spore `~=` 的小屋图标仅用于浏览器标签，更新 `/favicon.svg` 时同步导出 `favicon.ico` 和 `favicon.png`。顶部导航只列友链与关于，近期文章从博客源文件读取。工作与教育背景放在关于页。
- 首页、友链、关于共用 `Layout`、`Header`、`SiteFooter` 和 `global.css`，包括主题偏好、本地字体与导航。内页沿用首页的蓝色笔划、等轴测插图与分隔线。友链列表和互换说明放在友链页。

## 平台边界

Lab、中央文档和产品官网的职责见 [docs/platform.md](./docs/platform.md)。

- 小项目介绍和 `docs.zrr.dev/<id>/` 由本仓库发布。文档原稿在各项目仓库。
- 产品官网在项目侧仓库构建和发布。`<project>.zrr.dev` 与专有域名上的 `/docs` 跳到 `docs.zrr.dev/<id>/`。
- 获得专有域名时改入口和跳转。官网源码不因为购买域名再搬一次；官网可以留在代码仓库，也可以放在所属组织下的单独网站仓库。
- 公开项目写入 `packages/project-catalog/projects/<id>.toml`。`apps/lab` 与 `apps/docs` 还没有创建。首页项目列表仍在 `apps/root`，接到 Lab 之前，改名单时两处一起改。

## 工具链

统一用 **Vite+（`vp`）**，不要直接调 pnpm/npm/yarn（PATH 里的 `pnpm` 可能是旧版 `vp` shim）。

| 命令                                 | 说明                               |
| :----------------------------------- | :--------------------------------- |
| `vp install`                         | 安装依赖                           |
| `vp run dev` / `build` / `preview`   | 各 app 脚本（见根 `package.json`） |
| `vp fmt` / `lint` / `check` / `test` | 格式、lint、类型、测试             |

- **catalog**：Astro、Vite+、TypeScript、Tailwind 等版本在 `pnpm-workspace.yaml` 的 catalog / overrides 中统一；app 侧用 `catalog:`。
- **改 Astro / vite-plus 后**必须本地跑通 `vp run build`（或按 app `vp run --filter … build`），避免 vite-plus-core `generateBundle` 的 `Not implemented`（[vitejs/vite#22356](https://github.com/vitejs/vite/issues/22356)）。
- **TypeScript** 钉在 6.x：`astro check` 不兼容 TS 7 原生编译器（[withastro/astro#17268](https://github.com/withastro/astro/issues/17268)）。
- **pre-commit**：[prek](https://github.com/j178/prek)（`prek.toml`）。`vp install` → `prepare` 装钩子；本机需有 `prek`（如 `uvx prek`）。
- **PR 标题**：始终使用英文，与对话或 PR 正文的语言无关；同时遵守仓库既有标题格式。
- **CI**：`.github/workflows/`（校验，非生产部署）。部署模型见 [README](./README.md#部署模型)。
- 勿单独安装 Vitest / Oxlint / Oxfmt / tsdown；从 `vite-plus` 导入，不要从 `vite` / `vitest` 导入。自定义脚本与内置同名时用 `vp run <script>`。

内容集合 Zod：`import { z } from "astro/zod"`，与 `defineCollection` 分两条 import（见 `apps/blog/src/content.config.ts`）。

## 博客规范

博客写作使用 `writing-style` skill。

文章在 `apps/blog/data/blog/`（Markdown），用一层 `_主题/` 目录分组。目录名以下划线开头，只给作者侧定位，不进入 URL；文件名在整个 `data/blog/` 下保持唯一，已发布路由仍是 `/posts/<slug>`。Frontmatter 必填：`title`、`description`、`pubDatetime`、`tags`（默认 `["未分类"]`）；可选 `modDatetime`、`draft`、`featured` 等（见 `content.config.ts`）。首页最近文章在构建期经 `@zrr-website/blog-posts` 读这些文件，与博客共用发布过滤、排序和路径，不解析线上 RSS。

当前主题：`_language/`、`_ai/`、`_engineering/`、`_homelab/`、`_math/`。新文放入最接近的主题，其余维度用 `tags`。是否发布看 `draft`，不要靠 `_drafts/` 这类目录名隐藏。

- 开篇 1～2 段引入，标题用 frontmatter；小节用 `##` / `###` / `####`，标题内不用「一、二、三」或「1.1」类序号；节间不用 `---`。
- 中英文之间加空格；能写纯中文则少混用；文末用 `## 参考文献` 或 `## 参考资料`。
- 示例：`_language/eq-type-lsp.md`、`_engineering/pycapsule-dlpack.md`、`_homelab/incus-qcow2.md`。

## 代理自检

- [ ] 拉代码后 `vp install`
- [ ] 改完跑 `vp check`（及需要时的 `vp test` / 相关 `build`）
- [ ] 提交信息简洁；密钥不进仓库
