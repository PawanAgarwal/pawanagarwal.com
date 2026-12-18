// Site-wide settings. Anything marked PLACEHOLDER is waiting on real details from Pawan.

export const SITE = {
  name: 'Pawan Agarwal',
  url: 'https://www.pawanagarwal.com',
  // PLACEHOLDER: one-line description used for search engines and link previews.
  description:
    'Pawan Agarwal builds things and writes about them. Work, notes and experiments.',
  // PLACEHOLDER: where you are and your time zone, shown with a live clock in the footer.
  city: 'Your City',
  timeZone: 'America/Los_Angeles',
};

// PLACEHOLDER: swap in your real profiles. Leave a link out by deleting its line.
export const SOCIALS = [
  { label: 'GitHub', href: 'https://github.com/PawanAgarwal' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
  { label: 'X / Twitter', href: 'https://x.com/' },
];

export const NAV = [
  { label: 'Work', href: '/work/' },
  { label: 'Writing', href: '/blog/' },
  { label: 'About', href: '/about/' },
];

export const STAGES = {
  seedling: { label: 'Seedling', icon: '🌱', hint: 'A rough idea, still growing.' },
  budding: { label: 'Budding', icon: '🌿', hint: 'Taking shape, edited a few times.' },
  evergreen: { label: 'Evergreen', icon: '🌳', hint: 'Mature and kept up to date.' },
} as const;
