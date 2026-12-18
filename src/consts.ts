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
  { label: 'Speaking', href: '/talks/' },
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

// The bigger themes Writing is grouped under, in page order.
export const THEMES = [
  { id: 'agents', name: 'Agents at work', line: 'What it takes for AI agents to do real work reliably, and what that changes for software businesses.' },
  { id: 'security', name: 'AI and security', line: 'Agents are changing both sides of security: who can attack, and how we defend.' },
  { id: 'building', name: 'Building with AI', line: 'Hands-on lessons from coding agents, RAG and serving models in production.' },
  { id: 'compute', name: 'Models and compute', line: 'Why reasoning costs more compute, and what cheaper models unlock.' },
] as const;
