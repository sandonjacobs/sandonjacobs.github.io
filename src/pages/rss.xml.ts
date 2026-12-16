import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE_DESCRIPTION, SITE_TITLE } from '../consts';
import { getNotes, getPosts } from '../lib/content';

/** One feed for posts and notes, newest first. */
export async function GET(context: APIContext) {
  const posts = (await getPosts()).map((p) => ({
    title: p.data.title,
    description: p.data.description,
    pubDate: p.data.date,
    link: `/blog/${p.id}/`,
    categories: p.data.tags,
  }));
  const notes = (await getNotes()).map((n) => ({
    title: n.data.title,
    pubDate: n.data.date,
    link: `/notes/${n.id}/`,
    categories: n.data.tags,
  }));

  return rss({
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    site: context.site!,
    items: [...posts, ...notes].sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf()),
  });
}
