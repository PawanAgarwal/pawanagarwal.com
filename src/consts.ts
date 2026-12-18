// Site-wide settings. Anything marked PLACEHOLDER is waiting on real details from Pawan.

export const SITE = {
  name: 'Pawan Agarwal',
  url: 'https://www.pawanagarwal.com',
  description:
    'Pawan Agarwal builds AI agents and the platforms under them. VP of AI at HackerOne, previously Salesforce Agentforce and Microsoft Azure.',
  // Shown with a live clock in the footer.
  city: 'Bellevue, WA',
  timeZone: 'America/Los_Angeles',
};

// Add or remove profiles here; the footer and About page pick them up.
export const SOCIALS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/pawanagarwal2' },
  { label: 'GitHub', href: 'https://github.com/PawanAgarwal' },
];

export const NAV = [
  { label: 'Work', href: '/work/' },
  { label: 'Talks & press', href: '/talks/' },
  { label: 'Lab', href: '/lab/' },
  { label: 'Writing', href: '/blog/' },
  { label: 'Life', href: '/life/' },
  { label: 'About', href: '/about/' },
];

export const STAGES = {
  seedling: { label: 'Seedling', icon: '🌱', hint: 'A rough idea, still growing.' },
  budding: { label: 'Budding', icon: '🌿', hint: 'Taking shape, edited a few times.' },
  evergreen: { label: 'Evergreen', icon: '🌳', hint: 'Mature and kept up to date.' },
} as const;
