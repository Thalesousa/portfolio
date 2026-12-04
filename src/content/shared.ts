// Dados que não mudam entre idiomas.

export const START_YEAR = 2021;

export const person = {
  name: "Thales Sousa",
  givenName: "Thales",
  familyName: "Sousa",
  email: "thalestjsb@gmail.com",
};

export const socials = [
  { label: "GitHub", href: "https://github.com/Thalesousa" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/thalesousa/" },
];

/** Marcas para as quais já entreguei algo (faixa de logos). */
export const brands = ["Estácio", "YDUQS", "Rock in Rio", "Edupulses", "Lekko", "VH Consultoria", "Organny"];

export const aboutImages = ["/partners.png", "/et-like.png", "/alien-map.png", "/spaceman.png", "/avatar-et.png"];

/** Logo + cores do card de cada empresa. Sem logo, o card usa o azul do astronauta e o satélite. */
export interface Brand {
  logo?: { src: string; width: number; height: number };
  /** fundo do card, tom do texto (claro/escuro) e cor de destaque */
  bg: string;
  fg: "light" | "dark";
  accent?: string;
}

const NO_LOGO: Brand = { bg: "#3b3bd4", fg: "light" };
const EDUPULSES_LOGO = { src: "/logos/edupulses.webp", width: 900, height: 236 };

export interface Job {
  company: string;
  brand: Brand;
  start: string;
  /** sem `end`: emprego atual */
  end?: string;
  stack: string[];
}

/** Experiências, da mais recente para a mais antiga. Textos ficam nos dicionários, na mesma ordem. */
export const jobs: Job[] = [
  {
    company: "Organny",
    // laranja do foguete e da faixa do site, texto em tinta
    brand: { logo: { src: "/logos/organny.webp", width: 900, height: 241 }, bg: "#ff5b14", fg: "dark", accent: "#111214" },
    start: "2025-07",
    stack: ["Laravel", "Livewire", "PHP 8.4", "Alpine.js", "Tailwind", "Pest", "Playwright"],
  },
  { company: "Lekko", brand: NO_LOGO, start: "2024-06", end: "2024-10", stack: ["Next.js", "ShadCN UI", "Tailwind", "Docker"] },
  {
    company: "Edupulses",
    // logo de edupulses.io; roxo do nome
    brand: { logo: EDUPULSES_LOGO, bg: "#4e2a84", fg: "light", accent: "#00aec6" },
    start: "2024-05",
    end: "2024-09",
    stack: ["Vue 3", "Pinia", "Sass", "Bootstrap", "VueQuill"],
  },
  {
    company: "VH Consultoria e Sistemas",
    // azul-petróleo e laranja da logo
    brand: { logo: { src: "/logos/vh-consultoria.webp", width: 678, height: 498 }, bg: "#48a8c0", fg: "dark", accent: "#ea7e1e" },
    start: "2022-07",
    end: "2024-06",
    stack: ["Angular", "Next.js", "Redux", "TypeScript", "Jest", "Nest.js", "Strapi"],
  },
  {
    company: "Edupulses",
    // ciano do símbolo
    brand: { logo: EDUPULSES_LOGO, bg: "#00a2d8", fg: "dark", accent: "#4e2a84" },
    start: "2021-12",
    end: "2022-07",
    stack: ["Vue 2", "Firebase", "Sass", "Bootstrap", "PHP"],
  },
];

/** Tecnologias citadas na trajetória, sem repetição. */
export const technologies = Array.from(new Set(jobs.flatMap((j) => j.stack)));
