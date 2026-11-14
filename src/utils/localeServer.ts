import { headers } from "next/headers";
import type { Metadata } from "next";
import { Locale } from "@/utils/locale";

export async function requestLocale(): Promise<Locale> {
  return (await headers()).get("x-portfolio-locale") === "pt" ? "pt" : "en";
}

export async function requestNonce(): Promise<string | undefined> {
  return (await headers()).get("x-nonce") ?? undefined;
}

export function localizedPath(path: string, locale: Locale) {
  return locale === "pt" ? `/pt${path === "/" ? "" : path}` : path;
}

export function localeAlternates(path: string): Metadata["alternates"] {
  return {
    canonical: path,
    languages: {
      "en-US": path,
      "pt-BR": `/pt${path === "/" ? "" : path}`,
      "x-default": path,
    },
  };
}
