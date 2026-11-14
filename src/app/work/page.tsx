import { getPosts, toProjectListItems } from "@/utils/utils";
import { baseURL } from "@/resources";
import { Meta } from "@once-ui-system/core";
import WorkView from "@/views/WorkView";
import { generateOGUrl } from "@/utils/generateOGUrl";
import { i18nContent } from "@/resources/content-i18n";
import { localeAlternates, localizedPath, requestLocale } from "@/utils/localeServer";

export async function generateMetadata() {
  const locale = await requestLocale();
  const { work } = i18nContent[locale];
  const path = localizedPath(work.path, locale);
  return {
    ...Meta.generate({
    title: work.seoTitle,
    description: work.description,
    baseURL: baseURL,
    path,
    image: generateOGUrl({
      baseURL,
      title: work.title,
      description: work.description,
      type: "page",
    }),
    }),
    alternates: localeAlternates(work.path),
  };
}

export default async function WorkPage() {
  const locale = await requestLocale();
  const projectPosts = getPosts(["src", "app", "work", "projects"]);
  return (
    <WorkView
      posts={toProjectListItems(projectPosts)}
      content={i18nContent[locale]}
    />
  );
}
