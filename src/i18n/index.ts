import cvEn from '../assets/cv.pdf';
import cvEs from '../assets/cv.pdf';

export type Lang = 'en' | 'es';

const en = {
  ogLocale: 'en_GB',
  homeTitle: 'Mariano Padularrosa | Salesforce Architect in Argentina',
  metaDescription:
    'Salesforce architect in Spain with 13 certifications, including Application, Data and Sharing & Visibility Architect. Apex, LWC, integrations and Agentforce.',
  skip: 'Skip to content',
  downloadCv: 'Download CV',
  download: 'Download',
  cvFile: 'David_Roman_CV.pdf',
  backToTop: 'Back to top',
  nav: { home: 'Home', experience: 'Experience', blog: 'Blog', menu: 'Open main menu' },
  hero: {
    kicker: 'Professional Portfolio',
    intro:
      'Certified Salesforce architect based in Argentina. I design robust, scalable architectures and optimize critical business processes across the Salesforce ecosystem.',
    contact: "Let's talk",
    photoAlt: 'Mariano Padularrosa, Salesforce Architect',
    years: 'Years of experience',
    certs: 'Salesforce certs',
    projects: 'Projects',
    sealLabel: 'All-Star Ranger: see my Trailblazer profile',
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
    sirocco:
      'Development of scalable solutions for international clients under SAFe methodology. Specialized in Apex, Lightning Web Components (LWC) and complex integrations, with deployment via Copado.',
    inetum:
      'Technical reference in Salesforce architecture, designing secure and scalable solutions. Team leadership and definition of CI/CD strategies and system evolution.',
    omegaLead:
      'Lead in designing advanced solutions integrating Agentforce. Mentoring junior profiles, optimizing critical processes, and code review under CI/CD standards.',
    omegaConsultant:
      'Implementation of multi-sector automations and integrations. Responsible for data migrations, secure environment configuration, and advanced development in Apex and LWC.',
    omegaDeveloper:
      'Platform customization and business process automation focused on Sales and Service Cloud, ensuring maintainable and scalable solutions.',
  },
  projects: {
    title: ['Open source &', 'side projects'],
    intro: 'Small tools I have built and published. Not client work.',
    github: 'View GitHub',
    repo: 'View Repository',
    sheets:
      'A Python tool that automates file renaming in Google Drive based on data extracted from Google Sheets, significantly improving organization and workflow efficiency.',
    freecram:
      'This Node.js project automates the extraction of web questions and answers to generate organized JSON files and an auto-grading Excel template for self-assessment.',
    portfolio:
      'A personal portfolio website built with Astro, showcasing projects and blog posts with a focus on performance, SEO, and modern web design principles.',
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
        'That did not go through. Please email davidromancastellano@gmail.com directly — I do not want to lose your message.',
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
    description: 'The ImpulsaForce blog is under construction. Notes on Salesforce architecture, coming later.',
    heading: 'Blog under construction',
    intro: 'I am preparing notes on Salesforce architecture, in Spanish and English. Until they are ready, you can find me on LinkedIn.',
    follow: 'Follow me on LinkedIn',
    home: 'Back to home',
  },
};

const es: typeof en = {
  ogLocale: 'es_ES',
  homeTitle: 'Mariano Padularrosa | Arquitecto Salesforce en Argentina',
  metaDescription:
    'Arquitecto Salesforce en España con 13 certificaciones, entre ellas Application, Data y Sharing & Visibility Architect. Apex, LWC, integraciones y Agentforce.',
  skip: 'Saltar al contenido',
  downloadCv: 'Descargar CV',
  download: 'Descargar',
  cvFile: 'CV_David_Roman.pdf',
  backToTop: 'Volver arriba',
  nav: { home: 'Inicio', experience: 'Experiencia', blog: 'Blog', menu: 'Abrir el menú' },
  hero: {
    kicker: 'Portfolio profesional',
    intro:
      'Arquitecto Salesforce certificado, en España. Diseño arquitecturas robustas y escalables y optimizo procesos de negocio críticos dentro del ecosistema Salesforce.',
    contact: 'Hablemos',
    photoAlt: 'Mariano Padularrosa, Arquitecto Salesforce',
    years: 'Años de experiencia',
    certs: 'Certificaciones',
    projects: 'Proyectos',
    sealLabel: 'All-Star Ranger: ver mi perfil de Trailblazer',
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
    sirocco:
      'Desarrollo de soluciones escalables para clientes internacionales con metodología SAFe. Especializado en Apex, Lightning Web Components (LWC) e integraciones complejas, con despliegue mediante Copado.',
    inetum:
      'Referente técnico en arquitectura Salesforce, con el diseño de soluciones seguras y escalables. Liderazgo de equipo y definición de estrategias de CI/CD y de la evolución del sistema.',
    omegaLead:
      'Responsable del diseño de soluciones avanzadas con Agentforce. Mentoría de perfiles júnior, optimización de procesos críticos y revisión de código con estándares de CI/CD.',
    omegaConsultant:
      'Implementación de automatizaciones e integraciones en varios sectores. Responsable de migraciones de datos, configuración de entornos seguros y desarrollo avanzado en Apex y LWC.',
    omegaDeveloper:
      'Personalización de la plataforma y automatización de procesos de negocio en Sales y Service Cloud, con soluciones escalables y fáciles de mantener.',
  },
  projects: {
    title: ['Código abierto y', 'proyectos propios'],
    intro: 'Pequeñas herramientas que he creado y publicado. No son trabajos para clientes.',
    github: 'Ver GitHub',
    repo: 'Ver repositorio',
    sheets:
      'Herramienta en Python que renombra archivos de Google Drive automáticamente a partir de los datos de una hoja de Google Sheets, para ordenar mejor y trabajar más rápido.',
    freecram:
      'Proyecto en Node.js que extrae preguntas y respuestas de la web y genera archivos JSON ordenados y una plantilla de Excel que se corrige sola, para autoevaluarse.',
    portfolio:
      'Portfolio personal hecho con Astro, con proyectos y artículos, y especial atención al rendimiento, el SEO y el diseño web actual.',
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
        'No se ha podido enviar. Escríbeme directamente a davidromancastellano@gmail.com: no quiero perder tu mensaje.',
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
    description: 'El blog de ImpulsaForce está en construcción. Más adelante, notas sobre arquitectura Salesforce.',
    heading: 'Blog en construcción',
    intro: 'Estoy preparando notas sobre arquitectura Salesforce, en español y en inglés. Mientras tanto, me encuentras en LinkedIn.',
    follow: 'Sígueme en LinkedIn',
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
