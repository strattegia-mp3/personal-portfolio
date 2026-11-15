import GalleryView from "@/views/GalleryView";
import { baseURL } from "@/resources";
import { Meta } from "@once-ui-system/core";
import { generateOGUrl } from "@/utils/generateOGUrl";
import { i18nContent } from "@/resources/content-i18n";
import { localeAlternates, localizedPath, requestLocale } from "@/utils/localeServer";

export async function generateMetadata() {
  const locale = await requestLocale();
  const { gallery } = i18nContent[locale];
  const path = localizedPath(gallery.path, locale);
  return {
    ...Meta.generate({
    title: gallery.seoTitle,
    description: gallery.description,
    path,
    baseURL: baseURL,
    image: generateOGUrl({
      baseURL,
      title: gallery.title,
      description: gallery.description,
      type: "page",
    }),
    }),
    alternates: localeAlternates(gallery.path),
  };
}

export default async function Gallery() {
  const locale = await requestLocale();
  return <GalleryView content={i18nContent[locale]} locale={locale} />;
}
