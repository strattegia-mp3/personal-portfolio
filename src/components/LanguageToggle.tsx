"use client";

import { Row, Text, Button } from "@once-ui-system/core";
import { useLanguage } from "@/components/LanguageContext";
import Image from "next/image";

// Dicionário de bandeiras
const flagMap: Record<string, string> = {
  pt: "/images/flags/br.svg",
  en: "/images/flags/us.svg",
};

export const LanguageToggle = () => {
  const { currentLanguage, toggleLanguage, isChangingLanguage } = useLanguage();
  const currentFlag = flagMap[currentLanguage];

  return (
    <Button
      onClick={toggleLanguage}
      disabled={isChangingLanguage}
      variant="tertiary"
      size="s"
      weight="default"
      data-border="rounded"
      aria-label={
        currentLanguage === "pt" ? "Mudar para inglês" : "Switch to Portuguese"
      }
      aria-busy={isChangingLanguage}
      title={
        currentLanguage === "pt" ? "Mudar para inglês" : "Switch to Portuguese"
      }
    >
      <Row vertical="center" gap="8">
        {currentFlag ? (
          <Image
            src={currentFlag}
            alt={`${currentLanguage} flag`}
            width={18}
            height={18}
            style={{ borderRadius: "2px" }}
            priority
          />
        ) : (
          <Text
            variant="body-default-s"
            aria-hidden="true"
            style={{ width: 18, textAlign: "center" }}
          >
            🌐
          </Text>
        )}

        {/* Texto do idioma */}
        <Text variant="label-default-s" onBackground="neutral-strong">
          {isChangingLanguage ? "…" : currentLanguage.toUpperCase()}
        </Text>
      </Row>
    </Button>
  );
};
