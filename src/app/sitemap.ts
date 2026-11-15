import { getPosts } from "@/utils/utils";
import { baseURL, routes as routesConfig } from "@/resources";
import { ARTWORKS } from "@/resources/artworks";
import { locales, localizePath } from "@/utils/locale";

export default async function sitemap() {
  const blogs = getPosts(["src", "app", "blog", "posts"]).flatMap((post) =>
    locales.map((locale) => ({
      url: `${baseURL}${localizePath(`/blog/${post.slug}`, locale)}`,
      lastModified: post.metadata.publishedAt,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  );

  const works = getPosts(["src", "app", "work", "projects"]).flatMap((post) =>
    locales.map((locale) => ({
      url: `${baseURL}${localizePath(`/work/${post.slug}`, locale)}`,
      lastModified: post.metadata.publishedAt,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  );

  const priorityMap: Record<string, number> = {
    "/": 1.0,
    "/about": 0.9,
    "/work": 0.8,
    "/blog": 0.8,
    "/gallery": 0.5,
  };

  const activeRoutes = Object.keys(routesConfig).filter(
    (route) =>
      routesConfig[route as keyof typeof routesConfig] &&
      !route.startsWith("/admin"),
  );

  const routes = activeRoutes.flatMap((route) =>
    locales.map((locale) => ({
      url: `${baseURL}${localizePath(route, locale)}`,
      changeFrequency: (route === "/" ? "daily" : "weekly") as "daily" | "weekly",
      priority: priorityMap[route] ?? 0.6,
    })),
  );

  const institutionalRoutes = ["/editorial", "/privacy"];
  const institutionalPages = institutionalRoutes.flatMap((route) =>
    locales.map((locale) => ({
      url: `${baseURL}${localizePath(route, locale)}`,
      changeFrequency: "monthly" as const,
      priority: route === "/editorial" ? 0.5 : 0.3,
    })),
  );

  const artworks = ARTWORKS.flatMap((artwork) =>
    locales.map((locale) => ({
      url: `${baseURL}${localizePath(`/gallery/${artwork.slug}`, locale)}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  );

  return [...routes, ...institutionalPages, ...artworks, ...blogs, ...works];
}
