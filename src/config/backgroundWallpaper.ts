import type { BackgroundWallpaperConfig } from "@/types/backgroundWallpaper";

export const backgroundWallpaper: BackgroundWallpaperConfig = {
  mode: "banner",
  playerEnable: false,
  src: {
    desktop: "/media/coast.webp",
    mobile: "/media/coast-mobile.webp",
  },
  common: {
    dimOpacity: 0.31,
    homeText: {
      enable: true,
      title: "把想法写下来",
      titleSize: "4.1rem",
      subtitle: "技术笔记、阅读札记和日常随笔",
      subtitleSize: "1.12rem",
      linksEnable: false,
    },
    carousel: { enable: false },
    waves: { enable: false },
    gradient: { enable: false },
  },
  banner: {
    position: "center 55%",
    postInfo: { mode: "meta" },
    navbar: { transparentMode: "semi", blur: 12 },
  },
};
