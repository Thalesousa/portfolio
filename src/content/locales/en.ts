import type { Dictionary } from "../types";

export const en: Dictionary = {
  meta: {
    title: "Thales Sousa | Full-stack developer",
    description:
      "Portfolio of Thales Sousa, a full-stack developer based in Brazil. End-to-end web products, AI in the daily workflow and LLMs built into the product. Open to freelance work and full-time roles.",
    keywords: [
      "full-stack developer",
      "front-end developer",
      "freelance web developer",
      "remote developer Brazil",
      "LLM integration",
      "applied AI",
    ],
    llmsLinkTitle: "Summary for AI assistants",
    ogAlt: "Thales Sousa, full-stack developer",
  },
  role: "Full-stack dev",
  intro: "I build web products end to end. I code alongside AI agents and know how to put LLMs inside what I ship.",
  status: "Open to freelance work and full-time roles",
  heroLeft: "From layout to deploy",
  heroRight: "AI in the workflow",
  nav: {
    label: "Main",
    about: "About",
    services: "What I do",
    experience: "Experience",
    contact: "Contact",
    cta: "Get in touch",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    menuHeader: "Navigation",
    findMe: "Find me",
    downloadCv: "Download résumé",
    language: "Language",
  },
  hero: {
    ctaPrimary: "Get in touch",
    ctaSecondary: "See experience",
    ctaCv: "Download résumé",
    imageAlt: "Astronaut waving while floating on a pool ring",
    panelAlt: "",
  },
  brands: { label: "I've shipped work for", ariaLabel: "Brands I've worked with" },
  about: {
    title: "About me",
    text: "I started on an education platform with live classes. Then came the Estácio university portal, a billing system and plenty of campaign landing pages. Today AI is part of my everyday work: I use LLMs and agents to write code, and I know how to integrate these models into a product.",
    highlights: [
      "Estácio's portal, a high-traffic site",
      "Landing pages for Rock in Rio",
      "Invoices paid by PIX and boleto",
      "Live competitive quizzes",
      "AI and agents in my workflow",
    ],
  },
  services: {
    heading: ["What I solve.", "The stack comes second."],
    items: [
      {
        title: "High-traffic sites",
        text: "Almost two years on the Estácio portal, with reusable components and tests so changes ship without fear.",
      },
      {
        title: "Campaigns on deadline",
        text: "Landing pages with campaign deadlines: ENEM, Fortnite, Rock in Rio and Casimiro.",
      },
      {
        title: "Billing and payments",
        text: "One-off and recurring invoices, paid by PIX, boleto or card, with tax invoice issuing.",
      },
      {
        title: "Real-time products",
        text: "Live competitive quizzes and slides that later learned to handle asynchronous interaction too.",
      },
      {
        title: "AI inside the product",
        text: "I integrate LLMs into products: where the model fits, what it receives and what comes back to the screen.",
      },
      {
        title: "Coding with agents",
        text: "I use agents every day to write, review and test code. The stack matters less; judgment matters more.",
      },
    ],
    banners: [
      ["From layout to deploy", "Product", "Interface"],
      ["AI every day", "Agents", "LLMs in the product"],
      ["Edtech", "Higher education", "Payments"],
    ],
  },
  numbers: {
    ariaLabel: "Numbers",
    heading: ["By the numbers.", "No padding."],
    text: "I've worked in education, higher education and payments. These days I'm closer to AI.",
    years: "years writing code, since {year}",
    companies: "companies, from edtech to payments",
    areas: "sectors: edtech, higher education, payments and AI",
    areaList: ["Edtech", "Higher education", "Payments", "Applied AI"],
  },
  experience: {
    heading: ["Where I've worked.", "Most recent first."],
    stackLabel: "Stack",
    carouselLabel: "Experience",
    prev: "Previous",
    next: "Next",
    duration: { year: ["year", "years"], month: ["month", "months"], and: "and", label: "at the company", present: "present" },
    items: [
      {
        role: "Full-stack developer",
        headline: ["OrderMe on Laravel,", "from quote to invoiced order."],
        description:
          "I joined Organny to run OrderMe, the order management system the company sells to sales teams. I built checkout with Pix and card payments through Rede, made-to-order sales with approval before the customer, the integration with the Omie ERP and the feed that warns sales reps when a quote is about to go cold.",
      },
      {
        role: "Freelance front-end developer",
        headline: ["Lekko", "billing with PIX, boleto and cards."],
        description:
          "Maintained Lekko's payments platform, which issues tax invoices and one-off or recurring bills. Customers pay by PIX, boleto or card. I built reusable components with ShadCN UI, and the whole environment ran on Docker.",
      },
      {
        role: "Front-end developer",
        headline: ["Edupulses on Vue 3,", "from real time to async."],
        description:
          "Came back to Edupulses to rebuild the front-end architecture in Vue 3. The platform only worked in real time and now also supports asynchronous interaction. I built the Q&A modules, slide management and the competitive quizzes.",
      },
      {
        role: "Full-stack developer",
        roleNote: "placed at the YDUQS group",
        headline: ["Estácio", "at scale, from portal to campaigns."],
        description:
          "Almost two years on Estácio's products, a high-traffic website. I worked on the brand portal in Angular and in React with Next.js, following Atomic Design with Jest tests. I built campaign landing pages (ENEM, Fortnite, Rock in Rio, Casimiro) and maintained Nest.js services backed by Strapi.",
      },
      {
        role: "Front-end developer",
        headline: ["Edupulses", "first real-time features."],
        description:
          "New features and bug fixes in Vue 2. Data came from Firebase in real time, on a non-relational database. Now and then I also worked on PHP sites.",
      },
    ],
  },
  contact: {
    heading: ["Let's talk?", "Freelance or full-time."],
    text: "I'm open to freelance projects and full-time roles. Write below or email me directly.",
    email: "Email",
    socials: "Socials",
    name: "Name",
    message: "Message",
    send: "Send message",
    sending: "Sending...",
    cv: "Résumé",
    sent: "Message sent!",
    failed: "The message didn't go through. Try again or email me directly.",
  },
  footer: {
    label: "Footer",
    navigation: "Navigation",
    socials: "Socials",
    contact: "Contact",
    downloadCv: "Download résumé",
    backToTop: "Back to top",
  },
  llms: {
    about: "About",
    highlights: "Highlights",
    services: "What I solve",
    experience: "Experience",
    technologies: "Technologies",
    contact: "Contact",
    site: "Website",
    form: "Contact form",
    stack: "Stack",
  },
};
