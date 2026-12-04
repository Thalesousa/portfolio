export interface Dictionary {
  meta: {
    title: string;
    description: string;
    keywords: string[];
    llmsLinkTitle: string;
    ogAlt: string;
  };
  role: string;
  intro: string;
  status: string;
  heroLeft: string;
  heroRight: string;
  nav: {
    label: string;
    about: string;
    services: string;
    experience: string;
    contact: string;
    cta: string;
    openMenu: string;
    closeMenu: string;
    menuHeader: string;
    findMe: string;
    downloadCv: string;
    language: string;
  };
  hero: { ctaPrimary: string; ctaSecondary: string; ctaCv: string; imageAlt: string; panelAlt: string };
  brands: { label: string; ariaLabel: string };
  about: { title: string; text: string; highlights: string[] };
  services: {
    heading: [string, string];
    items: { title: string; text: string }[];
    banners: string[][];
  };
  numbers: {
    ariaLabel: string;
    heading: [string, string];
    text: string;
    years: string; // use {year} para o ano de início
    companies: string;
    areas: string;
    areaList: string[];
  };
  experience: {
    heading: [string, string];
    stackLabel: string;
    carouselLabel: string;
    prev: string;
    next: string;
    /** duração: unidades no singular/plural e o complemento ("na empresa") */
    duration: { year: [string, string]; month: [string, string]; and: string; label: string; present: string };
    /** headline: [parte em destaque, continuação mais apagada], no estilo das stories do Mintlify. */
    /** roleNote: detalhe do cargo, exibido em fonte menor (ex.: alocação em cliente) */
    items: { role: string; roleNote?: string; headline: [string, string]; description: string }[];
  };
  contact: {
    heading: [string, string];
    text: string;
    email: string;
    socials: string;
    name: string;
    message: string;
    send: string;
    sending: string;
    cv: string;
    sent: string;
    failed: string;
  };
  footer: { label: string; navigation: string; socials: string; contact: string; downloadCv: string; backToTop: string };
  llms: { about: string; highlights: string; services: string; experience: string; technologies: string; contact: string; site: string; form: string; stack: string };
}
