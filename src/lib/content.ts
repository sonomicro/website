import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/ui';

export async function getPage(lang: Lang, name: string) {
  const page = await getEntry('pages', `${lang}/${name}`);
  if (!page) throw new Error(`Missing page content: src/content/pages/${lang}/${name}.md`);
  return page;
}

const slugOf = (id: string) => id.split('/').pop()!;

export async function getServices(lang: Lang) {
  const all = await getCollection('services', ({ id }) => id.startsWith(`${lang}/`));
  return all
    .sort((a, b) => a.data.order - b.data.order)
    .map((entry) => ({ entry, slug: slugOf(entry.id) }));
}

export async function getTeam(lang: Lang) {
  const all = await getCollection('team', ({ id }) => id.startsWith(`${lang}/`));
  return all
    .sort((a, b) => a.data.order - b.data.order)
    .map((entry) => ({ entry, slug: slugOf(entry.id) }));
}

export type NewsEntry = CollectionEntry<'news'>;

export async function getNews() {
  const all = await getCollection('news', ({ data }) => import.meta.env.DEV || !data.draft);
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}
