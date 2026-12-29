import cvEn from '../assets/cv.pdf';
import cvEs from '../assets/cv.pdf';

export type Lang = 'en' | 'es';

const en = {
  ogLocale: 'en_GB',
  homeTitle: 'Mariano Padularrosa | Salesforce Specialist in Argentina',
  metaDescription:
    'Salesforce specialist in Argentina with 5 certifications. Apex, LWC, integrations, Flows, Sales Cloud and Service Cloud.',
  skip: 'Skip to content',
  downloadCv: 'Download CV',
  download: 'Download',
  cvFile: 'Mariano_Padularrosa_CV.pdf',
  backToTop: 'Back to top',
  nav: { home: 'Home', experience: 'Experience', blog: 'Blog', menu: 'Open main menu' },
  hero: {
    kicker: 'Professional Portfolio',
    intro:
      'Certified Salesforce specialist based in Argentina. I design robust, scalable solutions and optimize critical business processes across the Salesforce ecosystem.',
    contact: "Let's talk",
    photoAlt: 'Mariano Padularrosa, Salesforce Specialist',
    years: 'Years of experience',
    certs: 'Salesforce certs',
    projects: 'Projects',
    sealLabel: 'Expeditioner: see my Trailblazer profile',
  },
  clients: 'Brands I have delivered Salesforce work for',
  work: {
    kicker: 'Selected work',
    title: ['Problems, and what I', 'decided'],
    intro: 'Clients are anonymised by sector. Details are shared only where I have permission to share them.',
    client: 'Client',
    problem: 'The problem',
    decision: 'The decision',
    outcome: 'The outcome',
  },
  stack: {
    title: 'Tech Stack',
    cloud: 'Salesforce Core & Clouds',
    sfDev: 'Development & DevOps',
    logic: 'Backend & Logic',
    web: 'Frontend & Web',
    integrations: 'Integrations',
  },
  certifications: { title: 'Salesforce Certifications', open: 'View all', close: 'Close' },
  experience: {
    title: 'Work Experience',
    present: 'Present',
    profound: [
      'Lead Salesforce CRM customization, development, and integrations focused on Sales Cloud projects.',
      'Partner on RevOps processes, security models, scalable architectures, and data models.',
      'Build complex process automations and full-stack solutions using Flows, LWC, Aura, Apex, REST APIs, Python, n8n, JavaScript, Claude Code, and Cursor Code Pro.',
      'Develop custom CPQ functionality and standardize CI/CD release management using Salesforce DevOps Center and GitHub.',
      'Configure OwnBackup for production data protection and disaster recovery.',
    ],
    cloudgaia: [
      'Led Salesforce customization, development, integrations, process automation, and agile delivery across Sales, Service, Financial, and Insurance industries.',
      'Integrated Salesforce with Azure Cognitive Services, Monday.com, and external APIs.',
    ],
    findo: [
      'Implemented backend RESTful APIs and microservices for a fintech B2B/B2C application.',
      'Managed AWS deployment and CI/CD DevOps scripting using Java, Spring Boot, and PostgreSQL.',
    ],
    movistar: [
      'Built backend APIs for digital-channel web applications and mobile applications.',
      'Performed load and stress testing with LoadRunner and collaborated across agile product, marketing, SOA, and architecture teams.',
    ],
    telecom: [
      'Worked in the Integration and Technology Department on online billing solutions.',
      'Handled middleware, Diameter, SOAP, SQL, Python, and Bash integration work, plus UAT and QA testing.',
    ],
    isban: [
      'Developed Java and PL/SQL solutions for banking systems, wholesale exchanges, foreign-currency quotation, internal audit, and laundering-prevention workflows.',
      'Supported AFIP compliance and managed Oracle 11g and SQL Server databases.',
    ],
    utn: [
      'Developed judiciary and legal-database reporting solutions.',
      'Automated statistics using SQL Server, PL/SQL, Visual Basic, and Java.',
    ],
  },
  projects: {
    title: ['Open source &', 'side projects'],
    intro: 'Small projects I have built and published and presentations performed. Not client work.',
    github: 'View GitHub',
    repo: 'View Repository',
    article: 'View Article',
    post: 'View Post',
    popups:
      'Live presentation in Barcelona about "PopUps package and Screen Flow" at the #WomenInTech event for 20+ talented Trailblazers.',
    datatable:
      'A Salesforce Lightning Web Component (LWC) datatable with inline editing, custom picklist and lookup columns, and Apex backend integration to bulk-update related records on a single screen.',
    avonni:
      'A proof of concept that adapts the Avonni LWC library: a calendar on the Opportunity record page, plus an Account datatable with button icons and metrics powered by Apex.',
    news:
      'An LWC that shows the latest NewsAPI.org headlines on the Salesforce home page, filtered by a configurable category and powered by a cacheable Apex REST callout.',
    interfaces: 'Interfaces',
  },
  contact: {
    title: ["Let's talk", 'Salesforce'],
    subtitle: 'A role, a project or just a question',
    intro:
      'Tell me what you have in mind: the team, the clouds you work with and what you need to get done. Spanish or English, both work.',
    mailSubject: 'Hello from your portfolio',
    booking: 'Book a 30-minute call',
    cardTitle: 'Email me directly',
    cardButton: 'Send me an email',
    cardText: 'A few lines are enough: who you are, what you need and how to reach you. I read every message myself.',
    linkedin: ['Prefer LinkedIn?', 'Message me there'],
    form: {
      name: 'Name',
      namePlaceholder: 'Your name',
      email: 'Work email',
      emailPlaceholder: 'you@company.com',
      topic: 'What is it about',
      topicPlaceholder: 'Select one...',
      topicJob: 'A role',
      topicProject: 'A project',
      topicOther: 'Something else',
      message: 'Message',
      messagePlaceholder: 'What you have in mind, in a few lines.',
      honeypot: 'Do not fill this in',
      send: 'Send',
      sending: 'Sending...',
      sent: 'Sent',
      retry: 'Try again',
      privacy: 'Your details are used only to answer you. Nothing is stored, shared or added to a list.',
      invalid: 'Please fill in every field so I can actually reply.',
      success: 'Got it. I will read it and reply by email.',
      failure:
        'That did not go through. Please email mariano.padularrosa@gmail.com directly — I do not want to lose your message.',
    },
  },
  footer: {
    about: 'I design and build Salesforce solutions: Apex, LWC, integrations and Agentforce.',
    facts: ['Spain (CET)', 'Spanish and English', 'Salesforce certifications'],
    elsewhere: 'Elsewhere',
    blog: 'ImpulsaForce blog',
    trailblazer: 'Trailblazer profile',
    community: 'ImpulsaForce is a community project, not a company.',
  },
  notFound: {
    title: 'Page not found — Mariano Padularrosa',
    heading: 'Page not found',
    intro: 'This page does not exist or has moved. Everything about my work is on the home page.',
    home: 'Go to home',
  },
  blog: {
    title: 'Blog — Mariano Padularrosa',
    description: 'Articles and notes on Salesforce LWC, Apex, integrations, and Flow by Mariano Padularrosa on Medium.',
    heading: 'Medium Blog',
    intro: 'Technical articles, LWC deep dives, and Salesforce tips published on Medium.',
    follow: 'Visit Medium Profile',
    readMore: 'Read on Medium',
    home: 'Back to home',
  },
};

