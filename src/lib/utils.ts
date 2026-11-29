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

export function byNewest<T extends { data: { pubDate: string | Date } }>(a: T, b: T) {
  return new Date(b.data.pubDate).getTime() - new Date(a.data.pubDate).getTime();
}
