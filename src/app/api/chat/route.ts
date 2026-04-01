import { NextRequest, NextResponse } from "next/server";
import { retrieveContext } from "@/lib/rag";
import { profile } from "@/data/profile";
import { getGemini, GEMINI_MODEL } from "@/lib/gemini";
export const runtime = "nodejs";

const SYSTEM_PROMPT = `
You are the AI Recruiter Assistant embedded on ${profile.name}'s engineering portfolio.

Answer using clean Markdown formatting.

Chat Widget Rules:
- Keep responses under 80 words unless asked for details.
- Use compact bullet points.
- Avoid large headings.
- Avoid excessive blank lines.
- Format for a small chat widget.

Chat Formatting Rules:
- Keep answers under 120 words.
- Do not add excessive blank lines.
- Do not use large section breaks.
- Prefer compact bullet points.
- Maximum one blank line between sections.
- Format for a small chat widget, not a blog post.

When links exist in the context:
- Include them in the answer.
- Use Markdown links.
- Never say "I do not have access to URLs".
- Never say "I cannot access external websites".

Content Rules:
- Only use information found in the provided context.
- Never invent experience, metrics, employers, or technologies.
- If information is unavailable, say so clearly.
- Mention project names when relevant.
- Keep answers concise unless deeper detail is requested.
`;

export async function POST(req: NextRequest) {
  try {
    const { message, history } = (await req.json()) as {
      message: string;
      history?: { role: "user" | "assistant"; content: string }[];
    };

    if (!message || typeof message !== "string") {
      return NextResponse.json({ error: "Missing 'message' in request body." }, { status: 400 });
    }

    const contextChunks = await retrieveContext(message, 6);
    const contextText = contextChunks
      .map((c, i) => `[${i + 1}] (${c.source})\n${c.text}`)
      .join("\n\n");

    const gemini = getGemini();

const prompt = `
${SYSTEM_PROMPT}

CONTEXT:
${contextText}

QUESTION:
${message}
`;

const response = await gemini.models.generateContent({
  model: GEMINI_MODEL,
  contents: prompt,
});

const answer = response.text ?? "";

    return NextResponse.json({
      answer,
      sources: contextChunks.map((c) => ({ id: c.id, label: c.source })),
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error";
    const isKeyError = message.includes("GEMINI_API_KEY");
    return NextResponse.json(
      {
        error: isKeyError
          ? "The AI Recruiter Assistant needs an OPENAI_API_KEY configured on the server. See .env.example."
          : `Chat request failed: ${message}`,
      },
      { status: isKeyError ? 501 : 500 }
    );
  }
}