const es: typeof en = {
  ogLocale: 'es_ES',
  homeTitle: 'Mariano Padularrosa | Especialista Salesforce en Argentina',
  metaDescription:
    'Especialista Salesforce en Argentina con 5 certificaciones. Apex, LWC, integraciones, Flows, Sales Cloud y Service Cloud.',
  skip: 'Saltar al contenido',
  downloadCv: 'Descargar CV',
  download: 'Descargar',
  cvFile: 'Mariano_Padularrosa_CV.pdf',
  backToTop: 'Volver arriba',
  nav: { home: 'Inicio', experience: 'Experiencia', blog: 'Blog', menu: 'Abrir el menú' },
  hero: {
    kicker: 'Portfolio profesional',
    intro:
      'Especialista Salesforce certificado, en Argentina. Diseño soluciones robustas y escalables y optimizo procesos de negocio críticos dentro del ecosistema Salesforce.',
    contact: 'Hablemos',
    photoAlt: 'Mariano Padularrosa, Especialista Salesforce',
    years: 'Años de experiencia',
    certs: 'Certificaciones',
    projects: 'Proyectos',
    sealLabel: 'Expeditioner: ver mi perfil de Trailblazer',
  },
  clients: 'Marcas para las que he trabajado con Salesforce',
  work: {
    kicker: 'Casos',
    title: ['Problemas, y lo que', 'decidí'],
    intro: 'Los clientes aparecen solo por sector. Doy detalles únicamente cuando tengo permiso para darlos.',
    client: 'Cliente',
    problem: 'El problema',
    decision: 'La decisión',
    outcome: 'El resultado',
  },
  stack: {
    title: 'Tecnologías',
    cloud: 'Clouds de Salesforce',
    sfDev: 'Desarrollo y DevOps',
    logic: 'Backend y lógica',
    web: 'Frontend y web',
    integrations: 'Integraciones',
  },
  certifications: { title: 'Certificaciones Salesforce', open: 'Ver todas', close: 'Cerrar' },
  experience: {
    title: 'Experiencia',
    present: 'Actualidad',
    profound: [
      'Liderazgo de personalización, desarrollo e integraciones de Salesforce CRM con foco en proyectos de Sales Cloud.',
      'Colaboración en procesos de RevOps, modelos de seguridad, arquitecturas escalables y modelos de datos.',
      'Construcción de automatizaciones complejas y soluciones full-stack usando Flows, LWC, Aura, Apex, REST APIs, Python, n8n, JavaScript, Claude Code y Cursor Code Pro.',
      'Desarrollo de funcionalidad CPQ a medida y estandarización de CI/CD con Salesforce DevOps Center y GitHub.',
      'Configuración de OwnBackup para protección de datos en producción y recuperación ante desastres.',
    ],
    cloudgaia: [
      'Liderazgo en personalización, desarrollo, integraciones, automatización de procesos y entregas ágiles en Salesforce para las industrias de Ventas, Servicios, Finanzas y Seguros.',
      'Integración de Salesforce con Azure Cognitive Services, Monday.com y APIs externas.',
    ],
    findo: [
      'Implementación de APIs RESTful y microservicios backend para una aplicación fintech B2B/B2C.',
      'Gestión de despliegues en AWS y scripts de CI/CD DevOps con Java, Spring Boot y PostgreSQL.',
    ],
    movistar: [
      'Desarrollo de APIs backend para aplicaciones web de canales digitales y aplicaciones móviles.',
      'Pruebas de carga y estrés con LoadRunner y trabajo colaborativo con equipos ágiles de producto, marketing, SOA y arquitectura.',
    ],
    telecom: [
      'Trabajo en el Departamento de Integración y Tecnología en soluciones de facturación en línea.',
      'Integraciones con middleware, Diameter, SOAP, SQL, Python y Bash, además de pruebas UAT y QA.',
    ],
    isban: [
      'Desarrollo en Java y PL/SQL para sistemas bancarios, operaciones mayoristas, cotización de divisas, auditoría interna y prevención de lavado.',
      'Soporte de cumplimiento AFIP y administración de bases de datos Oracle 11g y SQL Server.',
    ],
    utn: [
      'Desarrollo de soluciones de reportes judiciales y bases de datos legales.',
      'Automatización de estadísticas con SQL Server, PL/SQL, Visual Basic y Java.',
    ],
  },
  projects: {
    title: ['Código abierto y', 'proyectos propios'],
    intro: 'Pequeños proyectos que he creado y publicado, y presentaciones realizadas. No son trabajos para clientes.',
    github: 'Ver GitHub',
    repo: 'Ver repositorio',
    article: 'Ver artículo',
    post: 'Ver publicación',
    popups:
      'Presentación en vivo en Barcelona sobre "PopUps package and Screen Flow" en el evento #WomenInTech ante más de 20 Trailblazers.',
    datatable:
      'Un componente Lightning Web Component (LWC) de tabla de datos para Salesforce con edición en línea, columnas personalizadas de picklist y lookup, e integración con Apex para actualizar registros relacionados desde una misma pantalla.',
    avonni:
      'Prueba de concepto que adapta la librería LWC de Avonni: un calendario en la página de Oportunidad y una tabla de Cuentas con botones de icono y métricas obtenidas con Apex.',
    news:
      'Un LWC que muestra los últimos titulares de NewsAPI.org en la página de inicio de Salesforce, filtrados por una categoría configurable y con una llamada REST cacheable en Apex.',
    interfaces: 'Interfaces',
  },
  contact: {
    title: ['Hablemos de', 'Salesforce'],
    subtitle: 'Un puesto, un proyecto o solo una duda',
    intro:
      'Cuéntame qué tienes en mente: el equipo, los clouds con los que trabajáis y qué necesitáis sacar adelante. En español o en inglés, como prefieras.',
    mailSubject: 'Te escribo desde tu portfolio',
    booking: 'Reservar una llamada de 30 minutos',
    cardTitle: 'Escríbeme directamente',
    cardButton: 'Enviarme un correo',
    cardText: 'Con unas líneas basta: quién eres, qué necesitas y cómo contactar contigo. Leo todos los mensajes yo mismo.',
    linkedin: ['¿Prefieres LinkedIn?', 'Escríbeme por allí'],
    form: {
      name: 'Nombre',
      namePlaceholder: 'Tu nombre',
      email: 'Correo de trabajo',
      emailPlaceholder: 'tu@empresa.com',
      topic: 'De qué se trata',
      topicPlaceholder: 'Elige una opción...',
      topicJob: 'Un puesto',
      topicProject: 'Un proyecto',
      topicOther: 'Otra cosa',
      message: 'Mensaje',
      messagePlaceholder: 'Qué tienes en mente, en unas líneas.',
      honeypot: 'No rellenes este campo',
      send: 'Enviar',
      sending: 'Enviando...',
      sent: 'Enviado',
      retry: 'Volver a intentarlo',
      privacy: 'Uso tus datos solo para responderte. No se guardan, no se comparten ni se añaden a ninguna lista.',
      invalid: 'Rellena todos los campos para que pueda responderte.',
      success: 'Recibido. Lo leeré y te responderé por correo.',
      failure:
        'No se ha podido enviar. Escríbeme directamente a mariano.padularrosa@gmail.com: no quiero perder tu mensaje.',
    },
  },
  footer: {
    about: 'Diseño y construyo soluciones en Salesforce: Apex, LWC, integraciones y Agentforce.',
    facts: ['España (CET)', 'Español e inglés', 'certificaciones Salesforce'],
    elsewhere: 'También en',
    blog: 'Blog de ImpulsaForce',
    trailblazer: 'Perfil de Trailblazer',
    community: 'ImpulsaForce es un proyecto de comunidad, no una empresa.',
  },
  notFound: {
    title: 'Página no encontrada — Mariano Padularrosa',
    heading: 'Página no encontrada',
    intro: 'Esta página no existe o ha cambiado de sitio. Todo sobre mi trabajo está en la portada.',
    home: 'Ir al inicio',
  },
  blog: {
    title: 'Blog — Mariano Padularrosa',
    description: 'Artículos y notas sobre Salesforce LWC, Apex, integraciones y Flow por Mariano Padularrosa en Medium.',
    heading: 'Blog en Medium',
    intro: 'Artículos técnicos, guías de LWC y consejos de Salesforce publicados en Medium.',
    follow: 'Ver perfil en Medium',
    readMore: 'Leer en Medium',
    home: 'Volver al inicio',
  },
};

const texts = { en, es };
const cv = { en: cvEn, es: cvEs };

export function useI18n(locale: string | undefined) {
  const lang: Lang = locale === 'es' ? 'es' : 'en';
  return { lang, t: texts[lang], cv: cv[lang], href: (path: string) => localePath(path, lang) };
}

export function localePath(path: string, lang: Lang) {
  return lang === 'es' ? `/es${path}` : path;
}
