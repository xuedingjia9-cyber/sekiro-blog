import { unified } from "@astrojs/markdown-remark";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import svelte from "@astrojs/svelte";
import swup from "@swup/astro";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import expressiveCode from "astro-expressive-code";
import icon from "astro-icon";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeCallouts from "rehype-callouts";
import rehypeSlug from "rehype-slug";
import { expressiveCodeConfig, siteConfig } from "./src/config";
import { remarkExcerpt } from "./src/plugins/remark-excerpt.js";
import { remarkReadingTime } from "./src/plugins/remark-reading-time.mjs";
import rehypeExternalLinks from "./src/plugins/rehype-external-links.mjs";

const basePath = (process.env.BLOG_BASE || "/").replace(/\/+$/, "") || "/";

export default defineConfig({
  site: siteConfig.site_url,
  base: basePath,
  output: "static",
  trailingSlash: "always",
  devToolbar: { enabled: false },
  image: { layout: "none" },
  integrations: [
    swup({
      theme: false,
      animationClass: "transition-swup-",
      containers: ["#banner-overlay-container", "#banner-dim-container", "#swup-container", "#left-sidebar-dynamic", "#right-sidebar-dynamic", "#floating-toc-wrapper"],
      smoothScrolling: false,
      preload: { hover: true, visible: false },
      accessibility: true,
      updateHead: true,
      updateBodyClass: false,
      globalInstance: true,
      animateHistoryBrowsing: false,
    }),
    icon(),
    expressiveCode({
      themes: [expressiveCodeConfig.darkTheme, expressiveCodeConfig.lightTheme],
      useDarkModeMediaQuery: false,
      themeCssSelector: (theme) => "[data-theme='" + theme.name + "']",
      frames: { showCopyToClipboardButton: true },
    }),
    svelte(),
    sitemap(),
    mdx(),
  ],
  markdown: {
    processor: unified({
      remarkPlugins: [remarkReadingTime, remarkExcerpt],
      rehypePlugins: [
        [rehypeCallouts, { theme: siteConfig.post.rehypeCallouts.theme }],
        rehypeSlug,
        [rehypeAutolinkHeadings, { behavior: "append", properties: { className: ["anchor"] } }],
        [rehypeExternalLinks, { siteUrl: siteConfig.site_url }],
      ],
    }),
  },
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: { "@rehype-callouts-theme": "rehype-callouts/theme/" + siteConfig.post.rehypeCallouts.theme },
    },
  },
});
