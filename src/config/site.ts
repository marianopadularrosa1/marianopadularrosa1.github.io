export const site = {
  url: 'https://d4bit.github.io',
  person: {
    name: 'Mariano Padularrosa',
    legalName: 'Mariano Padularrosa',
    role: 'Salesforce Architect',
    email: 'davidromancastellano@gmail.com',
    location: 'Spain',
    timezone: 'CET',
  },
  community: {
    name: 'ImpulsaForce',
    tagline: 'Salesforce content and training for the Spanish-speaking ecosystem.',
  },
  social: {
    linkedin: 'https://www.linkedin.com/in/dabitforce',
    github: 'https://github.com/d4bit',
    trailblazer: 'https://www.salesforce.com/trailblazer/davidrc99',
  },
} as const;

export const contact = {
  formEndpoint: null as string | null,
  bookingUrl: null as string | null,
} as const;

export const analytics = {
  goatcounter: 'd4bit' as string | null,
} as const;
