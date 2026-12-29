export interface Certification {
  title: string;
  url: string;
  logo: string;
  tier: 'architect' | 'developer' | 'consultant' | 'foundation';
}

export const certifications: Certification[] = [
  { title: 'Platform Developer I', url: 'https://trailhead.salesforce.com/en/credentials/platformdeveloperi', logo: '/logos/certifications/platform-developer-i.webp', tier: 'developer' },
  { title: 'Platform App Builder', url: 'https://trailhead.salesforce.com/en/credentials/platformappbuilder', logo: '/logos/certifications/platform-app-builder.webp', tier: 'foundation' },
  { title: 'AI Associate', url: 'https://trailhead.salesforce.com/en/credentials/aiassociate', logo: '/logos/certifications/ai-associate.webp', tier: 'foundation' },
  { title: 'Salesforce Administrator', url: 'https://trailhead.salesforce.com/en/credentials/administrator', logo: '/logos/certifications/salesforce-administrator.webp', tier: 'foundation' },
  { title: 'Salesforce Associate', url: 'https://trailhead.salesforce.com/en/credentials/associate', logo: '/logos/certifications/salesforce-associate.webp', tier: 'foundation' }
];

export const architectCertifications = certifications.filter((c) => c.tier === 'architect');
