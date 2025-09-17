import {
  type RouteConfig,
  route,
  index,
  layout,
  prefix,
} from "@react-router/dev/routes";
export default [
  layout("layouts/main.tsx", [
    index("routes/home.tsx"),
    route("shop", "routes/shop.tsx"),
    route("post/:slug", "./post.tsx"),
  ]),
] satisfies RouteConfig;
