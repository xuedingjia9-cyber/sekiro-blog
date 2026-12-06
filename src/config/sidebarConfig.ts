import type { SidebarLayoutConfig } from "../types/sidebarConfig";

export const sidebarLayoutConfig: SidebarLayoutConfig = {
  enable: true,
  position: "left",
  tabletSidebar: "left",
  hideSidebarOnPostPage: false,
  noSidebarContentWidth: 1,
  leftComponents: [
    { type: "profile", enable: true, position: "top", showOnPostPage: false },
    { type: "categories", enable: true, position: "top", showOnPostPage: false },
    { type: "tags", enable: true, position: "top", showOnPostPage: false },
    { type: "sidebarToc", enable: true, position: "sticky", showOnPostPage: true, hideOnNonPostPage: true },
  ],
  rightComponents: [],
  mobileBottomComponents: [],
};
