export const locales = ["en", "pt"] as const;
export type Locale = (typeof locales)[number];

export function localizePath(pathname: string, locale: Locale) {
  void locale;
  return pathname;
}
