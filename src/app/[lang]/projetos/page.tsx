import { Metadata } from "next";
import { notFound } from "next/navigation";
import { defaultLocale } from "@/i18n/config";
import { Header } from "@/components/Header";
import { Projects } from "@/components/Projects";
import { Footer } from "@/components/Footer";
import { UseRepositories } from "@/hooks/UseRepositories";

interface Repository {
  id: number;
  name: string;
  title: string;
  thumbnail: string;
  created_at: string;
  default_branch: string;
}

export const metadata: Metadata = {
  title: "Projetos",
  description: "Projetos de Thales Sousa, dev fullstack, com código no GitHub.",
  alternates: { canonical: "/projetos" },
};

/** A página de projetos ainda usa o tema antigo e só existe em pt-BR. */
export default async function Projetos({ params }: PageProps<"/[lang]/projetos">) {
  if ((await params).lang !== defaultLocale) notFound();
  const year = new Date().getFullYear();
  const repositories: Repository[] = await UseRepositories();

  return (
    <>
      <Header />
      <main className="container-main">
        <section className="py-16 pt-28">
          <Projects repositories={repositories} />
        </section>
      </main>
      <Footer year={String(year)} />
    </>
  );
}
