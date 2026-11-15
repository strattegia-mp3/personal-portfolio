"use client";

import React from "react";
import { ToggleButton, useTheme } from "@once-ui-system/core";
import { useLanguage } from "@/components/LanguageContext";

export const ThemeToggle: React.FC = () => {
  const { theme, setTheme } = useTheme();
  const { currentLanguage } = useLanguage();

  const currentTheme = theme === "dark" ? "dark" : "light";

  const icon = currentTheme === "dark" ? "light" : "dark";
  const nextTheme = currentTheme === "light" ? "dark" : "light";

  const label =
    currentLanguage === "pt"
      ? `Alterar para modo ${nextTheme === "dark" ? "escuro" : "claro"}`
      : `Switch to ${nextTheme} mode`;

  return (
    <ToggleButton
      prefixIcon={icon}
      onClick={() => setTheme(nextTheme)}
      aria-label={label}
    />
  );
};
