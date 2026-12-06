# Sekiro的博客

一个独立的中文静态博客。首页显示最新文章，归档可以按时间和分类浏览，关于页使用公开昵称Sekiro。友链页将番茄主理人的友链页标为设计参考。搜索由本地Pagefind索引提供，RSS由静态文件提供。

## 本地预览

当前源码基于Firefly 6.17.0、Astro 7.4.13。建议使用Node.js 24 LTS和项目锁定的pnpm 12.23.0。Firefly源码以提交 `5de25c40cf3778451107dd2508e869536dac27ad` 为基线。

```sh
pnpm install --frozen-lockfile
pnpm dev
```

开发预览支持边写边刷新。若要核对搜索和整个发布产物，先运行 `pnpm build`，再运行 `pnpm preview`。

## 写文章和改站名

- 运行 `pnpm new-post next-note` 后，编辑 `src/content/posts/next-note.md`。填写标题、日期、摘要、分类和标签，正文写在文件头下方。将 `draft` 设为 `false` 才会进入正式构建。
- 站名由 `src/config/siteConfig.ts` 里的 `SITE_NAME` 控制。作者昵称在 `src/config/profileConfig.ts`，关于文案在 `src/content/spec/about.md`。
- 首页横幅和介绍文案在 `src/config/backgroundWallpaper.ts`。友链数据在 `src/config/friendsConfig.ts`，添加链接时可按实际关系标注。
- 目前的开篇是 `src/content/posts/welcome.md`。

## 零成本发布与更新

1. 在自己的GitHub账号新建公开仓库 `sekiro-blog`，使用官方免费项目站。把本项目的源码推送到该仓库的 `main` 分支。
2. 在新仓库的 **Settings → Pages → Build and deployment** 中把 **Source** 设为 **GitHub Actions**。首次推送早于此设置时，在 **Actions** 里手动运行一次 **Deploy blog to GitHub Pages**。
3. 工作流成功后，以 **Settings → Pages** 显示的部署URL为准。项目站默认形如 `https://用户名.github.io/sekiro-blog/`。`.github/workflows/pages.yml` 自动读取平台给出的站点来源和子路径。
4. 写下一篇时只要提交准备公开的Markdown和配图并推送到 `main`，同一个免费工作流会重新构建和发布。

公开仓库的GitHub Pages和标准GitHub托管运行器可免费使用。所有提交到该仓库的内容可公开读取，未发布文章留在本机。 [GitHub Pages免费条件](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) · [Astro的GitHub Pages部署指南](https://docs.astro.build/en/guides/deploy/github/)

## 来源和素材

Firefly和fuwari的原始MIT许可及版权信息保留在 `LICENSE`。 [Firefly源码](https://github.com/CuteLeaf/Firefly) · [Firefly官方文档](https://docs-firefly.cuteleaf.cn/zh/guide/getting-started.html)

内置ImageGen生成了两张博客用图，分别保存在 `public/media/coast.webp` 和 `public/media/notebook.webp`。移动横幅 `coast-mobile.webp` 来自同一张封面。标题字体采用本地Noto Serif SC子集，许可见 `public/media/OFL-Noto-Serif-SC.txt`。

### 图片提示词

- 横幅 · Use case: photorealistic-natural. A contemporary editorial travel photograph, panoramic 2.7:1 wide web hero for a quiet personal writing journal. At blue hour on a rugged ocean headland, dark coastal grass and windswept pines at left and a line of slate cliffs curving away across calm blue water on the right. Sparse warm apricot light along the horizon beneath deep blue-green cloud layers, mist in the distance. Clean, natural film photography, excellent tonal separation, no people or identifying landmark. The central upper two thirds have quiet tonal detail and remain dark enough for white typography added by the website. Refined Pacific Northwest color palette, slightly grainy. No text, no border, no logos, no watermarks.
- 开篇 · Use case: photorealistic-natural. Original 3:2 editorial photograph for a personal blog article about starting a Markdown notebook. A navy linen-bound blank notebook, a graphite pencil, and a simple glass of water on a pale oak writing desk by a window in late afternoon. Close, slightly overhead composition. Long soft shadows, muted cool blue with light honey, natural paper grain, quietly organized, understated contemporary analogue photography. No writing, people, logos, border or watermark.
