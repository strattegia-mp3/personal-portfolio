"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { useLanguage } from "@/components/LanguageContext";
import styles from "./ChatWidget.module.scss";

const ChatWidget = dynamic(() => import("./ChatWidget"), {
  ssr: false,
  loading: () => null,
});

export default function ChatWrapper() {
  const [enabled, setEnabled] = useState(false);
  const { content } = useLanguage();

  if (enabled) return <ChatWidget initiallyOpen />;

  return (
    <div className={styles.fabContainer}>
      <button
        className={styles.fab}
        onClick={() => setEnabled(true)}
        aria-label={content.chat.fab}
        type="button"
      >
        <span className={styles.avatarWrapper} aria-hidden="true">
          <span
            style={{
              display: "grid",
              width: "100%",
              height: "100%",
              placeItems: "center",
              fontSize: "2.25rem",
              background: "var(--page-background)",
              borderRadius: "50%",
            }}
          >
            🐶
          </span>
        </span>
        <span className={styles.pulseDot} aria-hidden="true" />
      </button>
    </div>
  );
}
