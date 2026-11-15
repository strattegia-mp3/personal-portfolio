import { Media, MasonryGrid, RevealFx, Schema, SmartLink } from "@once-ui-system/core";
import { baseURL } from "@/resources";
import { DynamicTabTitle } from "@/components/i18n/DynamicTabTitle";
import type { ContentTranslation } from "@/resources/content-i18n";
import { getArtworkBySource } from "@/resources/artworks";
import { localizedPath } from "@/utils/localeServer";
import type { Locale } from "@/utils/locale";
import styles from "./GalleryView.module.scss";

const OG_IMAGE = "/images/og/about.webp";

interface GalleryImage {
  src: string;
  alt: string;
  orientation: "horizontal" | "vertical" | "square" | string;
}

export default function GalleryView({
  content,
  locale,
}: {
  content: ContentTranslation;
  locale: Locale;
}) {
  const { gallery, person } = content;

  return (
    <>
      <DynamicTabTitle
        titlePt="Galeria | Victor Rocha"
        titleEn="Gallery | Victor Rocha"
        fallback="Victor Rocha"
      />
      <Schema
        as="webPage"
        baseURL={baseURL}
        title={gallery.title}
        description={gallery.description}
        path={localizedPath(gallery.path, locale)}
        image={OG_IMAGE}
        author={{
          name: person.name,
          url: `${baseURL}${localizedPath(gallery.path, locale)}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />

      <MasonryGrid columns={3} m={{ columns: 2 }} s={{ columns: 1 }}>
        {gallery.images.map((image: GalleryImage, index: number) => {
          let ratio = "3 / 4";
          if (image.orientation === "horizontal") ratio = "4 / 3";
          if (image.orientation === "square") ratio = "1 / 1";

          const cascadeDelay = 0.5 + (index % 3) * 0.1;
          const artwork = getArtworkBySource(image.src);

          const media = (
            <Media
              enlarge={!artwork}
              // Only the first visible image competes for the initial viewport.
              // The remaining images keep native lazy loading to protect the LCP.
              priority={index === 0}
              sizes="(max-width: 560px) 100vw, (max-width: 1024px) 50vw, 33vw"
              radius="l"
              aspectRatio={ratio}
              src={image.src}
              alt={artwork ? artwork[locale].alt : image.alt}
            />
          );

          return (
            <RevealFx
              key={index}
              translateY="16"
              delay={cascadeDelay}
            >
              {artwork ? (
                <SmartLink
                  unstyled
                  className={styles.artworkLink}
                  href={localizedPath(`/gallery/${artwork.slug}`, locale)}
                  aria-label={artwork[locale].title}
                >
                  {media}
                </SmartLink>
              ) : (
                media
              )}
            </RevealFx>
          );
        })}
      </MasonryGrid>
    </>
  );
}
