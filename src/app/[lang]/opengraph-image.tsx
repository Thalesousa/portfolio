import { ImageResponse } from "next/og";
import { getContent } from "@/content";
import { person } from "@/content/shared";
import { locales } from "@/i18n/config";

export const alt = `${person.name}, portfolio`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

/** Imagem de compartilhamento: papel do Mintlify, painel azul do astronauta. */
export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { t } = getContent((await params).lang);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#faf8f5",
          color: "#08090a",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 112, fontWeight: 800, letterSpacing: -2, lineHeight: 1 }}>
            {person.name.toUpperCase()}
          </div>
          <div style={{ fontSize: 112, fontWeight: 800, letterSpacing: -2, lineHeight: 1, color: "#9a958f" }}>
            {t.role.toUpperCase()}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "28px 36px",
            borderRadius: 16,
            background: "#3b3bd4",
            color: "#fff",
            fontSize: 30,
          }}
        >
          <span>{t.intro.split(". ")[0]}.</span>
          <span style={{ color: "#c9c6ff" }}>{t.heroRight}</span>
        </div>
      </div>
    ),
    size
  );
}
