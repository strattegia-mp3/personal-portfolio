"use client";

import React, {
  createContext,
  useContext,
  ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import type {
  AvailableLanguages,
  ContentTranslation,
} from "@/resources/content-i18n";
import { Locale, localeFromPathname, localizePath } from "@/utils/locale";

interface LanguageContextType {
  currentLanguage: AvailableLanguages;
  toggleLanguage: () => void;
  content: ContentTranslation;
  localePath: (path: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

interface LanguageProviderProps {
  children: ReactNode;
  initialLanguage: AvailableLanguages;
  content: ContentTranslation;
}

// The active translation is selected on the server. The client only keeps
// route navigation behavior, avoiding the import of every locale in this bundle.
export const LanguageProvider = ({
  children,
  initialLanguage,
  content,
}: LanguageProviderProps) => {
  const pathname = usePathname() ?? "/";
  const router = useRouter();
  const currentLanguage = localeFromPathname(pathname) ?? initialLanguage;

  const toggleLanguage = () => {
    const newLanguage = currentLanguage === "en" ? "pt" : "en";
    document.cookie = `portfolio-language=${newLanguage}; path=/; max-age=31536000; samesite=lax`;
    router.push(localizePath(pathname, newLanguage as Locale));
  };

  return (
    <LanguageContext.Provider
      value={{
        currentLanguage,
        toggleLanguage,
        content,
        localePath: (path) => localizePath(path, currentLanguage as Locale),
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
