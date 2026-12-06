---
title: 给想写的事留个地方
published: 2026-12-06
description: 这个博客会写些什么，以及如何用Markdown发下一篇。
image: /media/notebook.webp
category: 站务
tags: [博客, Markdown]
draft: false
comment: false
---

一个值得留下的笔记，通常从一个问题开始。解决问题之后，记下当时的条件、试过的办法和最后的判断。过一阵再翻开，仍然能知道结论从哪里来。这是设立这个博客的起点。

## 这里会写些什么

技术笔记用来整理可以复查的做法，阅读札记留给值得重读的段落，随笔用来收纳暂时还没有结论的想法。文章会随写作陆续增加，在首页可以看到最新一篇，在归档里可以按日期回看。

## 下一篇怎么写

在项目根目录执行下面这条命令，生成一份新的Markdown文件。

```sh
pnpm new-post next-note
```

打开 `src/content/posts/next-note.md`，填写标题、发布日期、摘要和分类，再在配置区下方写正文。写作时可以保留 `draft: true`，准备公开时改为 `draft: false`。如果不需要封面，留空 `image` 即可。

在本地运行 `pnpm dev` 检查页面。接入GitHub Pages后，将已经准备公开的改动推送到 `main` 分支，网站会自动构建并更新。
