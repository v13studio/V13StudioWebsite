import type { Locale } from './config'

export interface Dictionary {
  meta: { title: string; description: string; keywords: string[] }
  nav: {
    home: string
    services: string
    work: string
    process: string
    about: string
    contact: string
    blog: string
    tools: string
  }
  menu: {
    eyebrow: string
  }
  hero: {
    eyebrow: string
    line1: string
    line2: string
    line3: string
    subtitle: string
    ctaWork: string
    ctaContact: string
    scroll: string
  }
  services: {
    metaTitle: string
    metaDescription: string
    statementHeading: string
    statementBody: string
    stack: string[]
    eyebrow: string
    headingTop: string
    headingAccent: string
    intro: string
    items: { title: string; description: string }[]
    howWeWorkHeading: string
    faqHeading: string
    faq: { q: string; a: string }[]
    techHeading: string
    techGroups: { category: string; items: string[] }[]
  }
  process: {
    eyebrow: string
    headingTop: string
    headingAccent: string
    intro: string
    durationLabel: string
    steps: { title: string; tagline: string; description: string; duration: string }[]
  }
  portfolio: {
    metaTitle: string
    metaDescription: string
    eyebrow: string
    headingTop: string
    headingAccent: string
    ctaText: string
    ctaLink: string
    viewProject: string
    scroll: string
    all: string
    detailHeading: string
    clientLabel: string
    roleLabel: string
    challengeLabel: string
    resultLabel: string
  }
  about: {
    metaTitle: string
    metaDescription: string
    eyebrow: string
    title: string
    statement: string
    intro: string
    pillars: { title: string; description: string }[]
    headingTop: string
    headingAccent: string
    p1: string
    p2: string
    location: string
    founded: string
    teamHeading: string
    valuesHeading: string
    values: { title: string; description: string }[]
  }
  contact: {
    eyebrow: string
    headingTop: string
    headingAccent: string
    intro: string
    location: string
    nameLabel: string
    emailLabel: string
    messageLabel: string
    ctaProject: string
    phoneLabel: string
    phoneValue: string
    addressLabel: string
    send: string
    sending: string
    errorTitle: string
    errorText: string
    errorMailto: string
    successTitle: string
    successText: string
    consentText: string
    consentLink: string
  }
  footer: {
    tagline: string
    barcelonaTime: string
    rights: string
    privacy: string
    terms: string
    legalNotice: string
    cookies: string
    navHeading: string
    socialHeading: string
    legalHeading: string
  }
  blog: {
    title: string
    backHome: string
    intro: string
    aiDisclosure: string
    minRead: string
    comingSoon: string
    backToBlog: string
    cta: string
    sources: string
    featured: string
    readArticle: string
  }
  legal: {
    backHome: string
    lastUpdated: string
    moreDocuments: string
  }
  stats: { heading: string }
  viewMore: string
}

