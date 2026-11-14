export const locales = ["en", "pt"] as const;
export type Locale = (typeof locales)[number];

export function localeFromPathname(pathname: string): Locale {
  const firstSegment = pathname.split("/")[1];
  return firstSegment === "pt" ? "pt" : "en";
}

export function localizePath(pathname: string, locale: Locale) {
  const withoutLocale = pathname.replace(/^\/(en|pt)(?=\/|$)/, "") || "/";
  return locale === "en" ? withoutLocale : `/pt${withoutLocale === "/" ? "" : withoutLocale}`;
}
