"use client";

import { Row, IconButton, SmartLink, Text } from "@once-ui-system/core";
import { useLanguage } from "@/components/LanguageContext";
import styles from "./Footer.module.scss";

export const Footer = () => {
  const { content, currentLanguage, localePath } = useLanguage();
  const { person, social } = content;
  const currentYear = new Date().getFullYear();

  const texts = {
    pt: "/ Portfólio construído com ",
    en: "/ Portfolio built with ",
  };

  return (
    <Row
      as="footer"
      fillWidth
      padding="8"
      horizontal="center"
      s={{ direction: "column" }}
    >
      <Row
        className={styles.mobile}
        maxWidth="m"
        paddingY="8"
        paddingX="32"
        gap="16"
        horizontal="between"
        vertical="center"
        s={{
          direction: "column",
          horizontal: "center",
          vertical: "center",
        }}
      >
        <Text variant="body-default-s" onBackground="neutral-strong">
          <Text onBackground="neutral-weak">© {currentYear} /</Text>
          <Text paddingX="4">{person.name}</Text>
          <Text className={styles.builtWith} onBackground="neutral-weak">
            {/* Usage of this template requires attribution. Please don't remove the link to Once UI unless you have a Pro license. */}
            {texts[currentLanguage]}{" "}
            <SmartLink href="https://once-ui.com/products/magic-portfolio">
              Once UI
            </SmartLink>
          </Text>
        </Text>
        <Row gap="16" vertical="center">
          {social.map(
            (item) =>
              item.link && (
                <IconButton
                  key={item.name}
                  href={item.link}
                  icon={item.icon}
                  tooltip={item.name}
                  size="s"
                  variant="ghost"
                />
              ),
          )}
        </Row>
      </Row>
      <Row gap="16" paddingTop="8" horizontal="center" wrap>
        <SmartLink href={localePath("/editorial")}>
          {currentLanguage === "pt" ? "Carta editorial" : "Editorial note"}
        </SmartLink>
        <SmartLink href={localePath("/privacy")}>
          {currentLanguage === "pt" ? "Privacidade e cookies" : "Privacy and cookies"}
        </SmartLink>
      </Row>
      <Row height="80" hide s={{ hide: false }} />
    </Row>
  );
};
