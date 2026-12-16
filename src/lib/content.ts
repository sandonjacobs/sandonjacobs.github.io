import { getCollection, type CollectionEntry } from 'astro:content';

/** Drafts show up in `npm run dev` but never in the built site. */
const published = ({ data }: { data: { draft: boolean } }) => import.meta.env.DEV || !data.draft;

const newestFirst = <T extends { data: { date: Date } }>(a: T, b: T) =>
  b.data.date.valueOf() - a.data.date.valueOf();

export async function getPosts() {
  return (await getCollection('posts', published)).sort(newestFirst);
}

export async function getNotes() {
  return (await getCollection('notes', published)).sort(newestFirst);
}

export async function getDemos() {
  return (await getCollection('demos', published)).sort(
    (a, b) => Number(b.data.featured) - Number(a.data.featured) || a.data.title.localeCompare(b.data.title),
  );
}

/** Date of a talk's most recent event, used for sorting and "upcoming" checks. */
export function latestEventDate(talk: CollectionEntry<'talks'>): Date | undefined {
  const dates = talk.data.events.map((e) => e.date).filter((d): d is Date => !!d);
  return dates.sort((a, b) => b.valueOf() - a.valueOf())[0];
}

export async function getTalks() {
  return (await getCollection('talks', published)).sort(
    (a, b) => (latestEventDate(b)?.valueOf() ?? 0) - (latestEventDate(a)?.valueOf() ?? 0),
  );
}

export function slugifyTag(tag: string) {
  return tag.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
