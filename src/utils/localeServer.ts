import { headers } from "next/headers";
import type { Metadata } from "next";
import { Locale } from "@/utils/locale";

export async function requestLocale(): Promise<Locale> {
  return "en";
}

export async function requestNonce(): Promise<string | undefined> {
  return (await headers()).get("x-nonce") ?? undefined;
}

export function localizedPath(path: string, locale: Locale) {
  void locale;
  return path;
}

export function localeAlternates(path: string): Metadata["alternates"] {
  return {
    canonical: path,
  };
}
