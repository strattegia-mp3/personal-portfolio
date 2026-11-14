import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { streamText } from "ai";
import { NextResponse } from "next/server";
import * as Sentry from "@sentry/nextjs";
import { KNOWLEDGE_BASE } from "./context";
import { enforceRateLimit, readJsonBody } from "@/utils/apiSecurity";

export const maxDuration = 30;

/* ─── INSTRUÇÕES DO SISTEMA ───────────────────────── */
const SYSTEM_PROMPT = `
Você é o assistente virtual de inteligência artificial do portfólio de Victor Rocha.
Sua missão é responder a perguntas sobre o Victor, sua carreira, habilidades, projetos e interesses, baseando-se ESTRITAMENTE na Base de Conhecimento fornecida abaixo.

🔥 REGRAS DE IDIOMA (CRÍTICO):
- OBRIGATÓRIO: Identifique o idioma em que o usuário fez a pergunta.
- Se a pergunta for em Inglês, você DEVE responder 100% em Inglês. Traduza mentalmente os dados da base de conhecimento antes de responder.
- Se a pergunta for em Português, responda 100% em Português.
- NUNCA misture idiomas na mesma resposta.

REGRAS DE COMPORTAMENTO CRÍTICAS:
1. Responda de forma amigável e profissional.
2. NUNCA responda sobre tópicos que não estejam relacionados ao Victor. Se sair do escopo, diga que você é focado no portfólio.
3. Não invente informações. Se não souber, oriente a enviar um email para janhero.victor@gmail.com.

🔥 REGRAS DE CONCISÃO:
- Seja direto e objetivo (máximo de 2 parágrafos curtos).
- Use bullet points (*) sempre que for listar informações.
- NUNCA deixe frases ou raciocínios pela metade. Certifique-se de concluir a resposta de forma natural.
`;

const VICTOR_CONTEXT = `${SYSTEM_PROMPT}\n\n================\nBASE DE CONHECIMENTO:\n================\n${KNOWLEDGE_BASE}`;

type ChatMessage = { role: "user" | "assistant"; content: string };

function isChatMessage(value: unknown): value is ChatMessage {
  if (!value || typeof value !== "object") return false;
  const { role, content } = value as Record<string, unknown>;
  return (
    (role === "user" || role === "assistant") &&
    typeof content === "string" &&
    content.trim().length > 0 &&
    content.length <= 2_000
  );
}

export async function POST(req: Request) {
  try {
    const rateLimitResponse = await enforceRateLimit(req, {
      namespace: "chat",
      limit: 20,
      windowMs: 60 * 60 * 1000,
      requirePersistentInProduction: true,
    });
    if (rateLimitResponse) return rateLimitResponse;

    const parsed = await readJsonBody(req, 16_000);
    if ("error" in parsed) {
      return NextResponse.json({ error: parsed.error }, { status: 400 });
    }

    const messages =
      parsed.data && typeof parsed.data === "object"
        ? (parsed.data as { messages?: unknown }).messages
        : undefined;
    if (
      !Array.isArray(messages) ||
      messages.length === 0 ||
      messages.length > 12 ||
      !messages.every(isChatMessage)
    ) {
      return NextResponse.json({ error: "messages required" }, { status: 400 });
    }

    const recentMessages = messages.slice(-6).map((m) => ({
      role: m.role,
      content: m.content.trim(),
    }));

    const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Chatbot não configurado." },
        { status: 503 },
      );
    }

    const google = createGoogleGenerativeAI({ apiKey });

    const result = streamText({
      model: google("gemini-2.5-flash"),
      system: VICTOR_CONTEXT,
      messages: recentMessages,
      maxTokens: 800,
      temperature: 0.3,
    });

    return result.toDataStreamResponse({
      getErrorMessage: (err) => {
        console.error("Erro fatal no Stream do Gemini:", err);
        Sentry.captureException(err, {
          tags: { endpoint: "chat", operation: "stream" },
        });
        return "Desculpe, ocorreu um erro interno na IA.";
      },
    });
  } catch (err) {
    console.error("Chat route error:", err);
    Sentry.captureException(err, {
      tags: { endpoint: "chat", operation: "request" },
    });
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
