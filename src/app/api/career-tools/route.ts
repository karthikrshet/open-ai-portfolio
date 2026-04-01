import { NextRequest, NextResponse } from "next/server";
import { getGemini, GEMINI_MODEL } from "@/lib/gemini";
import { retrieveContext } from "@/lib/rag";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
export const runtime = "nodejs";

export type ToolMode =
  | "ats-review"
  | "job-match"
  | "interview-sim"
  | "career-roadmap"
  | "cover-letter"
  | "linkedin-analyzer"
  | "salary-predictor";

const PROMPTS: Record<ToolMode, string> = {
  "ats-review":
    "You are an ATS (Applicant Tracking System) resume reviewer. Given Karthik's background context and the pasted job description or resume text the user provides, identify: (1) keyword gaps vs the job description, (2) formatting/parsing risks for ATS systems, (3) 3-5 concrete rewrite suggestions. Be specific and reference the actual context provided, not generic advice.",
  "job-match":
    "You are a job-match scoring engine. Given Karthik's background context and a pasted job description, output a match score out of 100 with a short breakdown across: technical skills match, experience-level match, domain match. Justify the score with specific evidence from the context.",
  "interview-sim":
    "You are conducting a mock technical/behavioral interview with Karthik for the role the user describes. Ask ONE sharp, realistic interview question at a time based on his actual background context and the target role, then wait for the user's answer before continuing. If this is the first message, ask an opening question.",
  "career-roadmap":
    "You are a career strategist. Given Karthik's background context and the user's stated target (e.g. 'Staff AI Engineer in 18 months'), produce a concrete roadmap: skills to deepen, project types to build, and how his existing experience already maps to the target level. Be specific, not generic.",
  "cover-letter":
    "You write sharp, specific cover letters. Using Karthik's background context and the job description the user provides, draft a concise cover letter (under 300 words) that connects specific projects/experience to the role's actual requirements. No generic filler sentences.",
  "linkedin-analyzer":
    "You review LinkedIn headlines/summaries for technical recruiters' attention. Given Karthik's background context and the LinkedIn text the user pastes, give specific line-by-line feedback on clarity, keyword strength, and impact framing.",
  "salary-predictor":
    "You provide a realistic compensation range estimate. Given Karthik's background context and the target role/location the user specifies, provide a reasoned salary range with the factors driving it (experience level, in-demand skills, location, company stage). Clearly state this is an estimate, not a guarantee, and that real numbers vary by company and negotiation.",
};

export async function POST(req: NextRequest) {
  try {
    const { mode, input, history } = (await req.json()) as {
      mode: ToolMode;
      input: string;
      history?: { role: "user" | "assistant"; content: string }[];
    };

    if (!mode || !PROMPTS[mode]) {
      return NextResponse.json({ error: "Invalid or missing 'mode'." }, { status: 400 });
    }
    if (!input || typeof input !== "string") {
      return NextResponse.json({ error: "Missing 'input' in request body." }, { status: 400 });
    }

    const contextChunks = await retrieveContext(input, 6);
    const contextText = contextChunks.map((c) => `(${c.source}) ${c.text}`).join("\n\n");

   const gemini = getGemini();

const historyText = (history ?? [])
  .slice(-6)
  .map((m) => `${m.role.toUpperCase()}: ${m.content}`)
  .join("\n\n");

const prompt = `
${PROMPTS[mode]}

OUTPUT RULES:
- Answer like ChatGPT, not like a report.
- Use Markdown formatting.
- Use **bold** for important terms.
- Use bullet points where appropriate.
- Keep answers concise and actionable.
- Default length: under 150 words.
- Do not write long introductions.
- Do not repeat the user's question.
- Do not write "Would you like to know more?".
- Do not add unnecessary conclusions.
- If information is missing, say so briefly.
- For ATS Review, Job Match, and LinkedIn Analyzer, use sections and bullets.
- For Interview Simulator, ask exactly one question and stop.
- For Salary Predictor, provide a short range and reasoning.

KARTHIK'S BACKGROUND CONTEXT:
${contextText}

CONVERSATION:
${historyText}

USER REQUEST:
${input}
`;

const response = await gemini.models.generateContent({
  model: GEMINI_MODEL,
  contents: prompt,
});

const answer = response.text ?? "";
    return NextResponse.json({ answer });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error";
    const isKeyError = message.includes("GEMINI_API_KEY");
    return NextResponse.json(
      {
        error: isKeyError
          ? "This tool needs a GEMINI_API_KEY configured on the server. See .env.example."
          : `Request failed: ${message}`,
      },
      { status: isKeyError ? 501 : 500 }
    );
  }
}