const en: Dictionary = {
  meta: {
    title: 'V13 Studio | Custom Software, Apps and Web Development',
    description:
      'Independent software studio in Tarragona, Spain. Custom mobile apps, websites and backends from the same team that builds and runs its own products.',
    keywords: [
      'software development studio',
      'web development',
      'mobile app development',
      'React Native development',
      'Next.js development',
      'UX/UI design',
      'product strategy',
      'backend engineering',
      'AI integration',
      'software studio Spain',
      'Catalonia',
      'Tarragona',
    ],
  },
  nav: {
    home: 'Home',
    services: 'Services',
    work: 'Work',
    process: 'Process',
    about: 'About',
    contact: 'Contact',
    blog: 'Blog',
    tools: 'Tools',
  },
  menu: {
    eyebrow: 'Menu — V13 Studio',
  },
  hero: {
    eyebrow: 'V13 Studio',
    line1: 'BUILD',
    line2: 'BEYOND',
    line3: 'ORDINARY',
    subtitle: 'We build your product the way we build our own',
    ctaWork: 'View Work',
    ctaContact: 'Start Project',
    scroll: 'Scroll to Explore',
  },
  services: {
    metaTitle: 'Services: Apps, Web and Custom Software',
    metaDescription:
      'Product strategy, UX/UI design, React Native apps, Next.js websites, backend and AI. Fixed price for a fixed scope, and the first call is free.',
    statementHeading: 'What we do.',
    statementBody:
      'Mobile apps, websites and the systems behind them. We design it, build it, ship it and keep it running. And you always talk to the person doing the work, not a salesperson.',
    stack: ['React', 'Node.js', 'Python', 'AWS', 'Azure', 'Docker', 'Kubernetes'],
    eyebrow: 'Services',
    headingTop: 'From idea',
    headingAccent: 'to production',
    intro:
      'From first sketch to production: strategy, design, web and mobile development, backend and AI. This is what we do every day.',
    items: [
      {
        title: 'Product Strategy',
        description:
          'Before any code, we cut: what goes in the first version, what waits and what you can skip. You leave with a fixed scope and a price that stays put.',
      },
      {
        title: 'UX/UI Design',
        description:
          "Screens people get without a manual. You see a clickable prototype before we build anything, so you can change your mind while it's still free.",
      },
      {
        title: 'Mobile Apps',
        description:
          'iOS and Android from one React Native codebase. We also handle the parts nobody wants: App Store review, store listings and updates.',
      },
      {
        title: 'Web Development',
        description:
          'Websites and web apps with React and Next.js: fast, accessible and easy for Google to find. This site and V13 Tools are built this way.',
      },
      {
        title: 'Backend and Data',
        description:
          'APIs, databases, payments and real-time features with Node.js and PostgreSQL. Tested, monitored and wired with alerts, so we hear about a bug before your users do.',
      },
      {
        title: 'AI Integration',
        description:
          'Assistants, search and automation on Claude and OpenAI models, only where they save real work. We pick the reliable option over the demo that breaks on Monday.',
      },
    ],
    howWeWorkHeading: 'How we work',
    faqHeading: 'What people usually ask',
    faq: [
      {
        q: 'How much does it cost?',
        a: 'It depends on the scope, so the first thing we do is pin it down with you. For a defined project: a fixed price, in writing, before we start. For a product that will keep growing: a monthly rate. The first call is free, and we follow it up with a written estimate.',
      },
      {
        q: 'How long does it take?',
        a: 'A full product usually takes 8 to 16 weeks from the first conversation to launch: 1 or 2 for strategy, 2 to 4 for design and architecture, and the rest in development sprints. We agree on the timeline before starting and you see progress every sprint, not a surprise at the end.',
      },
      {
        q: 'Who will I be talking to?',
        a: 'The people who design and build your product. There are no salespeople or account managers in between, so what we agree on a call is what gets built.',
      },
      {
        q: "I don't have a technical team. Is that a problem?",
        a: "Not at all, it's the usual case. We take care of the domain, hosting, app store publishing and maintenance, and explain it without jargon. You make the business decisions and we handle the technical side.",
      },
      {
        q: 'Can you take over a project that has already started?',
        a: 'Yes. We review the code first and tell you plainly what can be kept and what is worth redoing. Sometimes the answer is "most of it is fine", and that makes it cheaper.',
      },
      {
        q: 'What happens after launch?',
        a: "That's when it gets interesting. We watch errors and metrics, fix what comes up and keep improving the product if you want us to. And if you'd rather run it with your own team, we hand it over documented.",
      },
    ],
    techHeading: 'What we build with',
    techGroups: [
      { category: 'Languages', items: ['TypeScript', 'JavaScript', 'HTML', 'CSS'] },
      { category: 'Frontend', items: ['React', 'Angular', 'Next.js', 'Astro', 'Tailwind CSS', 'Material UI', 'react-router-dom', 'TanStack Query', 'Zustand', 'MobX', 'Framer Motion', 'i18next'] },
      { category: 'Mobile', items: ['React Native', 'Expo'] },
      { category: 'Backend', items: ['Node.js', 'NestJS', 'Express', 'Zod', 'Swagger'] },
      { category: 'Data & Storage', items: ['PostgreSQL', 'Redis', 'Prisma', 'Drizzle ORM', 'Supabase', 'Firebase', 'AWS S3'] },
      { category: 'DevOps & CI/CD', items: ['Vercel', 'Railway', 'Cloudflare DNS', 'GitHub Actions', 'ESLint', 'Prettier'] },
      { category: 'Testing', items: ['Jest', 'Vitest', 'Playwright'] },
      { category: 'Observability & APIs', items: ['Sentry', 'PostHog', 'Grafana Cloud', 'Pino', 'Resend'] },
      { category: 'AI', items: ['Anthropic API', 'Claude Agent SDK', 'OpenAI API'] },
    ],
  },
  process: {
    eyebrow: 'How we work',
    headingTop: 'Our',
    headingAccent: 'process',
    intro:
      'Four phases with clear deliverables. This is how a project moves from idea to production, and what you get at each step.',
    durationLabel: 'Duration',
    steps: [
      {
        title: 'Understand',
        tagline: 'What to build, what to skip',
        description:
          'One or two weeks to pin down the problem, who it is for and what fits in the first version. It ends with scope, price and dates in writing.',
        duration: '1-2 weeks',
      },
      {
        title: 'Design',
        tagline: 'A prototype before any code',
        description:
          'Clickable screens and the technical decisions made: data, integrations, app stores. You try it on your phone before a single line of code exists.',
        duration: '2-4 weeks',
      },
      {
        title: 'Build',
        tagline: 'Progress you can try',
        description:
          'Short sprints, each ending with a version you can open and use. Changes of direction come early, which is when they are cheap.',
        duration: '6-12 weeks',
      },
      {
        title: 'Launch',
        tagline: 'Ship, then keep improving',
        description:
          'We publish, get through store review and stay to watch errors and metrics. Launch is when the real data starts coming in.',
        duration: 'Ongoing',
      },
    ],
  },
  portfolio: {
    metaTitle: 'Projects and Our Own Products',
    metaDescription:
      'Cybergarage, V13 Tools, MyYummiBite and WhiteLabelGym: mobile apps, web platforms and backends built at V13 Studio, with the challenge and the result behind each one.',
    eyebrow: 'Made in-house',
    headingTop: 'Projects',
    headingAccent: 'push boundaries',
    ctaText: 'Is yours next?',
    ctaLink: 'Tell us about it',
    viewProject: 'View Project',
    scroll: 'Scroll to Explore',
    all: 'All',
    detailHeading: 'Project details',
    clientLabel: 'Client',
    roleLabel: 'Role',
    challengeLabel: 'Challenge',
    resultLabel: 'Result',
  },
  about: {
    metaTitle: 'About the Studio',
    metaDescription:
      'Independent software studio based in Roquetes, Tarragona. We build our own products and custom software, and you always talk to the people doing the work.',
    eyebrow: 'About us',
    title: 'About',
    statement: 'A small studio on purpose. We build custom software, and our own too.',
    intro:
      "V13 Studio is an independent software studio based in Roquetes, in the Terres de l'Ebre region of Catalonia. We design and run four products of our own, so when we talk about timelines, app stores or maintenance, it isn't theory. It's what we do every day.",
    pillars: [
      {
        title: 'Product',
        description: "Four products of our own in the works. What we recommend to you, we've already tried with our own money.",
      },
      {
        title: 'Direct line',
        description: 'You talk to the people who design and code. No salespeople in between, so what we agree is what gets built.',
      },
      {
        title: 'Engineering',
        description: 'Tests, security, GDPR and monitoring from day one. Code another team can inherit without crying.',
      },
    ],
    headingTop: 'Small',
    headingAccent: 'on purpose.',
    p1: "V13 Studio is an independent software studio based in Roquetes, in the Terres de l'Ebre region of Catalonia. We bring more than 5 years of experience building software, and we apply the same standards to your project as to our own products: Cybergarage, V13 Tools, MyYummiBite and WhiteLabelGym.",
    p2: "Staying small is a choice. Whoever takes your first call is the one who designs and codes, and when a project needs more hands we bring in people we trust. We work remotely with clients anywhere, and if you're nearby, we meet in person.",
    location: 'ROQUETES, TARRAGONA',
    founded: '5+ years of experience',
    teamHeading: 'All in-house',
    valuesHeading: "Where we don't compromise",
    values: [
      {
        title: 'Craft',
        description:
          "The details people notice even if they can't name them: a screen that responds instantly, copy that reads clearly the first time, code that is just as readable a year later. That's where the extra hour goes.",
      },
      {
        title: 'Ownership',
        description:
          "Your product isn't a ticket in a queue. We flag risks early, suggest the cheaper route when there is one and stand behind what we deliver.",
      },
      {
        title: 'Honesty',
        description:
          'If something won\'t work, we tell you before it costs you money. Also when the answer is "you don\'t need to build this".',
      },
    ],
  },
  contact: {
    eyebrow: "Let's talk",
    headingTop: 'Got something',
    headingAccent: 'in mind?',
    intro:
      'Have a project in mind? Tell us about it. A person, not a bot, reads every message and gets back to you within 24 hours.',
    location: 'Roquetes 43520, Tarragona, Spain',
    nameLabel: 'Name',
    emailLabel: 'Email',
    messageLabel: 'Message',
    ctaProject: 'Book a free first call',
    phoneLabel: 'Tel',
    phoneValue: '+34 650 851 990',
    addressLabel: 'Address',
    send: 'Send Message',
    sending: 'Sending…',
    errorTitle: 'Something went wrong',
    errorText: 'Your message could not be sent. Please try again, or email us directly at',
    errorMailto: 'v13studio@v13studio.com',
    successTitle: 'Message received',
    successText: "We'll reply within 24 hours to set up a first call. It's free, with no strings attached.",
    consentText: 'I have read and accept the',
    consentLink: 'Privacy Policy',
  },
  footer: {
    tagline:
      'Independent software studio based in Roquetes, Tarragona. Custom apps, websites and backends, plus products of our own.',
    barcelonaTime: 'Roquetes time',
    rights: 'V13 Studio. All rights reserved.',
    privacy: 'Privacy',
    terms: 'Terms',
    legalNotice: 'Legal Notice',
    cookies: 'Cookies',
    navHeading: 'Navigation',
    socialHeading: 'Social',
    legalHeading: 'Legal',
  },
  blog: {
    title: 'Journal',
    backHome: 'V13 Studio',
    intro:
      'Daily news on software and AI: releases, models and tools that change how products get built.',
    aiDisclosure: 'AI-generated, reviewed by the V13 Studio team',
    minRead: 'min read',
    comingSoon: 'New articles coming soon.',
    backToBlog: 'Blog',
    cta: 'Tell us what you want to build',
    sources: 'Sources',
    featured: 'Featured',
    readArticle: 'Read article',
  },
  legal: {
    backHome: '← V13 STUDIO',
    lastUpdated: 'Last updated',
    moreDocuments: 'More documents',
  },
  stats: { heading: 'By the numbers' },
  viewMore: 'View more',
}

