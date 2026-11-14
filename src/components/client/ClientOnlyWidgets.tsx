"use client";

import ChatWrapper from "@/components/chat/ChatWrapper";
import KonamiWrapper from "@/components/konamiCode/KonamiWrapper";
import { SearchLauncher } from "@/components/search/SearchLauncher";
import type { SearchEntry } from "@/components/search/types";

interface ClientOnlyWidgetsProps {
  posts?: SearchEntry[];
  projects?: SearchEntry[];
}

export function ClientOnlyWidgets({
  posts = [],
  projects = [],
}: ClientOnlyWidgetsProps) {
  return (
    <>
      <KonamiWrapper />
      <ChatWrapper />
      <SearchLauncher posts={posts} projects={projects} />
    </>
  );
}
