import { describe, expect, it } from "vitest";
import { resolveLocaleRoute } from "../src/utils/localeRoute";

describe("critical locale routes", () => {
  it("rewrites the Portuguese blog route", () => {
    expect(resolveLocaleRoute("/pt/blog")).toEqual({
      locale: "pt",
      destination: "/blog",
    });
  });

  it("rewrites Portuguese artwork routes", () => {
    expect(resolveLocaleRoute("/pt/gallery/caos-gentil")).toEqual({
      locale: "pt",
      destination: "/gallery/caos-gentil",
    });
  });

  it("keeps default routes unprefixed", () => {
    expect(resolveLocaleRoute("/work")).toEqual({
      locale: null,
      destination: "/work",
    });
  });

  it("maps the English locale root to the application root", () => {
    expect(resolveLocaleRoute("/en")).toEqual({
      locale: "en",
      destination: "/",
    });
  });
});
