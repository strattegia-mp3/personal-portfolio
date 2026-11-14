"use client";

import * as Sentry from "@sentry/nextjs";
import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: Readonly<{
  error: Error & { digest?: string };
  reset: () => void;
}>) {
  useEffect(() => {
    Sentry.captureException(error, {
      tags: { boundary: "global-error" },
    });
  }, [error]);

  return (
    <html lang="pt-BR">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          background: "#0b0715",
          color: "#f8f7ff",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <main style={{ maxWidth: 560, padding: 32, textAlign: "center" }}>
          <p style={{ color: "#c4b5fd", fontWeight: 700 }}>Erro inesperado</p>
          <h1>Não foi possível carregar esta página.</h1>
          <p style={{ color: "#c7c3d1", lineHeight: 1.6 }}>
            A falha foi registrada. Tente novamente em alguns instantes.
          </p>
          <button
            type="button"
            onClick={reset}
            style={{
              border: 0,
              borderRadius: 8,
              padding: "12px 18px",
              cursor: "pointer",
              background: "#8b5cf6",
              color: "#fff",
              fontWeight: 700,
            }}
          >
            Tentar novamente
          </button>
        </main>
      </body>
    </html>
  );
}
