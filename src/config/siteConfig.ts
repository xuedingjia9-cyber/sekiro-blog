import type { SiteConfig } from "@/types/siteConfig";
import { resolvePageToggles } from "../utils/page-toggle-utils";

const SITE_NAME = "Sekiro的博客";
const siteOrigin = import.meta.env?.PUBLIC_BLOG_ORIGIN
  || (typeof process !== "undefined" ? process.env.PUBLIC_BLOG_ORIGIN : undefined)
  || "http://127.0.0.1:4321";

export const siteConfig: SiteConfig = {
  title: SITE_NAME,
  subtitle: "技术笔记与随笔",
  site_url: siteOrigin,
  description: "Sekiro的个人博客，收录技术笔记、阅读札记和日常随笔。",
  keywords: ["Sekiro", "博客", "技术笔记", "阅读", "随笔"],
  themeColor: { hue: 214, defaultMode: "light" },
  pageWidth: 74,
  card: { border: true, followTheme: false },
  favicon: [{ src: "/media/mark.png", sizes: "32x32" }],
  navbar: {
    logo: { type: "image", value: "/media/mark.png", alt: "" },
    title: SITE_NAME,
    widthFull: false,
    menuAlign: "center",
    followTheme: false,
    navbarMode: "fixed",
  },
  siteStartDate: "2026-12-06",
  timezone: "Asia/Shanghai",
  categoryBar: false,
  categoryStyle: "pill",
  tagStyle: "pill",
  foldArticle: false,
  postListLayout: {
    defaultMode: "list",
    mobileDefaultMode: "grid",
    coverPosition: "right",
    descriptionLines: 3,
    showStatsIcons: false,
    tagsPosition: "bottom",
    tagsBottomStyle: "chip",
    meta: { showPublished: true, showCategory: true, showTags: false, tagCount: 3, showWords: false, showReadingTime: false },
    stats: { showPublished: false, showWords: false, showReadingTime: false },
    grid: { masonry: false, columnWidth: 300, coverFullWidth: true },
  },
  pagination: { postsPerPage: 8 },
  post: {
    rehypeCallouts: { theme: "github", enablePythonMarkdownAdmonitions: false },
    showLastModified: false,
    outdatedThreshold: 30,
    share: false,
    postNavigation: true,
    relatedPosts: false,
    randomPosts: false,
    generateOgImages: false,
    immersiveReading: { enable: false, defaultOn: false, tocEnabled: false, tocPosition: "left" },
  },
  imageOptimization: { formats: "webp", quality: 83, noReferrerDomains: [] },
  feed: { contentMode: "summary" },
  lang: "zh_CN",
  pages: resolvePageToggles({
    friends: true,
    guestbook: false,
    dynamic: false,
    projects: false,
    gallery: false,
    booknav: false,
    bilibili: false,
    bangumi: false,
    vndb: false,
    mal: false,
    sponsor: false,
  }),
};
