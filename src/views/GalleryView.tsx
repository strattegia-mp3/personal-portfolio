"use client";

import { RevealFx, Schema } from "@once-ui-system/core";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { baseURL } from "@/resources";
import { DynamicTabTitle } from "@/components/i18n/DynamicTabTitle";
import { getArtworkBySource } from "@/resources/artworks";
import { useLanguage } from "@/components/LanguageContext";
import styles from "./GalleryView.module.scss";

const OG_IMAGE = "/images/og/about.webp";

interface GalleryImage {
  src: string;
  alt: string;
  orientation: "horizontal" | "vertical" | "square" | string;
}

export default function GalleryView() {
  const { content, currentLanguage } = useLanguage();
  const { gallery, person } = content;
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const selectedImage =
    selectedIndex === null ? null : (gallery.images[selectedIndex] as GalleryImage);
  const selectedArtwork = selectedImage
    ? getArtworkBySource(selectedImage.src)
    : undefined;
  const selectedCopy = selectedArtwork?.[currentLanguage];

  const labels = {
    pt: {
      open: "Ampliar imagem",
      close: "Fechar visualização",
      details: "Sobre a obra",
      fallbackDescription: "Imagem da galeria de Victor Rocha.",
    },
    en: {
      open: "Expand image",
      close: "Close viewer",
      details: "About this work",
      fallbackDescription: "Image from Victor Rocha's gallery.",
    },
  }[currentLanguage];

  useEffect(() => {
    if (selectedIndex === null) return;

    const originalOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedIndex(null);
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = originalOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedIndex]);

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

      <div className={styles.galleryGrid}>
        {gallery.images.map((image: GalleryImage, index: number) => {
          const cascadeDelay = 0.5 + (index % 3) * 0.1;
          const artwork = getArtworkBySource(image.src);

          const sizeClass =
            image.orientation === "horizontal"
              ? styles.horizontalItem
              : image.orientation === "square"
                ? styles.squareItem
                : styles.verticalItem;

          return (
            <div
              key={index}
              className={`${styles.gridItem} ${sizeClass}`}
            >
              <RevealFx translateY="16" delay={cascadeDelay}>
              <button
                type="button"
                className={styles.artworkTrigger}
                onClick={() => setSelectedIndex(index)}
                aria-label={
                  artwork
                    ? `${labels.open}: ${artwork[currentLanguage].title}`
                    : `${labels.open}: ${image.alt}`
                }
              >
                <span className={styles.thumbnailFrame}>
                  <Image
                    src={image.src}
                    alt={artwork ? artwork[currentLanguage].alt : image.alt}
                    fill
                    priority={index === 0}
                    sizes="(max-width: 560px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className={styles.thumbnailImage}
                  />
                </span>
                <span className={styles.imageOverlay} aria-hidden="true">
                  <span>{labels.open}</span>
                </span>
              </button>
              </RevealFx>
            </div>
          );
        })}
      </div>

      {selectedImage && (
        <div
          className={styles.lightboxOverlay}
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedIndex(null);
          }}
        >
          <section
            className={styles.lightboxContent}
            role="dialog"
            aria-modal="true"
            aria-labelledby="gallery-lightbox-title"
            aria-describedby="gallery-lightbox-description"
          >
            <button
              ref={closeButtonRef}
              type="button"
              className={styles.lightboxClose}
              onClick={() => setSelectedIndex(null)}
              aria-label={labels.close}
            >
              <span aria-hidden="true">×</span>
            </button>
            <div className={styles.lightboxImageFrame}>
              <Image
                src={selectedImage.src}
                alt={selectedCopy?.alt ?? selectedImage.alt}
                fill
                unoptimized
                sizes="100vw"
                className={styles.lightboxImage}
              />
            </div>
            <div className={styles.lightboxCaption}>
              <span className={styles.lightboxEyebrow}>{labels.details}</span>
              <h2 id="gallery-lightbox-title">
                {selectedCopy?.title ?? selectedImage.alt}
              </h2>
              <p id="gallery-lightbox-description">
                {selectedCopy?.description ?? labels.fallbackDescription}
              </p>
            </div>
          </section>
        </div>
      )}
    </>
  );
}
