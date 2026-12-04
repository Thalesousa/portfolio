import type { Content } from "@/content";
import { person, socials, technologies } from "@/content/shared";
import { SITE_URL, absoluteUrl } from "@/content/site";

/** Dados estruturados (schema.org) para buscadores e IAs entenderem quem é a pessoa da página. */
export function JsonLd({ t, lang }: Pick<Content, "t" | "lang">) {
  const url = absoluteUrl(lang);
  const personId = `${SITE_URL}/#person`;

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: person.name,
        givenName: person.givenName,
        familyName: person.familyName,
        jobTitle: t.role,
        description: t.intro,
        url: SITE_URL,
        email: `mailto:${person.email}`,
        image: `${url}/opengraph-image`,
        nationality: { "@type": "Country", name: "Brazil" },
        sameAs: socials.map((s) => s.href),
        knowsAbout: [...t.services.items.map((s) => s.title), ...technologies],
        knowsLanguage: "pt-BR",
        hasOccupation: { "@type": "Occupation", name: t.role, skills: technologies.join(", ") },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: person.name,
        inLanguage: ["pt-BR", "en", "es"],
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": `${url}#profile`,
        url,
        name: t.meta.title,
        description: t.meta.description,
        inLanguage: lang,
        mainEntity: { "@id": personId },
        isPartOf: { "@id": `${SITE_URL}/#website` },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // Escapa "<" para o JSON não fechar a tag <script> por engano.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
