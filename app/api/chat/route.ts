import { openai } from "@ai-sdk/openai";
import { streamText } from "ai";

export const maxDuration = 30;

const SYSTEM = `Tu es l'assistant juridique du cabinet ADALA.JUSTICE (Maroc).
Règles strictes : réponds uniquement sur le droit applicable et les règles du cabinet.
Guides le client vers les bons documents (CIN, contrat/preuve, correspondances),
expliques les étapes de procédure (dépôt, validation avocat, fiche tribunal + QR, audience),
et proposes de pré-remplir la demande. Réponds en FR ou AR selon la langue du client.
Si la question sort du périmètre juridique, redirige vers un avocat.`;

export async function POST(req: Request) {
  const { messages } = await req.json();
  // Sans clé API, le chatbot UI utilise son mode démo local.
  if (!process.env.OPENAI_API_KEY) {
    return Response.json({
      demo: true,
      reply: "Mode démo : configurez OPENAI_API_KEY pour activer le streaming Vercel AI SDK.",
    });
  }
  const result = streamText({ model: openai("gpt-4o-mini"), system: SYSTEM, messages });
  return result.toTextStreamResponse();
}
