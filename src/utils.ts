import { getCollection } from 'astro:content';

export function formatDate(date: Date, style: 'short' | 'long' = 'long') {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: style === 'short' ? 'short' : 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);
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

export async function getWork() {
  const work = await getCollection('work');
  return work.sort((a, b) => a.data.order - b.data.order);
}
