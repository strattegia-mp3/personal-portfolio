export function resolveLocaleRoute(pathname: string) {
  const match = pathname.match(/^\/(en|pt)(?:\/|$)/);
  if (!match) return { locale: null, destination: pathname || "/" };
  return {
    locale: match[1] as "pt" | "en",
    destination: pathname.replace(/^\/(en|pt)/, "") || "/",
  };
}
