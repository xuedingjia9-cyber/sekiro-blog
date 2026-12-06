import { type NavBarConfig, type NavBarSearchConfig, NavBarSearchMethod } from "../types/navBarConfig";

export const navBarConfig: NavBarConfig = {
  links: [
    { name: "首页", url: "/", icon: "material-symbols:home-outline-rounded" },
    { name: "归档", url: "/archive/", icon: "material-symbols:archive-outline-rounded" },
    { name: "关于", url: "/about/", icon: "material-symbols:person-outline-rounded" },
    { name: "友链", url: "/friends/", icon: "material-symbols:link-rounded" },
  ],
};

export const navBarSearchConfig: NavBarSearchConfig = {
  method: NavBarSearchMethod.PageFind,
};
