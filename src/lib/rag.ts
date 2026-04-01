import fs from "fs";
import path from "path";
import { buildCorpus, type Chunk } from "@/lib/corpus";
import { getGemini, GEMINI_MODEL } from "@/lib/gemini";

type EmbeddedChunk = Chunk & { embedding: number[] };

const EMBEDDINGS_PATH = path.join(process.cwd(), "src", "data", "embeddings.json");

let cache: EmbeddedChunk[] | null = null;

function loadEmbeddings(): EmbeddedChunk[] {
  if (cache) return cache;
  if (!fs.existsSync(EMBEDDINGS_PATH)) return [];
  const raw = fs.readFileSync(EMBEDDINGS_PATH, "utf-8");
  const parsed = JSON.parse(raw) as EmbeddedChunk[];
  cache = parsed;
  return parsed;
}

function cosineSimilarity(a: number[], b: number[]): number {
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  return dot / (Math.sqrt(normA) * Math.sqrt(normB) + 1e-8);
}

/** Naive keyword-overlap fallback used when embeddings.json hasn't been built yet
 *  (e.g. no OPENAI_API_KEY was available at build time). Keeps the assistant
 *  functional in a degraded mode instead of failing outright. */
function keywordSearch(query: string, chunks: Chunk[], topK: number): Chunk[] {
  const queryTerms = query.toLowerCase().split(/\W+/).filter(Boolean);
  const scored = chunks.map((chunk) => {
    const text = chunk.text.toLowerCase();
    const score = queryTerms.reduce((acc, term) => acc + (text.includes(term) ? 1 : 0), 0);
    return { chunk, score };
  });
  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, topK)
    .map((s) => s.chunk);
}

export async function retrieveContext(query: string, topK = 5): Promise<Chunk[]> {
  const embedded = loadEmbeddings();

  if (embedded.length === 0) {
    // Degraded mode: no precomputed embeddings available yet.
    return keywordSearch(query, buildCorpus(), topK);
  }

 const gemini = getGemini();

const response = await gemini.models.embedContent({
  model: "text-embedding-004",
  contents: query,
});

const queryEmbedding: number[] = response.embeddings?.[0]?.values ?? [];

  const scored = embedded.map((chunk) => ({
    chunk,
    score: cosineSimilarity(queryEmbedding, chunk.embedding),
  }));

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, topK)
    .map((s) => s.chunk);
}
