import { baseURL } from "@/resources";
import { Meta } from "@once-ui-system/core";
import AboutView from "@/views/AboutView";
import { generateOGUrl } from "@/utils/generateOGUrl";
import { i18nContent } from "@/resources/content-i18n";
import { localeAlternates, localizedPath, requestLocale } from "@/utils/localeServer";

export async function generateMetadata() {
  const locale = await requestLocale();
  const { about } = i18nContent[locale];
  const path = localizedPath(about.path, locale);
  return {
    ...Meta.generate({
    title: about.seoTitle,
    description: about.description,
    path,
    baseURL: baseURL,
    image: generateOGUrl({
      baseURL,
      title: about.title,
      description: about.description,
      type: "page",
    }),
    }),
    alternates: localeAlternates(about.path),
  };
}

export default async function About() {
  const locale = await requestLocale();
  return <AboutView content={i18nContent[locale]} locale={locale} />;
}
