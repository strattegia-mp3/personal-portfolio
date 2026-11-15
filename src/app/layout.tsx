import "@once-ui-system/core/css/styles.css";
import "@once-ui-system/core/css/tokens.css";
import "./globals.css";
import classNames from "classnames";
import {
  Background,
  Column,
  Flex,
  Meta,
  opacity,
  SpacingToken,
} from "@once-ui-system/core";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { GoogleAnalytics } from "@next/third-parties/google";
import Script from "next/script";
import { Footer, Header, Providers } from "@/components";
import { LanguageProvider } from "@/components/LanguageContext";
import { ClientOnlyWidgets } from "@/components/client/ClientOnlyWidgets";
import type { SearchEntry } from "@/components/search/types";
import { baseURL, effects, fonts, style, dataStyle, home } from "@/resources";
import { i18nContent } from "@/resources/content-i18n";
import { getPosts, type MdxPost } from "@/utils/utils";
import { requestLocale, requestNonce } from "@/utils/localeServer";
import { Viewport } from "next";

const OG_IMAGE = "/images/og/about.webp";

function toSearchEntries(posts: readonly MdxPost[]): SearchEntry[] {
  return posts.map(({ slug, metadata }) => ({
    slug,
    metadata: {
      title: metadata.title,
      title_pt: metadata.title_pt,
      title_en: metadata.title_en,
      summary: metadata.summary,
      summary_pt: metadata.summary_pt,
      summary_en: metadata.summary_en,
      tag: metadata.tag,
      tag_pt: metadata.tag_pt,
      tag_en: metadata.tag_en,
      draft: metadata.draft,
    },
  }));
}

const themeScript = `
  (function() {
    try {
      const root = document.documentElement;
      const config = ${JSON.stringify({
        brand: style.brand,
        accent: style.accent,
        neutral: style.neutral,
        solid: style.solid,
        "solid-style": style.solidStyle,
        border: style.border,
        surface: style.surface,
        transition: style.transition,
        scaling: style.scaling,
        "viz-style": dataStyle.variant,
      })};
      Object.entries(config).forEach(([key, value]) => {
        root.setAttribute('data-' + key, value);
      });
      const resolveTheme = (themeValue) => {
        if (!themeValue || themeValue === 'system') {
          return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
        }
        return themeValue;
      };
      const savedTheme = localStorage.getItem('data-theme');
      const resolvedTheme = resolveTheme(savedTheme);
      root.setAttribute('data-theme', resolvedTheme);
      const styleKeys = Object.keys(config);
      styleKeys.forEach(key => {
        const value = localStorage.getItem('data-' + key);
        if (value) root.setAttribute('data-' + key, value);
      });
    } catch (e) {
      console.error('Failed to initialize theme:', e);
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  })();
`;

export const viewport: Viewport = {
  themeColor: "#7c3aed",
};

export async function generateMetadata() {
  const baseMeta = Meta.generate({
    title: home.seoTitle,
    description: home.description,
    baseURL: baseURL,
    path: home.path,
    image: OG_IMAGE,
  });

  return {
    ...baseMeta,
    manifest: "/site.webmanifest",
    verification: {
      google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    },
    icons: {
      icon: [
        { url: "/favicon.ico" },
        { url: "/images/icons/favicon.svg", type: "image/svg+xml" },
        {
          url: "/images/icons/favicon-96x96.png",
          sizes: "96x96",
          type: "image/png",
        },
      ],
      apple: [{ url: "/images/icons/apple-touch-icon.png", sizes: "180x180" }],
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [locale, nonce] = await Promise.all([requestLocale(), requestNonce()]);
  return (
    <Flex
      suppressHydrationWarning
      as="html"
      lang={locale === "pt" ? "pt-BR" : "en-US"}
      fillWidth
      className={classNames(
        fonts.heading.variable,
        fonts.body.variable,
        fonts.label.variable,
        fonts.code.variable,
      )}
    >
      <head>
        <script
          id="theme-init"
          nonce={nonce}
          dangerouslySetInnerHTML={{ __html: themeScript }}
        />
        {/* RSS feeds */}
        <link
          rel="alternate"
          type="application/rss+xml"
          title="Victor Rocha – Blog (EN)"
          href="/api/rss"
        />
        <link
          rel="alternate"
          type="application/rss+xml"
          title="Victor Rocha – Blog (PT)"
          href="/api/rss?lang=pt"
        />
      </head>
      <Providers>
        <LanguageProvider initialLanguage={locale} content={i18nContent[locale]}>
          <Column
            as="body"
            background="page"
            fillWidth
            style={{ minHeight: "100vh" }}
            margin="0"
            padding="0"
            horizontal="center"
          >
            <Flex
              aria-hidden="true"
              position="fixed"
              top="0"
              left="0"
              right="0"
              bottom="0"
              zIndex={0}
              pointerEvents="none"
            >
              <Background
                mask={{
                  x: effects.mask.x,
                  y: effects.mask.y,
                  radius: effects.mask.radius,
                  cursor: effects.mask.cursor,
                }}
                gradient={{
                  display: effects.gradient.display,
                  opacity: effects.gradient.opacity as opacity,
                  x: effects.gradient.x,
                  y: effects.gradient.y,
                  width: effects.gradient.width,
                  height: effects.gradient.height,
                  tilt: effects.gradient.tilt,
                  colorStart: effects.gradient.colorStart,
                  colorEnd: effects.gradient.colorEnd,
                }}
                dots={{
                  display: effects.dots.display,
                  opacity: effects.dots.opacity as opacity,
                  size: effects.dots.size as SpacingToken,
                  color: effects.dots.color,
                }}
                grid={{
                  display: effects.grid.display,
                  opacity: effects.grid.opacity as opacity,
                  color: effects.grid.color,
                  width: effects.grid.width,
                  height: effects.grid.height,
                }}
                lines={{
                  display: effects.lines.display,
                  opacity: effects.lines.opacity as opacity,
                  size: effects.lines.size as SpacingToken,
                  thickness: effects.lines.thickness,
                  angle: effects.lines.angle,
                  color: effects.lines.color,
                }}
              />
            </Flex>
            <Flex fillWidth minHeight="16" s={{ hide: true }} />
            <Header />
            <Flex zIndex={0} fillWidth padding="l" horizontal="center" flex={1}>
              <Flex horizontal="center" fillWidth minHeight="0">
                {children}
              </Flex>
            </Flex>
            <Footer />
            <ClientOnlyWidgets
              posts={toSearchEntries(
                getPosts(["src", "app", "blog", "posts"]),
              )}
              projects={toSearchEntries(
                getPosts(["src", "app", "work", "projects"]),
              )}
            />
            {process.env.NODE_ENV === "production" && (
              <>
                <Analytics />
                <SpeedInsights />
                {process.env.NEXT_PUBLIC_GA_ID && (
                  <GoogleAnalytics
                    gaId={process.env.NEXT_PUBLIC_GA_ID}
                    nonce={nonce}
                  />
                )}
                {process.env.NEXT_PUBLIC_ADSENSE_CLIENT && (
                  <Script
                    src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${process.env.NEXT_PUBLIC_ADSENSE_CLIENT}`}
                    strategy="afterInteractive"
                    crossOrigin="anonymous"
                    nonce={nonce}
                  />
                )}
              </>
            )}
          </Column>
        </LanguageProvider>
      </Providers>
    </Flex>
  );
}
