import type { FriendLink, FriendsPageConfig } from "../types/friendsConfig";

export const friendsPageConfig: FriendsPageConfig = {
  title: "友链",
  description: "收藏值得回访的站点，也记下博客用到的设计参考。",
  showCustomContent: false,
  showComment: false,
};

export const friendsConfig: FriendLink[] = [
  {
    title: "番茄主理人",
    imgurl: "",
    desc: "本站友链页的卡片布局参考。",
    siteurl: "https://blog.fqzlr.top/friends",
    tags: ["设计参考"],
    weight: 1,
    enabled: true,
  },
];

export function getEnabledFriends(): FriendLink[] {
  return friendsConfig.filter((friend) => friend.enabled).sort((left, right) => right.weight - left.weight);
}
