// A plain-text summary for LLM crawlers and answer engines (https://llmstxt.org).
import type { APIRoute } from "astro";
import { caseStudies, copy, findProject, person, projectGroups, seo, t, type Text } from "../content";

const en = (text: Text) => t(text, "en");

export const GET: APIRoute = () => {
  const lines = [
    `# ${person.name}`,
    "",
    `> ${en(seo.description)}`,
    "",
    en(copy.intro.lede),
    "",
    `- Focus: ${en(copy.intro.focus)}`,
    `- Website: https://i.ahoo.me/`,
    `- Agent Skills: ${person.skills} (11 plugins / 37 skills for Claude Code, Codex and Antigravity, synced every 6 hours)`,
    `- Recognition: KaiCode’26 Excellent Award (https://www.kaicode.org/2026.html) for Wow`,
    `- Email: ${person.email}`,
    `- GitHub: ${person.github}`,
    "",
    "## Selected work",
    "",
    ...caseStudies.flatMap((study) => {
      const project = findProject(study.project);
      return [
        `### ${project.name}`,
        "",
        `${en(study.headline)} Source: ${project.repo}${project.docs ? ` · Docs: ${project.docs}` : ""}${
          study.award ? ` · Recognition: ${en(study.award.label)} (${study.award.href})` : ""
        }`,
        "",
        ...(study.metrics
          ? [
              ...study.metrics.items.map((m) => `- Metric: ${m.value} — ${en(m.label)}`),
              `- Benchmark source: ${en(study.metrics.source)} (${study.metrics.href})`,
            ]
          : []),
        `- Problem: ${en(study.problem)}`,
        `- Decision: ${en(study.decision)}`,
        `- Trade-off: ${en(study.tradeoff)}`,
        ...(study.evidence.length > 0
          ? [`- Links: ${study.evidence.map((e) => `${en(e.label)} (${e.href})`).join("; ")}`]
          : []),
        "",
      ];
    }),
    "## Open-source projects",
    "",
    ...projectGroups.flatMap((group) => [
      `### ${en(group.title)}`,
      "",
      ...group.projects.map(
        (p) => `- [${p.name}](${p.docs ?? p.repo})${p.docs ? ` ([repo](${p.repo}))` : ""}: ${en(p.summary)}`,
      ),
      "",
    ]),
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
