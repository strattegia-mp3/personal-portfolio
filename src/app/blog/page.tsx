import { getPosts, toPostListItems } from "@/utils/utils";
import { baseURL } from "@/resources";
import { i18nContent } from "@/resources/content-i18n";
import { localeAlternates, localizedPath, requestLocale } from "@/utils/localeServer";
import { Meta } from "@once-ui-system/core";
import BlogView from "@/views/BlogView";
import { generateOGUrl } from "@/utils/generateOGUrl";

export async function generateMetadata() {
  const locale = await requestLocale();
  const { blog } = i18nContent[locale];
  const path = localizedPath(blog.path, locale);
  return {
    ...Meta.generate({
    title: blog.seoTitle,
    description: blog.description,
    baseURL: baseURL,
    path,
    image: generateOGUrl({
      baseURL,
      title: blog.title,
      description: blog.description,
      type: "page",
    }),
    }),
    alternates: localeAlternates(blog.path),
  };
}

export default async function BlogPage() {
  const locale = await requestLocale();
  const blogPosts = getPosts(["src", "app", "blog", "posts"]);
  return (
    <BlogView
      posts={toPostListItems(blogPosts)}
      content={i18nContent[locale]}
      locale={locale}
    />
  );
}
