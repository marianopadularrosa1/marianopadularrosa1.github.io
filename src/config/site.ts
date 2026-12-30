export const site = {
  url: 'https://marianopadularrosa1.github.io',
  person: {
    name: 'Mariano Padularrosa',
    legalName: 'Mariano Padularrosa',
    role: 'Salesforce Specialist',
    email: 'mariano.padularrosa@gmail.com',
    location: 'Argentina',
    timezone: 'UTC-3',
  },
  community: {
    name: 'ImpulsaForce',
    tagline: 'Salesforce content and training for the Spanish-speaking ecosystem.',
  },
  social: {
    linkedin: 'https://www.linkedin.com/in/marianopadularrosa/',
    github: 'https://github.com/marianopadularrosa1',
    trailblazer: 'https://www.salesforce.com/trailblazer/mpadularrosa',
  },
} as const;

export const contact = {
  formEndpoint: null as string | null,
  bookingUrl: null as string | null,
} as const;

export const analytics = {
  goatcounter: null as string | null,
} as const;
