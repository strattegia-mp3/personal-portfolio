"use client";

import type { SearchEntry } from "./types";
import { useLanguage } from "@/components/LanguageContext";
import { CommandPalette } from "./CommandPalette";

interface CommandPaletteWrapperProps {
  posts: SearchEntry[];
  projects: SearchEntry[];
  initiallyOpen?: boolean;
  openingScrollPosition?: { x: number; y: number };
}

export function CommandPaletteWrapper({
  posts,
  projects,
  initiallyOpen = false,
  openingScrollPosition,
}: CommandPaletteWrapperProps) {
  const { currentLanguage, localePath } = useLanguage();

  const postItems = posts
    .filter((p) => !p.metadata.draft)
    .map((p) => ({
      type: "post" as const,
      slug: p.slug,
      title:
        currentLanguage === "pt"
          ? (p.metadata.title_pt ?? p.metadata.title)
          : (p.metadata.title_en ?? p.metadata.title),
      summary:
        currentLanguage === "pt"
          ? (p.metadata.summary_pt ?? p.metadata.summary)
          : (p.metadata.summary_en ?? p.metadata.summary),
      tag:
        currentLanguage === "pt"
          ? (p.metadata.tag_pt ?? p.metadata.tag)
          : (p.metadata.tag_en ?? p.metadata.tag),
      href: localePath(`/blog/${p.slug}`),
    }));

  const projectItems = projects
    .filter((p) => !p.metadata.draft)
    .map((p) => ({
      type: "project" as const,
      slug: p.slug,
      title:
        currentLanguage === "pt"
          ? (p.metadata.title_pt ?? p.metadata.title)
          : (p.metadata.title_en ?? p.metadata.title),
      summary:
        currentLanguage === "pt"
          ? (p.metadata.summary_pt ?? p.metadata.summary)
          : (p.metadata.summary_en ?? p.metadata.summary),
      tag:
        currentLanguage === "pt"
          ? (p.metadata.tag_pt ?? p.metadata.tag)
          : (p.metadata.tag_en ?? p.metadata.tag),
      href: localePath(`/work/${p.slug}`),
    }));

  return (
    <CommandPalette
      posts={postItems}
      projects={projectItems}
      initiallyOpen={initiallyOpen}
      openingScrollPosition={openingScrollPosition}
    />
  );
}
