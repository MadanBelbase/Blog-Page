export function formatDate(date: string | Date, style: 'short' | 'long' = 'short') {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: style === 'long' ? 'long' : 'short',
    day: 'numeric',
  });
}

export function getReadingTime(body: string) {
  const words = body.trim().split(/\s+/).length;
  return `${Math.max(1, Math.ceil(words / 200))} min read`;
}

export function getWordCount(body: string) {
  return body.trim().split(/\s+/).length;
}

export function byNewest<T extends { data: { pubDate: string | Date } }>(a: T, b: T) {
  return new Date(b.data.pubDate).getTime() - new Date(a.data.pubDate).getTime();
}

/** "Machine Learning" -> "machine-learning" (clean, SEO-friendly tag URLs). */
export function slugify(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** Trim a description to ~160 characters on a word boundary (ideal for meta description). */
export function trimDescription(text: string, max = 160) {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(' ') > 80 ? cut.lastIndexOf(' ') : cut.length).replace(/[,.;:!\-–—]+$/, '') + '…';
}

/** Posts that share the most tags with `current` (for "Keep reading"). */
export function relatedPosts<T extends { slug: string; data: { tags?: string[]; pubDate: string | Date } }>(
  current: T,
  all: T[],
  limit = 3,
) {
  const mine = new Set((current.data.tags ?? []).map((t) => t.toLowerCase()));
  return all
    .filter((p) => p.slug !== current.slug)
    .map((p) => ({
      post: p,
      score: (p.data.tags ?? []).filter((t) => mine.has(t.toLowerCase())).length,
    }))
    .sort(
      (a, b) =>
        b.score - a.score ||
        new Date(b.post.data.pubDate).getTime() - new Date(a.post.data.pubDate).getTime(),
    )
    .slice(0, limit)
    .map((x) => x.post);
}
