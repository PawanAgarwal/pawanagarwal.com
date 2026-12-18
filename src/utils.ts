import { getCollection } from 'astro:content';

export function formatDate(date: Date, style: 'short' | 'long' = 'long') {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: style === 'short' ? 'short' : 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

/** Month and year: used for essays first posted on LinkedIn, whose exact day isn't known. */
export function formatMonth(date: Date) {
  return new Intl.DateTimeFormat('en-US', { year: 'numeric', month: 'short', timeZone: 'UTC' }).format(date);
}

/** The date to show for a piece of writing. */
export function postDate(data: { pubDate: Date; originally?: string }, style: 'short' | 'long' = 'short') {
  return data.originally ? formatMonth(data.pubDate) : formatDate(data.pubDate, style);
}

export function readingTime(text: string) {
  // Strip code fences, imports and JSX tags so they don't inflate the count.
  const words = text
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/^import .*$/gm, ' ')
    .replace(/<[^>]+>/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length;
  return `${Math.max(1, Math.ceil(words / 230))} min read`;
}

/** Published posts, newest first. Drafts show in `astro dev` only. */
export async function getPosts() {
  const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export async function getFeatured() {
  const posts = await getPosts();
  return posts
    .filter((p) => p.data.featured !== undefined)
    .sort((a, b) => a.data.featured! - b.data.featured!);
}

export async function getWork() {
  const work = await getCollection('work');
  return work.sort((a, b) => a.data.order - b.data.order);
}

export const LIFE_KINDS = {
  travel: { label: 'Travel', glyph: '✈', color: '#8FB8FF' },
  robotics: { label: 'Robotics', glyph: '⚙', color: '#C9F560' },
  making: { label: 'Making things', glyph: '✂', color: '#FFD23F' },
  fun: { label: 'Fun', glyph: '✺', color: '#FF9ECF' },
} as const;

export async function getLife() {
  const items = await getCollection('life', ({ data }) => import.meta.env.DEV || !data.draft);
  return items.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
