import type { ProfileConfig } from "../types/profileConfig";

export const profileConfig: ProfileConfig = {
  avatar: "/media/avatar.png",
  name: "Sekiro",
  bio: "记录学到的方法和值得回看的文字。",
  links: [
    { name: "RSS订阅", icon: "material-symbols:rss-feed-rounded", url: "/rss.xml", showName: true },
  ],
};
