import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { site } from '../lib/config';

export async function GET(context: any) {
  const blogs = await getCollection('blog', ({ data }) => !data.draft);
  const notes = await getCollection('notes', ({ data }) => !data.draft);

  const items = [
    ...blogs.map((item) => ({
      title: item.data.title,
      pubDate: new Date(item.data.pubDate),
      description: item.data.description,
      link: `/blog/${item.slug}/`,
      categories: item.data.tags,
      author: site.author.name,
    })),
    ...notes.map((item) => ({
      title: item.data.title,
      pubDate: new Date(item.data.pubDate),
      description: item.data.description || '',
      link: `/notes/${item.slug}/`,
      categories: item.data.topics,
      author: site.author.name,
    })),
  ].sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime());

  return rss({
    title: `${site.name}'s Notebook`,
    description: 'Technical notes, articles, and research on Machine Learning and Software Engineering.',
    site: context.site || site.url,
    items,
    customData: `<language>${site.language}</language>`,
  });
}
