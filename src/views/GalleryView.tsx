import { Media, MasonryGrid, RevealFx, Schema } from "@once-ui-system/core";
import { baseURL } from "@/resources";
import { DynamicTabTitle } from "@/components/i18n/DynamicTabTitle";
import type { ContentTranslation } from "@/resources/content-i18n";

const OG_IMAGE = "/images/og/about.webp";

interface GalleryImage {
  src: string;
  alt: string;
  orientation: "horizontal" | "vertical" | "square" | string;
}

export default function GalleryView({
  content,
}: {
  content: ContentTranslation;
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
        path={gallery.path}
        image={OG_IMAGE}
        author={{
          name: person.name,
          url: `${baseURL}${gallery.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />

      <MasonryGrid columns={3} m={{ columns: 2 }} s={{ columns: 1 }}>
        {gallery.images.map((image: GalleryImage, index: number) => {
          let ratio = "3 / 4";
          if (image.orientation === "horizontal") ratio = "4 / 3";
          if (image.orientation === "square") ratio = "1 / 1";

          const cascadeDelay = 0.5 + (index % 3) * 0.1;

          return (
            <RevealFx
              key={index}
              translateY="16"
              delay={cascadeDelay}
            >
              <Media
                enlarge
                // Only the first visible image competes for the initial viewport.
                // The remaining images keep native lazy loading to protect the LCP.
                priority={index === 0}
                sizes="(max-width: 560px) 100vw, (max-width: 1024px) 50vw, 33vw"
                radius="l"
                aspectRatio={ratio}
                src={image.src}
                alt={image.alt}
              />
            </RevealFx>
          );
        })}
      </MasonryGrid>
    </>
  );
}
