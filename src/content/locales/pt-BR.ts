// Texto revisado com a skill humanizer-pt-br: primeira pessoa, fatos concretos, sem fórmulas de IA.
import type { Dictionary } from "../types";

export const ptBR: Dictionary = {
  meta: {
    title: "Thales Sousa | Dev fullstack",
    description:
      "Portfólio de Thales Sousa, dev fullstack no Brasil. Produto web de ponta a ponta, com IA no fluxo de trabalho e LLMs integrados ao produto. Disponível para freelas e vagas.",
    keywords: [
      "desenvolvedor fullstack",
      "dev fullstack",
      "desenvolvedor front-end",
      "desenvolvedor web freelancer",
      "integração de LLMs",
      "IA aplicada",
    ],
    llmsLinkTitle: "Resumo para IAs",
    ogAlt: "Thales Sousa, dev fullstack",
  },
  role: "Dev fullstack",
  intro: "Construo produto web de ponta a ponta. Programo junto com agentes de IA e sei colocar LLMs dentro do que entrego.",
  status: "Disponível para freelas e vagas",
  heroLeft: "Do layout ao deploy",
  heroRight: "IA no fluxo de trabalho",
  nav: {
    label: "Principal",
    about: "Sobre",
    services: "O que faço",
    experience: "Trajetória",
    contact: "Contato",
    cta: "Fale comigo",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    menuHeader: "Navegação",
    findMe: "Me encontre",
    downloadCv: "Baixar currículo",
    language: "Idioma",
  },
  hero: {
    ctaPrimary: "Fale comigo",
    ctaSecondary: "Ver trajetória",
    ctaCv: "Baixar currículo",
    imageAlt: "Astronauta acenando, boiando numa boia",
    panelAlt: "",
  },
  brands: { label: "Já entreguei projetos para", ariaLabel: "Marcas atendidas" },
  about: {
    title: "Sobre mim",
    text: "Comecei numa plataforma de educação com aulas ao vivo. Depois vieram o portal da Estácio, um sistema de cobrança e muita landing page de campanha. Hoje a IA faz parte do meu dia a dia: uso LLMs e agentes para programar e sei integrar esses modelos em produto.",
    highlights: [
      "Portal da Estácio, um site de muito tráfego",
      "Landing pages para o Rock in Rio",
      "Faturas com PIX e boleto",
      "Quizzes competitivos ao vivo",
      "IA e agentes no fluxo de trabalho",
    ],
  },
  services: {
    heading: ["O que eu resolvo.", "A stack vem depois."],
    items: [
      {
        title: "Sites de muito tráfego",
        text: "Quase dois anos no portal da Estácio, com componentes reaproveitáveis e testes para mexer sem medo.",
      },
      { title: "Campanhas no ar", text: "Landing pages com prazo de campanha: ENEM, Fortnite, Rock in Rio e Casimiro." },
      {
        title: "Cobrança e pagamentos",
        text: "Faturas avulsas e recorrentes, pagas por PIX, boleto ou cartão, com emissão de nota fiscal.",
      },
      {
        title: "Produto em tempo real",
        text: "Quizzes competitivos e slides ao vivo, que depois passaram a aceitar interação assíncrona.",
      },
      {
        title: "IA dentro do produto",
        text: "Sei integrar LLMs a um produto: onde o modelo entra, o que ele recebe e o que volta para a tela.",
      },
      {
        title: "Programo com agentes",
        text: "Uso agentes no dia a dia para escrever, revisar e testar código. A stack pesa menos, o critério pesa mais.",
      },
    ],
    banners: [
      ["Do layout ao deploy", "Produto", "Interface"],
      ["IA no dia a dia", "Agentes", "LLMs no produto"],
      ["Edtech", "Ensino superior", "Pagamentos"],
    ],
  },
  numbers: {
    ariaLabel: "Números",
    heading: ["Em números.", "Sem enfeite."],
    text: "Já trabalhei com educação, ensino superior e meios de pagamento. Agora estou mais perto de IA.",
    years: "anos escrevendo código, desde {year}",
    companies: "empresas, de edtech a pagamentos",
    areas: "setores: edtech, ensino superior, pagamentos e IA",
    areaList: ["Edtech", "Ensino superior", "Pagamentos", "IA aplicada"],
  },
  experience: {
    heading: ["Onde já trabalhei.", "Do mais recente ao primeiro."],
    stackLabel: "Stack",
    carouselLabel: "Experiências",
    prev: "Anterior",
    next: "Próximo",
    duration: { year: ["ano", "anos"], month: ["mês", "meses"], and: "e", label: "na empresa", present: "atual" },
    items: [
      {
        role: "Fullstack",
        headline: ["OrderMe em Laravel,", "do orçamento ao pedido faturado."],
        description:
          "Entrei na Organny para tocar o OrderMe, o sistema de pedidos que a empresa vende para operações comerciais. Fiz o checkout com Pix e cartão pela Rede, a venda sob encomenda com liberação antes do cliente, a integração com o ERP Omie e o feed que avisa o vendedor quando um orçamento está para esfriar.",
      },
      {
        role: "Front-end freelancer",
        headline: ["Lekko", "cobrança com PIX, boleto e cartão."],
        description:
          "Dei manutenção na plataforma de recebimentos da Lekko, que emite notas fiscais e faturas avulsas ou recorrentes. O cliente paga por PIX, boleto ou cartão. Montei componentes reaproveitáveis com ShadCN UI e o ambiente inteiro rodava em Docker.",
      },
      {
        role: "Front-end",
        headline: ["Edupulses em Vue 3,", "do tempo real ao assíncrono."],
        description:
          "Voltei à Edupulses para refazer a arquitetura do front em Vue 3. A plataforma só funcionava em tempo real e passou a aceitar interações assíncronas. Fiz os módulos de perguntas e respostas, a gestão de slides e os quizzes competitivos.",
      },
      {
        role: "Fullstack",
        roleNote: "alocado no grupo YDUQS",
        headline: ["Estácio", "em escala, do portal às campanhas."],
        description:
          "Quase dois anos nos produtos da Estácio, um site com muito tráfego. Trabalhei no portal da marca em Angular e em React com Next.js, seguindo Atomic Design e com testes em Jest. Fiz landing pages de campanha (ENEM, Fortnite, Rock in Rio, Casimiro) e mantive serviços em Nest.js com Strapi.",
      },
      {
        role: "Front-end",
        headline: ["Edupulses", "primeiras features em tempo real."],
        description:
          "Novas funcionalidades e correção de bugs em Vue 2. Os dados vinham do Firebase em tempo real, com banco não relacional. De vez em quando também mexia em sites PHP.",
      },
    ],
  },
  contact: {
    heading: ["Vamos conversar?", "Freela ou vaga."],
    text: "Estou aberto a freelas e a vagas. Escreve aqui embaixo ou manda direto pro meu e-mail.",
    email: "E-mail",
    socials: "Redes",
    name: "Nome",
    message: "Mensagem",
    send: "Enviar mensagem",
    sending: "Enviando...",
    cv: "Currículo",
    sent: "Mensagem enviada!",
    failed: "Não deu para enviar. Tente de novo ou escreva direto para o e-mail.",
  },
  footer: {
    label: "Rodapé",
    navigation: "Navegação",
    socials: "Redes",
    contact: "Contato",
    downloadCv: "Baixar currículo",
    backToTop: "Voltar ao topo",
  },
  llms: {
    about: "Sobre",
    highlights: "Destaques",
    services: "O que eu resolvo",
    experience: "Trajetória",
    technologies: "Tecnologias",
    contact: "Contato",
    site: "Site",
    form: "Formulário",
    stack: "Stack",
  },
};