const es: Dictionary = {
  meta: {
    title: 'V13 Studio | Desarrollo de apps, webs y software a medida',
    description:
      'Estudio de software independiente en Tarragona. Apps móviles, webs y backends a medida, hechos por el mismo equipo que construye sus propios productos.',
    keywords: [
      'desarrollo de software',
      'desarrollo web',
      'desarrollo de aplicaciones móviles',
      'React Native',
      'Next.js',
      'diseño UX/UI',
      'estrategia de producto',
      'desarrollo backend',
      'integración de IA',
      'estudio de software España',
      'Cataluña',
      'Tarragona',
    ],
  },
  nav: {
    home: 'Inicio',
    services: 'Servicios',
    work: 'Proyectos',
    process: 'Proceso',
    about: 'Nosotros',
    contact: 'Contacto',
    blog: 'Blog',
    tools: 'Herramientas',
  },
  menu: {
    eyebrow: 'Menú — V13 Studio',
  },
  hero: {
    eyebrow: 'V13 Studio',
    line1: 'CREAMOS',
    line2: 'MÁS ALLÁ',
    line3: 'DE LO COMÚN',
    subtitle: 'Construimos tu producto como construimos los nuestros',
    ctaWork: 'Ver Trabajo',
    ctaContact: 'Iniciar Proyecto',
    scroll: 'Desliza para Explorar',
  },
  services: {
    metaTitle: 'Servicios: apps, webs y software a medida',
    metaDescription:
      'Estrategia de producto, diseño UX/UI, apps con React Native, webs con Next.js, backend e IA. Precio cerrado por alcance cerrado y primera llamada gratis.',
    statementHeading: 'Qué hacemos.',
    statementBody:
      'Apps móviles, webs y los sistemas que las sostienen. Lo diseñamos, lo programamos, lo publicamos y lo mantenemos en marcha. Y hablas siempre con quien lo está haciendo, no con un comercial.',
    stack: ['React', 'Node.js', 'Python', 'AWS', 'Azure', 'Docker', 'Kubernetes'],
    eyebrow: 'Servicios',
    headingTop: 'De la idea',
    headingAccent: 'a producción',
    intro:
      'Del primer boceto a producción: estrategia, diseño, desarrollo web y móvil, backend e IA. Esto es lo que hacemos cada día.',
    items: [
      {
        title: 'Estrategia de producto',
        description:
          'Antes de escribir código, recortamos: qué entra en la primera versión, qué espera y qué sobra. Sales con un alcance cerrado y un precio que no se mueve.',
      },
      {
        title: 'Diseño UX/UI',
        description:
          'Pantallas que se entienden sin manual. Te enseñamos un prototipo navegable antes de programar, para que cambies de opinión cuando todavía sale gratis.',
      },
      {
        title: 'Apps móviles',
        description:
          'iOS y Android con un solo código en React Native. También nos ocupamos de lo que nadie quiere hacer: la revisión de Apple, las fichas de tienda y las actualizaciones.',
      },
      {
        title: 'Desarrollo web',
        description:
          'Webs y aplicaciones con React y Next.js: rápidas, accesibles y preparadas para que Google las encuentre. Esta web y V13 Tools están hechas así.',
      },
      {
        title: 'Backend y datos',
        description:
          'APIs, bases de datos, pagos y tiempo real con Node.js y PostgreSQL. Con tests, monitorización y alertas, para enterarnos de un fallo antes que tus usuarios.',
      },
      {
        title: 'Integración de IA',
        description:
          'Asistentes, búsqueda y automatización con modelos de Claude y OpenAI, solo donde ahorran trabajo de verdad. Preferimos algo fiable a la demo que falla el lunes.',
      },
    ],
    howWeWorkHeading: 'Cómo trabajamos',
    faqHeading: 'Lo que nos suelen preguntar',
    faq: [
      {
        q: '¿Cuánto cuesta?',
        a: 'Depende del alcance, así que lo primero es cerrarlo contigo. Si el proyecto está definido, precio cerrado y por escrito antes de empezar. Si es un producto que va a seguir creciendo, una tarifa mensual. La primera llamada es gratis y después te mandamos una estimación por escrito.',
      },
      {
        q: '¿Cuánto se tarda?',
        a: 'Un producto completo suele ir de 8 a 16 semanas entre la primera conversación y el lanzamiento: 1 o 2 de estrategia, de 2 a 4 de diseño y arquitectura, y el resto de desarrollo en sprints. Acordamos el calendario antes de empezar y ves avances en cada sprint, no una sorpresa al final.',
      },
      {
        q: '¿Con quién voy a hablar?',
        a: 'Con quien diseña y programa tu producto. No hay comerciales ni gestores de cuenta en medio, así que lo que acordamos en una llamada es lo que se construye.',
      },
      {
        q: 'No tengo equipo técnico. ¿Es un problema?',
        a: 'Al contrario, es lo habitual. Nos ocupamos del dominio, el alojamiento, la publicación en las tiendas y el mantenimiento, y te lo explicamos sin jerga. Tú decides sobre tu negocio y de lo técnico nos encargamos nosotros.',
      },
      {
        q: '¿Podéis seguir un proyecto que ya está empezado?',
        a: 'Sí. Primero revisamos el código y te decimos con franqueza qué se aprovecha y qué conviene rehacer. A veces la respuesta es «casi todo sirve», y entonces sale más barato.',
      },
      {
        q: '¿Qué pasa después del lanzamiento?',
        a: 'Que empieza lo interesante. Vigilamos errores y métricas, corregimos lo que salga y seguimos mejorando el producto si quieres. Y si prefieres llevarlo con tu propio equipo, te lo entregamos documentado.',
      },
    ],
    techHeading: 'Con qué lo construimos',
    techGroups: [
      { category: 'Lenguajes', items: ['TypeScript', 'JavaScript', 'HTML', 'CSS'] },
      { category: 'Frontend', items: ['React', 'Angular', 'Next.js', 'Astro', 'Tailwind CSS', 'Material UI', 'react-router-dom', 'TanStack Query', 'Zustand', 'MobX', 'Framer Motion', 'i18next'] },
      { category: 'Móvil', items: ['React Native', 'Expo'] },
      { category: 'Backend', items: ['Node.js', 'NestJS', 'Express', 'Zod', 'Swagger'] },
      { category: 'Datos y almacenamiento', items: ['PostgreSQL', 'Redis', 'Prisma', 'Drizzle ORM', 'Supabase', 'Firebase', 'AWS S3'] },
      { category: 'DevOps y CI/CD', items: ['Vercel', 'Railway', 'Cloudflare DNS', 'GitHub Actions', 'ESLint', 'Prettier'] },
      { category: 'Testing', items: ['Jest', 'Vitest', 'Playwright'] },
      { category: 'Observabilidad y APIs', items: ['Sentry', 'PostHog', 'Grafana Cloud', 'Pino', 'Resend'] },
      { category: 'IA', items: ['Anthropic API', 'Claude Agent SDK', 'OpenAI API'] },
    ],
  },
  process: {
    eyebrow: 'Cómo trabajamos',
    headingTop: 'Nuestro',
    headingAccent: 'proceso',
    intro:
      'Cuatro fases con entregables claros. Así avanza un proyecto de la idea a producción, y esto es lo que recibes en cada paso.',
    durationLabel: 'Duración',
    steps: [
      {
        title: 'Entender',
        tagline: 'Qué construir y qué no',
        description:
          'Una o dos semanas para aclarar qué problema resolvemos, para quién y qué cabe en la primera versión. Termina con alcance, precio y fechas por escrito.',
        duration: '1-2 semanas',
      },
      {
        title: 'Diseñar',
        tagline: 'Prototipo antes que código',
        description:
          'Pantallas navegables y decisiones técnicas tomadas: datos, integraciones, tiendas. Lo pruebas en tu móvil antes de que exista una línea de código.',
        duration: '2-4 semanas',
      },
      {
        title: 'Construir',
        tagline: 'Avances que puedes tocar',
        description:
          'Sprints cortos, y cada uno termina con una versión que puedes abrir y usar. Los cambios de rumbo llegan pronto, que es cuando cuestan poco.',
        duration: '6-12 semanas',
      },
      {
        title: 'Lanzar',
        tagline: 'Publicar y seguir mejorando',
        description:
          'Publicamos, pasamos la revisión de las tiendas y nos quedamos vigilando errores y métricas. El lanzamiento es cuando empiezan a llegar los datos de verdad.',
        duration: 'Continuo',
      },
    ],
  },
  portfolio: {
    metaTitle: 'Proyectos y productos propios',
    metaDescription:
      'Cybergarage, V13 Tools, MyYummiBite y WhiteLabelGym: apps móviles, plataformas web y backends hechos en V13 Studio, con el reto y el resultado de cada uno.',
    eyebrow: 'Hecho en casa',
    headingTop: 'Proyectos',
    headingAccent: 'rompen límites',
    ctaText: '¿El siguiente es el tuyo?',
    ctaLink: 'Cuéntanoslo',
    viewProject: 'Ver proyecto',
    scroll: 'Desliza para Explorar',
    all: 'Todo',
    detailHeading: 'Detalle de proyectos',
    clientLabel: 'Cliente',
    roleLabel: 'Rol',
    challengeLabel: 'Reto',
    resultLabel: 'Resultado',
  },
  about: {
    metaTitle: 'Sobre el Estudio',
    metaDescription:
      'Estudio de software independiente con base en Roquetes, Tarragona. Construimos productos propios y a medida, y hablas siempre con quien hace el trabajo.',
    eyebrow: 'Sobre nosotros',
    title: 'Nosotros',
    statement: 'Un estudio pequeño a propósito. Construimos software a medida y también el nuestro.',
    intro:
      "V13 Studio es un estudio de software independiente con base en Roquetes, en las Terres de l'Ebre. Diseñamos y mantenemos cuatro productos propios, así que cuando hablamos de plazos, tiendas de apps o mantenimiento no es teoría: es lo que hacemos a diario.",
    pillars: [
      {
        title: 'Producto',
        description: 'Cuatro productos propios en marcha. Lo que te recomendamos ya lo hemos probado antes con nuestro dinero.',
      },
      {
        title: 'Trato directo',
        description: 'Hablas con quien diseña y programa. Sin comerciales en medio, lo acordado es lo que se construye.',
      },
      {
        title: 'Ingeniería',
        description: 'Tests, seguridad, RGPD y monitorización desde el primer día. Código que otro equipo puede heredar sin llorar.',
      },
    ],
    headingTop: 'Pequeños',
    headingAccent: 'a propósito.',
    p1: "V13 Studio es un estudio de software independiente con base en Roquetes, en las Terres de l'Ebre. Sumamos más de 5 años de experiencia construyendo software, y aplicamos el mismo criterio a tu proyecto que a nuestros propios productos: Cybergarage, V13 Tools, MyYummiBite y WhiteLabelGym.",
    p2: 'Ser pequeños es una decisión. Quien te atiende en la primera llamada es quien diseña y programa, y cuando un proyecto pide más manos ampliamos el equipo con gente de confianza. Trabajamos en remoto con clientes de cualquier sitio y, si estás cerca, quedamos en persona.',
    location: 'ROQUETES, TARRAGONA',
    founded: 'Más de 5 años de experiencia',
    teamHeading: 'Todo en casa',
    valuesHeading: 'En qué no cedemos',
    values: [
      {
        title: 'Oficio',
        description:
          'Los detalles que se notan aunque nadie sepa nombrarlos: una pantalla que responde al instante, un texto que se entiende a la primera, un código que se lee igual de bien un año después. Ahí es donde gastamos la hora extra.',
      },
      {
        title: 'Responsabilidad',
        description:
          'Tu producto no es un ticket en una cola. Avisamos de los riesgos pronto, proponemos el camino barato cuando existe y damos la cara por lo que entregamos.',
      },
      {
        title: 'Honestidad',
        description:
          'Si algo no va a funcionar, te lo decimos antes de que te cueste dinero. También cuando la respuesta es «esto no hace falta construirlo».',
      },
    ],
  },
  contact: {
    eyebrow: 'Hablemos',
    headingTop: '¿Tienes algo',
    headingAccent: 'en mente?',
    intro:
      '¿Tienes un proyecto en mente? Cuéntanoslo. Lo lee una persona, no un bot, y te responde en menos de 24 horas.',
    location: 'Roquetes 43520, Tarragona, España',
    nameLabel: 'Nombre',
    emailLabel: 'Email',
    messageLabel: 'Mensaje',
    ctaProject: 'Pide tu primera llamada gratis',
    phoneLabel: 'Tel',
    phoneValue: '+34 650 851 990',
    addressLabel: 'Dirección',
    send: 'Enviar Mensaje',
    sending: 'Enviando…',
    errorTitle: 'Algo ha fallado',
    errorText: 'No se ha podido enviar el mensaje. Inténtalo de nuevo o escríbenos directamente a',
    errorMailto: 'v13studio@v13studio.com',
    successTitle: 'Mensaje recibido',
    successText: 'Te respondemos en menos de 24 horas para agendar la primera llamada. Es gratis y sin compromiso.',
    consentText: 'He leído y acepto la',
    consentLink: 'Política de Privacidad',
  },
  footer: {
    tagline:
      'Estudio de software independiente con base en Roquetes, Tarragona. Apps, webs y backends a medida, y también nuestros propios productos.',
    barcelonaTime: 'Hora de Roquetes',
    rights: 'V13 Studio. Todos los derechos reservados.',
    privacy: 'Privacidad',
    terms: 'Términos',
    legalNotice: 'Aviso Legal',
    cookies: 'Cookies',
    navHeading: 'Navegación',
    socialHeading: 'Social',
    legalHeading: 'Legal',
  },
  blog: {
    title: 'Diario',
    backHome: 'V13 Studio',
    intro:
      'Noticias diarias de software e IA: lanzamientos, modelos y herramientas que cambian cómo se construye producto.',
    aiDisclosure: 'Generado con IA y revisado por el equipo de V13 Studio',
    minRead: 'min de lectura',
    comingSoon: 'Próximamente nuevos artículos.',
    backToBlog: 'Blog',
    cta: 'Cuéntanos qué quieres construir',
    sources: 'Fuentes',
    featured: 'Destacado',
    readArticle: 'Leer artículo',
  },
  legal: {
    backHome: '← V13 STUDIO',
    lastUpdated: 'Última actualización',
    moreDocuments: 'Más documentos',
  },
  stats: { heading: 'En cifras' },
  viewMore: 'Ver más',
}

