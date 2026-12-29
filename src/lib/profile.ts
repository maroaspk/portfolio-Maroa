import type { Localized } from "./i18n";

/**
 * Single source of truth for everything "about Maroa".
 * Edit this file to update the hero, the About page, the Contact page and the footer.
 * Any text can be a plain string (same in both languages) or `{ en, es }`.
 */

export interface ExperienceEntry {
  role: Localized;
  company: Localized;
  location?: Localized;
  /** e.g. { en: "Aug 2025 — May 2026", es: "Ago 2025 — May 2026" }. Leave undefined to hide. */
  period?: Localized;
  description?: Localized;
  /** Bullet list shown under the description. */
  highlights?: Localized[];
}

export interface EducationEntry {
  title: Localized;
  institution?: Localized;
  period?: Localized;
  description?: Localized;
  /** Short bullet list shown under the description (e.g. honours). */
  highlights?: Localized[];
}

export interface SkillGroup {
  label: Localized;
  items: Localized[];
}

export interface LanguageEntry {
  name: Localized;
  level: Localized;
}

export interface SocialLink {
  label: Localized;
  href: string;
  /** Text shown for the link. Defaults to the href without protocol. */
  display?: Localized;
}

export const profile = {
  name: "Maroa González Rosdevall",
  /** Short initials shown in the fixed header. */
  initials: "M.G.R.",
  tagline: {
    en: "Communication Strategist · Content, Influencer Marketing, PR & Events",
    es: "Estratega de comunicación · Contenido, marketing de influencers, RRPP y eventos",
  } as Localized,
  /** One short line under the tagline in the hero. Keep it brief. */
  heroLine: {
    en: "I love turning a good insight into an idea people actually care about.",
    es: "Me encanta convertir un buen insight en una idea que a la gente le importe de verdad.",
  } as Localized,

  /** Portrait for the About page (file in /public/media). Set to undefined to show a placeholder. */
  portrait: "/media/about.jpg",
  /** Downloadable CV (file in /public/media). Set to undefined to hide the links. */
  cv: "/media/CV-Maroa-Gonzalez-Rosdevall.pdf",
  location: "Barcelona",

  intro: [
    {
      en: "I'm an Advertising and PR graduate from Barcelona. I bridge strategy and creativity: I love turning a good insight into an idea people actually care about.",
      es: "Soy graduada en Publicidad y Relaciones Públicas, de Barcelona. Uno estrategia y creatividad: me encanta convertir un buen insight en una idea que a la gente le importe de verdad.",
    },
    {
      en: "I got to do that at enyo.co, an international marketing agency, first at the Warsaw HQ and then in the newly opened Barcelona office. We were a team of four, so everyone did a bit of everything. I worked on strategy, content and creative ideas for client accounts and pitches in wellness, beauty, FMCG and culture.",
      es: "Lo he podido hacer en enyo.co, una agencia internacional de marketing, primero en la sede de Varsovia y después en la oficina recién abierta de Barcelona. Éramos un equipo de cuatro, así que todos hacíamos un poco de todo. Trabajé en estrategia, contenido e ideas creativas para cuentas y propuestas de wellness, beauty, gran consumo y cultura.",
    },
  ] as Localized[],

  // Wording follows the CV: keep both in sync.
  experience: [
    {
      role: { en: "Communication Strategist (Internship)", es: "Communication Strategist (prácticas)" },
      company: "enyo.co",
      location: "Barcelona",
      period: { en: "Aug 2025 — May 2026", es: "Ago 2025 — May 2026" },
      description: {
        en: "Based in the newly opened Spanish office, I worked closely with a small team across communication strategy, content creation and client management, on accounts and pitches in wellness, beauty, FMCG and culture.",
        es: "En la oficina recién abierta en España, trabajé codo con codo con un equipo pequeño en estrategia de comunicación, creación de contenido y gestión de clientes, en cuentas y propuestas de wellness, beauty, gran consumo y cultura.",
      },
      highlights: [
        {
          en: "Acted as Project Lead for a wellness brand, coordinating deliverables, timings, KPIs and client communication.",
          es: "Project Lead de una marca de wellness: coordinación de entregables, plazos, KPIs y comunicación con el cliente.",
        },
        {
          en: "Supported end-to-end communication projects, including social media management, content strategy, copywriting and campaign execution.",
          es: "Apoyo en proyectos de comunicación de principio a fin: gestión de redes sociales, estrategia de contenidos, copywriting y ejecución de campañas.",
        },
        {
          en: "Worked with the team on a marketing plan proposal for a major cultural institution, contributing the creative concept, copy and most of the activation ideas.",
          es: "Trabajo en equipo en una propuesta de plan de marketing para una gran institución cultural, con el concepto creativo, los copys y la mayoría de las ideas de activación como aportación mía.",
        },
        {
          en: "Email marketing (Klaviyo, Zoho Campaigns), webinars, lead generation (Zoho CRM) and visual content with Canva.",
          es: "Email marketing (Klaviyo, Zoho Campaigns), webinars, generación de leads (Zoho CRM) y contenido visual con Canva.",
        },
      ],
    },
    {
      role: "Influencer Marketing Intern",
      company: "enyo.co",
      location: { en: "Warsaw HQ", es: "Sede de Varsovia" },
      period: { en: "Aug 2025", es: "Ago 2025" },
      description: {
        en: "Supported the strategy team across digital marketing projects, working entirely in English.",
        es: "Apoyo al equipo de estrategia en proyectos de marketing digital, trabajando íntegramente en inglés.",
      },
      highlights: [
        {
          en: "Contributed to influencer seeding, trend research on TikTok, copywriting and strategic briefs.",
          es: "Colaboración en seeding con influencers, investigación de tendencias en TikTok, copywriting y briefings estratégicos.",
        },
        {
          en: "Developed a strategy, creative and advocacy proposal for an FMCG brand, based on a real client brief, to win back younger audiences, and presented it to the team.",
          es: "Propuesta de estrategia, creatividad y advocacy para una marca de gran consumo, a partir de un briefing real de cliente, para recuperar al público joven, presentada al equipo.",
        },
      ],
    },
    {
      role: "Event & Exam Staff",
      company: "British Council",
      period: { en: "Jul 2026 — Present", es: "Jul 2026 — Actualidad" },
      description: {
        en: "Organisation, protocol and running of official Cambridge and IELTS exams.",
        es: "Organización, protocolo y desarrollo de exámenes oficiales de Cambridge e IELTS.",
      },
    },
    {
      role: { en: "Event Staff", es: "Staff de eventos" },
      company: "UIC Barcelona",
      period: { en: "Sep 2022 — May 2026", es: "Sep 2022 — May 2026" },
      description: {
        en: "Support staff for the organisation and running of the university's events.",
        es: "Staff de soporte en la organización y desarrollo de los eventos de la universidad.",
      },
    },
    {
      role: { en: "Commercial Model", es: "Modelo comercial" },
      company: "OrnGym",
      period: { en: "Jun 2023 — Jul 2023", es: "Jun 2023 — Jul 2023" },
      description: {
        en: "Modelled for the sports brand's website and social media.",
        es: "Imagen para la web y las redes sociales de la marca deportiva.",
      },
    },
    {
      role: { en: "Private English Teacher", es: "Profesora particular de inglés" },
      company: { en: "Private tutoring", es: "Clases particulares" },
      period: { en: "Sep 2020 — Present", es: "Sep 2020 — Actualidad" },
      description: {
        en: "Preparation for Cambridge exams and Spanish university entrance exams.",
        es: "Preparación de exámenes de Cambridge y selectividad.",
      },
    },
  ] as ExperienceEntry[],

  education: [
    {
      title: { en: "Bachelor's Degree in Advertising and Public Relations", es: "Grado en Publicidad y Relaciones Públicas" },
      institution: "Universitat Internacional de Catalunya · UIC Barcelona",
      period: "2022 — 2026",
      description: { en: "Academic Excellence Scholarship. Honours in:", es: "Beca por Excelencia Académica. Matrículas de honor en:" },
      highlights: [
        { en: "Contemporary History", es: "Historia Contemporánea" },
        { en: "Academic English", es: "Inglés Académico" },
        { en: "Communication Theory", es: "Teoría de la Comunicación" },
        { en: "Institutional Communication", es: "Comunicación Institucional" },
        { en: "Psychology", es: "Psicología" },
        { en: "Digital Marketing", es: "Marketing Digital" },
        { en: "Brand Management and Strategy", es: "Gestión y Estrategia de Marca" },
        { en: "Specialised Institutional Communication", es: "Comunicación Institucional Especializada" },
      ],
    },
    {
      title: { en: "Baccalaureate, Social Sciences and Economics", es: "Bachillerato socioeconómico" },
      institution: "Escola Concepcionistes de Barcelona",
      period: "2020 — 2022",
    },
    {
      title: { en: "Dual Diploma (US High School Diploma)", es: "Dual Diploma (bachillerato estadounidense)" },
      institution: "Academica International Studies",
      period: "2018 — 2021",
    },
  ] as EducationEntry[],

  skills: [
    {
      label: { en: "Communication", es: "Comunicación" },
      items: [
        "Copywriting",
        { en: "Content planning", es: "Planificación de contenidos" },
        { en: "Social media", es: "Redes sociales" },
        { en: "Influencer seeding", es: "Seeding con influencers" },
        { en: "Trend research", es: "Investigación de tendencias" },
        { en: "Public relations", es: "Relaciones públicas" },
        { en: "Client management", es: "Gestión de cuentas" },
        { en: "Events", es: "Eventos" },
      ],
    },
    {
      label: { en: "Tools", es: "Herramientas" },
      items: ["Meta Business Suite", "Klaviyo", "Zoho Campaigns", "Zoho CRM", "Canva", "CapCut", "Splice", "Monday", "Trello", "Microsoft Office", "Google Drive"],
    },
  ] as SkillGroup[],

  languages: [
    { name: { en: "Spanish", es: "Castellano" }, level: { en: "Native", es: "Nativo" } },
    { name: { en: "Catalan", es: "Catalán" }, level: { en: "Native", es: "Nativo" } },
    { name: { en: "English", es: "Inglés" }, level: "C2 (Cambridge C1 Advanced, Grade A)" },
  ] as LanguageEntry[],

  contact: {
    email: "maroaspk@gmail.com",
    phone: "+34 634 53 24 68",
    linkedin: "https://www.linkedin.com/in/maroa-gonzález-rosdevall/",
    /** Extra professional networks. Add entries here and they appear on Contact + footer. */
    socials: [] as SocialLink[],
  },
};

/** All contact links in display order (email first, then LinkedIn, phone, then extras). */
export function getContactLinks(): SocialLink[] {
  return [
    { label: { en: "Email", es: "Email" }, href: `mailto:${profile.contact.email}`, display: profile.contact.email },
    { label: "LinkedIn", href: profile.contact.linkedin, display: { en: "See profile", es: "Ver perfil" } },
    { label: { en: "Phone", es: "Teléfono" }, href: `tel:${profile.contact.phone.replace(/\s/g, "")}`, display: profile.contact.phone },
    ...profile.contact.socials,
  ];
}
