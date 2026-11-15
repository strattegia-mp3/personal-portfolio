"use client";

import dynamic from "next/dynamic";
import { createPortal } from "react-dom";
import { useCallback, useEffect, useState } from "react";
import { useLanguage } from "@/components/LanguageContext";
import styles from "./ChatWidget.module.scss";
import { ToriAvatar } from "./ToriAvatar";

const ChatWidget = dynamic(() => import("./ChatWidget"), {
  ssr: false,
  loading: () => null,
});

export default function ChatWrapper() {
  const [enabled, setEnabled] = useState(false);
  const [chatReady, setChatReady] = useState(false);
  const [portalNode, setPortalNode] = useState<HTMLElement | null>(null);
  const { content } = useLanguage();

  useEffect(() => {
    if (chatReady) {
      return;
    }

    const rootNode = document.createElement("div");
    rootNode.id = "tori-launcher-root";
    rootNode.style.cssText = `
      position: fixed;
      inset: 0;
      z-index: 2147483647;
      pointer-events: none;
    `;
    document.body.appendChild(rootNode);
    const frame = requestAnimationFrame(() => setPortalNode(rootNode));

    return () => {
      cancelAnimationFrame(frame);
      rootNode.remove();
    };
  }, [chatReady]);

  const handleChatReady = useCallback(() => setChatReady(true), []);

  return (
    <>
      {!chatReady &&
        portalNode &&
        createPortal(
          <div className={styles.fabContainer}>
            <button
              className={styles.fab}
              onClick={() => setEnabled(true)}
              aria-label={content.chat.fab}
              disabled={enabled}
              type="button"
            >
              <div className={styles.avatarWrapper}>
                <ToriAvatar size="large" />
                <div className={styles.pulseDot} aria-hidden="true" />
              </div>
            </button>
          </div>,
          portalNode,
        )}
      {enabled && <ChatWidget initiallyOpen onReady={handleChatReady} />}
    </>
  );
}
