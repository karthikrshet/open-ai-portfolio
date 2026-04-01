import { profile, experience } from "@/data/profile";
import { projects } from "@/data/projects";
import { getAllPosts } from "@/lib/blog";
import { faqs } from "@/data/faq";

export type Chunk = {
  id: string;
  source: string; // human-readable citation label
  sourceType: "resume" | "project" | "experience" | "blog" | "skills";
  text: string;
};

/**
 * Builds the full retrieval corpus from all structured content on the site.
 * This is the single source of truth consumed both by the offline
 * embeddings build script and (for keyword fallback) the chat API route.
 */
export function buildCorpus(): Chunk[] {
  const chunks: Chunk[] = [];

  chunks.push({
  id: "summary",
  source: "Resume — Professional Summary",
  sourceType: "resume",
  text: `${profile.name}. ${profile.titles.join(", ")}. ${profile.summary}`,
});

chunks.push({
  id: "links",
  source: "Professional Links",
  sourceType: "resume",
  text: `
Portfolio: ${profile.links.website}

GitHub: ${profile.links.github}

LinkedIn: ${profile.links.linkedin}

CodeMyFYP: ${profile.links.codemyfyp}

CodeMyFYP Academy: ${profile.links.academy}

Career Agents: ${profile.links.careerAgents}

Email: ${profile.email}
`,
});

  chunks.push({
    id: "skills",
    source: "Resume — Technical Skills",
    sourceType: "skills",
    text: Object.entries(profile.skills)
      .map(([category, items]) => `${category}: ${items.join(", ")}`)
      .join("\n"),
  });

  chunks.push({
    id: "education",
    source: "Resume — Education",
    sourceType: "resume",
    text: profile.education
      .map((e) => `${e.degree} at ${e.school}, ${e.location} (${e.period})`)
      .join("\n"),
  });

  chunks.push({
    id: "achievements",
    source: "Resume — Achievements & Leadership",
    sourceType: "resume",
    text: profile.achievements.join("\n"),
  });

  for (const exp of experience) {
  chunks.push({
    id: `experience-${exp.id}`,
    source: `Experience — ${exp.role}, ${exp.company}`,
    sourceType: "experience",
    text: `
Role: ${exp.role}
Company: ${exp.company}
Website: ${exp.url}
Period: ${exp.period}

${exp.bullets.join(" ")}
`,
  });
}

  for (const project of projects) {
    chunks.push({
      id: `project-${project.slug}-overview`,
      source: `Project — ${project.name}`,
      sourceType: "project",
      text: `${project.name}: ${project.tagline}. ${project.overview} Problem: ${project.problem} Solution: ${project.solution} Tech stack: ${project.stack.join(", ")}.`,
    });
    chunks.push({
      id: `project-${project.slug}-architecture`,
      source: `Project — ${project.name} (Architecture)`,
      sourceType: "project",
      text: `${project.name} architecture: ${project.architecture.join(" -> ")}. Challenges: ${project.challenges.join(" ")} Results: ${project.results.join(" ")}`,
    });
  }
  for (const faq of faqs) {
  chunks.push({
    id: `faq-${faq.question}`,
    source: "FAQ",
    sourceType: "resume",
    text: `Question: ${faq.question}\nAnswer: ${faq.answer}`,
  });
}

  const posts = getAllPosts();
  for (const post of posts) {
    chunks.push({
      id: `blog-${post.slug}`,
      source: `Blog — ${post.title}`,
      sourceType: "blog",
      text: `${post.title}. ${post.excerpt} ${post.content.slice(0, 1500)}`,
    });
  }

  return chunks;
}
