"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  useTransition,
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
  isChangingLanguage: boolean;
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
  const [isNavigating, startTransition] = useTransition();
  const [requestedLanguage, setRequestedLanguage] =
    useState<AvailableLanguages | null>(null);
  const refreshAfterNavigation = useRef<string | null>(null);
  const currentLanguage = localeFromPathname(pathname) ?? initialLanguage;
  const isChangingLanguage =
    isNavigating ||
    (requestedLanguage !== null && requestedLanguage !== initialLanguage);

  useEffect(() => {
    if (refreshAfterNavigation.current !== pathname) return;

    // Both locale URLs resolve to the same internal App Router page. Refresh
    // the server payload after the URL changes so the translation cannot be
    // reused from the previous locale's router cache.
    refreshAfterNavigation.current = null;
    startTransition(() => router.refresh());
  }, [pathname, router, startTransition]);

  useEffect(() => {
    document.documentElement.toggleAttribute(
      "data-locale-transition",
      isChangingLanguage,
    );

    return () => {
      document.documentElement.removeAttribute("data-locale-transition");
    };
  }, [isChangingLanguage]);

  const toggleLanguage = () => {
    if (isChangingLanguage) return;

    const newLanguage: AvailableLanguages =
      currentLanguage === "en" ? "pt" : "en";
    const destination = localizePath(pathname, newLanguage as Locale);

    document.cookie = `portfolio-language=${newLanguage}; path=/; max-age=31536000; samesite=lax`;
    setRequestedLanguage(newLanguage);
    refreshAfterNavigation.current = destination;
    startTransition(() => {
      router.push(destination, { scroll: false });
    });
  };

  return (
    <LanguageContext.Provider
      value={{
        currentLanguage,
        toggleLanguage,
        isChangingLanguage,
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
