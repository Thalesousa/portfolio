import "../thales.css";
import { getContent } from "@/content";

import { Anima } from "@/components/thales/Anima";
import { Nav } from "@/components/thales/Nav";
import { Hero } from "@/components/thales/Hero";
import { About } from "@/components/thales/About";
import { Numbers } from "@/components/thales/Numbers";
import { Experience } from "@/components/thales/Experience";
import { Services } from "@/components/thales/Services";
import { LogoStrip } from "@/components/thales/LogoStrip";
import { Contact } from "@/components/thales/Contact";
import { SiteFooter } from "@/components/thales/SiteFooter";
import { JsonLd } from "@/components/thales/JsonLd";


export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang, t, experiences } = getContent((await params).lang);
  const cvLink =
    process.env.NEXT_PUBLIC_LINK_CV_PDF || process.env.NEXT_PUBLIC_LINK_CV_DOWNLOAD || undefined;

  return (
    <div className="thales">
      <JsonLd t={t} lang={lang} />
      <div className="rails" aria-hidden="true" />
      <Nav t={t} lang={lang} cvLink={cvLink} />
      <main>
        <Hero t={t} cvLink={cvLink} />
        <LogoStrip t={t} />
        <About t={t} />
        <Services t={t} />
        <Numbers t={t} />
        <Experience t={t} experiences={experiences} />
        <Contact t={t} cvLink={cvLink} />
      </main>
      <SiteFooter t={t} lang={lang} cvLink={cvLink} />
      <Anima />
    </div>
  );
}
