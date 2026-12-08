import {
  EXPERIENCES,
  OPEN_SOURCE_CONTRIBUTIONS,
  PROFILE,
  PROJECTS,
  TECH_STACK,
} from "@/lib/portfolio-data";

export interface KnowledgeChunk {
  id: string;
  title: string;
  tags: string[];
  content: string;
}

function buildKnowledgeChunks(): KnowledgeChunk[] {
  const chunks: KnowledgeChunk[] = [
    {
      id: "profile-bio",
      title: "About Vansh Harit",
      tags: [
        "vansh",
        "harit",
        "about",
        "bio",
        "who",
        "role",
        "location",
        "internship",
        "availability",
        "india",
        "haryana",
      ],
      content: [
        `Name: ${PROFILE.name} (@${PROFILE.handle})`,
        `Role: ${PROFILE.role}`,
        `Location: ${PROFILE.location}`,
        `Availability: ${PROFILE.availability}`,
        `Headline: ${PROFILE.headline}`,
        `Bio: ${PROFILE.bio}`,
      ].join("\n"),
    },
    {
      id: "contact-links",
      title: "Contact & Social Links",
      tags: [
        "contact",
        "email",
        "reach",
        "hire",
        "github",
        "linkedin",
        "twitter",
        "x",
        "social",
        "message",
        "connect",
      ],
      content: [
        `Email: ${PROFILE.email}`,
        `Portfolio: ${PROFILE.siteUrl}`,
        `GitHub: ${PROFILE.links.github}`,
        `LinkedIn: ${PROFILE.links.linkedin}`,
        `X (Twitter): ${PROFILE.links.x}`,
        `Availability: ${PROFILE.availability}`,
      ].join("\n"),
    },
    {
      id: "education",
      title: "Education",
      tags: [
        "education",
        "college",
        "university",
        "degree",
        "btech",
        "cgpa",
        "bmiet",
        "student",
        "graduation",
        "2028",
      ],
      content: [
        `School: ${PROFILE.education.school}`,
        `Degree: ${PROFILE.education.degree}`,
        `Period: ${PROFILE.education.period}`,
        `CGPA: ${PROFILE.education.cgpa}`,
        `Location: ${PROFILE.education.location}`,
      ].join("\n"),
    },
    {
      id: "skills-stack",
      title: "Technical Skills & Core Stack",
      tags: [
        "skills",
        "stack",
        "tech",
        "technologies",
        "languages",
        "python",
        "typescript",
        "javascript",
        "nextjs",
        "react",
        "supabase",
        "postgres",
        "tigergraph",
        "redis",
        "cloudflare",
      ],
      content: TECH_STACK.map(
        (group) => `${group.category}: ${group.items.join(", ")}`
      ).join("\n"),
    },
  ];

  for (const project of PROJECTS) {
    chunks.push({
      id: `project-${project.id}`,
      title: `Project: ${project.name}`,
      tags: [
        project.id,
        project.name.toLowerCase(),
        project.category.toLowerCase(),
        "project",
        "projects",
        "built",
        "work",
        ...project.stack.map((s) => s.toLowerCase()),
      ],
      content: [
        `Project: ${project.name} (${project.category} · ${project.status} · ${project.year})`,
        `Role: ${project.role}`,
        `Summary: ${project.overview}`,
        `What it does: ${project.whatItDoes}`,
        `Key Specs: ${project.metrics.map((m) => `${m.value} (${m.label})`).join("; ")}`,
        `Architecture:\n${project.architecture
          .map((a) => `- ${a.title}: ${a.detail}`)
          .join("\n")}`,
        `Stack: ${project.stack.join(", ")}`,
        `GitHub: ${project.githubUrl}`,
        project.liveUrl ? `Live URL: ${project.liveUrl}` : "",
      ]
        .filter(Boolean)
        .join("\n"),
    });
  }

  for (const exp of EXPERIENCES) {
    chunks.push({
      id: `exp-${exp.company.toLowerCase()}-${exp.period.replace(/\s+/g, "-")}`,
      title: `Experience: ${exp.role} at ${exp.company}`,
      tags: [
        "experience",
        "work",
        "job",
        "oneplay",
        exp.role.toLowerCase(),
        "qa",
        "testing",
        "support",
      ],
      content: [
        `Company: ${exp.company} (${exp.location})`,
        `Role: ${exp.role}`,
        `Period: ${exp.period}`,
        `Responsibilities:\n${exp.bullets.map((b) => `- ${b}`).join("\n")}`,
      ].join("\n"),
    });
  }

  for (const contrib of OPEN_SOURCE_CONTRIBUTIONS) {
    chunks.push({
      id: `oss-${contrib.repo.toLowerCase()}-${contrib.prNumber}`,
      title: `Open Source: ${contrib.repo} #${contrib.prNumber}`,
      tags: ["open source", "oss", "pr", "pull request", "contribution", "cleanyourtv"],
      content: [
        `Repository: ${contrib.repo}`,
        `Pull Request: #${contrib.prNumber} (${contrib.status}, ${contrib.date})`,
        `Title: ${contrib.title}`,
        `Summary: ${contrib.summary}`,
        `URL: ${contrib.url}`,
      ].join("\n"),
    });
  }

  return chunks;
}

const KNOWLEDGE_CHUNKS = buildKnowledgeChunks();

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length > 1);
}

/**
 * Lightweight keyword + tag overlap retriever over Vansh's portfolio chunks.
 * Always includes core bio/contact when relevant or as fallback context.
 */
export function retrieveRelevantChunks(
  query: string,
  topK = 4
): KnowledgeChunk[] {
  const terms = tokenize(query);
  if (terms.length === 0) {
    return KNOWLEDGE_CHUNKS.slice(0, topK);
  }

  const scored = KNOWLEDGE_CHUNKS.map((chunk) => {
    const haystack = `${chunk.title} ${chunk.tags.join(" ")} ${chunk.content}`.toLowerCase();
    let score = 0;

    for (const term of terms) {
      const tagMatch =
        term.length >= 3
          ? chunk.tags.some((tag) => tag.includes(term) || term.includes(tag))
          : chunk.tags.some((tag) => tag === term);

      if (tagMatch) {
        score += 4;
      }
      if (term.length >= 3 && chunk.title.toLowerCase().includes(term)) {
        score += 3;
      }
      if (term.length >= 3 && haystack.includes(term)) {
        score += 1;
      }
    }

    return { chunk, score };
  });

  scored.sort((a, b) => b.score - a.score);

  const selected = scored
    .filter((item) => item.score > 0)
    .slice(0, topK)
    .map((item) => item.chunk);

  if (selected.length === 0) {
    return KNOWLEDGE_CHUNKS.slice(0, 3);
  }

  // Ensure contact/profile is available for broad questions
  if (
    !selected.some((c) => c.id === "profile-bio") &&
    selected.length < topK + 1
  ) {
    const bio = KNOWLEDGE_CHUNKS.find((c) => c.id === "profile-bio");
    if (bio) selected.push(bio);
  }

  return selected;
}
