import { getPosts, toPostListItems, toProjectListItems } from "@/utils/utils";
import HomeView from "@/views/HomeView";
import { baseURL, person, about } from "@/resources";
import { i18nContent } from "@/resources/content-i18n";
import { localeAlternates, localizedPath, requestLocale } from "@/utils/localeServer";
import { Meta, Schema } from "@once-ui-system/core";
import { generateOGUrl } from "@/utils/generateOGUrl";

export async function generateMetadata() {
  const locale = await requestLocale();
  const { home } = i18nContent[locale];
  return {
    ...Meta.generate({
      title: home.seoTitle,
      description: home.description,
      baseURL,
      path: localizedPath(home.path, locale),
      image: generateOGUrl({
        baseURL,
        title: home.title,
        description: home.description,
        type: "page",
      }),
    }),
    alternates: localeAlternates(home.path),
  };
}

export default async function Home() {
  const locale = await requestLocale();
  const { home } = i18nContent[locale];
  const rawProjectPosts = getPosts(["src", "app", "work", "projects"]);
  const rawBlogPosts = getPosts(["src", "app", "blog", "posts"]);

  const sortedProjects = rawProjectPosts.sort(
    (a, b) =>
      new Date(b.metadata.publishedAt).getTime() -
      new Date(a.metadata.publishedAt).getTime(),
  );

  const sortedBlogPosts = rawBlogPosts.sort(
    (a, b) =>
      new Date(b.metadata.publishedAt).getTime() -
      new Date(a.metadata.publishedAt).getTime(),
  );

  const ogImage = generateOGUrl({
    baseURL,
    title: home.title,
    description: home.description,
    type: "page",
  });

  const jsonLd = {
    as: "webPage" as const,
    baseURL: baseURL,
    path: localizedPath(home.path, locale),
    title: home.title,
    description: home.description,
    image: ogImage,
    author: {
      name: person.name,
      url: `${baseURL}${localizedPath(about.path, locale)}`,
      image: `${baseURL}${person.avatar}`,
    },
  };

  return (
    <>
      <Schema {...jsonLd} />
      <HomeView
        blogPosts={toPostListItems(sortedBlogPosts)}
        projectPosts={toProjectListItems(sortedProjects)}
        content={i18nContent[locale]}
        locale={locale}
      />
    </>
  );
}
