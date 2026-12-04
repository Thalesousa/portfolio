import type { Dictionary } from "../types";

export const es: Dictionary = {
  meta: {
    title: "Thales Sousa | Desarrollador full stack",
    description:
      "Portafolio de Thales Sousa, desarrollador full stack en Brasil. Productos web de principio a fin, con IA en el flujo de trabajo y LLMs integrados al producto. Disponible para proyectos freelance y puestos de trabajo.",
    keywords: [
      "desarrollador full stack",
      "desarrollador front-end",
      "desarrollador web freelance",
      "desarrollador remoto Brasil",
      "integración de LLMs",
      "IA aplicada",
    ],
    llmsLinkTitle: "Resumen para asistentes de IA",
    ogAlt: "Thales Sousa, desarrollador full stack",
  },
  role: "Dev full stack",
  intro: "Construyo productos web de principio a fin. Programo junto a agentes de IA y sé poner LLMs dentro de lo que entrego.",
  status: "Disponible para freelance y empleo",
  heroLeft: "Del diseño al deploy",
  heroRight: "IA en el flujo de trabajo",
  nav: {
    label: "Principal",
    about: "Sobre mí",
    services: "Qué hago",
    experience: "Trayectoria",
    contact: "Contacto",
    cta: "Hablemos",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    menuHeader: "Navegación",
    findMe: "Encuéntrame",
    downloadCv: "Descargar CV",
    language: "Idioma",
  },
  hero: {
    ctaPrimary: "Hablemos",
    ctaSecondary: "Ver trayectoria",
    ctaCv: "Descargar CV",
    imageAlt: "Astronauta saludando mientras flota en un flotador",
    panelAlt: "",
  },
  brands: { label: "He entregado proyectos para", ariaLabel: "Marcas con las que trabajé" },
  about: {
    title: "Sobre mí",
    text: "Empecé en una plataforma educativa con clases en vivo. Después vinieron el portal de la universidad Estácio, un sistema de cobros y muchas landing pages de campaña. Hoy la IA es parte de mi día a día: uso LLMs y agentes para programar y sé integrar estos modelos en un producto.",
    highlights: [
      "Portal de Estácio, un sitio de mucho tráfico",
      "Landing pages para Rock in Rio",
      "Facturas con PIX y boleto",
      "Quizzes competitivos en vivo",
      "IA y agentes en mi flujo de trabajo",
    ],
  },
  services: {
    heading: ["Lo que resuelvo.", "El stack viene después."],
    items: [
      {
        title: "Sitios de mucho tráfico",
        text: "Casi dos años en el portal de Estácio, con componentes reutilizables y tests para cambiar sin miedo.",
      },
      {
        title: "Campañas a tiempo",
        text: "Landing pages con plazo de campaña: ENEM, Fortnite, Rock in Rio y Casimiro.",
      },
      {
        title: "Cobros y pagos",
        text: "Facturas únicas y recurrentes, pagadas con PIX, boleto o tarjeta, con emisión de factura fiscal.",
      },
      {
        title: "Producto en tiempo real",
        text: "Quizzes competitivos y diapositivas en vivo que luego también aceptaron interacción asíncrona.",
      },
      {
        title: "IA dentro del producto",
        text: "Sé integrar LLMs a un producto: dónde entra el modelo, qué recibe y qué vuelve a la pantalla.",
      },
      {
        title: "Programo con agentes",
        text: "Uso agentes a diario para escribir, revisar y probar código. El stack pesa menos; el criterio pesa más.",
      },
    ],
    banners: [
      ["Del diseño al deploy", "Producto", "Interfaz"],
      ["IA a diario", "Agentes", "LLMs en el producto"],
      ["Edtech", "Educación superior", "Pagos"],
    ],
  },
  numbers: {
    ariaLabel: "Números",
    heading: ["En números.", "Sin adornos."],
    text: "Trabajé en educación, educación superior y medios de pago. Ahora estoy más cerca de la IA.",
    years: "años escribiendo código, desde {year}",
    companies: "empresas, de edtech a pagos",
    areas: "sectores: edtech, educación superior, pagos e IA",
    areaList: ["Edtech", "Educación superior", "Pagos", "IA aplicada"],
  },
  experience: {
    heading: ["Dónde he trabajado.", "Del más reciente al primero."],
    stackLabel: "Stack",
    carouselLabel: "Experiencias",
    prev: "Anterior",
    next: "Siguiente",
    duration: { year: ["año", "años"], month: ["mes", "meses"], and: "y", label: "en la empresa", present: "actual" },
    items: [
      {
        role: "Fullstack",
        headline: ["OrderMe en Laravel,", "del presupuesto al pedido facturado."],
        description:
          "Entré a Organny para llevar OrderMe, el sistema de pedidos que la empresa vende a operaciones comerciales. Hice el checkout con Pix y tarjeta vía Rede, la venta por encargo con aprobación antes del cliente, la integración con el ERP Omie y el feed que avisa al vendedor cuando un presupuesto está por enfriarse.",
      },
      {
        role: "Front-end freelance",
        headline: ["Lekko", "cobros con PIX, boleto y tarjeta."],
        description:
          "Mantuve la plataforma de cobros de Lekko, que emite facturas fiscales y cobros únicos o recurrentes. El cliente paga con PIX, boleto o tarjeta. Armé componentes reutilizables con ShadCN UI y todo el entorno corría en Docker.",
      },
      {
        role: "Front-end",
        headline: ["Edupulses en Vue 3,", "del tiempo real a lo asíncrono."],
        description:
          "Volví a Edupulses para rehacer la arquitectura del front en Vue 3. La plataforma solo funcionaba en tiempo real y pasó a aceptar interacciones asíncronas. Hice los módulos de preguntas y respuestas, la gestión de diapositivas y los quizzes competitivos.",
      },
      {
        role: "Full stack",
        roleNote: "asignado al grupo YDUQS",
        headline: ["Estácio", "a escala, del portal a las campañas."],
        description:
          "Casi dos años en los productos de Estácio, un sitio con mucho tráfico. Trabajé en el portal de la marca en Angular y en React con Next.js, siguiendo Atomic Design y con tests en Jest. Hice landing pages de campaña (ENEM, Fortnite, Rock in Rio, Casimiro) y mantuve servicios en Nest.js con Strapi.",
      },
      {
        role: "Front-end",
        headline: ["Edupulses", "primeras features en tiempo real."],
        description:
          "Nuevas funcionalidades y corrección de bugs en Vue 2. Los datos venían de Firebase en tiempo real, con una base no relacional. De vez en cuando también trabajaba en sitios PHP.",
      },
    ],
  },
  contact: {
    heading: ["¿Hablamos?", "Freelance o empleo."],
    text: "Estoy abierto a proyectos freelance y a ofertas de empleo. Escríbeme aquí abajo o directo a mi correo.",
    email: "Correo",
    socials: "Redes",
    name: "Nombre",
    message: "Mensaje",
    send: "Enviar mensaje",
    sending: "Enviando...",
    cv: "CV",
    sent: "¡Mensaje enviado!",
    failed: "No se pudo enviar. Inténtalo de nuevo o escríbeme directo al correo.",
  },
  footer: {
    label: "Pie de página",
    navigation: "Navegación",
    socials: "Redes",
    contact: "Contacto",
    downloadCv: "Descargar CV",
    backToTop: "Volver arriba",
  },
  llms: {
    about: "Sobre mí",
    highlights: "Destacados",
    services: "Lo que resuelvo",
    experience: "Trayectoria",
    technologies: "Tecnologías",
    contact: "Contacto",
    site: "Sitio",
    form: "Formulario",
    stack: "Stack",
  },
};
