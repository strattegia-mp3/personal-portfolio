"use client";

import { Row, IconButton, SmartLink, Text } from "@once-ui-system/core";
import { useLanguage } from "@/components/LanguageContext";
import styles from "./Footer.module.scss";

export const Footer = () => {
  const { content, currentLanguage, localePath } = useLanguage();
  const { person, social } = content;
  const currentYear = new Date().getFullYear();

  const labels = {
    pt: {
      attribution: "Portfólio construído com ",
      editorial: "Carta editorial",
      privacy: "Privacidade e cookies",
      navigation: "Navegação do rodapé",
    },
    en: {
      attribution: "Portfolio built with ",
      editorial: "Editorial note",
      privacy: "Privacy and cookies",
      navigation: "Footer navigation",
    },
  };
  const label = labels[currentLanguage];

  return (
    <Row
      as="footer"
      fillWidth
      padding="8"
      horizontal="center"
      s={{ direction: "column" }}
    >
      <Row
        className={styles.content}
        fillWidth
        maxWidth="m"
        paddingY="12"
        paddingX="32"
        gap="24"
        horizontal="between"
        vertical="center"
        s={{
          direction: "column",
          horizontal: "center",
          vertical: "center",
          gap: "12",
        }}
      >
        <Text
          className={styles.attribution}
          variant="body-default-s"
          onBackground="neutral-strong"
        >
          <Text onBackground="neutral-weak">© {currentYear} /</Text>
          <Text paddingX="4">{person.name}</Text>
          <Text className={styles.builtWith} onBackground="neutral-weak">
            {/* Usage of this template requires attribution. Please don't remove the link to Once UI unless you have a Pro license. */}
            / {label.attribution}
            <SmartLink href="https://once-ui.com/products/magic-portfolio">
              Once UI
            </SmartLink>
          </Text>
        </Text>
        <Row
          as="nav"
          className={styles.navigation}
          gap="16"
          vertical="center"
          wrap
          aria-label={label.navigation}
          s={{ horizontal: "center" }}
        >
          <Row className={styles.social} gap="8" vertical="center">
            {social.map(
              (item) =>
                item.link && (
                  <IconButton
                    key={`social-${item.name}-${item.link}`}
                    href={item.link}
                    icon={item.icon}
                    tooltip={item.name}
                    size="s"
                    variant="ghost"
                  />
                ),
            )}
          </Row>
          <span className={styles.divider} aria-hidden="true" />
          <Row className={styles.links} gap="16" vertical="center" wrap>
            <SmartLink href={localePath("/editorial")}>
              {label.editorial}
            </SmartLink>
            <SmartLink href={localePath("/privacy")}>{label.privacy}</SmartLink>
          </Row>
        </Row>
      </Row>
      <Row height="80" hide s={{ hide: false }} />
    </Row>
  );
};
