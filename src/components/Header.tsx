"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState, useCallback, useSyncExternalStore } from "react";
import { Fade, Flex, Line, Row, ToggleButton } from "@once-ui-system/core";
import { routes, display } from "@/resources";
import { useLanguage } from "@/components/LanguageContext";
import { LanguageToggle } from "./LanguageToggle";
import { ThemeToggle } from "./ThemeToggle";
import styles from "./Header.module.scss";

/* ── Search trigger — opens the global CommandPalette via custom event ── */
function SearchTrigger() {
  const isMac = useSyncExternalStore(
    () => () => {},
    () => navigator.userAgent.toUpperCase().includes("MAC"),
    () => false,
  );

  const open = useCallback(() => {
    window.dispatchEvent(new CustomEvent("open-search"));
  }, []);

  return (
    <button
      className={styles.searchTrigger}
      onClick={open}
      aria-label={`Search (${isMac ? "⌘" : "Ctrl+"}K)`}
      title={`Search (${isMac ? "⌘" : "Ctrl+"}K)`}
    >
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.35-4.35" />
      </svg>
      <span className={styles.searchKbd}>{isMac ? "⌘K" : "Ctrl K"}</span>
    </button>
  );
}

type TimeDisplayProps = {
  timeZone: string;
  locale?: string;
};

const TimeDisplay: React.FC<TimeDisplayProps> = ({
  timeZone,
  locale = "en-GB",
}) => {
  const [currentTime, setCurrentTime] = useState("00:00:00");

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat(locale, {
      timeZone,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });

    const updateTime = () => {
      try {
        setCurrentTime(fmt.format(new Date()));
      } catch {
        setCurrentTime("00:00:00");
      }
    };

    const id = setInterval(updateTime, 1000);
    const initialUpdate = window.setTimeout(updateTime, 0);
    return () => {
      clearInterval(id);
      window.clearTimeout(initialUpdate);
    };
  }, [timeZone, locale]);

  return (
    <span
      aria-live="off"
      style={{
        display: "inline-block",
        width: "8ch",
        minWidth: "8ch",
        textAlign: "right",
        fontVariantNumeric: "tabular-nums",
      }}
    >
      {currentTime}
    </span>
  );
};

export const Header = () => {
  const pathname = usePathname() ?? "";
  const contentPath = pathname.replace(/^\/(en|pt)(?=\/|$)/, "") || "/";
  const [mounted, setMounted] = useState(false);

  const { content, currentLanguage, localePath } = useLanguage();
  const { person, about, work, blog, gallery } = content;

  useEffect(() => {
    const raf = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <>
      <Fade
        s={{ hide: true }}
        fillWidth
        position="fixed"
        height="80"
        zIndex={9}
      />
      <Fade
        hide
        s={{ hide: false }}
        fillWidth
        position="fixed"
        bottom="0"
        to="top"
        height="80"
        zIndex={9}
      />
      <Row
        fitHeight
        className={styles.position}
        position="sticky"
        as="header"
        zIndex={9}
        fillWidth
        padding="8"
        horizontal="center"
        data-border="rounded"
        s={{
          position: "fixed",
        }}
        style={{
          opacity: mounted ? 1 : 0,
          transition: mounted ? "opacity 0.18s ease" : "none",
        }}
      >
        <Row
          paddingLeft="12"
          fillWidth
          vertical="center"
          textVariant="body-default-s"
        >
          {display.location && <Row s={{ hide: true }}>{person.location}</Row>}
        </Row>
        <Row fillWidth horizontal="center">
          <Row
            background="page"
            border="neutral-alpha-weak"
            radius="m-4"
            shadow="l"
            padding="4"
            horizontal="center"
            zIndex={1}
          >
            <Row
              gap="4"
              vertical="center"
              textVariant="body-default-s"
              suppressHydrationWarning
            >
              {routes["/"] && (
                <ToggleButton
                  prefixIcon="home"
                  href={localePath("/")}
                  selected={contentPath === "/"}
                />
              )}
              <Line background="neutral-alpha-medium" vert maxHeight="24" />
              {routes["/about"] && (
                <>
                  <Row s={{ hide: true }}>
                    <ToggleButton
                      prefixIcon="person"
                      href={localePath("/about")}
                      label={about.label}
                      selected={contentPath === "/about"}
                    />
                  </Row>
                  <Row hide s={{ hide: false }}>
                    <ToggleButton
                      prefixIcon="person"
                      href={localePath("/about")}
                      selected={contentPath === "/about"}
                    />
                  </Row>
                </>
              )}
              {routes["/work"] && (
                <>
                  <Row s={{ hide: true }}>
                    <ToggleButton
                      prefixIcon="grid"
                      href={localePath("/work")}
                      label={work.label}
                      selected={contentPath.startsWith("/work")}
                    />
                  </Row>
                  <Row hide s={{ hide: false }}>
                    <ToggleButton
                      prefixIcon="grid"
                      href={localePath("/work")}
                      selected={contentPath.startsWith("/work")}
                    />
                  </Row>
                </>
              )}
              {routes["/blog"] && (
                <>
                  <Row s={{ hide: true }}>
                    <ToggleButton
                      prefixIcon="book"
                      href={localePath("/blog")}
                      label={blog.label}
                      selected={contentPath.startsWith("/blog")}
                    />
                  </Row>
                  <Row hide s={{ hide: false }}>
                    <ToggleButton
                      prefixIcon="book"
                      href={localePath("/blog")}
                      selected={contentPath.startsWith("/blog")}
                    />
                  </Row>
                </>
              )}
              {routes["/gallery"] && (
                <>
                  <Row s={{ hide: true }}>
                    <ToggleButton
                      prefixIcon="gallery"
                      href={localePath("/gallery")}
                      label={gallery.label}
                      selected={contentPath.startsWith("/gallery")}
                    />
                  </Row>
                  <Row hide s={{ hide: false }}>
                    <ToggleButton
                      prefixIcon="gallery"
                      href={localePath("/gallery")}
                      selected={contentPath.startsWith("/gallery")}
                    />
                  </Row>
                </>
              )}
              <Line background="neutral-alpha-medium" vert maxHeight="24" />
              <LanguageToggle />
              {display.themeSwitcher && <ThemeToggle />}
              <Line background="neutral-alpha-medium" vert maxHeight="24" />
              <SearchTrigger />
            </Row>
          </Row>
        </Row>
        <Flex
          fillWidth
          horizontal="end"
          vertical="center"
          style={{ minWidth: 0 }}
        >
          <Flex
            paddingRight="12"
            horizontal="end"
            vertical="center"
            textVariant="body-default-s"
            gap="20"
            style={{ minWidth: 0 }}
          >
            <Flex s={{ hide: true }}>
              {display.time && (
                <TimeDisplay
                  timeZone={person.location}
                  locale={currentLanguage === "pt" ? "pt-BR" : "en-GB"}
                />
              )}
            </Flex>
          </Flex>
        </Flex>
      </Row>
    </>
  );
};