const ca: Dictionary = {
  meta: {
    title: "V13 Studio | Desenvolupament d'apps, webs i programari a mida",
    description:
      'Estudi de programari independent a Tarragona. Apps mòbils, webs i backends a mida, fets pel mateix equip que construeix els seus propis productes.',
    keywords: [
      'desenvolupament de programari',
      'desenvolupament web',
      'aplicacions mòbils',
      'React Native',
      'Next.js',
      'disseny UX/UI',
      'estratègia de producte',
      'desenvolupament backend',
      "integració d'IA",
      'estudi de programari',
      'Catalunya',
      'Tarragona',
    ],
  },
  nav: {
    home: 'Inici',
    services: 'Serveis',
    work: 'Projectes',
    process: 'Procés',
    about: 'Nosaltres',
    contact: 'Contacte',
    blog: 'Blog',
    tools: 'Eines',
  },
  menu: {
    eyebrow: 'Menú — V13 Studio',
  },
  hero: {
    eyebrow: 'V13 Studio',
    line1: 'CREEM',
    line2: 'MÉS ENLLÀ',
    line3: 'DEL COMÚ',
    subtitle: 'Construïm el teu producte com construïm els nostres',
    ctaWork: 'Veure Treball',
    ctaContact: 'Iniciar Projecte',
    scroll: 'Desplaça per Explorar',
  },
  services: {
    metaTitle: 'Serveis: apps, webs i programari a mida',
    metaDescription:
      'Estratègia de producte, disseny UX/UI, apps amb React Native, webs amb Next.js, backend i IA. Preu tancat per abast tancat i primera trucada gratis.',
    statementHeading: 'Què fem.',
    statementBody:
      'Apps mòbils, webs i els sistemes que les sostenen. Ho dissenyem, ho programem, ho publiquem i ho mantenim en marxa. I parles sempre amb qui ho està fent, no amb un comercial.',
    stack: ['React', 'Node.js', 'Python', 'AWS', 'Azure', 'Docker', 'Kubernetes'],
    eyebrow: 'Serveis',
    headingTop: 'De la idea',
    headingAccent: 'a producció',
    intro:
      "Del primer esbós a producció: estratègia, disseny, desenvolupament web i mòbil, backend i IA. Això és el que fem cada dia.",
    items: [
      {
        title: 'Estratègia de producte',
        description:
          "Abans d'escriure codi, retallem: què entra a la primera versió, què espera i què sobra. En surts amb un abast tancat i un preu que no es mou.",
      },
      {
        title: 'Disseny UX/UI',
        description:
          "Pantalles que s'entenen sense manual. T'ensenyem un prototip navegable abans de programar, perquè canviïs d'opinió quan encara surt gratis.",
      },
      {
        title: 'Apps mòbils',
        description:
          "iOS i Android amb un sol codi en React Native. També ens ocupem del que ningú vol fer: la revisió d'Apple, les fitxes de botiga i les actualitzacions.",
      },
      {
        title: 'Desenvolupament web',
        description:
          'Webs i aplicacions amb React i Next.js: ràpides, accessibles i preparades perquè Google les trobi. Aquesta web i V13 Tools estan fetes així.',
      },
      {
        title: 'Backend i dades',
        description:
          "APIs, bases de dades, pagaments i temps real amb Node.js i PostgreSQL. Amb tests, monitoratge i alertes, per assabentar-nos d'un error abans que els teus usuaris.",
      },
      {
        title: "Integració d'IA",
        description:
          'Assistents, cerca i automatització amb models de Claude i OpenAI, només on estalvien feina de debò. Preferim una cosa fiable a la demo que falla dilluns.',
      },
    ],
    howWeWorkHeading: 'Com treballem',
    faqHeading: 'El que ens solen preguntar',
    faq: [
      {
        q: 'Quant costa?',
        a: "Depèn de l'abast, així que el primer és tancar-lo amb tu. Si el projecte està definit, preu tancat i per escrit abans de començar. Si és un producte que continuarà creixent, una tarifa mensual. La primera trucada és gratis i després t'enviem una estimació per escrit.",
      },
      {
        q: 'Quant es triga?',
        a: "Un producte complet sol anar de 8 a 16 setmanes entre la primera conversa i el llançament: 1 o 2 d'estratègia, de 2 a 4 de disseny i arquitectura, i la resta de desenvolupament en sprints. Acordem el calendari abans de començar i veus avenços a cada sprint, no una sorpresa al final.",
      },
      {
        q: 'Amb qui parlaré?',
        a: 'Amb qui dissenya i programa el teu producte. No hi ha comercials ni gestors de comptes pel mig, així que el que acordem en una trucada és el que es construeix.',
      },
      {
        q: 'No tinc equip tècnic. És un problema?',
        a: "Al contrari, és el més habitual. Ens ocupem del domini, l'allotjament, la publicació a les botigues i el manteniment, i t'ho expliquem sense argot. Tu decideixes sobre el teu negoci i de la part tècnica ens n'encarreguem nosaltres.",
      },
      {
        q: 'Podeu continuar un projecte que ja està començat?',
        a: "Sí. Primer revisem el codi i et diem amb franquesa què s'aprofita i què convé refer. De vegades la resposta és «gairebé tot serveix», i llavors surt més barat.",
      },
      {
        q: 'Què passa després del llançament?',
        a: "Que comença la part interessant. Vigilem errors i mètriques, corregim el que surti i continuem millorant el producte si vols. I si prefereixes portar-lo amb el teu propi equip, te l'entreguem documentat.",
      },
    ],
    techHeading: 'Amb què ho construïm',
    techGroups: [
      { category: 'Llenguatges', items: ['TypeScript', 'JavaScript', 'HTML', 'CSS'] },
      { category: 'Frontend', items: ['React', 'Angular', 'Next.js', 'Astro', 'Tailwind CSS', 'Material UI', 'react-router-dom', 'TanStack Query', 'Zustand', 'MobX', 'Framer Motion', 'i18next'] },
      { category: 'Mòbil', items: ['React Native', 'Expo'] },
      { category: 'Backend', items: ['Node.js', 'NestJS', 'Express', 'Zod', 'Swagger'] },
      { category: 'Dades i emmagatzematge', items: ['PostgreSQL', 'Redis', 'Prisma', 'Drizzle ORM', 'Supabase', 'Firebase', 'AWS S3'] },
      { category: 'DevOps i CI/CD', items: ['Vercel', 'Railway', 'Cloudflare DNS', 'GitHub Actions', 'ESLint', 'Prettier'] },
      { category: 'Testing', items: ['Jest', 'Vitest', 'Playwright'] },
      { category: 'Observabilitat i APIs', items: ['Sentry', 'PostHog', 'Grafana Cloud', 'Pino', 'Resend'] },
      { category: 'IA', items: ['Anthropic API', 'Claude Agent SDK', 'OpenAI API'] },
    ],
  },
  process: {
    eyebrow: 'Com treballem',
    headingTop: 'El nostre',
    headingAccent: 'procés',
    intro:
      'Quatre fases amb lliurables clars. Així avança un projecte de la idea a producció, i això és el que reps a cada pas.',
    durationLabel: 'Durada',
    steps: [
      {
        title: 'Entendre',
        tagline: 'Què construir i què no',
        description:
          'Una o dues setmanes per aclarir quin problema resolem, per a qui i què cap a la primera versió. Acaba amb abast, preu i dates per escrit.',
        duration: '1-2 setmanes',
      },
      {
        title: 'Dissenyar',
        tagline: 'Prototip abans que codi',
        description:
          'Pantalles navegables i decisions tècniques preses: dades, integracions, botigues. Ho proves al teu mòbil abans que existeixi una línia de codi.',
        duration: '2-4 setmanes',
      },
      {
        title: 'Construir',
        tagline: 'Avenços que pots tocar',
        description:
          'Sprints curts, i cadascun acaba amb una versió que pots obrir i fer servir. Els canvis de rumb arriben aviat, que és quan costen poc.',
        duration: '6-12 setmanes',
      },
      {
        title: 'Llançar',
        tagline: 'Publicar i seguir millorant',
        description:
          'Publiquem, passem la revisió de les botigues i ens quedem vigilant errors i mètriques. El llançament és quan comencen a arribar les dades de debò.',
        duration: 'Continu',
      },
    ],
  },
  portfolio: {
    metaTitle: 'Projectes i productes propis',
    metaDescription:
      'Cybergarage, V13 Tools, MyYummiBite i WhiteLabelGym: apps mòbils, plataformes web i backends fets a V13 Studio, amb el repte i el resultat de cadascun.',
    eyebrow: 'Fet a casa',
    headingTop: 'Projectes',
    headingAccent: 'trenquen límits',
    ctaText: 'El següent és el teu?',
    ctaLink: "Explica'ns-ho",
    viewProject: 'Veure projecte',
    scroll: 'Desplaça per Explorar',
    all: 'Tot',
    detailHeading: 'Detall de projectes',
    clientLabel: 'Client',
    roleLabel: 'Rol',
    challengeLabel: 'Repte',
    resultLabel: 'Resultat',
  },
  about: {
    metaTitle: "Sobre l'Estudi",
    metaDescription:
      'Estudi de programari independent amb base a Roquetes, Tarragona. Construïm productes propis i a mida, i parles sempre amb qui fa la feina.',
    eyebrow: 'Sobre nosaltres',
    title: 'Nosaltres',
    statement: 'Un estudi petit a propòsit. Construïm programari a mida i també el nostre.',
    intro:
      "V13 Studio és un estudi de programari independent amb base a Roquetes, a les Terres de l'Ebre. Dissenyem i mantenim quatre productes propis, així que quan parlem de terminis, botigues d'apps o manteniment no és teoria: és el que fem cada dia.",
    pillars: [
      {
        title: 'Producte',
        description: 'Quatre productes propis en marxa. El que et recomanem ja ho hem provat abans amb els nostres diners.',
      },
      {
        title: 'Tracte directe',
        description: "Parles amb qui dissenya i programa. Sense comercials pel mig, el que s'acorda és el que es construeix.",
      },
      {
        title: 'Enginyeria',
        description: 'Tests, seguretat, RGPD i monitoratge des del primer dia. Codi que un altre equip pot heretar sense plorar.',
      },
    ],
    headingTop: 'Petits',
    headingAccent: 'a propòsit.',
    p1: "V13 Studio és un estudi de programari independent amb base a Roquetes, a les Terres de l'Ebre. Sumem més de 5 anys d'experiència construint programari, i apliquem el mateix criteri al teu projecte que als nostres propis productes: Cybergarage, V13 Tools, MyYummiBite i WhiteLabelGym.",
    p2: "Ser petits és una decisió. Qui t'atén a la primera trucada és qui dissenya i programa, i quan un projecte demana més mans ampliem l'equip amb gent de confiança. Treballem en remot amb clients d'arreu i, si ets a prop, quedem en persona.",
    location: 'ROQUETES, TARRAGONA',
    founded: "Més de 5 anys d'experiència",
    teamHeading: 'Tot a casa',
    valuesHeading: 'On no cedim',
    values: [
      {
        title: 'Ofici',
        description:
          "Els detalls que es noten encara que ningú sàpiga anomenar-los: una pantalla que respon a l'instant, un text que s'entén a la primera, un codi que es llegeix igual de bé un any després. Aquí és on gastem l'hora extra.",
      },
      {
        title: 'Responsabilitat',
        description:
          'El teu producte no és un tiquet en una cua. Avisem dels riscos aviat, proposem el camí barat quan existeix i donem la cara pel que entreguem.',
      },
      {
        title: 'Honestedat',
        description:
          "Si una cosa no funcionarà, t'ho diem abans que et costi diners. També quan la resposta és «això no cal construir-ho».",
      },
    ],
  },
  contact: {
    eyebrow: 'Parlem',
    headingTop: 'Tens alguna cosa',
    headingAccent: 'al cap?',
    intro:
      "Tens un projecte en ment? Explica'ns-el. El llegeix una persona, no un bot, i et respon en menys de 24 hores.",
    location: 'Roquetes 43520, Tarragona, Espanya',
    nameLabel: 'Nom',
    emailLabel: 'Email',
    messageLabel: 'Missatge',
    ctaProject: 'Demana la primera trucada gratis',
    phoneLabel: 'Tel',
    phoneValue: '+34 650 851 990',
    addressLabel: 'Direcció',
    send: 'Envia el Missatge',
    sending: 'Enviant…',
    errorTitle: 'Alguna cosa ha fallat',
    errorText: "No s'ha pogut enviar el missatge. Torna-ho a provar o escriu-nos directament a",
    errorMailto: 'v13studio@v13studio.com',
    successTitle: 'Missatge rebut',
    successText: 'Et responem en menys de 24 hores per agendar la primera trucada. És gratis i sense compromís.',
    consentText: 'He llegit i accepto la',
    consentLink: 'Política de Privacitat',
  },
  footer: {
    tagline:
      'Estudi de programari independent amb base a Roquetes, Tarragona. Apps, webs i backends a mida, i també els nostres propis productes.',
    barcelonaTime: 'Hora de Roquetes',
    rights: 'V13 Studio. Tots els drets reservats.',
    privacy: 'Privacitat',
    terms: 'Termes',
    legalNotice: 'Avís Legal',
    cookies: 'Cookies',
    navHeading: 'Navegació',
    socialHeading: 'Social',
    legalHeading: 'Legal',
  },
  blog: {
    title: 'Diari',
    backHome: 'V13 Studio',
    intro:
      'Notícies diàries de programari i IA: llançaments, models i eines que canvien com es construeix producte.',
    aiDisclosure: "Generat amb IA i revisat per l'equip de V13 Studio",
    minRead: 'min de lectura',
    comingSoon: 'Nous articles ben aviat.',
    backToBlog: 'Blog',
    cta: "Explica'ns què vols construir",
    sources: 'Fonts',
    featured: 'Destacat',
    readArticle: 'Llegir article',
  },
  legal: {
    backHome: '← V13 STUDIO',
    lastUpdated: 'Última actualització',
    moreDocuments: 'Més documents',
  },
  stats: { heading: 'En xifres' },
  viewMore: "Veure'n més",
}

const dictionaries: Record<Locale, Dictionary> = { en, es, ca }

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries.en
}
