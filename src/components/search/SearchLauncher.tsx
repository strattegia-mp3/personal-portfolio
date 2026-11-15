"use client";

import { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import type { SearchEntry } from "./types";

const CommandPaletteWrapper = dynamic(
  () => import("./CommandPaletteWrapper").then((mod) => mod.CommandPaletteWrapper),
  { ssr: false, loading: () => null },
);

interface SearchLauncherProps {
  posts: SearchEntry[];
  projects: SearchEntry[];
}

type ScrollPosition = { x: number; y: number };

/** Loads Fuse.js and the search dialog only after the user asks for search. */
export function SearchLauncher({ posts, projects }: SearchLauncherProps) {
  const [enabled, setEnabled] = useState(false);
  const [openingScrollPosition, setOpeningScrollPosition] =
    useState<ScrollPosition | null>(null);
  const enable = useCallback(() => {
    setOpeningScrollPosition({ x: window.scrollX, y: window.scrollY });
    setEnabled(true);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        enable();
      }
    };

    window.addEventListener("open-search", enable);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("open-search", enable);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [enable]);

  return enabled ? (
    <CommandPaletteWrapper
      posts={posts}
      projects={projects}
      initiallyOpen
      openingScrollPosition={openingScrollPosition ?? undefined}
    />
  ) : null;
}
