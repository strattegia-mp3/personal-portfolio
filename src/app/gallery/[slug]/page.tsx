import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  Column,
  Heading,
  Line,
  Media,
  Meta,
  Row,
  Schema,
  SmartLink,
  Text,
} from "@once-ui-system/core";
import { baseURL, person } from "@/resources";
import { ARTWORKS, getArtworkBySlug } from "@/resources/artworks";
import { localeAlternates, localizedPath, requestLocale } from "@/utils/localeServer";

type ArtworkParams = Promise<{ slug: string | string[] }>;

const labels = {
  pt: {
    back: "Voltar para a galeria",
    context: "Sobre a obra",
    previous: "Obra anterior",
    next: "Próxima obra",
    gallery: "Galeria",
  },
  en: {
    back: "Back to gallery",
    context: "About the work",
    previous: "Previous work",
    next: "Next work",
    gallery: "Gallery",
  },
} as const;

function getSlug(params: Awaited<ArtworkParams>) {
  return Array.isArray(params.slug) ? params.slug.join("/") : params.slug;
}

export function generateStaticParams() {
  return ARTWORKS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: ArtworkParams;
}): Promise<Metadata> {
  const artwork = getArtworkBySlug(getSlug(await params));
  if (!artwork) return {};

  const locale = await requestLocale();
  const copy = artwork[locale];
  const path = `/gallery/${artwork.slug}`;

  return {
    ...Meta.generate({
      title: copy.title,
      description: copy.description,
      baseURL,
      path: localizedPath(path, locale),
      image: artwork.src,
    }),
    alternates: localeAlternates(path),
  };
}

export default async function ArtworkPage({ params }: { params: ArtworkParams }) {
  const artwork = getArtworkBySlug(getSlug(await params));
  if (!artwork) notFound();

  const locale = await requestLocale();
  const copy = artwork[locale];
  const text = labels[locale];
  const index = ARTWORKS.findIndex(({ slug }) => slug === artwork.slug);
  const previous = ARTWORKS[index - 1];
  const next = ARTWORKS[index + 1];
  const galleryPath = localizedPath("/gallery", locale);
  const artworkPath = `/gallery/${artwork.slug}`;

  return (
    <Column as="article" maxWidth="m" gap="xl" paddingY="24">
      <Schema
        as="webPage"
        baseURL={baseURL}
        path={localizedPath(artworkPath, locale)}
        title={copy.title}
        description={copy.description}
        image={artwork.src}
        author={{
          name: person.name,
          url: `${baseURL}/about`,
          image: `${baseURL}${person.avatar}`,
        }}
      />

      <Column maxWidth="s" gap="16">
        <SmartLink href={galleryPath} prefixIcon="chevronLeft">
          {text.back}
        </SmartLink>
        <Heading as="h1" variant="display-strong-l">
          {copy.title}
        </Heading>
        <Text variant="heading-default-m" onBackground="neutral-weak">
          {copy.description}
        </Text>
      </Column>

      <Media
        priority
        radius="l"
        aspectRatio={artwork.orientation === "square" ? "1 / 1" : "3 / 4"}
        src={artwork.src}
        alt={copy.alt}
        sizes="(max-width: 768px) 100vw, 720px"
      />

      <Column maxWidth="s" gap="m">
        <Text variant="label-default-s" onBackground="brand-weak">
          {text.context}
        </Text>
        <Text variant="body-default-l" onBackground="neutral-weak">
          {copy.reflection}
        </Text>
      </Column>

      <Line />
      <Row fillWidth horizontal="between" vertical="center" gap="16" s={{ direction: "column" }}>
        {previous ? (
          <SmartLink href={localizedPath(`/gallery/${previous.slug}`, locale)} prefixIcon="chevronLeft">
            {text.previous}
          </SmartLink>
        ) : (
          <span />
        )}
        <SmartLink href={galleryPath}>{text.gallery}</SmartLink>
        {next ? (
          <SmartLink href={localizedPath(`/gallery/${next.slug}`, locale)} suffixIcon="chevronRight">
            {text.next}
          </SmartLink>
        ) : (
          <span />
        )}
      </Row>
    </Column>
  );
}
