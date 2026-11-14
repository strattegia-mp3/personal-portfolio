"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const KonamiCode = dynamic(
  () => import("@/components/konamiCode/KonamiCode").then((mod) => mod.KonamiCode),
  { ssr: false, loading: () => null },
);

const KONAMI_CODE = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

export default function KonamiWrapper() {
  const [enabled, setEnabled] = useState(false);
  const inputHistory = useRef<string[]>([]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      if (["INPUT", "TEXTAREA"].includes(target.tagName)) return;

      inputHistory.current = [...inputHistory.current, event.key].slice(
        -KONAMI_CODE.length,
      );

      if (
        inputHistory.current.length === KONAMI_CODE.length &&
        inputHistory.current.every(
          (key, index) => key === KONAMI_CODE[index],
        )
      ) {
        inputHistory.current = [];
        setEnabled(true);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return enabled ? <KonamiCode initiallyOpen /> : null;
}
