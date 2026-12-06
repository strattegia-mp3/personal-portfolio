"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import {
  i18nContent,
  type AvailableLanguages,
  type ContentTranslation,
} from "@/resources/content-i18n";

interface LanguageContextType {
  currentLanguage: AvailableLanguages;
  toggleLanguage: () => void;
  isChangingLanguage: boolean;
  content: ContentTranslation;
  localePath: (path: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

// Language is a lightweight client preference. It deliberately does not alter
// the URL, preventing duplicate route trees and keeping navigation canonical.
export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [currentLanguage, setCurrentLanguage] =
    useState<AvailableLanguages>("en");

  useEffect(() => {
    const savedLanguage = localStorage.getItem(
      "portfolio-language",
    ) as AvailableLanguages | null;
    if (savedLanguage === "pt" || savedLanguage === "en") {
      const updateLanguage = window.setTimeout(
        () => setCurrentLanguage(savedLanguage),
        0,
      );
      return () => window.clearTimeout(updateLanguage);
    }
  }, []);

  const toggleLanguage = () => {
    const newLanguage: AvailableLanguages =
      currentLanguage === "en" ? "pt" : "en";
    setCurrentLanguage(newLanguage);
    localStorage.setItem("portfolio-language", newLanguage);
  };

  return (
    <LanguageContext.Provider
      value={{
        currentLanguage,
        toggleLanguage,
        isChangingLanguage: false,
        content: i18nContent[currentLanguage],
        localePath: (path) => path,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
