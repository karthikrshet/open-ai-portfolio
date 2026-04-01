import fs from "fs";
import path from "path";
import { GoogleGenAI } from "@google/genai";
import { buildCorpus } from "../src/lib/corpus";

const EMBEDDING_MODEL = "text-embedding-004";
const OUTPUT_PATH = path.join(process.cwd(), "src", "data", "embeddings.json");

async function main() {
  if (!process.env.GEMINI_API_KEY) {
    console.error(
      "GEMINI_API_KEY is not set.\n" +
      "Example:\n" +
      "GEMINI_API_KEY=xxx npm run build:embeddings"
    );
    process.exit(1);
  }

  const gemini = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
  });

  const chunks = buildCorpus();

  console.log(
    `Embedding ${chunks.length} chunks with ${EMBEDDING_MODEL}...`
  );

  const embedded = [];

  for (const chunk of chunks) {
    const response = await gemini.models.embedContent({
      model: EMBEDDING_MODEL,
      contents: chunk.text,
    });

    embedded.push({
      ...chunk,
      embedding: (response.embeddings?.[0]?.values) ?? [],
    });

    console.log(`embedded: ${chunk.id}`);
  }

  fs.writeFileSync(
    OUTPUT_PATH,
    JSON.stringify(embedded, null, 2)
  );

  console.log(
    `Wrote ${embedded.length} embeddings to ${OUTPUT_PATH}`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});