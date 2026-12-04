import { getContent } from ".";
import { person, socials, technologies } from "./shared";
import { absoluteUrl } from "./site";
import { localeLabel, locales, type Locale } from "@/i18n/config";

/** Resumo do portfólio em Markdown para assistentes de IA (proposta em llmstxt.org). */
export function buildLlmsTxt(locale: Locale) {
  const { t, experiences } = getContent(locale);
  const l = t.llms;
  const home = absoluteUrl(locale);

  return `# ${person.name}

> ${t.meta.description}

${t.intro}

## ${l.about}

${t.about.text}

${l.highlights}:
${t.about.highlights.map((h) => `- ${h}`).join("\n")}

## ${l.services}

${t.services.items.map((s) => `- **${s.title}**: ${s.text}`).join("\n")}

## ${l.experience}

${experiences
  .map((e) => `### ${e.company} (${e.period})\n\n${e.role}. ${e.description}\n\n${l.stack}: ${e.stack.join(", ")}`)
  .join("\n\n")}

## ${l.technologies}

${technologies.join(", ")}

## ${l.contact}

${t.contact.text}

- ${t.contact.email}: ${person.email}
${socials.map((s) => `- ${s.label}: ${s.href}`).join("\n")}
- ${l.site}: ${home}
- ${l.form}: ${home}#contato

## Optional

${locales
  .filter((other) => other !== locale)
  .map((other) => `- [${localeLabel[other].name}](${absoluteUrl(other, "/llms.txt")})`)
  .join("\n")}
`;
}

export function llmsResponse(locale: Locale) {
  return new Response(buildLlmsTxt(locale), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
